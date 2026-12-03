import { initTRPC } from '@trpc/server'
import { reportsRouter } from './reports'
import { userprofilesRouter } from './userprofiles'

const t = initTRPC.create()

export const appRouter = t.router({ reports: reportsRouter, userprofiles: userprofilesRouter })
