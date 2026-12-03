import * as z from 'zod'

export const TicketTypeSchema = z
  .enum(['event', 'general'])
  .meta({
    description:
      'Type of ticket being purchased. Use `general` for regular museum entry and `event` for tickets to special events.',
    examples: ['event'],
  })

export type TicketTypeSchema = z.infer<typeof TicketTypeSchema>

export const DateSchema = z.iso.date().meta({ examples: ['2023-10-29'] })

export type DateSchema = z.infer<typeof DateSchema>

export const EmailSchema = z
  .email()
  .meta({
    description: 'Email address for ticket purchaser.',
    examples: ['museum-lover@example.com'],
  })

export type EmailSchema = z.infer<typeof EmailSchema>

export const TicketIdSchema = z
  .uuid()
  .meta({
    description: 'Unique identifier for museum ticket. Generated when purchased.',
    examples: ['a54a57ca-36f8-421b-a6b4-2e8f26858a4c'],
  })

export type TicketIdSchema = z.infer<typeof TicketIdSchema>

export const EventIdSchema = z
  .uuid()
  .meta({
    description: 'Identifier for a special event.',
    examples: ['3be6453c-03eb-4357-ae5a-984a0e574a54'],
  })

export type EventIdSchema = z.infer<typeof EventIdSchema>

export const TicketSchema = z
  .object({
    ticketId: TicketIdSchema.exactOptional(),
    ticketDate: DateSchema.meta({
      description: 'Date when this ticket can be used for museum entry.',
    }),
    ticketType: TicketTypeSchema,
    eventId: EventIdSchema.meta({
      description:
        "Unique identifier for a special event. Required if purchasing tickets for the museum's special events.",
    }).exactOptional(),
  })
  .meta({ description: 'Ticket for museum entry, can be general admission or special event.' })

export type TicketSchema = z.infer<typeof TicketSchema>

export const BuyMuseumTicketsSchema = z
  .intersection(z.object({ email: EmailSchema.exactOptional() }), TicketSchema)
  .meta({ description: 'Data to purchase a ticket.' })

export type BuyMuseumTicketsSchema = z.infer<typeof BuyMuseumTicketsSchema>

export const TicketMessageSchema = z
  .string()
  .meta({
    description: 'Confirmation message after a ticket purchase.',
    examples: ['Museum general entry ticket purchased'],
  })

export type TicketMessageSchema = z.infer<typeof TicketMessageSchema>

export const TicketConfirmationSchema = z
  .string()
  .meta({
    description: 'Unique confirmation code used to verify ticket purchase.',
    examples: ['ticket-event-a98c8f-7eb12'],
  })

export type TicketConfirmationSchema = z.infer<typeof TicketConfirmationSchema>

export const MuseumTicketsConfirmationSchema = z
  .intersection(
    TicketSchema,
    z.object({ message: TicketMessageSchema, confirmationCode: TicketConfirmationSchema }),
  )
  .meta({ description: 'Details for a museum ticket after a successful purchase.' })

export type MuseumTicketsConfirmationSchema = z.infer<typeof MuseumTicketsConfirmationSchema>

export const TicketCodeImageSchema = z
  .file()
  .meta({ description: 'Image of a ticket with a QR code used for museum or event entry.' })

export type TicketCodeImageSchema = z.infer<typeof TicketCodeImageSchema>

export const MuseumDailyHoursSchema = z
  .object({
    date: DateSchema.meta({
      description: 'Date the operating hours apply to.',
      examples: ['2024-12-31'],
    }),
    timeOpen: z
      .string()
      .regex(/^([01]\d|2[0-3]):?([0-5]\d)$/)
      .meta({
        description:
          'Time the museum opens on a specific date. Uses 24 hour time format (`HH:mm`).',
        examples: ['09:00'],
      }),
    timeClose: z
      .string()
      .regex(/^([01]\d|2[0-3]):?([0-5]\d)$/)
      .meta({
        description:
          'Time the museum closes on a specific date. Uses 24 hour time format (`HH:mm`).',
        examples: ['18:00'],
      }),
  })
  .meta({ description: 'Daily operating hours for the museum.' })

export type MuseumDailyHoursSchema = z.infer<typeof MuseumDailyHoursSchema>

export const MuseumHoursSchema = z
  .array(MuseumDailyHoursSchema)
  .meta({ description: 'List of museum operating hours for a date range.' })

export type MuseumHoursSchema = z.infer<typeof MuseumHoursSchema>

export const EventNameSchema = z
  .string()
  .meta({ description: 'Name of the special event.', examples: ['Pirate Coding Workshop'] })

export type EventNameSchema = z.infer<typeof EventNameSchema>

export const EventLocationSchema = z
  .string()
  .meta({ description: 'Location where the special event is held.', examples: ['Computer Room'] })

export type EventLocationSchema = z.infer<typeof EventLocationSchema>

export const EventDescriptionSchema = z
  .string()
  .meta({
    description: 'Description of the special event.',
    examples: [
      'Captain Blackbeard shares his love of the C...language. And possibly Arrrrr (R lang).',
    ],
  })

export type EventDescriptionSchema = z.infer<typeof EventDescriptionSchema>

export const EventDatesSchema = z
  .array(DateSchema)
  .meta({ description: 'List of planned dates for the special event.' })

export type EventDatesSchema = z.infer<typeof EventDatesSchema>

export const EventPriceSchema = z
  .float32()
  .meta({ description: 'Price of a ticket for the special event.', examples: [25] })

export type EventPriceSchema = z.infer<typeof EventPriceSchema>

export const SpecialEventFieldsSchema = z.object({
  name: EventNameSchema.exactOptional(),
  location: EventLocationSchema.exactOptional(),
  eventDescription: EventDescriptionSchema.exactOptional(),
  dates: EventDatesSchema.exactOptional(),
  price: EventPriceSchema.exactOptional(),
})

export type SpecialEventFieldsSchema = z.infer<typeof SpecialEventFieldsSchema>

export const SpecialEventSchema = z.object({
  eventId: EventIdSchema.exactOptional(),
  name: EventNameSchema,
  location: EventLocationSchema,
  eventDescription: EventDescriptionSchema,
  dates: EventDatesSchema,
  price: EventPriceSchema,
})

export type SpecialEventSchema = z.infer<typeof SpecialEventSchema>

export const SpecialEventCollectionSchema = z
  .array(SpecialEventSchema)
  .meta({ description: 'List of upcoming special events.' })

export type SpecialEventCollectionSchema = z.infer<typeof SpecialEventCollectionSchema>

export const ErrorSchema = z.object({
  type: z
    .string()
    .meta({ examples: ['object'] })
    .exactOptional(),
  title: z
    .string()
    .meta({ examples: ['Validation failed'] })
    .exactOptional(),
})

export type ErrorSchema = z.infer<typeof ErrorSchema>
