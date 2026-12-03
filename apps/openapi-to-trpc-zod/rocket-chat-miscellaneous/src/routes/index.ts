import { initTRPC } from '@trpc/server'
import { apiRouter } from './api'
import { avatarRouter } from './avatar'

const t = initTRPC.create()

export const appRouter = t.router({ api: apiRouter, avatar: avatarRouter })
