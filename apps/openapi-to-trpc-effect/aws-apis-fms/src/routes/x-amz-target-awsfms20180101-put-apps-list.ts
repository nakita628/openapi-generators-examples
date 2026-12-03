import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutAppsListRequestSchema, PutAppsListResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101PutAppsListRouter = t.router({
  postXAmzTargetAWSFMS20180101PutAppsList: t.procedure
    .input(Schema.toStandardSchemaV1(PutAppsListRequestSchema))
    .output(Schema.toStandardSchemaV1(PutAppsListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
