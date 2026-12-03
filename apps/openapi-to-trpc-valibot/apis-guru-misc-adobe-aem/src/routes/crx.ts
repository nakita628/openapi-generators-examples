import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { InstallStatusSchema } from '../components'

const t = initTRPC.create()

export const crxRouter = t.router({
  postCrxExplorerUiSetpasswordJsp: t.procedure
    .input(v.object({ old: v.string(), plain: v.string(), verify: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrxPackmgrInstallstatusJsp: t.procedure.output(InstallStatusSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCrxPackmgrServiceJsp: t.procedure.input(v.object({ cmd: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCrxPackmgrServiceJsonPath: t.procedure
    .input(
      v.object({
        path: v.string(),
        cmd: v.string(),
        groupName: v.optional(v.string()),
        packageName: v.optional(v.string()),
        packageVersion: v.optional(v.string()),
        _charset_: v.optional(v.string()),
        force: v.optional(v.boolean()),
        recursive: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrxPackmgrServiceScriptHtml: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCrxPackmgrUpdateJsp: t.procedure
    .input(
      v.object({
        groupName: v.string(),
        packageName: v.string(),
        version: v.string(),
        path: v.string(),
        filter: v.optional(v.string()),
        _charset_: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrxServerCrxDefaultJcrRoot1Json: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
