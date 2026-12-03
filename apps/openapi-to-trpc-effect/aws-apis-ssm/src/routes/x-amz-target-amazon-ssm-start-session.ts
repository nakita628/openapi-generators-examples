import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartSessionRequestSchema, StartSessionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMStartSessionRouter = t.router({
  postXAmzTargetAmazonSSMStartSession: t.procedure
    .input(Schema.toStandardSchemaV1(StartSessionRequestSchema))
    .output(Schema.toStandardSchemaV1(StartSessionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
