import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OkSchema } from '../components'

const t = initTRPC.create()

export const inboxRouter = t.router({
  postInboxUsername: t.procedure
    .input(z.object({ username: z.string().meta({ examples: ['someplayer'] }) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
