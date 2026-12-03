import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AssistantOverridesSchema,
  ChatEvalAssistantMessageEvaluationSchema,
  ChatEvalAssistantMessageMockSchema,
  ChatEvalSystemMessageMockSchema,
  ChatEvalToolResponseMessageEvaluationSchema,
  ChatEvalToolResponseMessageMockSchema,
  ChatEvalUserMessageMockSchema,
  CreateEvalDTOSchema,
  CreateEvalRunDTOSchema,
  CreatePersonalityDTOSchema,
  CreateScenarioDTOSchema,
  CreateSimulationDTOSchema,
  CreateSimulationRunDTOSchema,
  CreateSimulationRunResponseSchema,
  CreateSimulationSuiteDTOSchema,
  EvalPaginatedResponseSchema,
  EvalRunPaginatedResponseSchema,
  EvalRunSchema,
  EvalSchema,
  EvaluationPlanItemSchema,
  LatencyExpectationSchema,
  PersonalitySchema,
  ScenarioSchema,
  ScenarioToolMockSchema,
  SimulationConcurrencyResponseSchema,
  SimulationHookCallEndedSchema,
  SimulationHookCallStartedSchema,
  SimulationOnboardingRequirementsCreateDTOSchema,
  SimulationOnboardingRequirementsDraftDTOSchema,
  SimulationOnboardingSuiteCreateDTOSchema,
  SimulationOnboardingSuiteEditDTOSchema,
  SimulationOnboardingSuiteViewDTOSchema,
  SimulationRunItemSchema,
  SimulationRunItemsPaginatedResponseSchema,
  SimulationRunSchema,
  SimulationRunsPaginatedResponseSchema,
  SimulationSchema,
  SimulationSuiteSchema,
  SimulationSuiteTargetAssignmentSchema,
  SimulationSuitesPaginatedResponseSchema,
  TranscriptReplaySchema,
  TransientAssistantDTOSchema,
} from '../components'

