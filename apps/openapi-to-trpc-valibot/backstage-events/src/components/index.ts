import * as v from 'valibot'

export const EventSchema = v.object({
  topic: v.pipe(v.string(), v.description('The topic that the event is published on')),
  payload: v.pipe(v.any(), v.description('The event payload')),
})

export type EventSchema = v.InferOutput<typeof EventSchema>

export const ErrorSchema = v.object({
  error: v.object({ name: v.string(), message: v.string() }),
  request: v.object({ method: v.string(), url: v.string() }),
  response: v.object({ statusCode: v.number() }),
})

export type ErrorSchema = v.InferOutput<typeof ErrorSchema>
