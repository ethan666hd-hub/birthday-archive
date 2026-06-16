export type SiteMeta = {
     siteTitle: string;
     subtitle: string;
     birthdayDate: string;
     personName: string;
     ageText: string;
     finalTitle: string;
};

export type TimelineItem = {
     id: string;
     date: string;
     title: string;
     description: string;
     type: "world" | "memory" | "birthday";
     image?: string;
};

export type PhotoFrame = {
     id: string;
     src: string;
     alt: string;
     label: string;
     category: "cover" | "featured" | "timeline" | "archive" | "hidden";
     caption: string;
     priority: "S" | "A" | "B" | "C";
     orientation?: "portrait" | "landscape" | "square";
     objectPosition?: string;
     aspectClass?: string;
};

export type PersonalityKeyword = {
     id: string;
     label: string;
     title: string;
     description: string;
};

export type ArchiveSection = {
     id: string;
     eyebrow: string;
     title: string;
     description: string;
};

export const siteMeta: SiteMeta = {
     siteTitle: "时间在这里停了一下",
     subtitle: "给你的一份小小生日档案",
     birthdayDate: "06 / 18",
     personName: "曾子怡",
     ageText: "20岁生日快乐",
     finalTitle: "HAPPY BIRTHDAY",
};

export const openingLines = [
     "时间一直往前走。",
     "很多日子会消失。",
     "但今天，想被认真留下。",
];

export const timelineItems: TimelineItem[] = [
     {
          id: "timeline-first-frame",
          date: "01",
          title: "第一帧",
          description: "有些片刻，一开始只是普通日子。",
          type: "memory",
          image: "/images/archive/optimized/frame-02.webp",
     },
     {
          id: "timeline-quiet-light",
          date: "02",
          title: "一种安静的光",
          description: "有些人不用很用力，也会让画面亮一点。",
          type: "memory",
          image: "/images/archive/optimized/frame-05.webp",
     },
     {
          id: "timeline-moments-stayed",
          date: "03",
          title: "被留下的瞬间",
          description: "不是所有瞬间都需要解释，有些只适合被认真保存。",
          type: "memory",
          image: "/images/archive/optimized/frame-12.webp",
     },
     {
          id: "timeline-archive-begins",
          date: "04",
          title: "档案的开始",
          description: "所以我把一些关于你的片刻，轻轻放在这里。",
          type: "memory",
          image: "/images/archive/timeline-04.png",
     },
     {
          id: "timeline-her-day",
          date: "06 / 18",
          title: "她的这一天",
          description: "今天，时间稍微停了一下。生日快乐。",
          type: "birthday",
          image: "/images/archive/optimized/frame-01.webp",
     },
];

