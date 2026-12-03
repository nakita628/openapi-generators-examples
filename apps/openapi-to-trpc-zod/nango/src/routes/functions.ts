import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ id: z.uuid() }))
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
    .input(z.object({ id: z.uuid() }))
    .output(FunctionDeploymentResultResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
