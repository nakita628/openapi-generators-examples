import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListApplicationVersionsRequestSchema,
  ListApplicationVersionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20180523ListApplicationVersionsRouter = t.router({
  postXAmzTargetKinesisAnalytics20180523ListApplicationVersions: t.procedure
    .input(Schema.toStandardSchemaV1(ListApplicationVersionsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListApplicationVersionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
