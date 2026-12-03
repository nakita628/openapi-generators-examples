import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  FunctionCompileRequestSchema,
  FunctionCompileResponseSchema,
  FunctionDeploymentRequestSchema,
  FunctionDeploymentResponseSchema,
  FunctionDeploymentResultResponseSchema,
  FunctionDryrunCreateResponseSchema,
  FunctionDryrunRequestSchema,
  FunctionDryrunResponseSchema,
} from '../components'

const t = initTRPC.create()

export const functionsRouter = t.router({
  postFunctionsCompile: t.procedure
    .input(Schema.toStandardSchemaV1(FunctionCompileRequestSchema))
    .output(Schema.toStandardSchemaV1(FunctionCompileResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFunctionsDryruns: t.procedure
    .input(Schema.toStandardSchemaV1(FunctionDryrunRequestSchema))
    .output(Schema.toStandardSchemaV1(FunctionDryrunCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFunctionsDryrunsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(FunctionDryrunResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFunctionsDeployments: t.procedure
    .input(Schema.toStandardSchemaV1(FunctionDeploymentRequestSchema))
    .output(Schema.toStandardSchemaV1(FunctionDeploymentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFunctionsDeploymentsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(FunctionDeploymentResultResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
