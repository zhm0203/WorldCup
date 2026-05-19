import { Link } from 'react-router-dom';
import { Newspaper, ArrowRight } from 'lucide-react';
import { news } from '@/data/mockData';

const News = () => {
  return (
    <div className="min-h-screen bg-[#06140c] text-white">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_top,rgba(74,222,128,0.16),transparent_34%),linear-gradient(180deg,#0b2515_0%,#07130d_55%,#050b08_100%)]" />
      <div className="fixed inset-0 bg-[repeating-linear-gradient(180deg,rgba(255,255,255,0.03)_0px,rgba(255,255,255,0.03)_2px,transparent_2px,transparent_92px)] opacity-70" />

      <div className="relative z-10 pt-24 pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Newspaper className="h-10 w-10 text-lime-200" />
              <h1 className="text-4xl font-black bg-[linear-gradient(90deg,#f3ffd1,#bef264,#6ee7b7)] bg-clip-text text-transparent">
                世界杯新闻
              </h1>
            </div>
            <p className="text-emerald-50/75 text-lg">只展示央视网、央视体育、新华社等真实来源报道</p>
          </div>

          <div className="mb-8 rounded-[2rem] border border-amber-200/15 bg-[linear-gradient(180deg,rgba(55,38,8,0.24),rgba(8,18,12,0.96))] p-6 text-sm leading-7 text-amber-50/88">
            这里的新闻摘要来自官媒原文整理，详情页会展示来源、原文链接和正文节选，不再使用虚构内容。
          </div>

          <div className="space-y-6">
            {news.map((item) => (
              <Link
                key={item.id}
                to={`/news/${item.id}`}
                className="group block"
              >
                <article className="overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(10,34,20,0.94),rgba(7,17,12,0.98))] transition hover:-translate-y-1 hover:border-lime-300/25">
                  <div className="md:flex">
                    <div className="md:w-2/5">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-[1.02] md:h-full"
                        />
                      ) : (
                        <div className="flex h-64 items-center justify-center bg-[linear-gradient(180deg,rgba(19,55,32,0.9),rgba(10,20,14,0.98))] text-emerald-100/60">
                          暂无配图
                        </div>
                      )}
                    </div>
                    <div className="md:w-3/5 p-8">
                      <div className="mb-4 flex flex-wrap items-center gap-3 text-sm">
                        <span className="rounded-full border border-emerald-300/20 bg-emerald-400/10 px-4 py-1 font-semibold text-emerald-50">
                          {item.category}
                        </span>
                        <span className="text-emerald-50/55">{item.date}</span>
                        <span className="text-emerald-50/72">{item.sourceName}</span>
                      </div>
                      <h2 className="mb-4 text-2xl font-black text-white transition-colors group-hover:text-lime-200">
                        {item.title}
                      </h2>
                      <p className="mb-5 text-sm leading-7 text-emerald-50/76">{item.content}</p>
                      <div className="flex items-center text-lime-200 font-semibold">
                        阅读详情与原文链接
                        <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default News;
