import { os } from '@orpc/server'
import * as v from 'valibot'
import { ResolvedAlertObjectSchema } from '../components'

export const postAlertResolved = os
  .route({
    method: 'POST',
    path: '/alert_resolved',
    summary: 'An alert was resolved',
    description:
      'One or more thresholds that had triggered the alert are no longer in alarm.\n\nOnly thresholds with `resolved` in their `notify_on` are announced, and only when Lago recorded an alarm for their code. A threshold that was already in alarm when it was created or opted in is recorded silently, so its first recovery is announced without an earlier `alert.triggered`. Pairing is by threshold code: a threshold replaced by another one with the same code resolves the alarm the first one raised.',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    v.object({
      webhook_type: v.literal('alert.resolved'),
      object_type: v.literal('resolved_alert'),
      organization_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier of the organization, created by Lago.'),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
      resolved_alert: ResolvedAlertObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
