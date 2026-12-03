import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { HLRReponseSchema, HLRrequestSchema } from '../components'

const t = initTRPC.create()

export const hlrRouter = t.router({
  postHlr: t.procedure
    .input(Schema.toStandardSchemaV1(HLRrequestSchema))
    .output(Schema.toStandardSchemaV1(HLRReponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
