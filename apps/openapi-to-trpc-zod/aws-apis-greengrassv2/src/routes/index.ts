import { initTRPC } from '@trpc/server'
import { greengrassRouter } from './greengrass'
import { tagsRouter } from './tags'

const t = initTRPC.create()

export const appRouter = t.router({ greengrass: greengrassRouter, tags: tagsRouter })
