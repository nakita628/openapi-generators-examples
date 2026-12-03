import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateFleetAdvisorCollectorRequestSchema,
  CreateFleetAdvisorCollectorResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101CreateFleetAdvisorCollectorRouter = t.router({
  postXAmzTargetAmazonDMSv20160101CreateFleetAdvisorCollector: t.procedure
    .input(CreateFleetAdvisorCollectorRequestSchema)
    .output(CreateFleetAdvisorCollectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
