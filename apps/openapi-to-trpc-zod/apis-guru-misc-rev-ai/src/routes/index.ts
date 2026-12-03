import { initTRPC } from '@trpc/server'
import { accountRouter } from './account'
import { jobsRouter } from './jobs'

const t = initTRPC.create()

export const appRouter = t.router({ account: accountRouter, jobs: jobsRouter })
