
## 1. Architecture Design
```mermaid
graph TB
    A[Frontend - React] --&gt; B[Components]
    B --&gt; C[Pages]
    C --&gt; D1[Home]
    C --&gt; D2[Schedule]
    C --&gt; D3[Knockout Bracket]
    C --&gt; D4[News]
    C --&gt; D5[My Team]
    A --&gt; E[State Management]
    E --&gt; F[LocalStorage]
    A --&gt; G[Mock Data]
```

## 2. Technology Description
- Frontend: React@18 + TypeScript + tailwindcss@3 + vite
- Initialization Tool: vite-init
- Backend: None (使用Mock数据)
- Database: LocalStorage (存储用户主队选择)

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | 首页 |
| /schedule | 完整赛程页 |
| /knockout | 淘汰赛对阵图页 |
| /news | 新闻页 |
| /my-team | 我的主队页 |

## 4. API Definitions
本项目使用Mock数据，无后端API

## 5. Data Model
### 5.1 Data Model Definition
```mermaid
erDiagram
    TEAM {
        string id
        string name
        string flag
        string group
    }
    MATCH {
        string id
        string team1Id
        string team2Id
        string date
        string venue
        string stage
        number score1
        number score2
        string status
    }
    NEWS {
        string id
        string title
        string content
        string date
        string category
        string image
    }
```

### 5.2 Mock Data Structure
```typescript
// 球队数据
interface Team {
  id: string;
  name: string;
  flag: string;
  group: string;
}

// 比赛数据
interface Match {
  id: string;
  team1: Team;
  team2: Team;
  date: string;
  venue: string;
  stage: 'group' | 'round32' | 'round16' | 'quarter' | 'semi' | 'third' | 'final';
  score1?: number;
  score2?: number;
  status: 'upcoming' | 'live' | 'finished';
}

// 新闻数据
interface News {
  id: string;
  title: string;
  content: string;
  date: string;
  category: string;
  image: string;
}
```
