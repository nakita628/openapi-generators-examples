import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const previewRouter = t.router({
  getPreviewSandboxIdPublic: t.procedure
    .input(v.object({ sandboxId: v.string() }))
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreviewSandboxIdValidateAuthToken: t.procedure
    .input(v.object({ sandboxId: v.string(), authToken: v.string() }))
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreviewSandboxIdAccess: t.procedure
    .input(v.object({ sandboxId: v.string() }))
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreviewSignedPreviewTokenPortSandboxId: t.procedure
    .input(v.object({ signedPreviewToken: v.string(), port: v.number() }))
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
