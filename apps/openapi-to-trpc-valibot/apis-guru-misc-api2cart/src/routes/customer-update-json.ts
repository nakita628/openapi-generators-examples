import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const customerUpdateJsonRouter = t.router({
  putCustomerUpdateJson: t.procedure
    .input(
      v.object({
        id: v.string(),
        group_id: v.optional(v.string()),
        group_ids: v.optional(v.string()),
        first_name: v.optional(v.string()),
        last_name: v.optional(v.string()),
        news_letter_subscription: v.optional(v.boolean()),
        tags: v.optional(v.string()),
        'address_book_id_{x}': v.optional(v.string()),
        'address_book_first_name_{x}': v.optional(v.string()),
        'address_book_last_name_{x}': v.optional(v.string()),
        'address_book_company_{x}': v.optional(v.string()),
        'address_book_phone_{x}': v.optional(v.string()),
        'address_book_address1_{x}': v.optional(v.string()),
        'address_book_address2_{x}': v.optional(v.string()),
        'address_book_city_{x}': v.optional(v.string()),
        'address_book_country_{x}': v.optional(v.string()),
        'address_book_state_{x}': v.optional(v.string()),
        'address_book_postcode_{x}': v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ updated: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
