import { os } from '@orpc/server'
import * as v from 'valibot'
import { FlowRunWithCursorSchema } from '../components'

export const getFlowRuns = os
  .route({
    method: 'GET',
    path: '/flow-runs',
    tags: ['Workflow Flows'],
    summary: 'List flow runs',
    description:
      'List flow runs that match the provided filters. If no filters are provided, all flow runs accessible by the authenticated user are returned.',
    successDescription: 'List of flow runs',
  })
  .input(
    v.object({
      cursor: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
      ),
      flowId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.picklist([
                'pending',
                'running',
                'succeeded',
                'failed',
                'canceled',
                'paused',
                'suspended',
                'sleeping',
              ]),
              v.description('The status of a flow run.'),
            ),
          ),
        ),
      ),
      ownerId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(v.array(FlowRunWithCursorSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFlowRuns = os
  .route({
    method: 'POST',
    path: '/flow-runs',
    tags: ['Workflow Flows'],
    summary: 'Start flow run',
    description:
      'Starts a run of the workflow flow with the provided slug, passing the provided input data.',
    successStatus: 202,
    successDescription: 'Flow run started',
  })
  .input(
    v.object({
      flow: v.pipe(
        v.pipe(v.string(), v.regex(/\S/)),
        v.description(
          'A flow slug in the format workflow-slug/flow-name. An optional version can be appended (workflow-slug/flow-name:version). If no version is provided, the latest version is used. Cannot be blank.',
        ),
        v.metadata({ examples: ['my-workflow-slug/my-flow'] }),
      ),
      input: v.pipe(
        v.union([
          v.pipe(
            v.array(v.any()),
            v.description('Positional arguments passed to the flow function'),
          ),
          v.pipe(
            v.record(v.string(), v.any()),
            v.description('Named parameters passed to the flow function as keyword arguments'),
          ),
        ]),
        v.description(
          'Input data for a flow. Can be either an array (for positional arguments) or an object (for named parameters).',
        ),
      ),
      idempotencyKey: v.optional(
        v.lazy(
          () => Paths1taskRunsPostRequestBodyContentApplication1jsonSchemaPropertiesIdempotencyKey,
        ),
      ),
    }),
  )
  .output(
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['frn-d0hp8fs9c44c73a6f1qg'] })),
      flowId: v.pipe(v.string(), v.metadata({ examples: ['flw-d0hp8fs9c44c73a6f1qg'] })),
      status: v.lazy(() => Paths1flowRunsGetParameters4SchemaItems),
      startedAt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      completedAt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFlowRunsFlowRunId = os
  .route({
    method: 'GET',
    path: '/flow-runs/{flowRunId}',
    tags: ['Workflow Flows'],
    summary: 'Retrieve flow run',
    description: 'Retrieve the flow run with the provided ID, including its input and results.',
    successDescription: 'Flow run details',
  })
  .input(v.object({ flowRunId: v.string() }))
  .output(
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['frn-d0hp8fs9c44c73a6f1qg'] })),
      flowId: v.pipe(v.string(), v.metadata({ examples: ['flw-d0hp8fs9c44c73a6f1qg'] })),
      status: v.lazy(() => Paths1flowRunsGetParameters4SchemaItems),
      startedAt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      completedAt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      input: v.lazy(
        () => Paths1flowRunsPostRequestBodyContentApplication1jsonSchemaPropertiesInput,
      ),
      results: v.array(v.any()),
      error: v.optional(v.pipe(v.string(), v.description('Error message if the flow run failed.'))),
      errorDetails: v.optional(
        v.object({
          code: v.picklist([
            'flow_determinism_error',
            'flow_step_limit_exceeded',
            'flow_payload_too_large',
            'flow_history_too_large',
          ]),
          message: v.string(),
          seq: v.optional(v.pipe(v.number(), v.integer())),
          subKey: v.optional(v.string()),
          flowAttempt: v.optional(v.pipe(v.number(), v.integer())),
          kind: v.optional(v.picklist(['input_hash', 'type', 'unknown_type'])),
          expected: v.optional(v.string()),
          actual: v.optional(v.string()),
          limit: v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          value: v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
        }),
      ),
      attempts: v.pipe(
        v.array(
          v.object({
            attempt: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The 0-indexed attempt number.'),
            ),
            status: v.lazy(() => Paths1flowRunsGetParameters4SchemaItems),
            startedAt: v.optional(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            completedAt: v.optional(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            error: v.optional(
              v.pipe(v.string(), v.description('Error message if the attempt failed.')),
            ),
          }),
        ),
        v.description(
          "The flow run's attempts. A flow run gets a new attempt when it resumes after its process is interrupted; it replays completed steps instead of rerunning them.",
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFlowRunsFlowRunId = os
  .route({
    method: 'DELETE',
    path: '/flow-runs/{flowRunId}',
    tags: ['Workflow Flows'],
    summary: 'Cancel flow run',
    description: 'Cancel a running flow run with the provided ID.',
    successStatus: 204,
    successDescription: 'Flow run canceled',
  })
  .input(v.object({ flowRunId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFlowRunsFlowRunIdSignalsChannelName = os
  .route({
    method: 'POST',
    path: '/flow-runs/{flowRunId}/signals/{channelName}',
    tags: ['Workflow Flows'],
    summary: 'Deliver flow run signal',
    description:
      "Deliver a signal to an active flow run on the provided channel. The flow receives the signal's payload when it waits on that channel. Returns 404 if the flow run doesn't exist, and 409 if it has already finished.",
    successStatus: 201,
    successDescription: 'Signal delivered',
  })
  .input(
    v.object({
      channelName: v.pipe(
        v.string(),
        v.regex(/^[A-Za-z0-9 ._-]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      payload: v.optional(
        v.pipe(
          v.nullable(v.any()),
          v.description(
            'The JSON value the flow receives with the signal, up to 250 KB once whitespace is removed. Omit it, or send null, to deliver a signal with no value.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      flowRunId: v.pipe(v.string(), v.metadata({ examples: ['frn-d0hp8fs9c44c73a6f1qg'] })),
      channelName: v.pipe(v.string(), v.metadata({ examples: ['approval'] })),
      id: v.pipe(
        v.string(),
        v.description('The ID of the delivered signal.'),
        v.metadata({ examples: ['019a7c1e-6f2b-7c3d-9a41-2f6c8e0b5d17'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFlowRunsFlowRunIdSteps = os
  .route({
    method: 'GET',
    path: '/flow-runs/{flowRunId}/steps',
    tags: ['Workflow Flows'],
    summary: 'List flow run steps',
    description:
      'List the steps a flow run has recorded, in the order the flow started them. A page can hold fewer than `limit` steps and still have more after it, so page until `hasMore` is false.',
    successDescription: 'Page of flow run steps',
  })
  .input(
    v.object({
      cursor: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      steps: v.array(
        v.object({
          seq: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description(
              "The step's position in the flow run. Steps are numbered densely in the order the flow started them.",
            ),
          ),
          stepKey: v.pipe(v.string(), v.description("The SDK's key for the step.")),
          name: v.optional(
            v.pipe(
              v.string(),
              v.description(
                "For inline steps, the function's name. For detached steps, the task's registered name. Omitted for sleep steps.",
              ),
            ),
          ),
          type: v.lazy(
            () =>
              Paths1flowRuns1FlowRunId1steps1StepSeqGetResponses200ContentApplication1jsonSchemaPropertiesType,
          ),
          status: v.lazy(
            () =>
              Paths1flowRuns1FlowRunId1steps1StepSeqGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
          ),
          startedAt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          completedAt: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          wakeAt: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('For sleep steps, when the sleep ends.'),
            ),
          ),
          childTaskRunId: v.optional(
            v.pipe(
              v.string(),
              v.description('For detached steps, the ID of the task run the step started.'),
              v.metadata({ examples: ['trn-d0hp8fs9c44c73a6f1qg'] }),
            ),
          ),
        }),
      ),
      cursor: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Pass as the `cursor` query parameter to fetch the next page. Absent on the last page.',
          ),
        ),
      ),
      hasMore: v.pipe(
        v.boolean(),
        v.description('Whether another page of steps follows this one.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFlowRunsFlowRunIdStepsStepSeq = os
  .route({
    method: 'GET',
    path: '/flow-runs/{flowRunId}/steps/{stepSeq}',
    tags: ['Workflow Flows'],
    summary: 'Retrieve flow run step',
    description:
      'Retrieve a single step of a flow run, including its input, result and error. A sequence number can cover more than one step, so pass the `stepKey` the step listing reported to address one of those.',
    successDescription: 'Flow run step details',
  })
  .input(
    v.object({
      stepSeq: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      stepKey: v.optional(v.string()),
      includeAttempts: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.object({
      failedAttempts: v.optional(
        v.array(
          v.lazy(
            () =>
              Paths1flowRuns1FlowRunId1steps1StepSeq1attempts1AttemptGetResponses200ContentApplication1jsonSchemaAllOf0,
          ),
        ),
      ),
      seq: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description(
          "The step's position in the flow run. Steps are numbered densely in the order the flow started them.",
        ),
      ),
      stepKey: v.pipe(v.string(), v.description("The SDK's key for the step.")),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "For inline steps, the function's name. For detached steps, the task's registered name. Omitted for sleep steps.",
          ),
        ),
      ),
      type: v.pipe(
        v.picklist(['inline', 'detached', 'sleep']),
        v.description(
          "The kind of step. `inline` runs a function inside the flow's process and retries in place. `detached` runs a registered task as its own task run. `sleep` is a durable sleep.",
        ),
      ),
      status: v.pipe(
        v.picklist(['running', 'succeeded', 'failed']),
        v.description('`running` until the step records an outcome, then `succeeded` or `failed`.'),
      ),
      startedAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      completedAt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      wakeAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('For sleep steps, when the sleep ends.'),
        ),
      ),
      childTaskRunId: v.optional(
        v.pipe(
          v.string(),
          v.description('For detached steps, the ID of the task run the step started.'),
          v.metadata({ examples: ['trn-d0hp8fs9c44c73a6f1qg'] }),
        ),
      ),
      input: v.optional(
        v.pipe(
          v.any(),
          v.description("The step's input. For detached steps, the input of the child task run."),
        ),
      ),
      result: v.optional(
        v.pipe(
          v.nullable(v.any()),
          v.description(
            "The step's result. Present only when the step succeeded; null when the step returned no value.",
          ),
        ),
      ),
      error: v.optional(v.pipe(v.string(), v.description('Error message if the step failed.'))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFlowRunsFlowRunIdStepsStepSeqAttemptsAttempt = os
  .route({
    method: 'GET',
    path: '/flow-runs/{flowRunId}/steps/{stepSeq}/attempts/{attempt}',
    tags: ['Workflow Flows'],
    summary: 'Retrieve recorded failed step attempt',
    successDescription: 'Flow run step details',
  })
  .input(
    v.object({
      attempt: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
        v.maxValue(4294967295n),
      ),
    }),
  )
  .output(
    v.intersect([
      v.object({
        attempt: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
          v.maxValue(4294967295n),
        ),
        flowAttempt: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
          v.maxValue(4294967295n),
        ),
        startedAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        completedAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        retryAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
      v.object({ error: v.string() }),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
