import { initTRPC } from '@trpc/server'
import { accountVerificationRouter } from './account-verification'

const t = initTRPC.create()

export const appRouter = t.router({ accountVerification: accountVerificationRouter })
