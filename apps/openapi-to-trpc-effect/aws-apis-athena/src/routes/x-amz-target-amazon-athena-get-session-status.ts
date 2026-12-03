import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetSessionStatusRequestSchema, GetSessionStatusResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaGetSessionStatusRouter = t.router({
  postXAmzTargetAmazonAthenaGetSessionStatus: t.procedure
    .input(Schema.toStandardSchemaV1(GetSessionStatusRequestSchema))
    .output(Schema.toStandardSchemaV1(GetSessionStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
