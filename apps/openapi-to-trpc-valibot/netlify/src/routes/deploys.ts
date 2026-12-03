import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeploySchema, FileSchema, FunctionSchema } from '../components'

const t = initTRPC.create()

export const deploysRouter = t.router({
  postDeploysDeployIdCancel: t.procedure
    .input(v.object({ deploy_id: v.string() }))
    .output(DeploySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploysDeployId: t.procedure
    .input(v.object({ deploy_id: v.string() }))
    .output(DeploySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeploysDeployId: t.procedure.input(v.object({ deploy_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDeploysDeployIdLock: t.procedure
    .input(v.object({ deploy_id: v.string() }))
    .output(DeploySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeploysDeployIdUnlock: t.procedure
    .input(v.object({ deploy_id: v.string() }))
    .output(DeploySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDeploysDeployIdFilesPath: t.procedure
    .input(
      v.object({
        deploy_id: v.string(),
        path: v.string(),
        size: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(FileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDeploysDeployIdFunctionsName: t.procedure
    .input(
      v.object({
        deploy_id: v.string(),
        name: v.string(),
        runtime: v.optional(v.string()),
        invocation_mode: v.optional(v.string()),
        timeout: v.optional(v.pipe(v.number(), v.integer())),
        size: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(FunctionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDeploysDeployIdServerCodeSha: t.procedure
    .input(
      v.object({
        deploy_id: v.string(),
        code_sha: v.string(),
        size: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDeploysDeployIdEdgeFunctionsCodeSha: t.procedure
    .input(v.object({ deploy_id: v.string(), code_sha: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
