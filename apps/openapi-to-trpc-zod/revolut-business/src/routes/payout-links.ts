import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreatePayoutLinkRequestSchema,
  PayoutLinkInitialPropsSchema,
  PayoutLinkSchema,
  PayoutLinkStateSchema,
  PayoutLinksSchema,
} from '../components'

const t = initTRPC.create()

export const payoutLinksRouter = t.router({
  getPayoutLinks: t.procedure
    .input(
      z.object({
        state: z
          .array(PayoutLinkStateSchema)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        created_before: z.iso
          .datetime({ offset: true })
          .default('the date-time at which the request is made')
          .exactOptional(),
        limit: z.int().min(1).max(1000).default(100).exactOptional(),
      }),
    )
    .output(PayoutLinksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPayoutLinks: t.procedure
    .input(CreatePayoutLinkRequestSchema)
    .output(PayoutLinkInitialPropsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPayoutLinksPayoutLinkId: t.procedure
    .input(z.object({ payout_link_id: z.uuid() }))
    .output(PayoutLinkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPayoutLinksPayoutLinkIdCancel: t.procedure
    .input(z.object({ payout_link_id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
