import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  PaginationMetaSchema,
  SubNumberOrderSchema,
  UpdateRegulatoryRequirementSchema,
} from '../components'

const t = initTRPC.create()

export const subNumberOrdersRouter = t.router({
  getSubNumberOrders: t.procedure
    .input(
      z.object({
        'filter[user_id]': z
          .uuid()
          .meta({ examples: ['d70873cd-7c98-401a-81b6-b1ae08246995'] })
          .exactOptional(),
        'filter[order_request_id]': z
          .uuid()
          .meta({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c293'] })
          .exactOptional(),
        'filter[country_code]': z
          .string()
          .meta({ examples: ['US'] })
          .exactOptional(),
        'filter[phone_number_type]': z
          .string()
          .meta({ examples: ['local'] })
          .exactOptional(),
        'filter[phone_numbers_count]': z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(SubNumberOrderSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubNumberOrdersSubNumberOrderId: t.procedure
    .input(
      z.object({
        sub_number_order_id: z.string(),
        'filter[include_phone_numbers]': z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.object({ data: SubNumberOrderSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSubNumberOrdersSubNumberOrderId: t.procedure
    .input(
      z.object({
        sub_number_order_id: z.string(),
        regulatory_requirements: z.array(UpdateRegulatoryRequirementSchema).exactOptional(),
      }),
    )
    .output(z.object({ data: SubNumberOrderSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
