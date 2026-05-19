import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, ExternalLink, Tag } from 'lucide-react';
import { news } from '@/data/mockData';

const NewsDetail = () => {
  const { id } = useParams();
  const newsItem = news.find(n => n.id === id);

  if (!newsItem) {
    return (
      <div className="min-h-screen bg-[#06140c] text-white">
        <div className="fixed inset-0 bg-[radial-gradient(circle_at_top,rgba(74,222,128,0.16),transparent_34%),linear-gradient(180deg,#0b2515_0%,#07130d_55%,#050b08_100%)]" />
        <div className="relative z-10 pt-24 pb-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(10,34,20,0.94),rgba(7,17,12,0.98))] p-12 text-center">
              <h2 className="text-2xl font-bold text-white mb-4">新闻未找到</h2>
              <Link to="/news" className="inline-flex items-center justify-center gap-2 font-semibold text-lime-200">
                <ArrowLeft className="h-5 w-5" />
                返回新闻列表
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const paragraphs = newsItem.fullContent.split('\n\n');

  return (
    <div className="min-h-screen bg-[#06140c] text-white">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_top,rgba(74,222,128,0.16),transparent_34%),linear-gradient(180deg,#0b2515_0%,#07130d_55%,#050b08_100%)]" />
      <div className="fixed inset-0 bg-[repeating-linear-gradient(180deg,rgba(255,255,255,0.03)_0px,rgba(255,255,255,0.03)_2px,transparent_2px,transparent_92px)] opacity-70" />

      <div className="relative z-10 pt-24 pb-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/news" className="mb-8 inline-flex items-center gap-2 font-semibold text-lime-200 transition">
            <ArrowLeft className="h-5 w-5" />
            返回新闻列表
          </Link>

          <article className="overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(10,34,20,0.94),rgba(7,17,12,0.98))] shadow-[0_18px_60px_rgba(0,0,0,0.24)]">
            {newsItem.image ? (
              <div className="relative">
                <img
                  src={newsItem.image}
                  alt={newsItem.title}
                  className="h-80 w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08110b] to-transparent" />
              </div>
            ) : null}

            <div className="p-8">
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <span className="flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-400/10 px-4 py-1 text-sm font-semibold text-emerald-50">
                  <Tag className="h-4 w-4" />
                  {newsItem.category}
                </span>
                <span className="flex items-center gap-2 text-sm text-emerald-50/55">
                  <Calendar className="h-4 w-4" />
                  {newsItem.date}
                </span>
                <span className="text-sm text-emerald-50/78">{newsItem.sourceName}</span>
              </div>

              <h1 className="mb-6 text-3xl font-black leading-tight md:text-4xl">
                {newsItem.title}
              </h1>

              <div className="mb-8 rounded-[1.5rem] border border-amber-200/15 bg-[linear-gradient(180deg,rgba(55,38,8,0.24),rgba(8,18,12,0.96))] p-5 text-sm leading-7 text-amber-50/88">
                当前正文为官媒报道节选整理，原始来源为 {newsItem.sourceName}。
                如需阅读全文，请点击下方原文入口。
              </div>

              <div className="mb-8 flex flex-wrap gap-3">
                <a
                  href={newsItem.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-lime-300 px-5 py-3 font-semibold text-[#0b1b10] transition hover:bg-lime-200"
                >
                  打开原文
                  <ExternalLink className="h-4 w-4" />
                </a>
                <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm text-emerald-50/72">
                  来源：{newsItem.sourceUrl}
                </span>
              </div>

              <div className="space-y-4">
                {paragraphs.map((paragraph, idx) => (
                  <p key={idx} className="text-lg leading-relaxed text-emerald-50/82">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </article>

          <div className="mt-8">
            <h3 className="text-xl font-bold text-white mb-4">相关新闻</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {news
                .filter(n => n.id !== id)
                .slice(0, 2)
                .map(relatedNews => (
                  <Link
                    key={relatedNews.id}
                    to={`/news/${relatedNews.id}`}
                    className="group rounded-[1.5rem] border border-white/10 bg-[linear-gradient(180deg,rgba(10,34,20,0.94),rgba(7,17,12,0.98))] p-4 transition hover:-translate-y-1 hover:border-lime-300/25"
                  >
                    <div className="flex gap-4">
                      {relatedNews.image ? (
                        <img
                          src={relatedNews.image}
                          alt={relatedNews.title}
                          className="h-24 w-32 flex-shrink-0 rounded-xl object-cover"
                        />
                      ) : (
                        <div className="flex h-24 w-32 flex-shrink-0 items-center justify-center rounded-xl bg-white/5 text-sm text-emerald-50/40">
                          暂无配图
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <h4 className="mb-1 line-clamp-2 font-semibold text-white transition-colors group-hover:text-lime-200">
                          {relatedNews.title}
                        </h4>
                        <span className="text-sm text-emerald-50/50">{relatedNews.date}</span>
                        <div className="mt-2 text-xs text-emerald-50/60">{relatedNews.sourceName}</div>
                      </div>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsDetail;
