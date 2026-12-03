import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetAppsListRequestSchema, GetAppsListResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101GetAppsListRouter = t.router({
  postXAmzTargetAWSFMS20180101GetAppsList: t.procedure
    .input(Schema.toStandardSchemaV1(GetAppsListRequestSchema))
    .output(Schema.toStandardSchemaV1(GetAppsListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
