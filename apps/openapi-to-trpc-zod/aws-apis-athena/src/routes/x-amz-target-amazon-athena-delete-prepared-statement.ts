import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeletePreparedStatementInputSchema,
  DeletePreparedStatementOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaDeletePreparedStatementRouter = t.router({
  postXAmzTargetAmazonAthenaDeletePreparedStatement: t.procedure
    .input(DeletePreparedStatementInputSchema)
    .output(DeletePreparedStatementOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
