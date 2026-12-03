import { initTRPC, TRPCError } from '@trpc/server'
import { CreateFilterRequestSchema, CreateFilterResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeCreateFilterRouter = t.router({
  postXAmzTargetAmazonPersonalizeCreateFilter: t.procedure
    .input(CreateFilterRequestSchema)
    .output(CreateFilterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
