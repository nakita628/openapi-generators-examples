import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeWorkteamRequestSchema, DescribeWorkteamResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeWorkteamRouter = t.router({
  postXAmzTargetSageMakerDescribeWorkteam: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeWorkteamRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeWorkteamResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
