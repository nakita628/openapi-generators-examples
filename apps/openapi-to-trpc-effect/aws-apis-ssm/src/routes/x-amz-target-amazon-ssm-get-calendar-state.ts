import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetCalendarStateRequestSchema, GetCalendarStateResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetCalendarStateRouter = t.router({
  postXAmzTargetAmazonSSMGetCalendarState: t.procedure
    .input(Schema.toStandardSchemaV1(GetCalendarStateRequestSchema))
    .output(Schema.toStandardSchemaV1(GetCalendarStateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
