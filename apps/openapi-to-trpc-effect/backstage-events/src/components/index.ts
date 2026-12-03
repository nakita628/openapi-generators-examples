import { Schema } from 'effect'

export const EventSchema = Schema.Struct({
  topic: Schema.String.annotate({ description: 'The topic that the event is published on' }),
  payload: Schema.Unknown.annotate({ description: 'The event payload' }),
})

export type EventSchema = Schema.Schema.Type<typeof EventSchema>

export const ErrorSchema = Schema.Struct({
  error: Schema.Struct({ name: Schema.String, message: Schema.String }),
  request: Schema.Struct({ method: Schema.String, url: Schema.String }),
  response: Schema.Struct({ statusCode: Schema.Number }),
})

export type ErrorSchema = Schema.Schema.Type<typeof ErrorSchema>
