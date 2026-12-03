import { initTRPC } from '@trpc/server'
import { gwRouter } from './gw'
import { oauth2Router } from './oauth2'
import { v1Router } from './v1'

const t = initTRPC.create()

export const appRouter = t.router({ gw: gwRouter, oauth2: oauth2Router, v1: v1Router })
