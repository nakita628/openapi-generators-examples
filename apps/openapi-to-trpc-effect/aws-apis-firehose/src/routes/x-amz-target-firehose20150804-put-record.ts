import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutRecordInputSchema, PutRecordOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFirehose20150804PutRecordRouter = t.router({
  postXAmzTargetFirehose20150804PutRecord: t.procedure
    .input(Schema.toStandardSchemaV1(PutRecordInputSchema))
    .output(Schema.toStandardSchemaV1(PutRecordOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
