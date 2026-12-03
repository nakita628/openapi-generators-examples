import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateFunctionRequestSchema,
  FunctionInfoSchema,
  ListFunctionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const functionsRouter = t.router({
  getFunctions: t.procedure
    .input(
      v.object({
        catalog_name: v.string(),
        schema_name: v.string(),
        max_results: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.maxValue(1000),
          ),
        ),
        page_token: v.optional(v.string()),
        include_browse: v.optional(v.boolean(), false),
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
    .input(v.object({ name: v.string(), include_browse: v.optional(v.boolean(), false) }))
    .output(FunctionInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFunctionsName: t.procedure
    .input(v.object({ name: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFunctionsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        owner: v.pipe(
          v.string(),
          v.description(
            'Username of the new owner. Only a metastore admin can transfer a function to another user.',
          ),
        ),
      }),
    )
    .output(FunctionInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
