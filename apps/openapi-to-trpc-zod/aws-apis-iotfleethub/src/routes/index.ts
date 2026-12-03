import { initTRPC } from '@trpc/server'
import { applicationsRouter } from './applications'
import { tagsRouter } from './tags'

const t = initTRPC.create()

export const appRouter = t.router({ applications: applicationsRouter, tags: tagsRouter })
