import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .meta({ description: 'Defaults to 20' })
        .exactOptional(),
      flowId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      status: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .enum([
                'pending',
                'running',
                'succeeded',
                'failed',
                'canceled',
                'paused',
                'suspended',
                'sleeping',
              ])
              .meta({ description: 'The status of a flow run.' }),
          ),
        )
        .exactOptional(),
      ownerId: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(FlowRunWithCursorSchema))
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
    z.object({
      flow: z
        .string()
        .regex(/\S/)
        .meta({
          description:
            'A flow slug in the format workflow-slug/flow-name. An optional version can be appended (workflow-slug/flow-name:version). If no version is provided, the latest version is used. Cannot be blank.',
          examples: ['my-workflow-slug/my-flow'],
        }),
      input: z
        .xor([
          z
            .array(z.any())
            .meta({ description: 'Positional arguments passed to the flow function' }),
          z
            .record(z.string(), z.any())
            .meta({
              description: 'Named parameters passed to the flow function as keyword arguments',
            }),
        ])
        .meta({
          description:
            'Input data for a flow. Can be either an array (for positional arguments) or an object (for named parameters).',
        }),
      idempotencyKey: z
        .lazy(
          () => Paths1taskRunsPostRequestBodyContentApplication1jsonSchemaPropertiesIdempotencyKey,
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      id: z.string().meta({ examples: ['frn-d0hp8fs9c44c73a6f1qg'] }),
      flowId: z.string().meta({ examples: ['flw-d0hp8fs9c44c73a6f1qg'] }),
      status: z.lazy(() => Paths1flowRunsGetParameters4SchemaItems),
      startedAt: z.iso.datetime({ offset: true }).exactOptional(),
      completedAt: z.iso.datetime({ offset: true }).exactOptional(),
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
  .input(z.object({ flowRunId: z.string() }))
  .output(
    z.object({
      id: z.string().meta({ examples: ['frn-d0hp8fs9c44c73a6f1qg'] }),
      flowId: z.string().meta({ examples: ['flw-d0hp8fs9c44c73a6f1qg'] }),
      status: z.lazy(() => Paths1flowRunsGetParameters4SchemaItems),
      startedAt: z.iso.datetime({ offset: true }).exactOptional(),
      completedAt: z.iso.datetime({ offset: true }).exactOptional(),
      input: z.lazy(
        () => Paths1flowRunsPostRequestBodyContentApplication1jsonSchemaPropertiesInput,
      ),
      results: z.array(z.any()),
      error: z
        .string()
        .meta({ description: 'Error message if the flow run failed.' })
        .exactOptional(),
      errorDetails: z
        .object({
          code: z.enum([
            'flow_determinism_error',
            'flow_step_limit_exceeded',
            'flow_payload_too_large',
            'flow_history_too_large',
          ]),
          message: z.string(),
          seq: z.int().exactOptional(),
          subKey: z.string().exactOptional(),
          flowAttempt: z.int().exactOptional(),
          kind: z.enum(['input_hash', 'type', 'unknown_type']).exactOptional(),
          expected: z.string().exactOptional(),
          actual: z.string().exactOptional(),
          limit: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .exactOptional(),
          value: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .exactOptional(),
        })
        .exactOptional(),
      attempts: z
        .array(
          z.object({
            attempt: z.int().meta({ description: 'The 0-indexed attempt number.' }),
            status: z.lazy(() => Paths1flowRunsGetParameters4SchemaItems),
            startedAt: z.iso.datetime({ offset: true }).exactOptional(),
            completedAt: z.iso.datetime({ offset: true }).exactOptional(),
            error: z
              .string()
              .meta({ description: 'Error message if the attempt failed.' })
              .exactOptional(),
          }),
        )
        .meta({
          description:
            "The flow run's attempts. A flow run gets a new attempt when it resumes after its process is interrupted; it replays completed steps instead of rerunning them.",
        }),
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
  .input(z.object({ flowRunId: z.string() }))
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
    z.object({
      channelName: z
        .string()
        .regex(/^[A-Za-z0-9 ._-]+$/)
        .min(1)
        .max(128),
      payload: z
        .any()
        .nullable()
        .meta({
          description:
            'The JSON value the flow receives with the signal, up to 250 KB once whitespace is removed. Omit it, or send null, to deliver a signal with no value.',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      flowRunId: z.string().meta({ examples: ['frn-d0hp8fs9c44c73a6f1qg'] }),
      channelName: z.string().meta({ examples: ['approval'] }),
      id: z
        .string()
        .meta({
          description: 'The ID of the delivered signal.',
          examples: ['019a7c1e-6f2b-7c3d-9a41-2f6c8e0b5d17'],
        }),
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
    z.object({
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .meta({ description: 'Defaults to 20' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      steps: z.array(
        z.object({
          seq: z
            .int()
            .min(0)
            .meta({
              description:
                "The step's position in the flow run. Steps are numbered densely in the order the flow started them.",
            }),
          stepKey: z.string().meta({ description: "The SDK's key for the step." }),
          name: z
            .string()
            .meta({
              description:
                "For inline steps, the function's name. For detached steps, the task's registered name. Omitted for sleep steps.",
            })
            .exactOptional(),
          type: z.lazy(
            () =>
              Paths1flowRuns1FlowRunId1steps1StepSeqGetResponses200ContentApplication1jsonSchemaPropertiesType,
          ),
          status: z.lazy(
            () =>
              Paths1flowRuns1FlowRunId1steps1StepSeqGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
          ),
          startedAt: z.iso.datetime({ offset: true }),
          completedAt: z.iso.datetime({ offset: true }).exactOptional(),
          wakeAt: z.iso
            .datetime({ offset: true })
            .meta({ description: 'For sleep steps, when the sleep ends.' })
            .exactOptional(),
          childTaskRunId: z
            .string()
            .meta({
              description: 'For detached steps, the ID of the task run the step started.',
              examples: ['trn-d0hp8fs9c44c73a6f1qg'],
            })
            .exactOptional(),
        }),
      ),
      cursor: z
        .string()
        .meta({
          description:
            'Pass as the `cursor` query parameter to fetch the next page. Absent on the last page.',
        })
        .exactOptional(),
      hasMore: z.boolean().meta({ description: 'Whether another page of steps follows this one.' }),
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
    z.object({
      stepSeq: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      ),
      stepKey: z.string().exactOptional(),
      includeAttempts: z.stringbool().exactOptional(),
    }),
  )
  .output(
    z.object({
      failedAttempts: z
        .array(
          z.lazy(
            () =>
              Paths1flowRuns1FlowRunId1steps1StepSeq1attempts1AttemptGetResponses200ContentApplication1jsonSchemaAllOf0,
          ),
        )
        .exactOptional(),
      seq: z
        .int()
        .min(0)
        .meta({
          description:
            "The step's position in the flow run. Steps are numbered densely in the order the flow started them.",
        }),
      stepKey: z.string().meta({ description: "The SDK's key for the step." }),
      name: z
        .string()
        .meta({
          description:
            "For inline steps, the function's name. For detached steps, the task's registered name. Omitted for sleep steps.",
        })
        .exactOptional(),
      type: z
        .enum(['inline', 'detached', 'sleep'])
        .meta({
          description:
            "The kind of step. `inline` runs a function inside the flow's process and retries in place. `detached` runs a registered task as its own task run. `sleep` is a durable sleep.",
        }),
      status: z
        .enum(['running', 'succeeded', 'failed'])
        .meta({
          description: '`running` until the step records an outcome, then `succeeded` or `failed`.',
        }),
      startedAt: z.iso.datetime({ offset: true }),
      completedAt: z.iso.datetime({ offset: true }).exactOptional(),
      wakeAt: z.iso
        .datetime({ offset: true })
        .meta({ description: 'For sleep steps, when the sleep ends.' })
        .exactOptional(),
      childTaskRunId: z
        .string()
        .meta({
          description: 'For detached steps, the ID of the task run the step started.',
          examples: ['trn-d0hp8fs9c44c73a6f1qg'],
        })
        .exactOptional(),
      input: z
        .any()
        .meta({
          description: "The step's input. For detached steps, the input of the child task run.",
        })
        .exactOptional(),
      result: z
        .any()
        .nullable()
        .meta({
          description:
            "The step's result. Present only when the step succeeded; null when the step returned no value.",
        })
        .exactOptional(),
      error: z.string().meta({ description: 'Error message if the step failed.' }).exactOptional(),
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
  .input(z.object({ attempt: z.coerce.bigint().pipe(z.int64().min(0n).max(4294967295n)) }))
  .output(
    z.intersection(
      z.object({
        attempt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(4294967295n)),
        flowAttempt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(4294967295n)),
        startedAt: z.iso.datetime({ offset: true }),
        completedAt: z.iso.datetime({ offset: true }),
        retryAt: z.iso.datetime({ offset: true }).exactOptional(),
      }),
      z.object({ error: z.string() }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
