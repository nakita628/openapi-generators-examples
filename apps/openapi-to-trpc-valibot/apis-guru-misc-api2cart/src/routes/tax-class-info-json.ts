import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TaxClassSchema } from '../components'

const t = initTRPC.create()

export const taxClassInfoJsonRouter = t.router({
  getTaxClassInfoJson: t.procedure
    .input(
      v.object({
        tax_class_id: v.string(),
        store_id: v.optional(v.string()),
        lang_id: v.optional(v.string()),
        params: v.optional(v.string(), 'tax_class_id,name,avail'),
        response_fields: v.optional(v.string()),
        exclude: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: TaxClassSchema,
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
