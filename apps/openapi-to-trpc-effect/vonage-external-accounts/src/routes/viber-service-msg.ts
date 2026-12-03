import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { VSMAccountResponseSchema } from '../components'

const t = initTRPC.create()

export const viberServiceMsgRouter = t.router({
  getViberServiceMsgExternalId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ external_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(VSMAccountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
