import { initTRPC } from '@trpc/server'
import { lawsRouter } from './laws'
import { lawRevisionsRouter } from './law-revisions'
import { lawDataRouter } from './law-data'
import { attachmentRouter } from './attachment'
import { keywordRouter } from './keyword'
import { lawFileRouter } from './law-file'

const t = initTRPC.create()

export const appRouter = t.router({
  laws: lawsRouter,
  lawRevisions: lawRevisionsRouter,
  lawData: lawDataRouter,
  attachment: attachmentRouter,
  keyword: keywordRouter,
  lawFile: lawFileRouter,
})
