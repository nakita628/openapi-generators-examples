import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetRecordsInputSchema, GetRecordsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDBStreams20120810GetRecordsRouter = t.router({
  postXAmzTargetDynamoDBStreams20120810GetRecords: t.procedure
    .input(Schema.toStandardSchemaV1(GetRecordsInputSchema))
    .output(Schema.toStandardSchemaV1(GetRecordsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