export const photoFrames: PhotoFrame[] = [
     {
          id: "frame-01",
          src: "/images/archive/optimized/frame-01.webp",
          alt: "Archive frame 01",
          label: "第01帧",
          category: "cover",
          caption: "这一天的第一帧，先把花和她一起留下。",
          priority: "S",
          orientation: "portrait",
          objectPosition: "center center",
          aspectClass: "aspect-[2/3]",
     },
     {
          id: "frame-02",
          src: "/images/archive/optimized/frame-02.webp",
          alt: "Archive frame 02",
          label: "第02帧",
          category: "featured",
          caption: "像是刚好被时间看见的一瞬间。",
          priority: "A",
          orientation: "portrait",
          objectPosition: "center center",
          aspectClass: "aspect-[2/3]",
     },
     {
          id: "frame-03",
          src: "/images/archive/optimized/frame-03.webp",
          alt: "Archive frame 03",
          label: "第03帧",
          category: "featured",
          caption: "普通的一天，也会因为她变得具体。",
          priority: "A",
          orientation: "landscape",
          objectPosition: "center center",
          aspectClass: "aspect-[4/3]",
     },
     {
          id: "frame-04",
          src: "/images/archive/optimized/frame-04.webp",
          alt: "Archive frame 04",
          label: "第04帧",
          category: "featured",
          caption: "有些画面不用解释，安静地好看就够了。",
          priority: "A",
          orientation: "portrait",
          objectPosition: "center center",
          aspectClass: "aspect-[3/4]",
     },
     {
          id: "frame-05",
          src: "/images/archive/optimized/frame-05.webp",
          alt: "Archive frame 05",
          label: "第05帧",
          category: "featured",
          caption: "光线停下来，她也刚好在里面。",
          priority: "A",
          orientation: "portrait",
          objectPosition: "center center",
          aspectClass: "aspect-[9/16]",
     },
     {
          id: "frame-06",
          src: "/images/archive/optimized/frame-06.webp",
          alt: "Archive frame 06",
          label: "第06帧",
          category: "featured",
          caption: "同一个地点，也可以有另一种漂亮。",
          priority: "A",
          orientation: "portrait",
          objectPosition: "center center",
          aspectClass: "aspect-[9/16]",
     },
     {
          id: "frame-07",
          src: "/images/archive/optimized/frame-07.webp",
          alt: "Archive frame 07",
          label: "第07帧",
          category: "featured",
          caption: "夜色里的一小格，刚好够亮。",
          priority: "A",
          orientation: "portrait",
          objectPosition: "center center",
          aspectClass: "aspect-[9/16]",
     },
     {
          id: "frame-08",
          src: "/images/archive/optimized/frame-08.webp",
          alt: "Archive frame 08",
          label: "第08帧",
          category: "archive",
          caption: "可爱不是摆出来的，是她本来就有。",
          priority: "B",
          orientation: "portrait",
          objectPosition: "center center",
          aspectClass: "aspect-[3/4]",
     },
     {
          id: "frame-09",
          src: "/images/archive/optimized/frame-09.webp",
          alt: "Archive frame 09",
          label: "第09帧",
          category: "archive",
          caption: "这一帧很轻，但会留下来。",
          priority: "B",
          orientation: "portrait",
          objectPosition: "center center",
          aspectClass: "aspect-[3/4]",
     },
     {
          id: "frame-10",
          src: "/images/archive/optimized/frame-10.webp",
          alt: "Archive frame 10",
          label: "第10帧",
          category: "archive",
          caption: "像冬天里突然出现的一点柔软。",
          priority: "B",
          orientation: "portrait",
          objectPosition: "center center",
          aspectClass: "aspect-[3/4]",
     },
     {
          id: "frame-11",
          src: "/images/archive/optimized/frame-11.webp",
          alt: "Archive frame 11",
          label: "第11帧",
          category: "archive",
          caption: "不用看镜头，也还是很有她自己的感觉。",
          priority: "B",
          orientation: "portrait",
          objectPosition: "center center",
          aspectClass: "aspect-[3/4]",
     },
     {
          id: "frame-12",
          src: "/images/archive/optimized/frame-12.webp",
          alt: "Archive frame 12",
          label: "第12帧",
          category: "archive",
          caption: "这是某人自己评价的，这一帧老美了。",
          priority: "B",
          orientation: "portrait",
          objectPosition: "center center",
          aspectClass: "aspect-[9/16]",
     },
     {
          id: "frame-13",
          src: "/images/archive/optimized/frame-13.webp",
          alt: "Archive frame 13",
          label: "第13帧",
          category: "archive",
          caption: "安静坐着的时候，也像一页人物杂志。",
          priority: "B",
          orientation: "portrait",
          objectPosition: "center center",
          aspectClass: "aspect-[3/4]",
     },
     {
          id: "frame-14",
          src: "/images/archive/optimized/frame-14.webp",
          alt: "Archive frame 14",
          label: "第14帧",
          category: "archive",
          caption: "风景很大，但她还是画面里的重点。",
          priority: "B",
          orientation: "landscape",
          objectPosition: "center center",
          aspectClass: "aspect-[3/2]",
     },
     {
          id: "frame-15",
          src: "/images/archive/optimized/frame-15.webp",
          alt: "Archive frame 15",
          label: "第15帧",
          category: "archive",
          caption: "生日这件事，也可以被轻轻地记录。",
          priority: "B",
          orientation: "portrait",
          objectPosition: "center center",
          aspectClass: "aspect-[3/4]",
     },
     {
          id: "frame-16",
          src: "/images/archive/optimized/frame-16.webp",
          alt: "Archive frame 16",
          label: "第16帧",
          category: "hidden",
          caption: "像两次快门之间，偷偷留下的小片段。",
          priority: "C",
          orientation: "landscape",
          objectPosition: "center center",
          aspectClass: "aspect-[3/2]",
     },
     {
          id: "frame-17",
          src: "/images/archive/optimized/frame-17.webp",
          alt: "Archive frame 17",
          label: "第17帧",
          category: "hidden",
          caption: "喵喵喵喵.......",
          priority: "C",
          orientation: "portrait",
          objectPosition: "center center",
          aspectClass: "aspect-[3/4]",
     },
     {
          id: "frame-18",
          src: "/images/archive/optimized/frame-18.webp",
          alt: "Archive frame 18",
          label: "第18帧",
          category: "hidden",
          caption: "最后一帧，留给这一天慢慢收尾。",
          priority: "C",
          orientation: "portrait",
          objectPosition: "center center",
          aspectClass: "aspect-[3/4]",
     },
];

