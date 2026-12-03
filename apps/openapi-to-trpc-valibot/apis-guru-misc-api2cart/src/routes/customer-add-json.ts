import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CustomerAddSchema } from '../components'

const t = initTRPC.create()

export const customerAddJsonRouter = t.router({
  postCustomerAddJson: t.procedure
    .input(CustomerAddSchema)
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ customer_id: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
