import { initTRPC, TRPCError } from '@trpc/server'
import { PutRecordInputSchema, PutRecordOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202PutRecordRouter = t.router({
  postXAmzTargetKinesis20131202PutRecord: t.procedure
    .input(PutRecordInputSchema)
    .output(PutRecordOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
