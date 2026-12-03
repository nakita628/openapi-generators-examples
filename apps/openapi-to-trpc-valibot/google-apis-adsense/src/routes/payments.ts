import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PaymentsSchema } from '../components'

const t = initTRPC.create()

export const paymentsRouter = t.router({
  getPayments: t.procedure
    .input(
      v.partial(
        v.object({
          alt: v.picklist(['csv', 'json']),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          userIp: v.string(),
        }),
      ),
    )
    .output(PaymentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
