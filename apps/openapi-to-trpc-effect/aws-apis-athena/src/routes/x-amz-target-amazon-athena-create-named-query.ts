import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateNamedQueryInputSchema, CreateNamedQueryOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaCreateNamedQueryRouter = t.router({
  postXAmzTargetAmazonAthenaCreateNamedQuery: t.procedure
    .input(Schema.toStandardSchemaV1(CreateNamedQueryInputSchema))
    .output(Schema.toStandardSchemaV1(CreateNamedQueryOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
