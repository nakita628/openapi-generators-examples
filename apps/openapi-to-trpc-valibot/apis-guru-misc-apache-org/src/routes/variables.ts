import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { VariableCollectionSchema, VariableSchema } from '../components'

const t = initTRPC.create()

export const variablesRouter = t.router({
  getVariables: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer()), 100),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        order_by: v.optional(v.string()),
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
    .input(v.object({ variable_key: v.string() }))
    .output(VariableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVariablesVariableKey: t.procedure
    .input(v.object({ variable_key: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVariablesVariableKey: t.procedure
    .input(
      v.object({
        variable_key: v.string(),
        update_mask: v.optional(v.array(v.string())),
        body: VariableSchema,
      }),
    )
    .output(VariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
