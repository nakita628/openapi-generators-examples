import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateFleetAdvisorCollectorRequestSchema,
  CreateFleetAdvisorCollectorResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101CreateFleetAdvisorCollectorRouter = t.router({
  postXAmzTargetAmazonDMSv20160101CreateFleetAdvisorCollector: t.procedure
    .input(Schema.toStandardSchemaV1(CreateFleetAdvisorCollectorRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateFleetAdvisorCollectorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
