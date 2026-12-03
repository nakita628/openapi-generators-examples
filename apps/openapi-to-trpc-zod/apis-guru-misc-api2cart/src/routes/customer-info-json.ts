import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CustomerSchema } from '../components'

const t = initTRPC.create()

export const customerInfoJsonRouter = t.router({
  getCustomerInfoJson: t.procedure
    .input(
      z.object({
        id: z.string(),
        params: z.string().default('id,email,first_name,last_name').exactOptional(),
        response_fields: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: CustomerSchema.exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
