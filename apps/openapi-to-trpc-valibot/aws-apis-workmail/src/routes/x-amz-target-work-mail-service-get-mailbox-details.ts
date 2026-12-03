import { initTRPC, TRPCError } from '@trpc/server'
import { GetMailboxDetailsRequestSchema, GetMailboxDetailsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceGetMailboxDetailsRouter = t.router({
  postXAmzTargetWorkMailServiceGetMailboxDetails: t.procedure
    .input(GetMailboxDetailsRequestSchema)
    .output(GetMailboxDetailsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
