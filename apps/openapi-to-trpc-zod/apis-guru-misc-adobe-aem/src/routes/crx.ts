import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { InstallStatusSchema } from '../components'

const t = initTRPC.create()

export const crxRouter = t.router({
  postCrxExplorerUiSetpasswordJsp: t.procedure
    .input(z.object({ old: z.string(), plain: z.string(), verify: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrxPackmgrInstallstatusJsp: t.procedure.output(InstallStatusSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCrxPackmgrServiceJsp: t.procedure.input(z.object({ cmd: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCrxPackmgrServiceJsonPath: t.procedure
    .input(
      z.object({
        path: z.string(),
        cmd: z.string(),
        groupName: z.string().exactOptional(),
        packageName: z.string().exactOptional(),
        packageVersion: z.string().exactOptional(),
        _charset_: z.string().exactOptional(),
        force: z.boolean().exactOptional(),
        recursive: z.boolean().exactOptional(),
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
      z.object({
        groupName: z.string(),
        packageName: z.string(),
        version: z.string(),
        path: z.string(),
        filter: z.string().exactOptional(),
        _charset_: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrxServerCrxDefaultJcrRoot1Json: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
