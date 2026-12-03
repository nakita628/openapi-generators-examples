import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListEntitiesDetectionV2JobsRequestSchema,
  ListEntitiesDetectionV2JobsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030ListEntitiesDetectionV2JobsRouter = t.router({
  postXAmzTargetComprehendMedical20181030ListEntitiesDetectionV2Jobs: t.procedure
    .input(ListEntitiesDetectionV2JobsRequestSchema)
    .output(ListEntitiesDetectionV2JobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
