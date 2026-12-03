import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const cartMetaDataUnsetJsonRouter = t.router({
  deleteCartMetaDataUnsetJson: t.procedure
    .input(
      v.object({
        entity_id: v.string(),
        entity: v.optional(v.string(), 'product'),
        store_id: v.optional(v.string()),
        key: v.string(),
        id: v.string(),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ status: v.boolean() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
