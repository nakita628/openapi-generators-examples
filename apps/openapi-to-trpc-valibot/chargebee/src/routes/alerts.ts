import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AlertSchema, AlertStatusSchema } from '../components'

const t = initTRPC.create()

export const alertsRouter = t.router({
  getAlertsAlertId: t.procedure
    .input(v.object({ 'alert-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          alert: v.pipe(AlertSchema, v.description('Resource object representing alert.\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertsAlertId: t.procedure
    .input(v.object({ 'alert-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          alert: v.pipe(AlertSchema, v.description('Resource object representing alert.\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertsAlertIdDelete: t.procedure
    .input(v.object({ 'alert-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          alert: v.pipe(AlertSchema, v.description('Resource object representing alert.\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlerts: t.procedure
    .input(
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            10,
          ),
          v.metadata({ examples: [null] }),
        ),
        offset: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
        ),
        id: v.optional(
          v.pipe(
            v.partial(
              v.object({
                in: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.picklist(['usage_exceeded', 'spend_exceeded', 'credit_balance_dropped']),
                  v.description(
                    '* `usage_exceeded` - usage_exceeded\n* `spend_exceeded` - spend_exceeded\n* `credit_balance_dropped` - credit_balance_dropped',
                  ),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        subscription_id: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.picklist(['enabled', 'disabled']),
                  v.description('* `enabled` - enabled\n* `disabled` - disabled'),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          list: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  alert: v.pipe(AlertSchema, v.description('Resource object representing alert')),
                }),
                v.metadata({ examples: [null] }),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          next_offset: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description(
                'Returned only if more results are available. Pass this value as `offset` in the next request to fetch the next page.\n',
              ),
              v.metadata({ examples: [null] }),
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlerts: t.procedure
    .output(
      v.pipe(
        v.object({
          alert: v.pipe(AlertSchema, v.description('Resource object representing alert.\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsAlertIdAlertStatuses: t.procedure
    .input(
      v.object({
        'alert-id': v.string(),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            10,
          ),
          v.metadata({ examples: [null] }),
        ),
        offset: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
        ),
        alarm_status: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.picklist(['within_limit', 'in_alarm']),
                  v.description('* `within_limit` - WITHIN_LIMIT\n* `in_alarm` - IN_ALARM'),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          list: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  alert_status: v.pipe(
                    AlertStatusSchema,
                    v.description('Resource object representing alert_status'),
                  ),
                }),
                v.metadata({ examples: [null] }),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          next_offset: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description(
                'Returned only if more results are available. Pass this value as `offset` in the next request to fetch the next page.\n',
              ),
              v.metadata({ examples: [null] }),
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
