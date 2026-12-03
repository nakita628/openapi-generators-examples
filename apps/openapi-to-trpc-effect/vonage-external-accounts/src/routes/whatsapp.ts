import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { WAAccountResponseSchema } from '../components'

const t = initTRPC.create()

export const whatsappRouter = t.router({
  getWhatsappExternalId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ external_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(WAAccountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
