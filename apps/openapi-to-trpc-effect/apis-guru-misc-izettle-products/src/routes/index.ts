import { initTRPC } from '@trpc/server'
import { organizationsRouter } from './organizations'
import { v1Router } from './v1'

const t = initTRPC.create()

export const appRouter = t.router({ organizations: organizationsRouter, v1: v1Router })
