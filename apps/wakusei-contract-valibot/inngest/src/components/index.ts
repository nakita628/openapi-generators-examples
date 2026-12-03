import * as v from 'valibot'

export const EventSchema = v.pipe(
  v.object({
    internal_id: v.pipe(
      v.pipe(v.string(), v.ulid()),
      v.description('Unique identifier used to represent this event internally and to the API.'),
    ),
    accountID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Your account ID'),
    ),
    environmentID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Your environment ID'),
    ),
    source: v.pipe(
      v.string(),
      v.description('The origin of the event, eg. "key" for an event key.'),
    ),
    sourceID: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the key used to deliver the event'),
      ),
    ),
    receivedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the event was received by Inngest'),
    ),
    id: v.pipe(v.string(), v.description('The `id` field specified in the event')),
    name: v.pipe(v.string(), v.description('The `name` field specified in the event')),
    data: v.pipe(v.object({}), v.description('The `data` field specified in the event')),
    user: v.optional(
      v.pipe(v.nullable(v.object({})), v.description('The `user` field specified in the event')),
    ),
    ts: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The `ts` field specified in the event'),
    ),
    v: v.optional(
      v.pipe(v.nullable(v.string()), v.description('The `v` field specified in the event')),
    ),
  }),
  v.description('An event and metadata attached to the event returned from an API response'),
)

export type EventSchema = v.InferOutput<typeof EventSchema>

export const FunctionRunSchema = v.object({
  run_id: v.pipe(v.string(), v.description('The ID of the function run')),
  run_started_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('When the function run was scheduled'),
  ),
  ended_at: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'If the function has ended, the end time.  A function has ended if the status is not Running.',
      ),
    ),
  ),
  status: v.pipe(
    v.picklist(['Running', 'Completed', 'Failed', 'Cancelled']),
    v.metadata({ readOnly: true }),
  ),
  output: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Data returned from the function handler. The data structure returned will match what the function returns.',
      ),
    ),
  ),
  function_id: v.string(),
  function_version: v.pipe(v.number(), v.integer()),
  environment_id: v.string(),
  event_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The internal ID of the triggering event, if the function was initialized via an event',
      ),
    ),
  ),
  batch_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The ID of the batch, if this function was initialized via a batch of events'),
    ),
  ),
  original_run_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The run ID of the original run, if this is a replay'),
    ),
  ),
  cron: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The cron used to initialize this scheduled function, if the function was initialized via a cron',
      ),
    ),
  ),
})

export type FunctionRunSchema = v.InferOutput<typeof FunctionRunSchema>

export const JobSchema = v.pipe(
  v.partial(
    v.object({
      at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time the job is scheduled to run'),
      ),
      position: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('The position of the job within the function queue'),
      ),
      attempt: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('The attempt number of the job'),
      ),
    }),
  ),
  v.description('A single job returned when listing jobs within a run ID'),
)

export type JobSchema = v.InferOutput<typeof JobSchema>

export const CancellationSchema = v.object({
  id: v.string(),
  environment_id: v.string(),
  function_internal_id: v.string(),
  function_id: v.string(),
  started_before: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  started_after: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  if: v.optional(v.string()),
})

export type CancellationSchema = v.InferOutput<typeof CancellationSchema>

export const WebhookSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('A custom descripter for the webhook endpoint')),
      transform: v.pipe(
        v.string(),
        v.description(
          'A JavaScript transform function that accepts the inbound request components and returns an object in the Inngest event payload format.',
        ),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        name: 'Clerk',
        transform:
          'function transform(evt) { return { name: `clerk/${evt.type}`, data: evt.data }; }',
      },
    ],
  }),
)

export type WebhookSchema = v.InferOutput<typeof WebhookSchema>
