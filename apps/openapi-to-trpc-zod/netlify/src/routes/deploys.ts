import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeploySchema, FileSchema, FunctionSchema } from '../components'

const t = initTRPC.create()

export const deploysRouter = t.router({
  postDeploysDeployIdCancel: t.procedure
    .input(z.object({ deploy_id: z.string() }))
    .output(DeploySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploysDeployId: t.procedure
    .input(z.object({ deploy_id: z.string() }))
    .output(DeploySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeploysDeployId: t.procedure.input(z.object({ deploy_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDeploysDeployIdLock: t.procedure
    .input(z.object({ deploy_id: z.string() }))
    .output(DeploySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeploysDeployIdUnlock: t.procedure
    .input(z.object({ deploy_id: z.string() }))
    .output(DeploySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDeploysDeployIdFilesPath: t.procedure
    .input(z.object({ deploy_id: z.string(), path: z.string(), size: z.int().exactOptional() }))
    .output(FileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDeploysDeployIdFunctionsName: t.procedure
    .input(
      z.object({
        deploy_id: z.string(),
        name: z.string(),
        runtime: z.string().exactOptional(),
        invocation_mode: z.string().exactOptional(),
        timeout: z.int().exactOptional(),
        size: z.int().exactOptional(),
      }),
    )
    .output(FunctionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDeploysDeployIdServerCodeSha: t.procedure
    .input(z.object({ deploy_id: z.string(), code_sha: z.string(), size: z.int().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDeploysDeployIdEdgeFunctionsCodeSha: t.procedure
    .input(z.object({ deploy_id: z.string(), code_sha: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
