import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutJobFailureResultInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709PutJobFailureResultRouter = t.router({
  postXAmzTargetCodePipeline20150709PutJobFailureResult: t.procedure
    .input(Schema.toStandardSchemaV1(PutJobFailureResultInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
