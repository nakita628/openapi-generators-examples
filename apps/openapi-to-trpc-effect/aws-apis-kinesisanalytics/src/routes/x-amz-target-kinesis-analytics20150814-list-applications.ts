import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListApplicationsRequestSchema, ListApplicationsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20150814ListApplicationsRouter = t.router({
  postXAmzTargetKinesisAnalytics20150814ListApplications: t.procedure
    .input(Schema.toStandardSchemaV1(ListApplicationsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListApplicationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
