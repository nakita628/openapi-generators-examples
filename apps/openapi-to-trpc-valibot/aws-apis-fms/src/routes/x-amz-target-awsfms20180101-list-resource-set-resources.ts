import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListResourceSetResourcesRequestSchema,
  ListResourceSetResourcesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101ListResourceSetResourcesRouter = t.router({
  postXAmzTargetAWSFMS20180101ListResourceSetResources: t.procedure
    .input(ListResourceSetResourcesRequestSchema)
    .output(ListResourceSetResourcesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
