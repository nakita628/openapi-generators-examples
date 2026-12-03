import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'

export const TicketTypeSchema = Schema.Literals(['event', 'general']).annotate({
  description:
    'Type of ticket being purchased. Use `general` for regular museum entry and `event` for tickets to special events.',
  jsonSchemaExamples: ['event'],
})

export type TicketTypeSchema = Schema.Schema.Type<typeof TicketTypeSchema>

export const DateSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ jsonSchemaExamples: ['2023-10-29'] })

export type DateSchema = Schema.Schema.Type<typeof DateSchema>

export const EmailSchema = Schema.String.check(
  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
).annotate({
  description: 'Email address for ticket purchaser.',
  jsonSchemaExamples: ['museum-lover@example.com'],
})

export type EmailSchema = Schema.Schema.Type<typeof EmailSchema>

export const TicketIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  description: 'Unique identifier for museum ticket. Generated when purchased.',
  jsonSchemaExamples: ['a54a57ca-36f8-421b-a6b4-2e8f26858a4c'],
})

export type TicketIdSchema = Schema.Schema.Type<typeof TicketIdSchema>

export const EventIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  description: 'Identifier for a special event.',
  jsonSchemaExamples: ['3be6453c-03eb-4357-ae5a-984a0e574a54'],
})

export type EventIdSchema = Schema.Schema.Type<typeof EventIdSchema>

export const TicketSchema = Schema.Struct({
  ticketId: Schema.optionalKey(TicketIdSchema),
  ticketDate: DateSchema.annotate({
    description: 'Date when this ticket can be used for museum entry.',
  }),
  ticketType: TicketTypeSchema,
  eventId: Schema.optionalKey(
    EventIdSchema.annotate({
      description:
        "Unique identifier for a special event. Required if purchasing tickets for the museum's special events.",
    }),
  ),
}).annotate({ description: 'Ticket for museum entry, can be general admission or special event.' })

export type TicketSchema = Schema.Schema.Type<typeof TicketSchema>

export const BuyMuseumTicketsSchema = (() => {
  const M0 = Schema.Struct({ email: Schema.optionalKey(EmailSchema) })
  const M1 = TicketSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Data to purchase a ticket.' })

export type BuyMuseumTicketsSchema = Schema.Schema.Type<typeof BuyMuseumTicketsSchema>

export const TicketMessageSchema = Schema.String.annotate({
  description: 'Confirmation message after a ticket purchase.',
  jsonSchemaExamples: ['Museum general entry ticket purchased'],
})

export type TicketMessageSchema = Schema.Schema.Type<typeof TicketMessageSchema>

export const TicketConfirmationSchema = Schema.String.annotate({
  description: 'Unique confirmation code used to verify ticket purchase.',
  jsonSchemaExamples: ['ticket-event-a98c8f-7eb12'],
})

export type TicketConfirmationSchema = Schema.Schema.Type<typeof TicketConfirmationSchema>

export const MuseumTicketsConfirmationSchema = (() => {
  const M0 = TicketSchema
  const M1 = Schema.Struct({
    message: TicketMessageSchema,
    confirmationCode: TicketConfirmationSchema,
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Details for a museum ticket after a successful purchase.' })

export type MuseumTicketsConfirmationSchema = Schema.Schema.Type<
  typeof MuseumTicketsConfirmationSchema
>

export const TicketCodeImageSchema = Schema.instanceOf(File).annotate({
  description: 'Image of a ticket with a QR code used for museum or event entry.',
})

export type TicketCodeImageSchema = Schema.Schema.Type<typeof TicketCodeImageSchema>

export const MuseumDailyHoursSchema = Schema.Struct({
  date: DateSchema.annotate({
    description: 'Date the operating hours apply to.',
    jsonSchemaExamples: ['2024-12-31'],
  }),
  timeOpen: Schema.String.check(Schema.isPattern(/^([01]\d|2[0-3]):?([0-5]\d)$/)).annotate({
    description: 'Time the museum opens on a specific date. Uses 24 hour time format (`HH:mm`).',
    jsonSchemaExamples: ['09:00'],
  }),
  timeClose: Schema.String.check(Schema.isPattern(/^([01]\d|2[0-3]):?([0-5]\d)$/)).annotate({
    description: 'Time the museum closes on a specific date. Uses 24 hour time format (`HH:mm`).',
    jsonSchemaExamples: ['18:00'],
  }),
}).annotate({ description: 'Daily operating hours for the museum.' })

export type MuseumDailyHoursSchema = Schema.Schema.Type<typeof MuseumDailyHoursSchema>

export const MuseumHoursSchema = Schema.Array(MuseumDailyHoursSchema).annotate({
  description: 'List of museum operating hours for a date range.',
})

export type MuseumHoursSchema = Schema.Schema.Type<typeof MuseumHoursSchema>

export const EventNameSchema = Schema.String.annotate({
  description: 'Name of the special event.',
  jsonSchemaExamples: ['Pirate Coding Workshop'],
})

export type EventNameSchema = Schema.Schema.Type<typeof EventNameSchema>

export const EventLocationSchema = Schema.String.annotate({
  description: 'Location where the special event is held.',
  jsonSchemaExamples: ['Computer Room'],
})

export type EventLocationSchema = Schema.Schema.Type<typeof EventLocationSchema>

export const EventDescriptionSchema = Schema.String.annotate({
  description: 'Description of the special event.',
  jsonSchemaExamples: [
    'Captain Blackbeard shares his love of the C...language. And possibly Arrrrr (R lang).',
  ],
})

export type EventDescriptionSchema = Schema.Schema.Type<typeof EventDescriptionSchema>

export const EventDatesSchema = Schema.Array(DateSchema).annotate({
  description: 'List of planned dates for the special event.',
})

export type EventDatesSchema = Schema.Schema.Type<typeof EventDatesSchema>

export const EventPriceSchema = Schema.Number.check(
  Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
).annotate({ description: 'Price of a ticket for the special event.', jsonSchemaExamples: [25] })

export type EventPriceSchema = Schema.Schema.Type<typeof EventPriceSchema>

export const SpecialEventFieldsSchema = Schema.Struct({
  name: Schema.optionalKey(EventNameSchema),
  location: Schema.optionalKey(EventLocationSchema),
  eventDescription: Schema.optionalKey(EventDescriptionSchema),
  dates: Schema.optionalKey(EventDatesSchema),
  price: Schema.optionalKey(EventPriceSchema),
})

export type SpecialEventFieldsSchema = Schema.Schema.Type<typeof SpecialEventFieldsSchema>

export const SpecialEventSchema = Schema.Struct({
  eventId: Schema.optionalKey(EventIdSchema),
  name: EventNameSchema,
  location: EventLocationSchema,
  eventDescription: EventDescriptionSchema,
  dates: EventDatesSchema,
  price: EventPriceSchema,
})

export type SpecialEventSchema = Schema.Schema.Type<typeof SpecialEventSchema>

export const SpecialEventCollectionSchema = Schema.Array(SpecialEventSchema).annotate({
  description: 'List of upcoming special events.',
})

export type SpecialEventCollectionSchema = Schema.Schema.Type<typeof SpecialEventCollectionSchema>

export const ErrorSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['object'] })),
  title: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Validation failed'] })),
})

export type ErrorSchema = Schema.Schema.Type<typeof ErrorSchema>
