import { initTRPC, TRPCError } from '@trpc/server'
import { GetRecordsInputSchema, GetRecordsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDBStreams20120810GetRecordsRouter = t.router({
  postXAmzTargetDynamoDBStreams20120810GetRecords: t.procedure
    .input(GetRecordsInputSchema)
    .output(GetRecordsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
