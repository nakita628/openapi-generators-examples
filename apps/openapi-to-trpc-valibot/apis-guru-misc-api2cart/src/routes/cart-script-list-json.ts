import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ModelResponseCartScriptListSchema } from '../components'

const t = initTRPC.create()

export const cartScriptListJsonRouter = t.router({
  getCartScriptListJson: t.procedure
    .input(
      v.object({
        page_cursor: v.optional(v.string()),
        start: v.optional(v.pipe(v.number(), v.integer()), 0),
        count: v.optional(v.pipe(v.number(), v.integer()), 10),
        created_from: v.optional(v.string()),
        created_to: v.optional(v.string()),
        modified_from: v.optional(v.string()),
        modified_to: v.optional(v.string()),
        script_ids: v.optional(v.string()),
        store_id: v.optional(v.string()),
        params: v.optional(v.string(), 'id,name,description'),
        response_fields: v.optional(v.string()),
        exclude: v.optional(v.string()),
      }),
    )
    .output(ModelResponseCartScriptListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
