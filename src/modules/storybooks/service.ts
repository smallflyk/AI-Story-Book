import { and, desc, eq, isNull } from 'drizzle-orm';

import { db } from '@/core/db';
import { post } from '@/config/db/schema';
import { getUuid } from '@/lib/hash';

const STORYBOOK_TYPE = 'storybook';

export type StoryPage = {
  page: number;
  text: string;
  illustrationPrompt: string;
};

export type StorybookContent = {
  version: 1;
  ageRange: string;
  style: string;
  theme: string;
  moral: string;
  pages: StoryPage[];
};

export type StorybookItem = {
  id: string;
  title: string;
  description: string;
  status: string;
  createdAt: Date;
  content: StorybookContent;
};

const styleNotes: Record<string, string> = {
  watercolor: 'soft watercolor, visible paper texture, gentle pastel washes',
  'paper-cut': 'layered paper-cut collage, rounded shapes, tactile shadows',
  cartoon: 'warm modern cartoon, expressive faces, bright friendly colors',
  bedtime: 'dreamy bedtime illustration, moonlit indigo and warm golden glow',
};

function createStory(params: {
  idea: string;
  childName?: string;
  ageRange: string;
  style: string;
  language: string;
}): { title: string; description: string; content: StorybookContent } {
  const isZh = params.language === 'zh';
  const hero = params.childName?.trim() || (isZh ? '小星' : 'Milo');
  const idea = params.idea.trim();
  const art = styleNotes[params.style] || styleNotes.watercolor;
  const title = isZh
    ? `${hero}与会发光的故事`
    : `${hero} and the Story That Glowed`;
  const moral = isZh
    ? '勇气不是不害怕，而是带着善意向前走。'
    : 'Courage means moving forward with kindness, even when you feel small.';
  const texts = isZh
    ? [
        `在一个风会唱歌的清晨，${hero}发现了一张写着“${idea}”的神秘地图。地图的边缘闪着星光。`,
        `${hero}沿着地图来到低语森林，遇见一只找不到家的小狐狸。虽然前路陌生，${hero}还是决定陪它一起走。`,
        `河水挡住了去路。${hero}认真听风的歌，发现漂在水面的叶子会随着节拍排成一座桥。`,
        `桥的另一边，狐狸的家人正焦急等待。大家围着${hero}跳起感谢舞，整片森林亮起温柔的光。`,
        `回家的路上，地图变成一本空白绘本。${hero}明白了：每一次善意的选择，都会写成新的故事。`,
      ]
    : [
        `One singing-wind morning, ${hero} found a mysterious map marked “${idea}.” Starlight shimmered around its edges.`,
        `${hero} followed it into Whispering Wood and met a little fox who could not find home. The path was unfamiliar, but ${hero} chose to help.`,
        `A silver river blocked the way. Listening closely to the wind, ${hero} noticed the floating leaves arranging themselves into a bridge.`,
        `On the far bank, the fox's family was waiting. They danced around ${hero}, and the whole forest glowed with a soft, grateful light.`,
        `On the way home, the map became a blank picture book. ${hero} understood: every kind choice begins a brand-new story.`,
      ];

  return {
    title,
    description: isZh
      ? `一个关于“${idea}”的温暖成长故事`
      : `A warm growing-up story inspired by “${idea}”`,
    content: {
      version: 1,
      ageRange: params.ageRange,
      style: params.style,
      theme: idea,
      moral,
      pages: texts.map((text, index) => ({
        page: index + 1,
        text,
        illustrationPrompt: `${art}, children's picture book spread, ${hero}, scene ${index + 1}: ${text}, consistent character design, no text`,
      })),
    },
  };
}

export async function create(params: {
  userId: string;
  idea: string;
  childName?: string;
  ageRange: string;
  style: string;
  language: string;
}) {
  const generated = createStory(params);
  const id = getUuid();
  const [result] = await db()
    .insert(post)
    .values({
      id,
      userId: params.userId,
      slug: `storybook-${id}`,
      type: STORYBOOK_TYPE,
      title: generated.title,
      description: generated.description,
      content: JSON.stringify(generated.content),
      categories: params.style,
      status: 'draft',
    })
    .returning();
  return toItem(result);
}

export async function list(userId: string): Promise<StorybookItem[]> {
  const rows = await db()
    .select()
    .from(post)
    .where(
      and(
        eq(post.userId, userId),
        eq(post.type, STORYBOOK_TYPE),
        isNull(post.deletedAt)
      )
    )
    .orderBy(desc(post.createdAt));
  return rows.map(toItem);
}

function toItem(row: typeof post.$inferSelect): StorybookItem {
  return {
    id: row.id,
    title: row.title || '',
    description: row.description || '',
    status: row.status,
    createdAt: row.createdAt,
    content: JSON.parse(row.content || '{}') as StorybookContent,
  };
}
