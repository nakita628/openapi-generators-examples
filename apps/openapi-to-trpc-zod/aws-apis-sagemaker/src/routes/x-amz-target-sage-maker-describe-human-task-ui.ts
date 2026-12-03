import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeHumanTaskUiRequestSchema, DescribeHumanTaskUiResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeHumanTaskUiRouter = t.router({
  postXAmzTargetSageMakerDescribeHumanTaskUi: t.procedure
    .input(DescribeHumanTaskUiRequestSchema)
    .output(DescribeHumanTaskUiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
