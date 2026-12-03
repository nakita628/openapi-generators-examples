import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const attributeCountJsonRouter = t.router({
  getAttributeCountJson: t.procedure
    .input(
      v.partial(
        v.object({
          type: v.string(),
          store_id: v.string(),
          lang_id: v.string(),
          visible: v.boolean(),
          required: v.boolean(),
          system: v.boolean(),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ attributes_count: v.pipe(v.number(), v.integer()) })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
