import { initTRPC } from '@trpc/server'
import { checkCodeRouter } from './check-code'
import { sendCodeRouter } from './send-code'

const t = initTRPC.create()

export const appRouter = t.router({ checkCode: checkCodeRouter, sendCode: sendCodeRouter })
