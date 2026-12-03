import { initTRPC, TRPCError } from '@trpc/server'
import { ModifyRequestSchema, ModifyResponseSchema } from '../components'

const t = initTRPC.create()

export const confirmThirdPartyRouter = t.router({
  postConfirmThirdParty: t.procedure
    .input(ModifyRequestSchema)
    .output(ModifyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