export const personalityKeywords: PersonalityKeyword[] = [
     {
          id: "bright",
          label: "Bright",
          title: "明亮",
          description: "不是很用力的发光，而是自然地让人注意到。",
     },
     {
          id: "quiet",
          label: "Quiet",
          title: "安静",
          description: "有些存在感，不需要很大声。",
     },
     {
          id: "soft",
          label: "Soft",
          title: "柔和",
          description: "温柔，但不是模糊。",
     },
     {
          id: "alive",
          label: "Alive",
          title: "生命力",
          description: "像一个人认真生活时，自然长出来的光。",
     },
     {
          id: "unscripted",
          label: "Unscripted",
          title: "不经意",
          description: "最好的瞬间，常常不是设计出来的。",
     },
     {
          id: "her-day",
          label: "Her Day",
          title: "她的这一天",
          description: "今天所有的祝福，都应该轻轻落到你这里。",
     },
];

export const birthdayLetter =
     "今天不想把祝福说得太热闹。本来想写得很正经，但一想到你平时那个抽象劲儿，又觉得太正经好像不太适合你。\n\n只是觉得，一个人来到这个世界，又一路长成现在的样子，本身就是一件很值得被认真记录的事。生日当然可以很热闹，但我更想把它放得浪漫一点，像把一张照片夹进书里，过很久再翻到，还是会觉得这一天有它自己的光。\n\n所以我做了这个小网站，把一些关于你的瞬间放在这里。它不是什么隆重的作品，也不想把话说得太满，只是认真地把这些照片、这些片刻、还有这一天整理好。希望你打开的时候，会觉得它是轻的、真诚的，也确实是为你做的。\n\n新的一岁，希望你继续漂亮、自由、明亮，也继续做那个很有自己感觉的人。希望你有很多顺心的日子，也有足够的底气面对不顺心的时候。希望你被好好对待，也一直保留自己的节奏。\n\n生日快乐。\n\n愿你新的一岁，继续明亮、自由、坚定地成为你自己。剩下的话，就先交给时间。";

export const archiveSections: ArchiveSection[] = [
     {
          id: "entrance",
          eyebrow: "01 / ENTRANCE",
          title: "时间在这里停了一下",
          description: "一份轻轻打开的生日影像档案。",
     },
     {
          id: "timeline",
          eyebrow: "02 / TIMELINE",
          title: "时间慢慢走到今天",
          description: "几段片刻，最后落到 06 / 18。",
     },
     {
          id: "the-day",
          eyebrow: "03 / The Day",
          title: "她的这一天",
          description: "这份档案最后停住的地方。",
     },
     {
          id: "frames",
          eyebrow: "04 / 18 FRAMES",
          title: "被留下的瞬间",
          description: "十八张照片，慢慢放好。",
     },
     {
          id: "pieces",
          eyebrow: "05 / PIECES",
          title: "她的一些切片",
          description: "几个关于她的关键词。",
     },
     {
          id: "note",
          eyebrow: "06 / NOTE",
          title: "在今天结束之前",
          description: "几句认真放下的话。",
     },
     {
          id: "final",
          eyebrow: "07 / FINAL",
          title: "生日快乐",
          description: "日期、名字和祝福。",
     },
];
