import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeSubscribedWorkteamRequestSchema,
  DescribeSubscribedWorkteamResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeSubscribedWorkteamRouter = t.router({
  postXAmzTargetSageMakerDescribeSubscribedWorkteam: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeSubscribedWorkteamRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeSubscribedWorkteamResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
