import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeletePreparedStatementInputSchema,
  DeletePreparedStatementOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaDeletePreparedStatementRouter = t.router({
  postXAmzTargetAmazonAthenaDeletePreparedStatement: t.procedure
    .input(Schema.toStandardSchemaV1(DeletePreparedStatementInputSchema))
    .output(Schema.toStandardSchemaV1(DeletePreparedStatementOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
