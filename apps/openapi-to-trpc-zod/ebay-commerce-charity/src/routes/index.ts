import { initTRPC } from '@trpc/server'
import { charityOrgRouter } from './charity-org'

const t = initTRPC.create()

export const appRouter = t.router({ charityOrg: charityOrgRouter })
