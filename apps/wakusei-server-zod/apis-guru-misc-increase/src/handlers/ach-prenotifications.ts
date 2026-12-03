import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AchPrenotificationListSchema,
  AchPrenotificationSchema,
  CreateAnAchPrenotificationParametersSchema,
} from '../components'

export const getAchPrenotifications = os
  .route({
    method: 'GET',
    path: '/ach_prenotifications',
    summary: 'List ACH Prenotifications',
    successDescription: 'ACH Prenotification List',
  })
  .input(
    z.object({
      cursor: z
        .string()
        .meta({ description: 'Return the page of entries after this one.' })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .meta({
          description:
            'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        })
        .exactOptional(),
      'created_at.after': z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        })
        .exactOptional(),
      'created_at.before': z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        })
        .exactOptional(),
      'created_at.on_or_after': z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        })
        .exactOptional(),
      'created_at.on_or_before': z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        })
        .exactOptional(),
    }),
  )
  .output(AchPrenotificationListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAchPrenotifications = os
  .route({
    method: 'POST',
    path: '/ach_prenotifications',
    summary: 'Create an ACH Prenotification',
    successDescription: 'ACH Prenotification',
  })
  .input(CreateAnAchPrenotificationParametersSchema)
  .output(AchPrenotificationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAchPrenotificationsAchPrenotificationId = os
  .route({
    method: 'GET',
    path: '/ach_prenotifications/{ach_prenotification_id}',
    summary: 'Retrieve an ACH Prenotification',
    successDescription: 'ACH Prenotification',
  })
  .input(
    z.object({
      ach_prenotification_id: z
        .string()
        .meta({ description: 'The identifier of the ACH Prenotification to retrieve.' }),
    }),
  )
  .output(AchPrenotificationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
