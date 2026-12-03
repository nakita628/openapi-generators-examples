import { initTRPC } from '@trpc/server'
import { environmentRouter } from './environment'
import { tagsRouter } from './tags'

const t = initTRPC.create()

export const appRouter = t.router({ environment: environmentRouter, tags: tagsRouter })
