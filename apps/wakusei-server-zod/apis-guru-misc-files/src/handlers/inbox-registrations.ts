import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      folder_behavior_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(InboxRegistrationEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
