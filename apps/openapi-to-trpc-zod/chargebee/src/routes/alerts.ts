import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AlertSchema, AlertStatusSchema } from '../components'

const t = initTRPC.create()

export const alertsRouter = t.router({
  getAlertsAlertId: t.procedure
    .input(z.object({ 'alert-id': z.string() }))
    .output(
      z
        .object({
          alert: AlertSchema.meta({ description: 'Resource object representing alert.\n' }),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertsAlertId: t.procedure
    .input(z.object({ 'alert-id': z.string() }))
    .output(
      z
        .object({
          alert: AlertSchema.meta({ description: 'Resource object representing alert.\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertsAlertIdDelete: t.procedure
    .input(z.object({ 'alert-id': z.string() }))
    .output(
      z
        .object({
          alert: AlertSchema.meta({ description: 'Resource object representing alert.\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlerts: t.procedure
    .input(
      z.object({
        limit: z
          .int32()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [null] })
          .exactOptional(),
        offset: z
          .string()
          .max(1000)
          .meta({ examples: [null] })
          .exactOptional(),
        id: z
          .object({
            in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        type: z
          .object({
            is: z
              .enum(['usage_exceeded', 'spend_exceeded', 'credit_balance_dropped'])
              .meta({
                description:
                  '* `usage_exceeded` - usage_exceeded\n* `spend_exceeded` - spend_exceeded\n* `credit_balance_dropped` - credit_balance_dropped',
                examples: [null],
              })
              .exactOptional(),
          })
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        subscription_id: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        status: z
          .object({
            is: z
              .enum(['enabled', 'disabled'])
              .meta({
                description: '* `enabled` - enabled\n* `disabled` - disabled',
                examples: [null],
              })
              .exactOptional(),
          })
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          list: z
            .array(
              z
                .object({
                  alert: AlertSchema.meta({ description: 'Resource object representing alert' }),
                })
                .meta({ examples: [null] }),
            )
            .meta({ examples: [null] }),
          next_offset: z
            .string()
            .max(1000)
            .meta({
              description:
                'Returned only if more results are available. Pass this value as `offset` in the next request to fetch the next page.\n',
              examples: [null],
            })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlerts: t.procedure
    .output(
      z
        .object({
          alert: AlertSchema.meta({ description: 'Resource object representing alert.\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsAlertIdAlertStatuses: t.procedure
    .input(
      z.object({
        'alert-id': z.string(),
        limit: z
          .int32()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [null] })
          .exactOptional(),
        offset: z
          .string()
          .max(1000)
          .meta({ examples: [null] })
          .exactOptional(),
        alarm_status: z
          .object({
            is: z
              .enum(['within_limit', 'in_alarm'])
              .meta({
                description: '* `within_limit` - WITHIN_LIMIT\n* `in_alarm` - IN_ALARM',
                examples: [null],
              })
              .exactOptional(),
          })
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          list: z
            .array(
              z
                .object({
                  alert_status: AlertStatusSchema.meta({
                    description: 'Resource object representing alert_status',
                  }),
                })
                .meta({ examples: [null] }),
            )
            .meta({ examples: [null] }),
          next_offset: z
            .string()
            .max(1000)
            .meta({
              description:
                'Returned only if more results are available. Pass this value as `offset` in the next request to fetch the next page.\n',
              examples: [null],
            })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
