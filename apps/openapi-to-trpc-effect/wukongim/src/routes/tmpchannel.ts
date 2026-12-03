import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SuccessResponseSchema, TmpChannelSubscriberSetRequestSchema } from '../components'

const t = initTRPC.create()

export const tmpchannelRouter = t.router({
  postTmpchannelSubscriberSet: t.procedure
    .input(Schema.toStandardSchemaV1(TmpChannelSubscriberSetRequestSchema))
    .output(Schema.toStandardSchemaV1(SuccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
