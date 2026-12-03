import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteCollectorRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DeleteFleetAdvisorCollectorRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DeleteFleetAdvisorCollector: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteCollectorRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