export const getEvalSimulationPersonality = os
  .route({
    method: 'GET',
    path: '/eval/simulation/personality',
    tags: ['Simulation Personalities'],
    summary: 'List Personalities',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1),
        )
        .exactOptional(),
      sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
      sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(0).max(1000),
        )
        .exactOptional(),
      createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
      createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
      createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
      createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .output(z.array(PersonalitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEvalSimulationPersonality = os
  .route({
    method: 'POST',
    path: '/eval/simulation/personality',
    tags: ['Simulation Personalities'],
    summary: 'Create Personality',
    successStatus: 201,
  })
  .input(CreatePersonalityDTOSchema)
  .output(PersonalitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEvalSimulationPersonalityId = os
  .route({
    method: 'GET',
    path: '/eval/simulation/personality/{id}',
    tags: ['Simulation Personalities'],
    summary: 'Get Personality',
  })
  .input(z.object({ id: z.uuid() }))
  .output(PersonalitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEvalSimulationPersonalityId = os
  .route({
    method: 'DELETE',
    path: '/eval/simulation/personality/{id}',
    tags: ['Simulation Personalities'],
    summary: 'Delete Personality',
  })
  .input(z.object({ id: z.uuid() }))
  .output(PersonalitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEvalSimulationPersonalityId = os
  .route({
    method: 'PATCH',
    path: '/eval/simulation/personality/{id}',
    tags: ['Simulation Personalities'],
    summary: 'Update Personality',
  })
  .input(
    z.object({
      id: z.uuid(),
      name: z
        .string()
        .max(80)
        .meta({ description: 'This is the name of the personality.' })
        .exactOptional(),
      assistant: TransientAssistantDTOSchema.meta({
        description:
          'Complete assistant replacement. Omitted credentials and redacted server secrets are preserved when their endpoint URL is unchanged. Send credentials: [] to clear credentials; omit a server container to remove it.',
      }).exactOptional(),
      path: z
        .string()
        .regex(/\/^[a-zA-Z0-9][a-zA-Z0-9._-]*(?:\/[a-zA-Z0-9][a-zA-Z0-9._-]*){0,2}$\//)
        .max(255)
        .nullable()
        .meta({
          description:
            'Optional folder path for organizing personalities.\nSupports up to 3 levels (e.g., "dept/feature/variant").\nSet to null to remove from folder.',
        })
        .exactOptional(),
    }),
  )
  .output(PersonalitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEvalSimulationScenario = os
  .route({
    method: 'GET',
    path: '/eval/simulation/scenario',
    tags: ['Simulation Scenarios'],
    summary: 'List Scenarios',
  })
  .input(
    z.object({
      idAny: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      name: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1),
        )
        .exactOptional(),
      sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
      sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(0).max(1000),
        )
        .exactOptional(),
      createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
      createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
      createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
      createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .output(z.array(ScenarioSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEvalSimulationScenario = os
  .route({
    method: 'POST',
    path: '/eval/simulation/scenario',
    tags: ['Simulation Scenarios'],
    summary: 'Create Scenario',
    successStatus: 201,
  })
  .input(CreateScenarioDTOSchema)
  .output(ScenarioSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEvalSimulationScenarioId = os
  .route({
    method: 'GET',
    path: '/eval/simulation/scenario/{id}',
    tags: ['Simulation Scenarios'],
    summary: 'Get Scenario',
  })
  .input(z.object({ id: z.uuid() }))
  .output(ScenarioSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEvalSimulationScenarioId = os
  .route({
    method: 'DELETE',
    path: '/eval/simulation/scenario/{id}',
    tags: ['Simulation Scenarios'],
    summary: 'Delete Scenario',
  })
  .input(z.object({ id: z.uuid() }))
  .output(ScenarioSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEvalSimulationScenarioId = os
  .route({
    method: 'PATCH',
    path: '/eval/simulation/scenario/{id}',
    tags: ['Simulation Scenarios'],
    summary: 'Update Scenario',
  })
  .input(
    z.object({
      id: z.uuid(),
      name: z
        .string()
        .max(80)
        .meta({ description: 'This is the name of the scenario.' })
        .exactOptional(),
      instructions: z
        .string()
        .max(10000)
        .meta({
          description:
            'This is the script/instructions for the tester to follow during the simulation.',
        })
        .exactOptional(),
      evaluations: z
        .array(EvaluationPlanItemSchema)
        .meta({
          description:
            'This is the evaluation plan for the simulation.\nEach item defines a structured output to extract, or with `transcriptReplay` a built-in metric, and evaluates it\nagainst an expected value.',
        })
        .exactOptional(),
      hooks: z
        .array(z.xor([SimulationHookCallStartedSchema, SimulationHookCallEndedSchema]))
        .meta({ description: 'Hooks to run on simulation lifecycle events' })
        .exactOptional(),
      targetOverrides: AssistantOverridesSchema.meta({
        description:
          'Complete override replacement. Omitted credentials and redacted server secrets are preserved when their endpoint URL is unchanged. Send credentials: [] to clear credentials; omit a server container to remove it.',
        examples: [{ variableValues: { customerName: 'Alice', orderId: '12345' } }],
      }).exactOptional(),
      toolMocks: z.array(ScenarioToolMockSchema).exactOptional(),
      latencyExpectations: z
        .array(LatencyExpectationSchema)
        .max(20)
        .meta({
          description:
            'Latency ceilings for voice simulations. Omit to leave unchanged; send an\nempty array to remove all latency expectations.',
        })
        .exactOptional(),
      transcriptReplay: TranscriptReplaySchema.nullable()
        .meta({
          description:
            'Transcript replay settings. Omit to leave unchanged; send null to turn the\nscenario back into a normal simulation, which then needs instructions and\nat least one evaluation. Turning a scenario into a replay needs\n`evaluations: []` in the same request.',
        })
        .exactOptional(),
      path: z
        .string()
        .regex(/\/^[a-zA-Z0-9][a-zA-Z0-9._-]*(?:\/[a-zA-Z0-9][a-zA-Z0-9._-]*){0,2}$\//)
        .max(255)
        .nullable()
        .meta({
          description:
            'Optional folder path for organizing scenarios.\nSupports up to 3 levels (e.g., "dept/feature/variant").\nSet to null to remove from folder.',
        })
        .exactOptional(),
    }),
  )
  .output(ScenarioSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEvalSimulationRun = os
  .route({
    method: 'GET',
    path: '/eval/simulation/run',
    tags: ['Simulation Runs'],
    summary: 'List Simulation Runs',
  })
  .input(
    z.object({
      suiteId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(z.uuid())
            .max(100)
            .refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      status: z.enum(['queued', 'running', 'ended']).exactOptional(),
      filterStatus: z.enum(['passed', 'failed', 'running']).exactOptional(),
      targetType: z.enum(['assistant', 'squad']).exactOptional(),
      targetId: z.uuid().exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1),
        )
        .exactOptional(),
      sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
      sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(0).max(1000),
        )
        .exactOptional(),
      createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
      createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
      createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
      createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .output(z.xor([z.array(SimulationRunSchema), SimulationRunsPaginatedResponseSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEvalSimulationRun = os
  .route({
    method: 'POST',
    path: '/eval/simulation/run',
    tags: ['Simulation Runs'],
    summary: 'Create Simulation Run',
    successStatus: 201,
  })
  .input(CreateSimulationRunDTOSchema)
  .output(CreateSimulationRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEvalSimulationRunId = os
  .route({
    method: 'GET',
    path: '/eval/simulation/run/{id}',
    tags: ['Simulation Runs'],
    summary: 'Get Simulation Run',
  })
  .input(z.object({ id: z.uuid() }))
  .output(SimulationRunSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEvalSimulationRunId = os
  .route({
    method: 'PATCH',
    path: '/eval/simulation/run/{id}',
    tags: ['Simulation Runs'],
    summary: 'Cancel Simulation Run',
  })
  .input(z.object({ id: z.uuid() }))
  .output(SimulationRunSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEvalSimulationRunIdItem = os
  .route({
    method: 'GET',
    path: '/eval/simulation/run/{id}/item',
    tags: ['Simulation Runs', 'Simulation Run Items'],
    summary: 'List Simulation Run Items',
  })
  .input(
    z.object({
      id: z.uuid(),
      simulationId: z.uuid().exactOptional(),
      runId: z.uuid().exactOptional(),
      status: z
        .enum(['queued', 'running', 'evaluating', 'passed', 'failed', 'canceled'])
        .exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1),
        )
        .exactOptional(),
      sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
      sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(0).max(1000),
        )
        .exactOptional(),
      createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
      createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
      createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
      createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .output(z.xor([z.array(SimulationRunItemSchema), SimulationRunItemsPaginatedResponseSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEvalSimulationRunIdItemItemId = os
  .route({
    method: 'GET',
    path: '/eval/simulation/run/{id}/item/{itemId}',
    tags: ['Simulation Runs', 'Simulation Run Items'],
    summary: 'Get Simulation Run Item',
  })
  .input(z.object({ id: z.string(), itemId: z.string() }))
  .output(SimulationRunItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEvalSimulationRunIdItemItemId = os
  .route({
    method: 'PATCH',
    path: '/eval/simulation/run/{id}/item/{itemId}',
    tags: ['Simulation Runs', 'Simulation Run Items'],
    summary: 'Cancel Simulation Run Item',
  })
  .input(z.object({ id: z.string(), itemId: z.string() }))
  .output(SimulationRunItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEvalSimulationRunIdItemItemIdGenerate = os
  .route({
    method: 'POST',
    path: '/eval/simulation/run/{id}/item/{itemId}/generate',
    tags: ['Simulation Runs', 'Simulation Run Items'],
    summary: 'Generate Improvement Suggestions',
    successStatus: 201,
  })
  .input(
    z.object({
      id: z.string(),
      itemId: z.string(),
      force: z.string(),
      persist: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEvalSimulationSuite = os
  .route({
    method: 'GET',
    path: '/eval/simulation/suite',
    tags: ['Simulation Suites'],
    summary: 'List Simulation Suites',
    description:
      'Returns a pagination envelope when page, limit, name, assistantId, or squadId is supplied; otherwise returns the legacy array.',
  })
  .input(
    z.object({
      assistantId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(z.uuid())
            .max(100)
            .refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      squadId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(z.uuid())
            .max(100)
            .refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      name: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1),
        )
        .exactOptional(),
      sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
      sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(0).max(1000),
        )
        .exactOptional(),
      createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
      createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
      createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
      createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .output(z.xor([z.array(SimulationSuiteSchema), SimulationSuitesPaginatedResponseSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEvalSimulationSuite = os
  .route({
    method: 'POST',
    path: '/eval/simulation/suite',
    tags: ['Simulation Suites'],
    summary: 'Create Simulation Suite',
    successStatus: 201,
  })
  .input(CreateSimulationSuiteDTOSchema)
  .output(SimulationSuiteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEvalSimulationSuiteIdDuplicate = os
  .route({
    method: 'POST',
    path: '/eval/simulation/suite/{id}/duplicate',
    tags: ['Simulation Suites'],
    summary: 'Duplicate simulation suite',
    successStatus: 201,
  })
  .input(z.object({ id: z.uuid() }))
  .output(SimulationSuiteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEvalSimulationSuiteId = os
  .route({
    method: 'GET',
    path: '/eval/simulation/suite/{id}',
    tags: ['Simulation Suites'],
    summary: 'Get Simulation Suite',
  })
  .input(z.object({ id: z.uuid() }))
  .output(SimulationSuiteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEvalSimulationSuiteId = os
  .route({
    method: 'DELETE',
    path: '/eval/simulation/suite/{id}',
    tags: ['Simulation Suites'],
    summary: 'Delete Simulation Suite',
  })
  .input(z.object({ id: z.uuid() }))
  .output(SimulationSuiteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEvalSimulationSuiteId = os
  .route({
    method: 'PATCH',
    path: '/eval/simulation/suite/{id}',
    tags: ['Simulation Suites'],
    summary: 'Update Simulation Suite',
  })
  .input(
    z.object({
      id: z.uuid(),
      name: z
        .string()
        .max(80)
        .meta({ description: 'This is the name of the simulation suite.' })
        .exactOptional(),
      slackWebhookUrl: z
        .string()
        .meta({ description: 'This is the Slack webhook URL for notifications.' })
        .exactOptional(),
      simulationIds: z
        .array(z.string())
        .meta({
          description:
            'This is the list of simulation IDs to include in the suite (replaces existing).',
        })
        .exactOptional(),
      targetAssignments: z
        .array(SimulationSuiteTargetAssignmentSchema)
        .meta({ description: 'Optional assistant or squad assignments (replaces existing).' })
        .exactOptional(),
      path: z
        .string()
        .regex(/\/^[a-zA-Z0-9][a-zA-Z0-9._-]*(?:\/[a-zA-Z0-9][a-zA-Z0-9._-]*){0,2}$\//)
        .max(255)
        .nullable()
        .meta({
          description:
            'Optional folder path for organizing simulation suites.\nSupports up to 3 levels (e.g., "dept/feature/variant").\nSet to null to remove from folder.',
        })
        .exactOptional(),
    }),
  )
  .output(SimulationSuiteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEvalSimulationOnboardingRequirements = os
  .route({
    method: 'POST',
    path: '/eval/simulation/onboarding/requirements',
    tags: ['Simulation Suites'],
    summary: 'Draft simulation requirements',
    description:
      "Generate draft test requirements from an assistant's prompt, tools, and handoff configuration. The response includes numbered requirements describing expected behavior and open questions about behavior that needs clarification. Use this endpoint before generating a simulation suite.\n\nReview the requirements and resolve any open questions. To revise a draft, send it as `previousDraft` together with natural-language `feedback` describing the changes or answers. Once the requirements are ready, pass them to `POST /eval/simulation/onboarding/suite`.\n\nRequests can take up to 2 minutes. Each organization can draft requirements 60 times per UTC day, shared with the dashboard. A 429 `SIMULATION_ONBOARDING_QUOTA_EXCEEDED` response means the daily limit has been reached. Wait until the limit resets at 00:00 UTC before retrying.",
  })
  .input(SimulationOnboardingRequirementsCreateDTOSchema)
  .output(SimulationOnboardingRequirementsDraftDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEvalSimulationOnboardingSuite = os
  .route({
    method: 'POST',
    path: '/eval/simulation/onboarding/suite',
    tags: ['Simulation Suites'],
    summary: 'Generate a simulation suite',
    description:
      'Generate and save a simulation suite from reviewed test requirements, and assign it to an assistant. First draft requirements with `POST /eval/simulation/onboarding/requirements`. The response includes the saved suite, its simulations, and requirement coverage, including any gaps.\n\nRequests can take up to 3 minutes. Set a client timeout of at least 200 seconds.\n\nUse a unique `idempotencyKey` for each suite generation request. Retrying with the same key does not create a duplicate suite:\n- On a timeout or a 5xx (502, 504, 524), retry with the same key. You get the saved suite, a 409 while it is still generating, or a fresh generation if the first one never saved.\n- On a 409 `SIMULATION_ONBOARDING_GENERATION_IN_PROGRESS`, the first request is still generating. Wait `Retry-After` seconds (15) and retry with the same key.\n- On a 409 `SIMULATION_ONBOARDING_IDEMPOTENCY_KEY_REUSED`, the key was used for a different assistant or requirements. Send a new key.\n\nReview the generated simulations and coverage gaps. Revise the suite with `PATCH /eval/simulation/onboarding/suite/{suiteId}`, then run it with `POST /eval/simulation/run`.\n\nEach organization can generate 20 suites per UTC day, shared with the dashboard, and 2 at a time. A retry that returns a saved suite does not count toward these limits. On a 429 `SIMULATION_ONBOARDING_CONCURRENCY_LIMITED`, wait `Retry-After` seconds (30) before retrying. On a 429 `SIMULATION_ONBOARDING_QUOTA_EXCEEDED`, wait until the daily limit resets at 00:00 UTC before retrying.',
  })
  .input(SimulationOnboardingSuiteCreateDTOSchema)
  .output(SimulationOnboardingSuiteViewDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEvalSimulationOnboardingSuiteSuiteId = os
  .route({
    method: 'PATCH',
    path: '/eval/simulation/onboarding/suite/{suiteId}',
    tags: ['Simulation Suites'],
    summary: 'Edit a generated simulation suite',
    description:
      'Revise a suite created by `POST /eval/simulation/onboarding/suite`. Remove simulations, rewrite scenarios using natural-language instructions, or set `retryFailed` to regenerate scenarios that failed or exceeded generation limits. The response includes the updated suite and requirement coverage.\n\nRequests can take up to 2 minutes.\n\nSend a new `patchKey` for each edit. Replaying an applied key changes nothing and returns the current suite, with `failedEditSimulationIds` listing the simulations that edit could not rewrite, so retry a timeout or a 5xx with the same key. A suite remembers its last 50 keys, so never reuse one.\n\nEach organization can make 60 edits per UTC day, shared with the dashboard. Requests that only remove simulations and replays of applied edits do not count toward this limit. On a 429 `SIMULATION_ONBOARDING_QUOTA_EXCEEDED`, wait until the daily limit resets at 00:00 UTC before retrying.',
  })
  .input(
    z.object({
      suiteId: z.string(),
      patchKey: z
        .string()
        .min(1)
        .max(200)
        .meta({
          description:
            'A new key for each edit. Replaying an applied key changes nothing and returns the current suite. A suite remembers its last 50 keys, so never reuse one.',
        }),
      removeSimulationIds: z
        .array(z.uuid())
        .max(100)
        .meta({
          description: 'Simulations to take out of the suite. They are unlinked, not deleted.',
        })
        .exactOptional(),
      edits: z
        .array(SimulationOnboardingSuiteEditDTOSchema)
        .max(10)
        .meta({
          description:
            'Simulations to rewrite in place, at most one edit per simulation: put every change for a simulation in one instruction.',
        })
        .exactOptional(),
      retryFailed: z
        .boolean()
        .meta({
          description:
            'Regenerate the scenarios that failed or did not fit when the suite was generated.',
        })
        .exactOptional(),
    }),
  )
  .output(SimulationOnboardingSuiteViewDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEvalSimulation = os
  .route({
    method: 'GET',
    path: '/eval/simulation',
    tags: ['Simulations'],
    summary: 'List Simulations',
  })
  .input(
    z.object({
      idAny: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      standaloneOnly: z.stringbool().exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1),
        )
        .exactOptional(),
      sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
      sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(0).max(1000),
        )
        .exactOptional(),
      createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
      createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
      createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
      createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .output(z.array(SimulationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEvalSimulation = os
  .route({
    method: 'POST',
    path: '/eval/simulation',
    tags: ['Simulations'],
    summary: 'Create Simulation',
    successStatus: 201,
  })
  .input(CreateSimulationDTOSchema)
  .output(SimulationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEvalSimulationConcurrency = os
  .route({
    method: 'GET',
    path: '/eval/simulation/concurrency',
    tags: ['Simulations'],
    summary: 'Get Simulation Concurrency',
  })
  .output(SimulationConcurrencyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEvalSimulationId = os
  .route({
    method: 'GET',
    path: '/eval/simulation/{id}',
    tags: ['Simulations'],
    summary: 'Get Simulation',
  })
  .input(z.object({ id: z.uuid() }))
  .output(SimulationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEvalSimulationId = os
  .route({
    method: 'DELETE',
    path: '/eval/simulation/{id}',
    tags: ['Simulations'],
    summary: 'Delete Simulation',
  })
  .input(z.object({ id: z.uuid() }))
  .output(SimulationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEvalSimulationId = os
  .route({
    method: 'PATCH',
    path: '/eval/simulation/{id}',
    tags: ['Simulations'],
    summary: 'Update Simulation',
  })
  .input(
    z.object({
      id: z.uuid(),
      name: z
        .string()
        .max(80)
        .meta({ description: 'This is an optional friendly name for the simulation.' })
        .exactOptional(),
      scenarioId: z
        .uuid()
        .meta({ description: 'This is the ID of the scenario to use for this simulation.' })
        .exactOptional(),
      personalityId: z
        .uuid()
        .meta({ description: 'This is the ID of the personality to use for this simulation.' })
        .exactOptional(),
      path: z
        .string()
        .regex(/\/^[a-zA-Z0-9][a-zA-Z0-9._-]*(?:\/[a-zA-Z0-9][a-zA-Z0-9._-]*){0,2}$\//)
        .max(255)
        .nullable()
        .meta({
          description:
            'Optional folder path for organizing simulations.\nSupports up to 3 levels (e.g., "dept/feature/variant").\nSet to null to remove from folder.',
        })
        .exactOptional(),
    }),
  )
  .output(SimulationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEval = os
  .route({ method: 'GET', path: '/eval', tags: ['Eval'], summary: 'List Evals' })
  .input(
    z.object({
      id: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1),
        )
        .exactOptional(),
      sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
      sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(0).max(1000),
        )
        .exactOptional(),
      createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
      createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
      createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
      createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .output(EvalPaginatedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEval = os
  .route({
    method: 'POST',
    path: '/eval',
    tags: ['Eval'],
    summary: 'Create Eval',
    successStatus: 201,
  })
  .input(CreateEvalDTOSchema)
  .output(EvalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEvalId = os
  .route({ method: 'GET', path: '/eval/{id}', tags: ['Eval'], summary: 'Get Eval' })
  .input(z.object({ id: z.uuid() }))
  .output(EvalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEvalId = os
  .route({ method: 'DELETE', path: '/eval/{id}', tags: ['Eval'], summary: 'Delete Eval' })
  .input(z.object({ id: z.uuid() }))
  .output(EvalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEvalId = os
  .route({ method: 'PATCH', path: '/eval/{id}', tags: ['Eval'], summary: 'Update Eval' })
  .input(
    z.object({
      id: z.uuid(),
      messages: z
        .array(
          z.xor([
            ChatEvalAssistantMessageMockSchema,
            ChatEvalSystemMessageMockSchema,
            ChatEvalToolResponseMessageMockSchema,
            ChatEvalToolResponseMessageEvaluationSchema,
            ChatEvalUserMessageMockSchema,
            ChatEvalAssistantMessageEvaluationSchema,
          ]),
        )
        .meta({
          description:
            "This is the mock conversation that will be used to evaluate the flow of the conversation.\n\nMock Messages are used to simulate the flow of the conversation\n\nEvaluation Messages are used as checkpoints in the flow where the model's response to previous conversation needs to be evaluated to check the content and tool calls",
          examples: [
            '[{ role: "user", content: "Hello, how are you?" }, { role: "assistant", judgePlan: { type: "exact", content: "I am good, thank you!" } }]',
          ],
        })
        .exactOptional(),
      name: z
        .string()
        .min(1)
        .max(80)
        .meta({
          description:
            'This is the name of the eval.\nIt helps identify what the eval is checking for.',
          examples: ['Verified User Flow Eval'],
        })
        .exactOptional(),
      description: z
        .string()
        .max(500)
        .meta({
          description:
            'This is the description of the eval.\nThis helps describe the eval and its purpose in detail. It will not be used to evaluate the flow of the conversation.',
          examples: ['This eval checks if the user flow is verified.'],
        })
        .exactOptional(),
      type: z
        .literal('chat.mockConversation')
        .meta({
          description:
            'This is the type of the eval.\nCurrently it is fixed to `chat.mockConversation`.',
          examples: ['chat.mockConversation'],
        })
        .exactOptional(),
    }),
  )
  .output(EvalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEvalRunId = os
  .route({ method: 'GET', path: '/eval/run/{id}', tags: ['Eval'], summary: 'Get Eval Run' })
  .input(z.object({ id: z.uuid() }))
  .output(EvalRunSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEvalRunId = os
  .route({ method: 'DELETE', path: '/eval/run/{id}', tags: ['Eval'], summary: 'Delete Eval Run' })
  .input(z.object({ id: z.uuid() }))
  .output(EvalRunSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEvalRun = os
  .route({ method: 'GET', path: '/eval/run', tags: ['Eval'], summary: 'List Eval Runs' })
  .input(
    z.object({
      sortBy: z.literal('createdAt').exactOptional(),
      search: z.string().max(256).exactOptional(),
      id: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(0).max(1000),
        )
        .exactOptional(),
      createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
      createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
      createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
      createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1),
        )
        .exactOptional(),
      sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
    }),
  )
  .output(EvalRunPaginatedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEvalRun = os
  .route({
    method: 'POST',
    path: '/eval/run',
    tags: ['Eval'],
    summary: 'Create Eval Run',
    successStatus: 201,
  })
  .input(CreateEvalRunDTOSchema)
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
