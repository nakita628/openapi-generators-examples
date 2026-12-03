import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteFleetAdvisorDatabasesRequestSchema,
  DeleteFleetAdvisorDatabasesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DeleteFleetAdvisorDatabasesRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DeleteFleetAdvisorDatabases: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteFleetAdvisorDatabasesRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteFleetAdvisorDatabasesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
