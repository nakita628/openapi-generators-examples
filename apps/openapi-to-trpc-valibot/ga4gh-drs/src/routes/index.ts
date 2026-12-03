import { initTRPC } from '@trpc/server'
import { serviceInfoRouter } from './service-info'
import { objectsRouter } from './objects'

const t = initTRPC.create()

export const appRouter = t.router({ serviceInfo: serviceInfoRouter, objects: objectsRouter })
