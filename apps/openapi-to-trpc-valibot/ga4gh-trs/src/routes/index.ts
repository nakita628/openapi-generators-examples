import { initTRPC } from '@trpc/server'
import { serviceInfoRouter } from './service-info'
import { toolsRouter } from './tools'
import { toolClassesRouter } from './tool-classes'

const t = initTRPC.create()

export const appRouter = t.router({
  serviceInfo: serviceInfoRouter,
  tools: toolsRouter,
  toolClasses: toolClassesRouter,
})
