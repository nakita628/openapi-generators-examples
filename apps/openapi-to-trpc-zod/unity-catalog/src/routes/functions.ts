import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateFunctionRequestSchema,
  FunctionInfoSchema,
  ListFunctionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const functionsRouter = t.router({
  getFunctions: t.procedure
    .input(
      z.object({
        catalog_name: z.string(),
        schema_name: z.string(),
        max_results: z.int32().max(1000).exactOptional(),
        page_token: z.string().exactOptional(),
        include_browse: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(ListFunctionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFunctions: t.procedure
    .input(CreateFunctionRequestSchema)
    .output(FunctionInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFunctionsName: t.procedure
    .input(
      z.object({ name: z.string(), include_browse: z.boolean().default(false).exactOptional() }),
    )
    .output(FunctionInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFunctionsName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFunctionsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        owner: z
          .string()
          .meta({
            description:
              'Username of the new owner. Only a metastore admin can transfer a function to another user.',
          }),
      }),
    )
    .output(FunctionInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
