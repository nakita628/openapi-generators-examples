import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CategorySchema } from '../components'

const t = initTRPC.create()

export const categoryInfoJsonRouter = t.router({
  getCategoryInfoJson: t.procedure
    .input(
      v.object({
        id: v.string(),
        params: v.optional(v.string(), 'id,parent_id,name,description'),
        response_fields: v.optional(v.string()),
        exclude: v.optional(v.string()),
        store_id: v.optional(v.string()),
        lang_id: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: CategorySchema,
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
