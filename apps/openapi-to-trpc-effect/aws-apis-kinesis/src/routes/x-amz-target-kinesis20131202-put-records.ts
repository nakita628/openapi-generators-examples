import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutRecordsInputSchema, PutRecordsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202PutRecordsRouter = t.router({
  postXAmzTargetKinesis20131202PutRecords: t.procedure
    .input(Schema.toStandardSchemaV1(PutRecordsInputSchema))
    .output(Schema.toStandardSchemaV1(PutRecordsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
