import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const previewRouter = t.router({
  getPreviewSandboxIdPublic: t.procedure
    .input(z.object({ sandboxId: z.string() }))
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreviewSandboxIdValidateAuthToken: t.procedure
    .input(z.object({ sandboxId: z.string(), authToken: z.string() }))
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreviewSandboxIdAccess: t.procedure
    .input(z.object({ sandboxId: z.string() }))
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreviewSignedPreviewTokenPortSandboxId: t.procedure
    .input(z.object({ signedPreviewToken: z.string(), port: z.number() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
