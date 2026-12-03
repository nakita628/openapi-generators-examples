import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const evalRouter = t.router({
  getEvalSimulationPersonality: t.procedure
    .input(
      z.object({
        page: z.number().min(1).exactOptional(),
        sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
        sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
        limit: z.number().min(0).max(1000).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEvalSimulationPersonality: t.procedure
    .input(CreatePersonalityDTOSchema)
    .output(PersonalitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEvalSimulationPersonalityId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(PersonalitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEvalSimulationPersonalityId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(PersonalitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEvalSimulationPersonalityId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEvalSimulationScenario: t.procedure
    .input(
      z.object({
        idAny: z.array(z.string()).exactOptional(),
        name: z.string().exactOptional(),
        page: z.number().min(1).exactOptional(),
        sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
        sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
        limit: z.number().min(0).max(1000).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEvalSimulationScenario: t.procedure
    .input(CreateScenarioDTOSchema)
    .output(ScenarioSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEvalSimulationScenarioId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(ScenarioSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEvalSimulationScenarioId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(ScenarioSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEvalSimulationScenarioId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEvalSimulationRun: t.procedure
    .input(
      z.object({
        suiteId: z
          .array(z.uuid())
          .max(100)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        status: z.enum(['queued', 'running', 'ended']).exactOptional(),
        filterStatus: z.enum(['passed', 'failed', 'running']).exactOptional(),
        targetType: z.enum(['assistant', 'squad']).exactOptional(),
        targetId: z.uuid().exactOptional(),
        page: z.number().min(1).exactOptional(),
        sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
        sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
        limit: z.number().min(0).max(1000).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEvalSimulationRun: t.procedure
    .input(CreateSimulationRunDTOSchema)
    .output(CreateSimulationRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEvalSimulationRunId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(SimulationRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEvalSimulationRunId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(SimulationRunSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEvalSimulationRunIdItem: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        simulationId: z.uuid().exactOptional(),
        runId: z.uuid().exactOptional(),
        status: z
          .enum(['queued', 'running', 'evaluating', 'passed', 'failed', 'canceled'])
          .exactOptional(),
        page: z.number().min(1).exactOptional(),
        sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
        sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
        limit: z.number().min(0).max(1000).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEvalSimulationRunIdItemItemId: t.procedure
    .input(z.object({ id: z.string(), itemId: z.string() }))
    .output(SimulationRunItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEvalSimulationRunIdItemItemId: t.procedure
    .input(z.object({ id: z.string(), itemId: z.string() }))
    .output(SimulationRunItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEvalSimulationRunIdItemItemIdGenerate: t.procedure
    .input(
      z.object({
        id: z.string(),
        itemId: z.string(),
        force: z.string(),
        persist: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEvalSimulationSuite: t.procedure
    .input(
      z.object({
        assistantId: z
          .array(z.uuid())
          .max(100)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        squadId: z
          .array(z.uuid())
          .max(100)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        name: z.string().exactOptional(),
        page: z.number().min(1).exactOptional(),
        sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
        sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
        limit: z.number().min(0).max(1000).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEvalSimulationSuite: t.procedure
    .input(CreateSimulationSuiteDTOSchema)
    .output(SimulationSuiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEvalSimulationSuiteIdDuplicate: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(SimulationSuiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEvalSimulationSuiteId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(SimulationSuiteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEvalSimulationSuiteId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(SimulationSuiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEvalSimulationSuiteId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEvalSimulationOnboardingRequirements: t.procedure
    .input(SimulationOnboardingRequirementsCreateDTOSchema)
    .output(SimulationOnboardingRequirementsDraftDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEvalSimulationOnboardingSuite: t.procedure
    .input(SimulationOnboardingSuiteCreateDTOSchema)
    .output(SimulationOnboardingSuiteViewDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEvalSimulationOnboardingSuiteSuiteId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEvalSimulation: t.procedure
    .input(
      z.object({
        idAny: z.array(z.string()).exactOptional(),
        standaloneOnly: z.boolean().exactOptional(),
        page: z.number().min(1).exactOptional(),
        sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
        sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
        limit: z.number().min(0).max(1000).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEvalSimulation: t.procedure
    .input(CreateSimulationDTOSchema)
    .output(SimulationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEvalSimulationConcurrency: t.procedure
    .output(SimulationConcurrencyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEvalSimulationId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(SimulationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEvalSimulationId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(SimulationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEvalSimulationId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEval: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        page: z.number().min(1).exactOptional(),
        sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
        sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
        limit: z.number().min(0).max(1000).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEval: t.procedure
    .input(CreateEvalDTOSchema)
    .output(EvalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEvalId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(EvalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEvalId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(EvalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEvalId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEvalRunId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(EvalRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEvalRunId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(EvalRunSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEvalRun: t.procedure
    .input(
      z.object({
        sortBy: z.literal('createdAt').exactOptional(),
        search: z.string().max(256).exactOptional(),
        id: z.string().exactOptional(),
        limit: z.number().min(0).max(1000).exactOptional(),
        createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
        page: z.number().min(1).exactOptional(),
        sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
      }),
    )
    .output(EvalRunPaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEvalRun: t.procedure
    .input(CreateEvalRunDTOSchema)
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
