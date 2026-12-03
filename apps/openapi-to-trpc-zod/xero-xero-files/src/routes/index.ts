import { initTRPC } from '@trpc/server'
import { FilesRouter } from './files'
import { AssociationsRouter } from './associations'
import { FoldersRouter } from './folders'
import { InboxRouter } from './inbox'

const t = initTRPC.create()

export const appRouter = t.router({
  Files: FilesRouter,
  Associations: AssociationsRouter,
  Folders: FoldersRouter,
  Inbox: InboxRouter,
})
