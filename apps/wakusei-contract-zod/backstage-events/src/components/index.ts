import * as z from 'zod'

export const EventSchema = z.object({
  topic: z.string().meta({ description: 'The topic that the event is published on' }),
  payload: z.any().meta({ description: 'The event payload' }),
})

export type EventSchema = z.infer<typeof EventSchema>

export const ErrorSchema = z.object({
  error: z.object({ name: z.string(), message: z.string() }),
  request: z.object({ method: z.string(), url: z.string() }),
  response: z.object({ statusCode: z.number() }),
})

export type ErrorSchema = z.infer<typeof ErrorSchema>
