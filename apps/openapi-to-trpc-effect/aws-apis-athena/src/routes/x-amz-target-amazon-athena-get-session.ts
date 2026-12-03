import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetSessionRequestSchema, GetSessionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaGetSessionRouter = t.router({
  postXAmzTargetAmazonAthenaGetSession: t.procedure
    .input(Schema.toStandardSchemaV1(GetSessionRequestSchema))
    .output(Schema.toStandardSchemaV1(GetSessionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
