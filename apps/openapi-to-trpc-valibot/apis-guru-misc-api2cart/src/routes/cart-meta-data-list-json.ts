import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ModelResponseCartMetaDataListSchema } from '../components'

const t = initTRPC.create()

export const cartMetaDataListJsonRouter = t.router({
  getCartMetaDataListJson: t.procedure
    .input(
      v.object({
        entity_id: v.string(),
        entity: v.optional(v.string(), 'product'),
        store_id: v.optional(v.string()),
        key: v.optional(v.string()),
        count: v.optional(v.pipe(v.number(), v.integer()), 10),
        page_cursor: v.optional(v.string()),
        params: v.optional(v.string(), 'key,value'),
        response_fields: v.optional(v.string()),
        exclude: v.optional(v.string()),
      }),
    )
    .output(ModelResponseCartMetaDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
