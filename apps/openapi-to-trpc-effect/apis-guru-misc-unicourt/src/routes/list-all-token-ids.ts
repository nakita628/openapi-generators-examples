import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AccessTokenIdListResponseSchema, AccessTokenRequestSchema } from '../components'

const t = initTRPC.create()

export const listAllTokenIdsRouter = t.router({
  putListAllTokenIds: t.procedure
    .input(Schema.toStandardSchemaV1(AccessTokenRequestSchema))
    .output(Schema.toStandardSchemaV1(AccessTokenIdListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
