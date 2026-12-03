import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  PaginationMetaSchema,
  SubNumberOrderSchema,
  UpdateRegulatoryRequirementSchema,
} from '../components'

const t = initTRPC.create()

export const subNumberOrdersRouter = t.router({
  getSubNumberOrders: t.procedure
    .input(
      v.partial(
        v.object({
          'filter[user_id]': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['d70873cd-7c98-401a-81b6-b1ae08246995'] }),
          ),
          'filter[order_request_id]': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c293'] }),
          ),
          'filter[country_code]': v.pipe(v.string(), v.metadata({ examples: ['US'] })),
          'filter[phone_number_type]': v.pipe(v.string(), v.metadata({ examples: ['local'] })),
          'filter[phone_numbers_count]': v.pipe(
            v.pipe(v.number(), v.integer()),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
    )
    .output(
      v.partial(v.object({ data: v.array(SubNumberOrderSchema), meta: PaginationMetaSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubNumberOrdersSubNumberOrderId: t.procedure
    .input(
      v.object({
        sub_number_order_id: v.string(),
        'filter[include_phone_numbers]': v.optional(v.boolean(), false),
      }),
    )
    .output(v.partial(v.object({ data: SubNumberOrderSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSubNumberOrdersSubNumberOrderId: t.procedure
    .input(
      v.object({
        sub_number_order_id: v.string(),
        regulatory_requirements: v.optional(v.array(UpdateRegulatoryRequirementSchema)),
      }),
    )
    .output(v.partial(v.object({ data: SubNumberOrderSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
