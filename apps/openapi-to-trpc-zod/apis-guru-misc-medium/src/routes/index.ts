import { initTRPC } from '@trpc/server'
import { rootRouter } from './root'
import { articleRouter } from './article'
import { latestpostsRouter } from './latestposts'
import { listRouter } from './list'
import { publicationRouter } from './publication'
import { relatedTagsRouter } from './related-tags'
import { searchRouter } from './search'
import { topWriterRouter } from './top-writer'
import { topfeedsRouter } from './topfeeds'
import { userRouter } from './user'

const t = initTRPC.create()

export const appRouter = t.router({
  root: rootRouter,
  article: articleRouter,
  latestposts: latestpostsRouter,
  list: listRouter,
  publication: publicationRouter,
  relatedTags: relatedTagsRouter,
  search: searchRouter,
  topWriter: topWriterRouter,
  topfeeds: topfeedsRouter,
  user: userRouter,
})
