import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetRecordsInputSchema, GetRecordsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202GetRecordsRouter = t.router({
  postXAmzTargetKinesis20131202GetRecords: t.procedure
    .input(Schema.toStandardSchemaV1(GetRecordsInputSchema))
    .output(Schema.toStandardSchemaV1(GetRecordsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
