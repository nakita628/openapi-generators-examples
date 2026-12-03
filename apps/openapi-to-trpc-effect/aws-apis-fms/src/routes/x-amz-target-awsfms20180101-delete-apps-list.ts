import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteAppsListRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101DeleteAppsListRouter = t.router({
  postXAmzTargetAWSFMS20180101DeleteAppsList: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteAppsListRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
