import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ActivateContactChannelRequestSchema,
  ActivateContactChannelResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsActivateContactChannelRouter = t.router({
  postXAmzTargetSSMContactsActivateContactChannel: t.procedure
    .input(Schema.toStandardSchemaV1(ActivateContactChannelRequestSchema))
    .output(Schema.toStandardSchemaV1(ActivateContactChannelResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
