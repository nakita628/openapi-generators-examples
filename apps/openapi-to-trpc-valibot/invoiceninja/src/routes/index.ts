import { initTRPC } from '@trpc/server'
import { apiRouter } from './api'
import { webcronRouter } from './webcron'

const t = initTRPC.create()

export const appRouter = t.router({ api: apiRouter, webcron: webcronRouter })
