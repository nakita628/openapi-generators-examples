import { initTRPC } from '@trpc/server'
import { workbooksRouter } from './workbooks'
import { screendataRouter } from './screendata'
import { tagsRouter } from './tags'

const t = initTRPC.create()

export const appRouter = t.router({
  workbooks: workbooksRouter,
  screendata: screendataRouter,
  tags: tagsRouter,
})
