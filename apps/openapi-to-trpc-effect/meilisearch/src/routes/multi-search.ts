import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FederatedSearchResultSchema, FederatedSearchSchema } from '../components'

const t = initTRPC.create()

export const multiSearchRouter = t.router({
  postMultiSearch: t.procedure
    .input(Schema.toStandardSchemaV1(FederatedSearchSchema))
    .output(Schema.toStandardSchemaV1(FederatedSearchResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
