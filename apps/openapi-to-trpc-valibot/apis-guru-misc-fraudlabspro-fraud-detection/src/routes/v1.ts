import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1OrderFeedback: t.procedure
    .input(
      v.object({
        id: v.string(),
        key: v.string(),
        format: v.optional(v.picklist(['json', 'xml'])),
        action: v.picklist(['APPROVE', 'REJECT', 'REJECT_BLACKLIST']),
        notes: v.optional(v.string()),
      }),
    )
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrderScreen: t.procedure
    .input(
      v.object({
        ip: v.string(),
        key: v.string(),
        format: v.optional(v.picklist(['json', 'xml'])),
        last_name: v.optional(v.string()),
        first_name: v.optional(v.string()),
        bill_addr: v.optional(v.string()),
        bill_city: v.optional(v.string()),
        bill_state: v.optional(v.string()),
        bill_country: v.optional(v.string()),
        bill_zip_code: v.optional(v.string()),
        ship_addr: v.optional(v.string()),
        ship_city: v.optional(v.string()),
        ship_state: v.optional(v.string()),
        ship_country: v.optional(v.string()),
        ship_zip_code: v.optional(v.string()),
        email_domain: v.optional(v.string()),
        user_phone: v.optional(v.string()),
        email: v.optional(v.string()),
        email_hash: v.optional(v.string()),
        username_hash: v.optional(v.string()),
        password_hash: v.optional(v.string()),
        bin_no: v.optional(v.string()),
        card_hash: v.optional(v.string()),
        avs_result: v.optional(v.string()),
        cvv_result: v.optional(v.string()),
        user_order_id: v.optional(v.string()),
        user_order_memo: v.optional(v.string()),
        amount: v.optional(v.number()),
        quantity: v.optional(v.pipe(v.number(), v.integer())),
        currency: v.optional(v.string()),
        department: v.optional(v.string()),
        payment_mode: v.optional(v.string()),
        flp_checksum: v.optional(v.string()),
      }),
    )
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
