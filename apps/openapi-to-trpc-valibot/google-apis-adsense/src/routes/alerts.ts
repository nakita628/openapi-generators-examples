import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AlertsSchema } from '../components'

const t = initTRPC.create()

export const alertsRouter = t.router({
  getAlerts: t.procedure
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
          locale: v.string(),
        }),
      ),
    )
    .output(AlertsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAlertsAlertId: t.procedure
    .input(
      v.object({
        alt: v.optional(v.picklist(['csv', 'json'])),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        alertId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
