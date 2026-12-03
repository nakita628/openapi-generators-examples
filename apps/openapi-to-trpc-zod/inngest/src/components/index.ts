import * as z from 'zod'

export const EventSchema = z
  .object({
    internal_id: z
      .ulid()
      .meta({
        description: 'Unique identifier used to represent this event internally and to the API.',
      }),
    accountID: z.uuid().meta({ description: 'Your account ID' }),
    environmentID: z.uuid().meta({ description: 'Your environment ID' }),
    source: z
      .string()
      .meta({ description: 'The origin of the event, eg. "key" for an event key.' }),
    sourceID: z
      .uuid()
      .meta({ description: 'The ID of the key used to deliver the event' })
      .exactOptional(),
    receivedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the event was received by Inngest' }),
    id: z.string().meta({ description: 'The `id` field specified in the event' }),
    name: z.string().meta({ description: 'The `name` field specified in the event' }),
    data: z.object({}).meta({ description: 'The `data` field specified in the event' }),
    user: z
      .object({})
      .nullable()
      .meta({ description: 'The `user` field specified in the event' })
      .exactOptional(),
    ts: z.int().meta({ description: 'The `ts` field specified in the event' }),
    v: z
      .string()
      .nullable()
      .meta({ description: 'The `v` field specified in the event' })
      .exactOptional(),
  })
  .meta({
    description: 'An event and metadata attached to the event returned from an API response',
  })

export type EventSchema = z.infer<typeof EventSchema>

export const FunctionRunSchema = z.object({
  run_id: z.string().meta({ description: 'The ID of the function run' }),
  run_started_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'When the function run was scheduled' }),
  ended_at: z
    .string()
    .nullable()
    .meta({
      description:
        'If the function has ended, the end time.  A function has ended if the status is not Running.',
    })
    .exactOptional(),
  status: z.enum(['Running', 'Completed', 'Failed', 'Cancelled']).meta({ readOnly: true }),
  output: z
    .string()
    .nullable()
    .meta({
      description:
        'Data returned from the function handler. The data structure returned will match what the function returns.',
    })
    .exactOptional(),
  function_id: z.string(),
  function_version: z.int(),
  environment_id: z.string(),
  event_id: z
    .string()
    .nullable()
    .meta({
      description:
        'The internal ID of the triggering event, if the function was initialized via an event',
    })
    .exactOptional(),
  batch_id: z
    .string()
    .nullable()
    .meta({
      description: 'The ID of the batch, if this function was initialized via a batch of events',
    })
    .exactOptional(),
  original_run_id: z
    .string()
    .nullable()
    .meta({ description: 'The run ID of the original run, if this is a replay' })
    .exactOptional(),
  cron: z
    .string()
    .nullable()
    .meta({
      description:
        'The cron used to initialize this scheduled function, if the function was initialized via a cron',
    })
    .exactOptional(),
})

export type FunctionRunSchema = z.infer<typeof FunctionRunSchema>

export const JobSchema = z
  .object({
    at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time the job is scheduled to run' })
      .exactOptional(),
    position: z
      .int()
      .min(0)
      .meta({ description: 'The position of the job within the function queue' })
      .exactOptional(),
    attempt: z.int().min(0).meta({ description: 'The attempt number of the job' }).exactOptional(),
  })
  .meta({ description: 'A single job returned when listing jobs within a run ID' })

export type JobSchema = z.infer<typeof JobSchema>

export const CancellationSchema = z.object({
  id: z.string(),
  environment_id: z.string(),
  function_internal_id: z.string(),
  function_id: z.string(),
  started_before: z.iso.datetime({ offset: true }),
  started_after: z.iso.datetime({ offset: true }).exactOptional(),
  if: z.string().exactOptional(),
})

export type CancellationSchema = z.infer<typeof CancellationSchema>

export const WebhookSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'A custom descripter for the webhook endpoint' })
      .exactOptional(),
    transform: z
      .string()
      .meta({
        description:
          'A JavaScript transform function that accepts the inbound request components and returns an object in the Inngest event payload format.',
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        name: 'Clerk',
        transform:
          'function transform(evt) { return { name: `clerk/${evt.type}`, data: evt.data }; }',
      },
    ],
  })

export type WebhookSchema = z.infer<typeof WebhookSchema>
