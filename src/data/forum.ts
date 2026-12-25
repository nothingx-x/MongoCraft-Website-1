// داده‌های نمونه انجمن؛ پس از اتصال به API واقعی جایگزین می‌شوند.

import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { faNewspaper } from "@fortawesome/free-solid-svg-icons/faNewspaper";
import { faComments } from "@fortawesome/free-solid-svg-icons/faComments";
import { faLifeRing } from "@fortawesome/free-solid-svg-icons/faLifeRing";
import { faBook } from "@fortawesome/free-solid-svg-icons/faBook";
import { faStore } from "@fortawesome/free-solid-svg-icons/faStore";

export interface ForumUser {
  id: string;
  username: string;
  rank: string;
  avatarColor: string;
  joinedAt: string;
  posts: number;
  online?: boolean;
}

export interface ForumReply {
  id: string;
  authorId: string;
  content: string[];
  createdAt: string;
}

export interface ForumComment {
  id: string;
  authorId: string;
  content: string[];
  createdAt: string;
  signature?: string;
  replies?: ForumReply[];
}

export interface ForumThread {
  slug: string;
  title: string;
  categoryId: string;
  authorId: string;
  createdAt: string;
  views: number;
  pinned?: boolean;
  locked?: boolean;
  content: string[];
  signature?: string;
  comments: ForumComment[];
}

export interface ForumCategory {
  id: string;
  title: string;
  description: string;
  icon: IconDefinition;
}

export const forumUsers: ForumUser[] = [
  {
    id: "admin",
    username: "MongoAdmin",
    rank: "مدیر سرور",
    avatarColor: "#15803d",
    joinedAt: "2024-03-01T10:00:00Z",
    posts: 1284,
    online: true,
  },
  {
    id: "moderator",
    username: "SkyWarden",
    rank: "ناظر انجمن",
    avatarColor: "#7c3aed",
    joinedAt: "2024-05-14T10:00:00Z",
    posts: 876,
    online: true,
  },
  {
    id: "builder",
    username: "BlockArchitect",
    rank: "سازنده",
    avatarColor: "#b45309",
    joinedAt: "2024-07-22T10:00:00Z",
    posts: 542,
    online: false,
  },
  {
    id: "guide",
    username: "RedstoneMaster",
    rank: "راهنما",
    avatarColor: "#dc2626",
    joinedAt: "2024-09-03T10:00:00Z",
    posts: 410,
    online: true,
  },
  {
    id: "zahra",
    username: "ZahraCraft",
    rank: "بازیکن",
    avatarColor: "#2563eb",
    joinedAt: "2025-01-11T10:00:00Z",
    posts: 231,
    online: true,
  },
  {
    id: "amir",
    username: "AmirMiner",
    rank: "بازیکن",
    avatarColor: "#db2777",
    joinedAt: "2025-04-27T10:00:00Z",
    posts: 98,
    online: false,
  },
  {
    id: "newbie",
    username: "NewbieCraft",
    rank: "تازه‌وارد",
    avatarColor: "#0891b2",
    joinedAt: "2026-12-01T10:00:00Z",
    posts: 12,
    online: true,
  },
];

export const forumCategories: ForumCategory[] = [
  {
    id: "announcements",
    title: "اعلانات سرور",
    description: "اخبار رسمی، آپدیت‌ها و اطلاعیه‌های مدیریت مونگو کرفت.",
    icon: faNewspaper,
  },
  {
    id: "general",
    title: "گفتگوی عمومی",
    description: "درباره هر چیزی در دنیای مونگو کرفت صحبت کنید.",
    icon: faComments,
  },
  {
    id: "support",
    title: "پشتیبانی و مشکلات",
    description: "برای رفع مشکل اتصال، باگ یا سؤال‌های فنی اینجا بنویسید.",
    icon: faLifeRing,
  },
  {
    id: "guides",
    title: "راهنما و آموزش",
    description: "آموزش‌ها، ترفندها و تجربه‌های بازیکنان برای پیشرفت در سرور.",
    icon: faBook,
  },
  {
    id: "market",
    title: "بازار و معاملات",
    description: "خرید، فروش و تبادل منابع میان بازیکنان و قبیله‌ها.",
    icon: faStore,
  },
];

