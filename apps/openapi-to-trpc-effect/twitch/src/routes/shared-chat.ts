import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetSharedChatSessionResponseSchema } from '../components'

const t = initTRPC.create()

export const sharedChatRouter = t.router({
  getSharedChatSession: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetSharedChatSessionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
