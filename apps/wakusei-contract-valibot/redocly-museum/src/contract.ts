import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        startDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2023-02-23'] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ examples: [2], default: 1 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 30 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(30),
              ),
              '10',
            ),
            v.metadata({ examples: [15], default: 10 }),
          ),
        ),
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
      v.object({
        startDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2023-02-23'] }),
          ),
        ),
        endDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2023-04-18'] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ examples: [2], default: 1 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 30 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(30),
              ),
              '10',
            ),
            v.metadata({ examples: [15], default: 10 }),
          ),
        ),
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
      v.object({
        eventId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['dad4bce8-f5cb-4078-a211-995864315e39'] }),
        ),
      }),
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
      v.object({
        eventId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['dad4bce8-f5cb-4078-a211-995864315e39'] }),
        ),
      }),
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
      v.object({
        eventId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['dad4bce8-f5cb-4078-a211-995864315e39'] }),
        ),
        name: v.optional(EventNameSchema),
        location: v.optional(EventLocationSchema),
        eventDescription: v.optional(EventDescriptionSchema),
        dates: v.optional(EventDatesSchema),
        price: v.optional(EventPriceSchema),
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
      v.object({
        ticketId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['a54a57ca-36f8-421b-a6b4-2e8f26858a4c'] }),
        ),
      }),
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