export const forumThreads: ForumThread[] = [
  {
    slug: "season-three-announcement",
    title: "فصل سوم مونگو کرفت به‌زودی آغاز می‌شود",
    categoryId: "announcements",
    authorId: "admin",
    createdAt: "2026-12-20T10:00:00Z",
    views: 2450,
    pinned: true,
    locked: true,
    content: [
      "سلام بازیکنان عزیز! با پایان فصل دوم، تیم توسعه در حال آماده‌سازی فصل سوم با عنوان «سرزمین خاکستر» است. در این فصل مناطق جدید، باس‌های تازه و سیستم قبیله‌ای بازطراحی‌شده در انتظار شماست.",
      "تاریخ دقیق شروع فصل به‌زودی از همین تاپیک و کانال تلگرام اعلام می‌شود. تا آن زمان می‌توانید نظرات و پیشنهادهای خود را در بخش گفتگوی عمومی با ما به اشتراک بگذارید.",
    ],
    signature: "مدیریت مونگو کرفت — کنار هم می‌سازیم.",
    comments: [
      {
        id: "c1",
        authorId: "moderator",
        content: [
          "خبر فوق‌العاده‌ای است! امیدوارم مپ‌های جدید هم برای ثبت‌نام قبیله‌ها از روز اول فعال باشند.",
        ],
        createdAt: "2026-12-20T12:30:00Z",
        replies: [
          {
            id: "r1",
            authorId: "admin",
            content: [
              "بله، ثبت‌نام قبیله‌ها از همان روز اول فصل سوم فعال خواهد بود.",
            ],
            createdAt: "2026-12-20T14:00:00Z",
          },
        ],
      },
      {
        id: "c2",
        authorId: "zahra",
        content: [
          "فصل دوم خیلی خوب بود. مشتاقم ببینم سیستم قبیله‌ای جدید چه تغییراتی دارد!",
        ],
        createdAt: "2026-12-21T09:10:00Z",
      },
    ],
  },
  {
    slug: "welcome-new-players",
    title: "خوش آمدید! راهنمای شروع برای تازه‌واردها",
    categoryId: "announcements",
    authorId: "moderator",
    createdAt: "2026-12-05T08:00:00Z",
    views: 4120,
    pinned: true,
    content: [
      "به انجمن مونگو کرفت خوش آمدید! برای شروع بازی کافی است وارد سرور شوید، در سرور ثبت‌نام کنید و سپس با همان اطلاعات در سایت وارد شوید.",
      "پیشنهاد می‌کنیم قبل از اولین قدم‌ها، بخش آموزشات سایت را مطالعه کنید و در صورت داشتن سؤال، آن را در بخش پشتیبانی مطرح کنید.",
    ],
    comments: [
      {
        id: "c1",
        authorId: "newbie",
        content: [
          "سلام، برای ورود به سرور باید نسخه خاصی از ماینکرفت داشته باشیم؟",
        ],
        createdAt: "2026-12-06T11:15:00Z",
        replies: [
          {
            id: "r1",
            authorId: "moderator",
            content: [
              "نه، نسخه جاوا ۱.۲۱ کافی است. آدرس سرور را از صفحه اصلی سایت بردارید.",
            ],
            createdAt: "2026-12-06T12:40:00Z",
          },
        ],
      },
    ],
  },
  {
    slug: "cant-join-server",
    title: "خطای اتصال به سرور بعد از آپدیت",
    categoryId: "support",
    authorId: "newbie",
    createdAt: "2026-12-24T08:10:00Z",
    views: 184,
    content: [
      "سلام. بعد از آپدیت دیشب هر بار که می‌خواهم وارد سرور شوم پیام «Outdated Client» می‌گیرم. نسخه بازی من ۱.۲۱ است. باید چیکار کنم؟",
    ],
    comments: [
      {
        id: "c1",
        authorId: "guide",
        content: [
          "سرور به نسخه ۱.۲۱.۴ آپدیت شده. لانچر خود را به آخرین نسخه به‌روزرسانی کن و دوباره امتحان کن.",
        ],
        createdAt: "2026-12-24T09:00:00Z",
        replies: [
          {
            id: "r1",
            authorId: "newbie",
            content: ["مشکلم حل شد، ممنون از راهنمایی!"],
            createdAt: "2026-12-24T09:40:00Z",
          },
        ],
      },
      {
        id: "c2",
        authorId: "admin",
        content: [
          "اگر بعد از به‌روزرسانی هم مشکل ادامه داشت، لاگ خطا را در همین تاپیک بفرست تا بررسی کنیم.",
        ],
        createdAt: "2026-12-24T12:20:00Z",
      },
    ],
  },
  {
    slug: "server-lag-evening",
    title: "افت فریم و لگ شب‌ها در سرور",
    categoryId: "support",
    authorId: "amir",
    createdAt: "2026-12-23T21:30:00Z",
    views: 221,
    content: [
      "چند شبه که ساعت ۹ تا ۱۱ شب پینگ من خیلی بالا می‌رود و بلاک‌ها دیر می‌شکند. بقیه هم این مشکل را دارند یا فقط مال من است؟",
    ],
    comments: [
      {
        id: "c1",
        authorId: "admin",
        content: [
          "این مشکل به دلیل پیک ترافیک شبانه است. در حال ارتقای منابع سرور هستیم و تا آخر هفته باید بهتر شود.",
        ],
        createdAt: "2026-12-24T10:15:00Z",
        replies: [
          {
            id: "r1",
            authorId: "amir",
            content: ["ممنون از پیگیری‌تون، منتظر بهبودش هستیم."],
            createdAt: "2026-12-24T10:30:00Z",
          },
        ],
      },
    ],
  },
  {
    slug: "best-base-location",
    title: "بهترین مکان برای ساخت پایگاه کجاست؟",
    categoryId: "general",
    authorId: "zahra",
    createdAt: "2026-12-22T15:20:00Z",
    views: 320,
    content: [
      "می‌خواهم یک پایگاه اصلی برای قبیله‌مان بسازم. به نظرتان نزدیک جنگل، کنار رودخانه یا روی تپه مشرف به دشت بهتر است؟",
    ],
    comments: [
      {
        id: "c1",
        authorId: "guide",
        content: [
          "من معمولاً کنار رودخانه می‌سازم؛ هم دسترسی به آب راحت است هم برای مزرعه و مسیر تجاری مناسب‌تر است.",
        ],
        createdAt: "2026-12-22T18:05:00Z",
        replies: [
          {
            id: "r1",
            authorId: "zahra",
            content: ["نکته خوبی است، ممنون. فکر کنم کنار رودخانه را انتخاب کنم."],
            createdAt: "2026-12-22T19:10:00Z",
          },
          {
            id: "r2",
            authorId: "builder",
            content: [
              "اگر می‌خواهی نمای خوبی داشته باشی، تپه مشرف به دشت برای ساخت قلعه بهتر است.",
            ],
            createdAt: "2026-12-22T20:30:00Z",
          },
        ],
      },
      {
        id: "c2",
        authorId: "amir",
        content: [
          "دره‌های بین کوه‌ها هم امن‌ترند و کمتر در معرض حمله قرار می‌گیرند.",
        ],
        createdAt: "2026-12-23T11:40:00Z",
      },
    ],
  },
  {
    slug: "redstone-iron-farm",
    title: "آموزش ساخت فارم آهن اتوماتیک",
    categoryId: "guides",
    authorId: "guide",
    createdAt: "2026-12-18T13:00:00Z",
    views: 932,
    content: [
      "در این آموزش قدم‌به‌قدم یک فارم آهن ساده و کم‌هزینه می‌سازیم که بدون دخالت شما آهن تولید می‌کند. برای این کار به یک روستا با حداقل سه ویلجر نیاز دارید.",
      "نکته مهم این است که ویلجرها حتماً باید به تخت و میز کار دسترسی داشته باشند و سقف اتاقک را طوری بسازید که فضای کافی برای تولید گولم وجود داشته باشد.",
    ],
    comments: [
      {
        id: "c1",
        authorId: "amir",
        content: ["خیلی خوب توضیح دادی، ساختم و جواب داد!"],
        createdAt: "2026-12-18T17:20:00Z",
        replies: [
          {
            id: "r1",
            authorId: "guide",
            content: ["خوشحالم که به کارت آمد. بازدهی فارمت چقدر شد؟"],
            createdAt: "2026-12-18T18:00:00Z",
          },
        ],
      },
      {
        id: "c2",
        authorId: "builder",
        content: [
          "برای زیباتر شدن می‌توانی دورش دیوار سنگی هم بکشی تا با محیط سرور هماهنگ شود.",
        ],
        createdAt: "2026-12-19T10:05:00Z",
      },
    ],
  },
  {
    slug: "build-showcase",
    title: "نمایش ساختمان‌های شما",
    categoryId: "general",
    authorId: "builder",
    createdAt: "2026-12-16T16:00:00Z",
    views: 1400,
    content: [
      "این تاپیک را زدم تا همه بتوانند عکس یا توضیح ساختمان‌های موردعلاقه‌شان را به اشتراک بگذارند. من خودم این هفته یک برج دیده‌بانی چوبی در کنار روستای مرکزی ساختم.",
    ],
    comments: [
      {
        id: "c1",
        authorId: "zahra",
        content: ["برجت خیلی قشنگ شده! از چه بلاک‌هایی استفاده کردی؟"],
        createdAt: "2026-12-16T19:30:00Z",
        replies: [
          {
            id: "r1",
            authorId: "builder",
            content: [
              "بیشتر از چوب بلوط و سنگ‌فرش استفاده کردم تا حس قرون وسطایی داشته باشد.",
            ],
            createdAt: "2026-12-16T20:10:00Z",
          },
        ],
      },
      {
        id: "c2",
        authorId: "amir",
        content: ["من هم یک آسیاب بادی در بیوم دشتی ساختم، به‌زودی می‌فرستم."],
        createdAt: "2026-12-17T09:45:00Z",
      },
    ],
  },
  {
    slug: "vip-ranks-sale",
    title: "فروش ویژه رنک‌های ویژه در فروشگاه",
    categoryId: "market",
    authorId: "admin",
    createdAt: "2026-12-15T10:00:00Z",
    views: 780,
    content: [
      "به مناسبت نزدیک شدن به فصل سوم، تمام رنک‌های ویژه تا پایان هفته با تخفیف ۳۰ درصدی در فروشگاه سایت عرضه شده‌اند.",
      "پیش از خرید، قوانین فروشگاه را مطالعه کنید. رنک‌ها به‌صورت خودکار روی حساب سرور شما فعال می‌شوند.",
    ],
    comments: [
      {
        id: "c1",
        authorId: "zahra",
        content: ["تخفیف خوبی است! رنک ویژه چه امکانات جدیدی دارد؟"],
        createdAt: "2026-12-15T12:10:00Z",
        replies: [
          {
            id: "r1",
            authorId: "admin",
            content: [
              "دسترسی به خانه اضافه، رنگ مخصوص در چت و اولویت ورود به سرور از مزایای آن است.",
            ],
            createdAt: "2026-12-15T13:00:00Z",
          },
        ],
      },
      {
        id: "c2",
        authorId: "newbie",
        content: ["خریدم و فعال شد، ممنون!"],
        createdAt: "2026-12-16T08:20:00Z",
      },
    ],
  },
  {
    slug: "clan-resource-trade",
    title: "تبادل منابع بین قبیله‌ها چطور انجام می‌شود؟",
    categoryId: "market",
    authorId: "newbie",
    createdAt: "2026-12-21T11:30:00Z",
    views: 264,
    content: [
      "قبیله ما مقدار زیادی سنگ و چوب اضافه دارد و دنبال آهن هستیم. روش امن برای معامله با قبیله‌های دیگر چیست؟ آیا باید از طریق بازار سرور انجام دهیم یا مستقیم با هم توافق کنیم؟",
    ],
    comments: [
      {
        id: "c1",
        authorId: "guide",
        content: [
          "بهتر است قرارداد را در همین بخش بنویسید تا همه ببینند و از بازار امن داخل سرور استفاده کنید. معامله مستقیم ریسک کلاهبرداری دارد.",
        ],
        createdAt: "2026-12-21T14:00:00Z",
        replies: [
          {
            id: "r1",
            authorId: "newbie",
            content: ["ممنون، حتماً همین کار را می‌کنم."],
            createdAt: "2026-12-21T15:20:00Z",
          },
        ],
      },
    ],
  },
];

