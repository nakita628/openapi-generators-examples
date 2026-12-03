import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { WebAuthnJavaScriptSchema } from '../components'

const t = initTRPC.create()

export const wellKnownRouter = t.router({
  getWellKnownChangePassword: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWellKnownOryWebauthnJs: t.procedure
    .output(Schema.toStandardSchemaV1(WebAuthnJavaScriptSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
