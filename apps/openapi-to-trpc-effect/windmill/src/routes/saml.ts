import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const samlRouter = t.router({
  postSamlTestMetadata: t.procedure.input(Schema.toStandardSchemaV1(Schema.String)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
