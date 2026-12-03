import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SuccessStatusSchema } from '../components'

const t = initTRPC.create()

export const configRouter = t.router({
  postConfig: t.procedure
    .input(
      z
        .object({ 'log-slow-requests-time-ms': z.int() })
        .meta({ examples: ['{"log-slow-requests-time-ms": 2000}\n'] }),
    )
    .output(SuccessStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
