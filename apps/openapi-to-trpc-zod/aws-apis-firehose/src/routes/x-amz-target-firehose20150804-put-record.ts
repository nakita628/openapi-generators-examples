import { initTRPC, TRPCError } from '@trpc/server'
import { PutRecordInputSchema, PutRecordOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFirehose20150804PutRecordRouter = t.router({
  postXAmzTargetFirehose20150804PutRecord: t.procedure
    .input(PutRecordInputSchema)
    .output(PutRecordOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
