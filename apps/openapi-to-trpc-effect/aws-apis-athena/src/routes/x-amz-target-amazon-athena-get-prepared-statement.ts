import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetPreparedStatementInputSchema, GetPreparedStatementOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaGetPreparedStatementRouter = t.router({
  postXAmzTargetAmazonAthenaGetPreparedStatement: t.procedure
    .input(Schema.toStandardSchemaV1(GetPreparedStatementInputSchema))
    .output(Schema.toStandardSchemaV1(GetPreparedStatementOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
