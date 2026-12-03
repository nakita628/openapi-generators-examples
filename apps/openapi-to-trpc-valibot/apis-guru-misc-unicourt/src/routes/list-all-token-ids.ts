import { initTRPC, TRPCError } from '@trpc/server'
import { AccessTokenIdListResponseSchema, AccessTokenRequestSchema } from '../components'

const t = initTRPC.create()

export const listAllTokenIdsRouter = t.router({
  putListAllTokenIds: t.procedure
    .input(AccessTokenRequestSchema)
    .output(AccessTokenIdListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
