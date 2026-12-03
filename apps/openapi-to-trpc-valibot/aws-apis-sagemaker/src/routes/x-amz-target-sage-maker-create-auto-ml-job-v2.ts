import { initTRPC, TRPCError } from '@trpc/server'
import { CreateAutoMLJobV2RequestSchema, CreateAutoMLJobV2ResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateAutoMLJobV2Router = t.router({
  postXAmzTargetSageMakerCreateAutoMLJobV2: t.procedure
    .input(CreateAutoMLJobV2RequestSchema)
    .output(CreateAutoMLJobV2ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
