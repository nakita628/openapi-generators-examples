import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const attributeAssignGroupJsonRouter = t.router({
  postAttributeAssignGroupJson: t.procedure
    .input(
      v.object({ id: v.string(), group_id: v.string(), attribute_set_id: v.optional(v.string()) }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ assigned: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
