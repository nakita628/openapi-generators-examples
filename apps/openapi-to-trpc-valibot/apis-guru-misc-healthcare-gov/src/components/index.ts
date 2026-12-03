import * as v from 'valibot'

export const ArticlesListSchema = v.partial(
  v.object({
    articles: v.array(
      v.partial(
        v.object({
          bite: v.string(),
          categories: v.array(v.array(v.string())),
          content: v.string(),
          date: v.string(),
          excerpt: v.string(),
          featured: v.boolean(),
          id: v.string(),
          lang: v.string(),
          layout: v.string(),
          'meta-description': v.string(),
          'meta-title': v.string(),
          path: v.string(),
          published: v.boolean(),
          related: v.array(v.array(v.string())),
          'seo-keywords': v.string(),
          sort: v.number(),
          tags: v.array(v.array(v.any())),
          title: v.string(),
          'title-short': v.string(),
          topics: v.array(v.array(v.string())),
          url: v.string(),
        }),
      ),
    ),
  }),
)

export type ArticlesListSchema = v.InferOutput<typeof ArticlesListSchema>

export const BlogListSchema = v.partial(
  v.object({
    blog: v.array(
      v.array(
        v.partial(
          v.object({
            categories: v.array(v.array(v.string())),
            content: v.string(),
            date: v.string(),
            lang: v.string(),
            layout: v.string(),
            'meta-description': v.string(),
            'meta-title': v.string(),
            published: v.boolean(),
            'seo-keywords': v.string(),
            sort: v.number(),
            tags: v.array(v.array(v.any())),
            title: v.string(),
            topics: v.array(v.array(v.string())),
            url: v.string(),
          }),
        ),
      ),
    ),
  }),
)

export type BlogListSchema = v.InferOutput<typeof BlogListSchema>

export const BlogPageSchema = v.partial(
  v.object({
    categories: v.array(v.array(v.string())),
    content: v.string(),
    date: v.string(),
    excerpt: v.string(),
    id: v.string(),
    lang: v.string(),
    layout: v.string(),
    'meta-description': v.string(),
    'meta-title': v.string(),
    path: v.string(),
    published: v.boolean(),
    'seo-keywords': v.string(),
    sort: v.number(),
    tags: v.array(v.array(v.any())),
    title: v.string(),
    topics: v.array(v.array(v.string())),
    url: v.string(),
  }),
)

export type BlogPageSchema = v.InferOutput<typeof BlogPageSchema>

export const GlossaryListSchema = v.partial(
  v.object({
    glossary: v.array(
      v.partial(
        v.object({
          categories: v.array(v.string()),
          content: v.string(),
          date: v.string(),
          excerpt: v.string(),
          id: v.string(),
          lang: v.string(),
          layout: v.string(),
          path: v.string(),
          published: v.boolean(),
          sort: v.number(),
          tags: v.array(v.string()),
          title: v.string(),
          url: v.string(),
        }),
      ),
    ),
  }),
)

export type GlossaryListSchema = v.InferOutput<typeof GlossaryListSchema>

export const GlossaryPageSchema = v.partial(
  v.object({
    categories: v.array(v.string()),
    content: v.string(),
    date: v.string(),
    excerpt: v.string(),
    id: v.string(),
    lang: v.string(),
    layout: v.string(),
    path: v.string(),
    published: v.boolean(),
    sort: v.number(),
    tags: v.array(v.string()),
    title: v.string(),
    url: v.string(),
  }),
)

export type GlossaryPageSchema = v.InferOutput<typeof GlossaryPageSchema>

export const PageSchema = v.partial(
  v.object({
    categories: v.array(v.array(v.any())),
    content: v.string(),
    date: v.string(),
    excerpt: v.string(),
    experience: v.string(),
    id: v.string(),
    lang: v.string(),
    layout: v.string(),
    path: v.string(),
    published: v.boolean(),
    sort: v.number(),
    tags: v.array(v.array(v.any())),
    title: v.string(),
    url: v.string(),
  }),
)

export type PageSchema = v.InferOutput<typeof PageSchema>

export const QuestionPageSchema = v.partial(
  v.object({
    categories: v.array(v.string()),
    content: v.string(),
    date: v.string(),
    excerpt: v.string(),
    id: v.string(),
    lang: v.string(),
    path: v.string(),
    published: v.boolean(),
    sort: v.number(),
    tags: v.array(v.string()),
    title: v.string(),
    url: v.string(),
  }),
)

export type QuestionPageSchema = v.InferOutput<typeof QuestionPageSchema>

export const QuestionsListSchema = v.partial(
  v.object({
    questions: v.array(
      v.partial(
        v.object({
          categories: v.array(v.string()),
          content: v.string(),
          date: v.string(),
          excerpt: v.string(),
          id: v.string(),
          lang: v.string(),
          path: v.string(),
          published: v.boolean(),
          sort: v.number(),
          tags: v.array(v.string()),
          title: v.string(),
          url: v.string(),
        }),
      ),
    ),
  }),
)

export type QuestionsListSchema = v.InferOutput<typeof QuestionsListSchema>

export const StatePageSchema = v.partial(
  v.object({
    categories: v.array(v.array(v.any())),
    content: v.string(),
    date: v.string(),
    excerpt: v.string(),
    id: v.string(),
    lang: v.string(),
    path: v.string(),
    sort: v.number(),
    stateurl: v.string(),
    tags: v.array(v.array(v.string())),
    title: v.string(),
    url: v.string(),
  }),
)

export type StatePageSchema = v.InferOutput<typeof StatePageSchema>

export const StatesListSchema = v.partial(
  v.object({
    states: v.array(
      v.array(
        v.partial(
          v.object({
            categories: v.array(v.array(v.any())),
            content: v.string(),
            date: v.string(),
            excerpt: v.string(),
            id: v.string(),
            lang: v.string(),
            path: v.string(),
            sort: v.number(),
            stateurl: v.string(),
            tags: v.array(v.array(v.string())),
            title: v.string(),
            url: v.string(),
          }),
        ),
      ),
    ),
  }),
)

export type StatesListSchema = v.InferOutput<typeof StatesListSchema>

export const TopicsListSchema = v.partial(
  v.object({
    topics: v.array(
      v.partial(
        v.object({
          articleorder: v.array(v.array(v.string())),
          categories: v.array(v.array(v.any())),
          content: v.string(),
          date: v.string(),
          excerpt: v.string(),
          id: v.string(),
          lang: v.string(),
          layout: v.string(),
          'meta-description': v.string(),
          'meta-title': v.string(),
          order: v.number(),
          path: v.string(),
          published: v.boolean(),
          sort: v.number(),
          tags: v.array(v.array(v.string())),
          title: v.string(),
          url: v.string(),
        }),
      ),
    ),
  }),
)

export type TopicsListSchema = v.InferOutput<typeof TopicsListSchema>
