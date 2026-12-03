import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateNamedQueryInputSchema, UpdateNamedQueryOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaUpdateNamedQueryRouter = t.router({
  postXAmzTargetAmazonAthenaUpdateNamedQuery: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateNamedQueryInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateNamedQueryOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
