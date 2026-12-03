import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreatePreparedStatementInputSchema,
  CreatePreparedStatementOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaCreatePreparedStatementRouter = t.router({
  postXAmzTargetAmazonAthenaCreatePreparedStatement: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePreparedStatementInputSchema))
    .output(Schema.toStandardSchemaV1(CreatePreparedStatementOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
