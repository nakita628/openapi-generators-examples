import { initTRPC, TRPCError } from '@trpc/server'
import { CreateActivationRequestSchema, CreateActivationResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMCreateActivationRouter = t.router({
  postXAmzTargetAmazonSSMCreateActivation: t.procedure
    .input(CreateActivationRequestSchema)
    .output(CreateActivationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
