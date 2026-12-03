import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  BuyMuseumTicketsSchema,
  EventDatesSchema,
  EventDescriptionSchema,
  EventLocationSchema,
  EventNameSchema,
  EventPriceSchema,
  MuseumHoursSchema,
  MuseumTicketsConfirmationSchema,
  SpecialEventCollectionSchema,
  SpecialEventSchema,
} from './components'

export const contract = {
  getMuseumHours: oc
    .route({
      method: 'GET',
      path: '/museum-hours',
      tags: ['Operations'],
      summary: 'Get museum hours',
      description: 'Get upcoming museum operating hours.',
      successDescription: 'Success.',
    })
    .input(
      z.object({
        startDate: z.iso
          .date()
          .meta({ examples: ['2023-02-23'] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(30),
          )
          .default(10)
          .meta({ examples: [15] })
          .exactOptional(),
      }),
    )
    .output(MuseumHoursSchema),
  getSpecialEvents: oc
    .route({
      method: 'GET',
      path: '/special-events',
      tags: ['Events'],
      summary: 'List special events',
      description: 'Return a list of upcoming special events at the museum.',
      successDescription: 'Success.',
    })
    .input(
      z.object({
        startDate: z.iso
          .date()
          .meta({ examples: ['2023-02-23'] })
          .exactOptional(),
        endDate: z.iso
          .date()
          .meta({ examples: ['2023-04-18'] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(30),
          )
          .default(10)
          .meta({ examples: [15] })
          .exactOptional(),
      }),
    )
    .output(SpecialEventCollectionSchema),
  postSpecialEvents: oc
    .route({
      method: 'POST',
      path: '/special-events',
      tags: ['Events'],
      summary: 'Create special events',
      description: 'Creates a new special event for the museum.',
      successStatus: 201,
      successDescription: 'Created.',
    })
    .input(SpecialEventSchema)
    .output(SpecialEventSchema),
  getSpecialEventsEventId: oc
    .route({
      method: 'GET',
      path: '/special-events/{eventId}',
      tags: ['Events'],
      summary: 'Get special event',
      description: 'Get details about a special event.',
      successDescription: 'Success.',
    })
    .input(
      z.object({ eventId: z.uuid().meta({ examples: ['dad4bce8-f5cb-4078-a211-995864315e39'] }) }),
    )
    .output(SpecialEventSchema),
  deleteSpecialEventsEventId: oc
    .route({
      method: 'DELETE',
      path: '/special-events/{eventId}',
      tags: ['Events'],
      summary: 'Delete special event',
      description:
        'Delete a special event from the collection. Allows museum to cancel planned events.',
      successStatus: 204,
      successDescription: 'Success - no content.',
    })
    .input(
      z.object({ eventId: z.uuid().meta({ examples: ['dad4bce8-f5cb-4078-a211-995864315e39'] }) }),
    ),
  patchSpecialEventsEventId: oc
    .route({
      method: 'PATCH',
      path: '/special-events/{eventId}',
      tags: ['Events'],
      summary: 'Update special event',
      description: 'Update the details of a special event.',
      successDescription: 'Success.',
    })
    .input(
      z.object({
        eventId: z.uuid().meta({ examples: ['dad4bce8-f5cb-4078-a211-995864315e39'] }),
        name: EventNameSchema.exactOptional(),
        location: EventLocationSchema.exactOptional(),
        eventDescription: EventDescriptionSchema.exactOptional(),
        dates: EventDatesSchema.exactOptional(),
        price: EventPriceSchema.exactOptional(),
      }),
    )
    .output(SpecialEventSchema),
  postTickets: oc
    .route({
      method: 'POST',
      path: '/tickets',
      tags: ['Tickets'],
      summary: 'Buy museum tickets',
      description: 'Purchase museum tickets for general entry or special events.',
      successStatus: 201,
      successDescription: 'Created.',
    })
    .input(BuyMuseumTicketsSchema)
    .output(MuseumTicketsConfirmationSchema),
  getTicketsTicketIdQr: oc
    .route({
      method: 'GET',
      path: '/tickets/{ticketId}/qr',
      tags: ['Tickets'],
      summary: 'Get ticket QR code',
      description: 'Return an image of your ticket with scannable QR code. Used for event entry.',
      successDescription: 'Scannable event ticket in image format.',
    })
    .input(
      z.object({ ticketId: z.uuid().meta({ examples: ['a54a57ca-36f8-421b-a6b4-2e8f26858a4c'] }) }),
    ),
  postPublishNewEvent: oc
    .route({
      method: 'POST',
      path: '/publishNewEvent',
      tags: ['Events'],
      summary: 'New special event added',
      description: 'Publish details of a new or updated event.',
      successStatus: 202,
      successDescription: 'Data accepted.',
    })
    .input(SpecialEventSchema),
}
