import { os } from '@orpc/server'
import * as v from 'valibot'
import { NotificationEventConditionSchema, PaginationMetaSchema } from '../components'

export const getNotificationEventConditions = os
  .route({
    method: 'GET',
    path: '/notification_event_conditions',
    tags: ['Notifications'],
    summary: 'List all Notifications Events Conditions',
    description: 'Returns a list of your notifications events conditions.',
    successDescription: 'Returns a list of notification event conditions available.',
  })
  .input(
    v.object({
      'page[number]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      'page[size]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      'filter[associated_record_type][eq]': v.optional(
        v.pipe(v.picklist(['account', 'phone_number']), v.metadata({ examples: ['phone_number'] })),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({ data: v.array(NotificationEventConditionSchema), meta: PaginationMetaSchema }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
