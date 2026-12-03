import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const credentialsRouter = t.router({
  getCredentialsGoogleSheetsConsentUrl: t.procedure
    .input(
      v.object({
        redirectUrl: v.optional(v.string()),
        workspaceId: v.string(),
        typebotId: v.optional(v.string()),
        blockId: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCredentialsGoogleSheetsCallback: t.procedure
    .input(v.object({ code: v.string(), state: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
