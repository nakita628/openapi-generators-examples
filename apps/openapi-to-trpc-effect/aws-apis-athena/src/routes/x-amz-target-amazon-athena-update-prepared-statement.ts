import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdatePreparedStatementInputSchema,
  UpdatePreparedStatementOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaUpdatePreparedStatementRouter = t.router({
  postXAmzTargetAmazonAthenaUpdatePreparedStatement: t.procedure
    .input(Schema.toStandardSchemaV1(UpdatePreparedStatementInputSchema))
    .output(Schema.toStandardSchemaV1(UpdatePreparedStatementOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
