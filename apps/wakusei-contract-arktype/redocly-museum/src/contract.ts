import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 30'),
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
      type({
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 30'),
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
    .input(type({ eventId: type('string.uuid') }))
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
    .input(type({ eventId: type('string.uuid') })),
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
      type({
        eventId: type('string.uuid'),
        'name?': EventNameSchema,
        'location?': EventLocationSchema,
        'eventDescription?': EventDescriptionSchema,
        'dates?': EventDatesSchema,
        'price?': EventPriceSchema,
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
    .input(type({ ticketId: type('string.uuid') })),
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
