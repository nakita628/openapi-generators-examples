import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const alertsRouter = t.router({
  getAlerts: t.procedure
    .output(
      v.pipe(
        v.array(
          v.object({
            created_at: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('A Unix timestamp indicating when the alert was created.'),
            ),
            email_to: v.pipe(
              v.string(),
              v.description('The email address that the alert will be sent to.'),
            ),
            frequency: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example, "daily", "weekly", or "monthly".',
                ),
              ),
            ),
            id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The ID of the alert.')),
            percentage: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
                ),
              ),
            ),
            type: v.pipe(
              v.picklist(['usage_limit', 'stats_notification']),
              v.description('The type of alert.'),
            ),
            updated_at: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('A Unix timestamp indicating when the alert was last modified.'),
              ),
            ),
          }),
        ),
        v.description('The list of alerts.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlerts: t.procedure
    .input(
      v.pipe(
        v.object({
          email_to: v.pipe(
            v.nullable(v.pipe(v.string(), v.email())),
            v.description(
              'The email address the alert will be sent to.\nExample: test@example.com',
            ),
          ),
          frequency: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Required for stats_notification. How frequently the alert will be sent.\nExample: daily',
              ),
            ),
          ),
          percentage: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Required for usage_alert. When this usage threshold is reached, the alert will be sent.\nExample: 90',
              ),
            ),
          ),
          type: v.pipe(
            v.picklist(['stats_notification', 'usage_limit']),
            v.description(
              'The type of alert you want to create. Can be either usage_limit or stats_notification.\nExample: usage_limit',
            ),
          ),
        }),
        v.metadata({
          examples: [
            { email_to: 'example@example.com', frequency: 'daily', type: 'stats_notification' },
          ],
        }),
      ),
    )
    .output(
      v.object({
        created_at: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('A Unix timestamp indicating when the alert was created.'),
        ),
        email_to: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('The email address that the alert will be sent to.'),
        ),
        frequency: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example, "daily", "weekly", or "monthly".',
            ),
          ),
        ),
        id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The ID of the alert.')),
        percentage: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              '"If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
            ),
          ),
        ),
        type: v.pipe(v.string(), v.description('The type of alert.')),
        updated_at: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('A Unix timestamp indicating when the alert was last modified.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsAlertId: t.procedure
    .input(v.object({ alert_id: v.pipe(v.number(), v.integer()) }))
    .output(
      v.object({
        created_at: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('A Unix timestamp indicating when the alert was created.'),
        ),
        email_to: v.pipe(
          v.string(),
          v.description('The email address that the alert will be sent to.'),
        ),
        frequency: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example: "daily", "weekly", or "monthly".',
            ),
          ),
        ),
        id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The ID of the alert.')),
        percentage: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
            ),
          ),
        ),
        type: v.pipe(
          v.picklist(['usage_alert', 'stats_notification']),
          v.description('The type of alert.'),
        ),
        updated_at: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('A Unix timestamp indicating when the alert was last modified.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAlertsAlertId: t.procedure
    .input(v.object({ alert_id: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAlertsAlertId: t.procedure
    .input(
      v.object({
        alert_id: v.pipe(v.number(), v.integer()),
        email_to: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The new email address you want your alert to be sent to.\nExample: test@example.com',
            ),
          ),
        ),
        frequency: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The new frequency at which to send the stats_notification alert.\nExample: monthly',
            ),
          ),
        ),
        percentage: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The new percentage threshold at which the usage_limit alert will be sent.\nExample: 90',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        created_at: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('A Unix timestamp indicating when the alert was created.'),
        ),
        email_to: v.pipe(
          v.string(),
          v.description('The email address that the alert will be sent to.'),
        ),
        frequency: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example: "daily", "weekly", or "monthly".',
            ),
          ),
        ),
        id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The ID of the alert.')),
        percentage: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
            ),
          ),
        ),
        type: v.pipe(
          v.picklist(['usage_alert', 'stats_notification']),
          v.description('The type of alert.'),
        ),
        updated_at: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('A Unix timestamp indicating when the alert was last modified.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
