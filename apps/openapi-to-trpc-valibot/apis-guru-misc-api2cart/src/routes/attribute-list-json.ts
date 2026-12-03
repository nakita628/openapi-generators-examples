import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ModelResponseAttributeListSchema } from '../components'

const t = initTRPC.create()

export const attributeListJsonRouter = t.router({
  getAttributeListJson: t.procedure
    .input(
      v.object({
        start: v.optional(v.pipe(v.number(), v.integer()), 0),
        count: v.optional(v.pipe(v.number(), v.integer()), 10),
        type: v.optional(v.string()),
        attribute_ids: v.optional(v.string()),
        store_id: v.optional(v.string()),
        lang_id: v.optional(v.string()),
        params: v.optional(v.string(), 'id,name,code,type'),
        exclude: v.optional(v.string()),
        response_fields: v.optional(v.string()),
        visible: v.optional(v.boolean()),
        required: v.optional(v.boolean()),
        system: v.optional(v.boolean()),
      }),
    )
    .output(ModelResponseAttributeListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
