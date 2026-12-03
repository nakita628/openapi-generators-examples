import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteNamedQueryInputSchema, DeleteNamedQueryOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaDeleteNamedQueryRouter = t.router({
  postXAmzTargetAmazonAthenaDeleteNamedQuery: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteNamedQueryInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteNamedQueryOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
