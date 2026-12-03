import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetContactChannelRequestSchema, GetContactChannelResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsGetContactChannelRouter = t.router({
  postXAmzTargetSSMContactsGetContactChannel: t.procedure
    .input(Schema.toStandardSchemaV1(GetContactChannelRequestSchema))
    .output(Schema.toStandardSchemaV1(GetContactChannelResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
