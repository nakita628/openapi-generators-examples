import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListApplicationsRequestSchema, ListApplicationsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20180523ListApplicationsRouter = t.router({
  postXAmzTargetKinesisAnalytics20180523ListApplications: t.procedure
    .input(Schema.toStandardSchemaV1(ListApplicationsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListApplicationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
