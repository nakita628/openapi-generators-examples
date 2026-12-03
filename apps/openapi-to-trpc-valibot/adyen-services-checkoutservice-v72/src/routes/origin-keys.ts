import { initTRPC, TRPCError } from '@trpc/server'
import { UtilityRequestSchema, UtilityResponseSchema } from '../components'

const t = initTRPC.create()

export const originKeysRouter = t.router({
  postOriginKeys: t.procedure
    .input(UtilityRequestSchema)
    .output(UtilityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
