import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetDatabaseInputSchema, GetDatabaseOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaGetDatabaseRouter = t.router({
  postXAmzTargetAmazonAthenaGetDatabase: t.procedure
    .input(Schema.toStandardSchemaV1(GetDatabaseInputSchema))
    .output(Schema.toStandardSchemaV1(GetDatabaseOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
