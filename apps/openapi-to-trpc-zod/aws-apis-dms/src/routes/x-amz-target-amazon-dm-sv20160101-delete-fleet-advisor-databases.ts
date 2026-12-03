import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteFleetAdvisorDatabasesRequestSchema,
  DeleteFleetAdvisorDatabasesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DeleteFleetAdvisorDatabasesRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DeleteFleetAdvisorDatabases: t.procedure
    .input(DeleteFleetAdvisorDatabasesRequestSchema)
    .output(DeleteFleetAdvisorDatabasesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
