import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateSolutionVersionRequestSchema,
  CreateSolutionVersionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeCreateSolutionVersionRouter = t.router({
  postXAmzTargetAmazonPersonalizeCreateSolutionVersion: t.procedure
    .input(CreateSolutionVersionRequestSchema)
    .output(CreateSolutionVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
