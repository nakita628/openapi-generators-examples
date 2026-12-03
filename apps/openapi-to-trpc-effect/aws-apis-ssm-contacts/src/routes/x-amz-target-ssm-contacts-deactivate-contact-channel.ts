import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeactivateContactChannelRequestSchema,
  DeactivateContactChannelResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsDeactivateContactChannelRouter = t.router({
  postXAmzTargetSSMContactsDeactivateContactChannel: t.procedure
    .input(Schema.toStandardSchemaV1(DeactivateContactChannelRequestSchema))
    .output(Schema.toStandardSchemaV1(DeactivateContactChannelResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
