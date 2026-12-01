import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CallbackRequestSchema } from '../components'

const t = initTRPC.create()

export const callbackRouter = t.router({
  postCallback: t.procedure
    .input(CallbackRequestSchema)
    .output(z.string().meta({ description: 'dummy response', examples: ['OK'] }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
