import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CustomerAddSchema } from '../components'

const t = initTRPC.create()

export const customerAddJsonRouter = t.router({
  postCustomerAddJson: t.procedure
    .input(CustomerAddSchema)
    .output(
      z.object({
        result: z.object({ customer_id: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
