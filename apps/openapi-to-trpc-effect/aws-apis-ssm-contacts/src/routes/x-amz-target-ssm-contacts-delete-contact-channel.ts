import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteContactChannelRequestSchema, DeleteContactChannelResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsDeleteContactChannelRouter = t.router({
  postXAmzTargetSSMContactsDeleteContactChannel: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteContactChannelRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteContactChannelResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
