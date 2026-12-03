import { initTRPC, TRPCError } from '@trpc/server'
import { CreateModerationRequestSchema, CreateModerationResponseSchema } from '../components'

const t = initTRPC.create()

export const moderationsRouter = t.router({
  postModerations: t.procedure
    .input(CreateModerationRequestSchema)
    .output(CreateModerationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
