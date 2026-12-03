import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SuccessStatusSchema } from '../components'

const t = initTRPC.create()

export const configRouter = t.router({
  postConfig: t.procedure
    .input(
      v.pipe(
        v.object({ 'log-slow-requests-time-ms': v.pipe(v.number(), v.integer()) }),
        v.metadata({ examples: ['{"log-slow-requests-time-ms": 2000}\n'] }),
      ),
    )
    .output(SuccessStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
