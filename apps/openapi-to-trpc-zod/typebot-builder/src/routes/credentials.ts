import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const credentialsRouter = t.router({
  getCredentialsGoogleSheetsConsentUrl: t.procedure
    .input(
      z.object({
        redirectUrl: z.string().exactOptional(),
        workspaceId: z.string(),
        typebotId: z.string().exactOptional(),
        blockId: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCredentialsGoogleSheetsCallback: t.procedure
    .input(z.object({ code: z.string(), state: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
