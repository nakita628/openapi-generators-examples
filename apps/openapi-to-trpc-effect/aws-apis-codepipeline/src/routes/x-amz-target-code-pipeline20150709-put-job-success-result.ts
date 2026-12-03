import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutJobSuccessResultInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709PutJobSuccessResultRouter = t.router({
  postXAmzTargetCodePipeline20150709PutJobSuccessResult: t.procedure
    .input(Schema.toStandardSchemaV1(PutJobSuccessResultInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