export function getForumUser(id: string): ForumUser {
  const user = forumUsers.find((candidate) => candidate.username === id || candidate.id === id);
  if (!user) {
    throw new Error(`Forum user "${id}" not found`);
  }
  return user;
}

export function getForumCategory(id: string): ForumCategory {
  const category = forumCategories.find((candidate) => candidate.id === id);
  if (!category) {
    throw new Error(`Forum category "${id}" not found`);
  }
  return category;
}

export function getForumThread(slug: string): ForumThread | undefined {
  return forumThreads.find((thread) => thread.slug === slug);
}

export function getThreadReplies(thread: ForumThread): number {
  return thread.comments.reduce(
    (total, comment) => total + 1 + (comment.replies?.length ?? 0),
    0,
  );
}

export function getThreadLastActivity(thread: ForumThread): string {
  const dates = [
    thread.createdAt,
    ...thread.comments.flatMap((comment) => [
      comment.createdAt,
      ...(comment.replies?.map((reply) => reply.createdAt) ?? []),
    ]),
  ];

  return dates.sort().at(-1) ?? thread.createdAt;
}

export function getThreadLastPost(thread: ForumThread): {
  user: ForumUser;
  date: string;
} {
  let userId = thread.authorId;
  let date = thread.createdAt;

  for (const comment of thread.comments) {
    if (new Date(comment.createdAt).getTime() >= new Date(date).getTime()) {
      userId = comment.authorId;
      date = comment.createdAt;
    }

    for (const reply of comment.replies ?? []) {
      if (new Date(reply.createdAt).getTime() >= new Date(date).getTime()) {
        userId = reply.authorId;
        date = reply.createdAt;
      }
    }
  }

  return { user: getForumUser(userId), date };
}

export function getThreadsByCategory(categoryId: string): ForumThread[] {
  return forumThreads
    .filter((thread) => thread.categoryId === categoryId)
    .sort((a, b) => {
      if (Boolean(a.pinned) !== Boolean(b.pinned)) {
        return a.pinned ? -1 : 1;
      }
      return (
        new Date(getThreadLastActivity(b)).getTime() -
        new Date(getThreadLastActivity(a)).getTime()
      );
    });
}

export function getLatestThreads(limit = 5): ForumThread[] {
  return [...forumThreads]
    .sort(
      (a, b) =>
        new Date(getThreadLastActivity(b)).getTime() -
        new Date(getThreadLastActivity(a)).getTime(),
    )
    .slice(0, limit);
}
