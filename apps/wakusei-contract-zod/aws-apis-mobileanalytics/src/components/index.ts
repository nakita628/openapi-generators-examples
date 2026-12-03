import * as z from 'zod'

export const String50CharsSchema = z.string().min(1).max(50)

export type String50CharsSchema = z.infer<typeof String50CharsSchema>

export const ISO8601TimestampSchema = z.string()

export type ISO8601TimestampSchema = z.infer<typeof ISO8601TimestampSchema>

export const LongSchema = z.int()

export type LongSchema = z.infer<typeof LongSchema>

export const SessionSchema = z
  .object({
    id: z
      .intersection(
        String50CharsSchema,
        z.any().meta({ description: 'A unique identifier for the session' }),
      )
      .exactOptional(),
    duration: z
      .intersection(LongSchema, z.any().meta({ description: 'The duration of the session.' }))
      .exactOptional(),
    startTimestamp: z
      .intersection(
        ISO8601TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time the event started in ISO 8601 standard date time format. For example, 2014-06-30T19:07:47.885Z',
          }),
      )
      .exactOptional(),
    stopTimestamp: z
      .intersection(
        ISO8601TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time the event terminated in ISO 8601 standard date time format. For example, 2014-06-30T19:07:47.885Z',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the session. Session information is required on ALL events.' })

export type SessionSchema = z.infer<typeof SessionSchema>

export const String10CharsSchema = z.string().min(1).max(10)

export type String10CharsSchema = z.infer<typeof String10CharsSchema>

export const String0to1000CharsSchema = z.string().min(0).max(1000)

export type String0to1000CharsSchema = z.infer<typeof String0to1000CharsSchema>

export const MapOfStringToStringSchema = z.record(z.string(), String0to1000CharsSchema)

export type MapOfStringToStringSchema = z.infer<typeof MapOfStringToStringSchema>

export const DoubleSchema = z.number()

export type DoubleSchema = z.infer<typeof DoubleSchema>

export const MapOfStringToNumberSchema = z.record(z.string(), DoubleSchema)

export type MapOfStringToNumberSchema = z.infer<typeof MapOfStringToNumberSchema>

export const EventSchema = z
  .object({
    eventType: z.intersection(
      String50CharsSchema,
      z
        .any()
        .meta({
          description:
            'A name signifying an event that occurred in your app. This is used for grouping and aggregating like events together for reporting purposes.',
        }),
    ),
    timestamp: z.intersection(
      ISO8601TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The time the event occurred in ISO 8601 standard date time format. For example, 2014-06-30T19:07:47.885Z',
        }),
    ),
    session: z
      .intersection(
        SessionSchema,
        z.any().meta({ description: 'The session the event occured within. ' }),
      )
      .exactOptional(),
    version: z
      .intersection(String10CharsSchema, z.any().meta({ description: 'The version of the event.' }))
      .exactOptional(),
    attributes: z
      .intersection(
        MapOfStringToStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>A collection of key-value pairs that give additional context to the event. The key-value pairs are specified by the developer.</p> <p>This collection can be empty or the attribute object can be omitted.</p>',
          }),
      )
      .exactOptional(),
    metrics: z
      .intersection(
        MapOfStringToNumberSchema,
        z
          .any()
          .meta({
            description:
              '<p>A collection of key-value pairs that gives additional, measurable context to the event. The key-value pairs are specified by the developer.</p> <p>This collection can be empty or the attribute object can be omitted.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'A JSON object representing a batch of unique event occurrences in your app.',
  })

export type EventSchema = z.infer<typeof EventSchema>

export const StringSchema = z.string()

export type StringSchema = z.infer<typeof StringSchema>

export const BadRequestExceptionSchema = z
  .object({
    message: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'A text description associated with the BadRequestException object.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An exception object returned when a request fails.' })

export type BadRequestExceptionSchema = z.infer<typeof BadRequestExceptionSchema>

export const EventListDefinitionSchema = z.array(EventSchema)

export type EventListDefinitionSchema = z.infer<typeof EventListDefinitionSchema>

export const PutEventsInputSchema = z
  .object({
    events: z.intersection(
      EventListDefinitionSchema,
      z.any().meta({ description: 'An array of Event JSON objects' }),
    ),
  })
  .meta({ description: 'A container for the data needed for a PutEvent operation' })

export type PutEventsInputSchema = z.infer<typeof PutEventsInputSchema>
