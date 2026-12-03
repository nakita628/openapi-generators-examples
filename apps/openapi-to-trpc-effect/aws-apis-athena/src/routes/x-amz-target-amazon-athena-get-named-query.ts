import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetNamedQueryInputSchema, GetNamedQueryOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaGetNamedQueryRouter = t.router({
  postXAmzTargetAmazonAthenaGetNamedQuery: t.procedure
    .input(Schema.toStandardSchemaV1(GetNamedQueryInputSchema))
    .output(Schema.toStandardSchemaV1(GetNamedQueryOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
