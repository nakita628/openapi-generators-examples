import { initTRPC } from '@trpc/server'
import { policiesRouter } from './policies'
import { tagsRouter } from './tags'

const t = initTRPC.create()

export const appRouter = t.router({ policies: policiesRouter, tags: tagsRouter })
