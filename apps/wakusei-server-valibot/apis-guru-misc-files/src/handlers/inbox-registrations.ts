import { os } from '@orpc/server'
import * as v from 'valibot'
import { InboxRegistrationEntitySchema } from '../components'

export const getInboxRegistrations = os
  .route({
    method: 'GET',
    path: '/inbox_registrations',
    tags: ['inbox_registrations'],
    summary: 'List Inbox Registrations',
    description: 'List Inbox Registrations',
    successDescription: 'A list of InboxRegistrations objects.',
  })
  .input(
    v.object({
      cursor: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      folder_behavior_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(v.array(InboxRegistrationEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
