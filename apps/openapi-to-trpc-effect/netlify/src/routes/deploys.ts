import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeploySchema, FileSchema, FunctionSchema } from '../components'

const t = initTRPC.create()

export const deploysRouter = t.router({
  postDeploysDeployIdCancel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ deploy_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeploySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploysDeployId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ deploy_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeploySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeploysDeployId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ deploy_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeploysDeployIdLock: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ deploy_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeploySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeploysDeployIdUnlock: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ deploy_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeploySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDeploysDeployIdFilesPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deploy_id: Schema.String,
          path: Schema.String,
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDeploysDeployIdFunctionsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deploy_id: Schema.String,
          name: Schema.String,
          runtime: Schema.optionalKey(Schema.String),
          invocation_mode: Schema.optionalKey(Schema.String),
          timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FunctionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDeploysDeployIdServerCodeSha: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deploy_id: Schema.String,
          code_sha: Schema.String,
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDeploysDeployIdEdgeFunctionsCodeSha: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ deploy_id: Schema.String, code_sha: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
