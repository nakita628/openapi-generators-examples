import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(FunctionCompileRequestSchema)
    .output(FunctionCompileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFunctionsDryruns: t.procedure
    .input(FunctionDryrunRequestSchema)
    .output(FunctionDryrunCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFunctionsDryrunsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(FunctionDryrunResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFunctionsDeployments: t.procedure
    .input(FunctionDeploymentRequestSchema)
    .output(FunctionDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFunctionsDeploymentsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(FunctionDeploymentResultResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
