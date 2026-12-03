import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateContactChannelRequestSchema, CreateContactChannelResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsCreateContactChannelRouter = t.router({
  postXAmzTargetSSMContactsCreateContactChannel: t.procedure
    .input(Schema.toStandardSchemaV1(CreateContactChannelRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateContactChannelResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
