import { initTRPC } from '@trpc/server'
import { bookmarksRouter } from './bookmarks'
import { listsRouter } from './lists'
import { tagsRouter } from './tags'
import { highlightsRouter } from './highlights'
import { usersRouter } from './users'
import { assetsRouter } from './assets'
import { adminRouter } from './admin'
import { backupsRouter } from './backups'
import { feedsRouter } from './feeds'

const t = initTRPC.create()

export const appRouter = t.router({
  bookmarks: bookmarksRouter,
  lists: listsRouter,
  tags: tagsRouter,
  highlights: highlightsRouter,
  users: usersRouter,
  assets: assetsRouter,
  admin: adminRouter,
  backups: backupsRouter,
  feeds: feedsRouter,
})
