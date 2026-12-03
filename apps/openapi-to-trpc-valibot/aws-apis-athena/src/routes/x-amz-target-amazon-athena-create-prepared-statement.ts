import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreatePreparedStatementInputSchema,
  CreatePreparedStatementOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaCreatePreparedStatementRouter = t.router({
  postXAmzTargetAmazonAthenaCreatePreparedStatement: t.procedure
    .input(CreatePreparedStatementInputSchema)
    .output(CreatePreparedStatementOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
