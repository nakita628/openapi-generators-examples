import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { VariableCollectionSchema, VariableSchema } from '../components'

const t = initTRPC.create()

export const variablesRouter = t.router({
  getVariables: t.procedure
    .input(
      z.object({
        limit: z.int().default(100).exactOptional(),
        offset: z.int().min(0).exactOptional(),
        order_by: z.string().exactOptional(),
      }),
    )
    .output(VariableCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVariables: t.procedure
    .input(VariableSchema)
    .output(VariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVariablesVariableKey: t.procedure
    .input(z.object({ variable_key: z.string() }))
    .output(VariableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVariablesVariableKey: t.procedure
    .input(z.object({ variable_key: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVariablesVariableKey: t.procedure
    .input(
      z.object({
        variable_key: z.string(),
        update_mask: z.array(z.string()).exactOptional(),
        body: VariableSchema,
      }),
    )
    .output(VariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
