import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1OrderFeedback: t.procedure
    .input(
      z.object({
        id: z.string(),
        key: z.string(),
        format: z.enum(['json', 'xml']).exactOptional(),
        action: z.enum(['APPROVE', 'REJECT', 'REJECT_BLACKLIST']),
        notes: z.string().exactOptional(),
      }),
    )
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrderScreen: t.procedure
    .input(
      z.object({
        ip: z.string(),
        key: z.string(),
        format: z.enum(['json', 'xml']).exactOptional(),
        last_name: z.string().exactOptional(),
        first_name: z.string().exactOptional(),
        bill_addr: z.string().exactOptional(),
        bill_city: z.string().exactOptional(),
        bill_state: z.string().exactOptional(),
        bill_country: z.string().exactOptional(),
        bill_zip_code: z.string().exactOptional(),
        ship_addr: z.string().exactOptional(),
        ship_city: z.string().exactOptional(),
        ship_state: z.string().exactOptional(),
        ship_country: z.string().exactOptional(),
        ship_zip_code: z.string().exactOptional(),
        email_domain: z.string().exactOptional(),
        user_phone: z.string().exactOptional(),
        email: z.string().exactOptional(),
        email_hash: z.string().exactOptional(),
        username_hash: z.string().exactOptional(),
        password_hash: z.string().exactOptional(),
        bin_no: z.string().exactOptional(),
        card_hash: z.string().exactOptional(),
        avs_result: z.string().exactOptional(),
        cvv_result: z.string().exactOptional(),
        user_order_id: z.string().exactOptional(),
        user_order_memo: z.string().exactOptional(),
        amount: z.number().exactOptional(),
        quantity: z.int().exactOptional(),
        currency: z.string().exactOptional(),
        department: z.string().exactOptional(),
        payment_mode: z.string().exactOptional(),
        flp_checksum: z.string().exactOptional(),
      }),
    )
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
