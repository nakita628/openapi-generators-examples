import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateContactChannelRequestSchema, UpdateContactChannelResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsUpdateContactChannelRouter = t.router({
  postXAmzTargetSSMContactsUpdateContactChannel: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateContactChannelRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateContactChannelResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
