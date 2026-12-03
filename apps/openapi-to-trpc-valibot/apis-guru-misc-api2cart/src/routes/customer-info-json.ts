import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CustomerSchema } from '../components'

const t = initTRPC.create()

export const customerInfoJsonRouter = t.router({
  getCustomerInfoJson: t.procedure
    .input(
      v.object({
        id: v.string(),
        params: v.optional(v.string(), 'id,email,first_name,last_name'),
        response_fields: v.optional(v.string()),
        exclude: v.optional(v.string()),
        store_id: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: CustomerSchema,
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
