import { type } from 'arktype'

export const TicketTypeSchema = type("'event' | 'general'").describe(
  'Type of ticket being purchased. Use `general` for regular museum entry and `event` for tickets to special events.',
)

export type TicketTypeSchema = typeof TicketTypeSchema.infer

export const DateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
)

export type DateSchema = typeof DateSchema.infer

export const EmailSchema = type('string.email').describe('Email address for ticket purchaser.')

export type EmailSchema = typeof EmailSchema.infer

export const TicketIdSchema = type('string.uuid').describe(
  'Unique identifier for museum ticket. Generated when purchased.',
)

export type TicketIdSchema = typeof TicketIdSchema.infer

export const EventIdSchema = type('string.uuid').describe('Identifier for a special event.')

export type EventIdSchema = typeof EventIdSchema.infer

export const TicketSchema = type({
  'ticketId?': TicketIdSchema,
  ticketDate: DateSchema.describe('Date when this ticket can be used for museum entry.'),
  ticketType: TicketTypeSchema,
  'eventId?': EventIdSchema.describe(
    "Unique identifier for a special event. Required if purchasing tickets for the museum's special events.",
  ),
}).describe('Ticket for museum entry, can be general admission or special event.')

export type TicketSchema = typeof TicketSchema.infer

export const BuyMuseumTicketsSchema = type(type({ 'email?': EmailSchema }))
  .and(TicketSchema)
  .describe('Data to purchase a ticket.')

export type BuyMuseumTicketsSchema = typeof BuyMuseumTicketsSchema.infer

export const TicketMessageSchema = type('string').describe(
  'Confirmation message after a ticket purchase.',
)

export type TicketMessageSchema = typeof TicketMessageSchema.infer

export const TicketConfirmationSchema = type('string').describe(
  'Unique confirmation code used to verify ticket purchase.',
)

export type TicketConfirmationSchema = typeof TicketConfirmationSchema.infer

export const MuseumTicketsConfirmationSchema = type(TicketSchema)
  .and(type({ message: TicketMessageSchema, confirmationCode: TicketConfirmationSchema }))
  .describe('Details for a museum ticket after a successful purchase.')

export type MuseumTicketsConfirmationSchema = typeof MuseumTicketsConfirmationSchema.infer

export const TicketCodeImageSchema = type('File').describe(
  'Image of a ticket with a QR code used for museum or event entry.',
)

export type TicketCodeImageSchema = typeof TicketCodeImageSchema.infer

export const MuseumDailyHoursSchema = type({
  date: DateSchema.describe('Date the operating hours apply to.'),
  timeOpen: type('string')
    .and(/^([01]\d|2[0-3]):?([0-5]\d)$/)
    .describe('Time the museum opens on a specific date. Uses 24 hour time format (`HH:mm`).'),
  timeClose: type('string')
    .and(/^([01]\d|2[0-3]):?([0-5]\d)$/)
    .describe('Time the museum closes on a specific date. Uses 24 hour time format (`HH:mm`).'),
}).describe('Daily operating hours for the museum.')

export type MuseumDailyHoursSchema = typeof MuseumDailyHoursSchema.infer

export const MuseumHoursSchema = type(MuseumDailyHoursSchema)
  .array()
  .describe('List of museum operating hours for a date range.')

export type MuseumHoursSchema = typeof MuseumHoursSchema.infer

export const EventNameSchema = type('string').describe('Name of the special event.')

export type EventNameSchema = typeof EventNameSchema.infer

export const EventLocationSchema = type('string').describe(
  'Location where the special event is held.',
)

export type EventLocationSchema = typeof EventLocationSchema.infer

export const EventDescriptionSchema = type('string').describe('Description of the special event.')

export type EventDescriptionSchema = typeof EventDescriptionSchema.infer

export const EventDatesSchema = type(DateSchema)
  .array()
  .describe('List of planned dates for the special event.')

export type EventDatesSchema = typeof EventDatesSchema.infer

export const EventPriceSchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)
  .describe('Price of a ticket for the special event.')

export type EventPriceSchema = typeof EventPriceSchema.infer

export const SpecialEventFieldsSchema = type({
  'name?': EventNameSchema,
  'location?': EventLocationSchema,
  'eventDescription?': EventDescriptionSchema,
  'dates?': EventDatesSchema,
  'price?': EventPriceSchema,
})

export type SpecialEventFieldsSchema = typeof SpecialEventFieldsSchema.infer

export const SpecialEventSchema = type({
  'eventId?': EventIdSchema,
  name: EventNameSchema,
  location: EventLocationSchema,
  eventDescription: EventDescriptionSchema,
  dates: EventDatesSchema,
  price: EventPriceSchema,
})

export type SpecialEventSchema = typeof SpecialEventSchema.infer

export const SpecialEventCollectionSchema = type(SpecialEventSchema)
  .array()
  .describe('List of upcoming special events.')

export type SpecialEventCollectionSchema = typeof SpecialEventCollectionSchema.infer

export const ErrorSchema = type({ 'type?': 'string', 'title?': 'string' })

export type ErrorSchema = typeof ErrorSchema.infer
