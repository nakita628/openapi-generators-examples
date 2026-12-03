import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      webhook_type: z.literal('alert.resolved'),
      object_type: z.literal('resolved_alert'),
      organization_id: z
        .uuid()
        .meta({
          description: 'Unique identifier of the organization, created by Lago.',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      resolved_alert: ResolvedAlertObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
