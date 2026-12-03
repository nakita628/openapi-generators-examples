import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StoreAttributeGroupSchema } from '../components'

const t = initTRPC.create()

export const attributeGroupListJsonRouter = t.router({
  getAttributeGroupListJson: t.procedure
    .input(
      v.object({
        start: v.optional(v.pipe(v.number(), v.integer()), 0),
        count: v.optional(v.pipe(v.number(), v.integer()), 10),
        lang_id: v.optional(v.string()),
        params: v.optional(v.string(), 'id,name'),
        exclude: v.optional(v.string()),
        response_fields: v.optional(v.string()),
        attribute_set_id: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.array(StoreAttributeGroupSchema),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
