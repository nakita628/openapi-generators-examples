import * as v from 'valibot'

export const TicketTypeSchema = v.pipe(
  v.picklist(['event', 'general']),
  v.description(
    'Type of ticket being purchased. Use `general` for regular museum entry and `event` for tickets to special events.',
  ),
  v.metadata({ examples: ['event'] }),
)

export type TicketTypeSchema = v.InferOutput<typeof TicketTypeSchema>

export const DateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.metadata({ examples: ['2023-10-29'] }),
)

export type DateSchema = v.InferOutput<typeof DateSchema>

export const EmailSchema = v.pipe(
  v.pipe(v.string(), v.email()),
  v.description('Email address for ticket purchaser.'),
  v.metadata({ examples: ['museum-lover@example.com'] }),
)

export type EmailSchema = v.InferOutput<typeof EmailSchema>

export const TicketIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.description('Unique identifier for museum ticket. Generated when purchased.'),
  v.metadata({ examples: ['a54a57ca-36f8-421b-a6b4-2e8f26858a4c'] }),
)

export type TicketIdSchema = v.InferOutput<typeof TicketIdSchema>

export const EventIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.description('Identifier for a special event.'),
  v.metadata({ examples: ['3be6453c-03eb-4357-ae5a-984a0e574a54'] }),
)

export type EventIdSchema = v.InferOutput<typeof EventIdSchema>

export const TicketSchema = v.pipe(
  v.object({
    ticketId: v.optional(TicketIdSchema),
    ticketDate: v.pipe(
      DateSchema,
      v.description('Date when this ticket can be used for museum entry.'),
    ),
    ticketType: TicketTypeSchema,
    eventId: v.optional(
      v.pipe(
        EventIdSchema,
        v.description(
          "Unique identifier for a special event. Required if purchasing tickets for the museum's special events.",
        ),
      ),
    ),
  }),
  v.description('Ticket for museum entry, can be general admission or special event.'),
)

export type TicketSchema = v.InferOutput<typeof TicketSchema>

export const BuyMuseumTicketsSchema = v.pipe(
  v.intersect([v.partial(v.object({ email: EmailSchema })), TicketSchema]),
  v.description('Data to purchase a ticket.'),
)

export type BuyMuseumTicketsSchema = v.InferOutput<typeof BuyMuseumTicketsSchema>

export const TicketMessageSchema = v.pipe(
  v.string(),
  v.description('Confirmation message after a ticket purchase.'),
  v.metadata({ examples: ['Museum general entry ticket purchased'] }),
)

export type TicketMessageSchema = v.InferOutput<typeof TicketMessageSchema>

export const TicketConfirmationSchema = v.pipe(
  v.string(),
  v.description('Unique confirmation code used to verify ticket purchase.'),
  v.metadata({ examples: ['ticket-event-a98c8f-7eb12'] }),
)

export type TicketConfirmationSchema = v.InferOutput<typeof TicketConfirmationSchema>

export const MuseumTicketsConfirmationSchema = v.pipe(
  v.intersect([
    TicketSchema,
    v.object({ message: TicketMessageSchema, confirmationCode: TicketConfirmationSchema }),
  ]),
  v.description('Details for a museum ticket after a successful purchase.'),
)

export type MuseumTicketsConfirmationSchema = v.InferOutput<typeof MuseumTicketsConfirmationSchema>

export const TicketCodeImageSchema = v.pipe(
  v.file(),
  v.description('Image of a ticket with a QR code used for museum or event entry.'),
)

export type TicketCodeImageSchema = v.InferOutput<typeof TicketCodeImageSchema>

export const MuseumDailyHoursSchema = v.pipe(
  v.object({
    date: v.pipe(
      DateSchema,
      v.description('Date the operating hours apply to.'),
      v.metadata({ examples: ['2024-12-31'] }),
    ),
    timeOpen: v.pipe(
      v.pipe(v.string(), v.regex(/^([01]\d|2[0-3]):?([0-5]\d)$/)),
      v.description(
        'Time the museum opens on a specific date. Uses 24 hour time format (`HH:mm`).',
      ),
      v.metadata({ examples: ['09:00'] }),
    ),
    timeClose: v.pipe(
      v.pipe(v.string(), v.regex(/^([01]\d|2[0-3]):?([0-5]\d)$/)),
      v.description(
        'Time the museum closes on a specific date. Uses 24 hour time format (`HH:mm`).',
      ),
      v.metadata({ examples: ['18:00'] }),
    ),
  }),
  v.description('Daily operating hours for the museum.'),
)

export type MuseumDailyHoursSchema = v.InferOutput<typeof MuseumDailyHoursSchema>

export const MuseumHoursSchema = v.pipe(
  v.array(MuseumDailyHoursSchema),
  v.description('List of museum operating hours for a date range.'),
)

export type MuseumHoursSchema = v.InferOutput<typeof MuseumHoursSchema>

export const EventNameSchema = v.pipe(
  v.string(),
  v.description('Name of the special event.'),
  v.metadata({ examples: ['Pirate Coding Workshop'] }),
)

export type EventNameSchema = v.InferOutput<typeof EventNameSchema>

export const EventLocationSchema = v.pipe(
  v.string(),
  v.description('Location where the special event is held.'),
  v.metadata({ examples: ['Computer Room'] }),
)

export type EventLocationSchema = v.InferOutput<typeof EventLocationSchema>

export const EventDescriptionSchema = v.pipe(
  v.string(),
  v.description('Description of the special event.'),
  v.metadata({
    examples: [
      'Captain Blackbeard shares his love of the C...language. And possibly Arrrrr (R lang).',
    ],
  }),
)

export type EventDescriptionSchema = v.InferOutput<typeof EventDescriptionSchema>

export const EventDatesSchema = v.pipe(
  v.array(DateSchema),
  v.description('List of planned dates for the special event.'),
)

export type EventDatesSchema = v.InferOutput<typeof EventDatesSchema>

export const EventPriceSchema = v.pipe(
  v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  v.description('Price of a ticket for the special event.'),
  v.metadata({ examples: [25] }),
)

export type EventPriceSchema = v.InferOutput<typeof EventPriceSchema>

export const SpecialEventFieldsSchema = v.partial(
  v.object({
    name: EventNameSchema,
    location: EventLocationSchema,
    eventDescription: EventDescriptionSchema,
    dates: EventDatesSchema,
    price: EventPriceSchema,
  }),
)

export type SpecialEventFieldsSchema = v.InferOutput<typeof SpecialEventFieldsSchema>

export const SpecialEventSchema = v.object({
  eventId: v.optional(EventIdSchema),
  name: EventNameSchema,
  location: EventLocationSchema,
  eventDescription: EventDescriptionSchema,
  dates: EventDatesSchema,
  price: EventPriceSchema,
})

export type SpecialEventSchema = v.InferOutput<typeof SpecialEventSchema>

export const SpecialEventCollectionSchema = v.pipe(
  v.array(SpecialEventSchema),
  v.description('List of upcoming special events.'),
)

export type SpecialEventCollectionSchema = v.InferOutput<typeof SpecialEventCollectionSchema>

export const ErrorSchema = v.partial(
  v.object({
    type: v.pipe(v.string(), v.metadata({ examples: ['object'] })),
    title: v.pipe(v.string(), v.metadata({ examples: ['Validation failed'] })),
  }),
)

export type ErrorSchema = v.InferOutput<typeof ErrorSchema>
