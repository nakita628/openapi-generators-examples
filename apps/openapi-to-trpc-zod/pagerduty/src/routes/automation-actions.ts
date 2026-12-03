import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AutomationActionsActionClassificationEnumSchema,
  AutomationActionsInvocationSchema,
  AutomationActionsProcessAutomationJobActionPostBodySchema,
  AutomationActionsProcessAutomationJobActionPutBodySchema,
  AutomationActionsProcessAutomationJobActionSchema,
  AutomationActionsProcessAutomationJobActionWithTeamsSchema,
  AutomationActionsRunnerRunbookBodySchema,
  AutomationActionsRunnerRunbookPostBodySchema,
  AutomationActionsRunnerSchema,
  AutomationActionsRunnerSidecarBodySchema,
  AutomationActionsRunnerSidecarPostBodySchema,
  AutomationActionsScriptActionPostBodySchema,
  AutomationActionsScriptActionPutBodySchema,
  AutomationActionsScriptActionSchema,
  AutomationActionsScriptActionWithTeamsSchema,
  AutomationActionsUserPermissionsSchema,
  CursorPaginationSchema,
  ServiceReferenceSchema,
  TeamReferenceSchema,
} from '../components'

const t = initTRPC.create()

export const automationActionsRouter = t.router({
  getAutomationActionsActions: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        cursor: z.string().exactOptional(),
        name: z.string().exactOptional(),
        runner_id: z.string().exactOptional(),
        classification: AutomationActionsActionClassificationEnumSchema.exactOptional(),
        team_id: z.string().exactOptional(),
        service_id: z.string().exactOptional(),
        action_type: z
          .enum(['script', 'process_automation'])
          .meta({ examples: ['process_automation'] })
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z.intersection(
          z.object({
            actions: z.array(
              z.xor([
                z.intersection(
                  AutomationActionsScriptActionSchema,
                  z.object({ action_type: z.literal('script') }),
                ),
                z.intersection(
                  AutomationActionsProcessAutomationJobActionSchema,
                  z.object({ action_type: z.literal('process_automation') }),
                ),
              ]),
            ),
          }),
          z.object({ privileges: AutomationActionsUserPermissionsSchema.exactOptional() }),
        ),
        CursorPaginationSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationActionsActions: t.procedure
    .input(
      z.object({
        action: z.xor([
          z.intersection(
            AutomationActionsScriptActionPostBodySchema,
            z.object({ action_type: z.literal('script') }),
          ),
          z.intersection(
            AutomationActionsProcessAutomationJobActionPostBodySchema,
            z.object({ action_type: z.literal('process_automation') }),
          ),
        ]),
      }),
    )
    .output(
      z.object({
        action: z.xor([
          z.intersection(
            AutomationActionsScriptActionWithTeamsSchema,
            z.object({ action_type: z.literal('script') }),
          ),
          z.intersection(
            AutomationActionsProcessAutomationJobActionWithTeamsSchema,
            z.object({ action_type: z.literal('process_automation') }),
          ),
        ]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActionsActionsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(
      z.object({
        action: z.xor([
          z.intersection(
            AutomationActionsScriptActionWithTeamsSchema,
            z.object({ action_type: z.literal('script') }),
          ),
          z.intersection(
            AutomationActionsProcessAutomationJobActionWithTeamsSchema,
            z.object({ action_type: z.literal('process_automation') }),
          ),
        ]),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAutomationActionsActionsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        action: z.xor([
          z.intersection(
            AutomationActionsScriptActionPutBodySchema,
            z.object({ action_type: z.literal('script') }),
          ),
          z.intersection(
            AutomationActionsProcessAutomationJobActionPutBodySchema,
            z.object({ action_type: z.literal('process_automation') }),
          ),
        ]),
      }),
    )
    .output(
      z.object({
        action: z.xor([
          z.intersection(
            AutomationActionsScriptActionWithTeamsSchema,
            z.object({ action_type: z.literal('script') }),
          ),
          z.intersection(
            AutomationActionsProcessAutomationJobActionWithTeamsSchema,
            z.object({ action_type: z.literal('process_automation') }),
          ),
        ]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationActionsActionsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAutomationActionsActionsIdInvocations: t.procedure
    .input(
      z.object({
        id: z.string(),
        invocation: z.object({
          metadata: z.object({ incident_id: z.string(), alert_id: z.string().exactOptional() }),
        }),
      }),
    )
    .output(
      z.object({ invocation: z.intersection(AutomationActionsInvocationSchema, z.object({})) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActionsActionsIdServices: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ services: z.array(ServiceReferenceSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationActionsActionsIdServices: t.procedure
    .input(z.object({ id: z.string(), service: ServiceReferenceSchema }))
    .output(z.object({ service: ServiceReferenceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActionsActionsIdServicesServiceId: t.procedure
    .input(z.object({ id: z.string(), service_id: z.string() }))
    .output(z.object({ service: ServiceReferenceSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationActionsActionsIdServicesServiceId: t.procedure
    .input(z.object({ id: z.string(), service_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActionsActionsIdTeams: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ teams: z.array(TeamReferenceSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationActionsActionsIdTeams: t.procedure
    .input(z.object({ id: z.string(), team: TeamReferenceSchema }))
    .output(z.object({ team: TeamReferenceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActionsActionsIdTeamsTeamId: t.procedure
    .input(z.object({ id: z.string(), team_id: z.string() }))
    .output(z.object({ team: TeamReferenceSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationActionsActionsIdTeamsTeamId: t.procedure
    .input(z.object({ id: z.string(), team_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActionsInvocations: t.procedure
    .input(
      z.object({
        invocation_state: z
          .enum([
            'prepared',
            'created',
            'sent',
            'queued',
            'running',
            'aborted',
            'completed',
            'error',
            'unknown',
          ])
          .meta({
            description:
              'prepared -- the invocation exists and can be referenced, but is NOT available to a Runner <br> created -- the invocation exists and is waiting for a Runner <br> sent -- invocation sent to a Runner <br> queued -- invocation queued by a Runner <br> running -- invocation is being ran by a Runner <br> aborted -- invocation was aborted on a Runner <br> completed -- invocation completed on a Runner <br> error -- invocation encountered an error on a Runner unknown -- transient error encountered when fetching invocation state',
            examples: ['sent'],
          })
          .exactOptional(),
        not_invocation_state: AutomationActionsInvocationStateSchemaParamsSchema.exactOptional(),
        incident_id: z
          .string()
          .meta({ examples: ['Q2LAR4ADCXC8IB'] })
          .exactOptional(),
        action_id: z
          .string()
          .meta({ examples: ['01DAW70HK24JZORNE0P9C2V1L9'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        invocations: z
          .array(AutomationActionsInvocationSchema)
          .meta({
            description:
              'List of invocations sorted by creation_time in reverse chronological order (newest invocations first). At most 25 invocations are returned.',
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActionsInvocationsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ invocation: AutomationActionsInvocationSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActionsRunners: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        cursor: z.string().exactOptional(),
        name: z.string().exactOptional(),
        'include[]': z
          .array(z.literal('associated_actions').meta({ examples: ['associated_actions'] }))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z.intersection(
          z.object({ runners: z.array(AutomationActionsRunnerSchema).exactOptional() }),
          z.object({ privileges: AutomationActionsUserPermissionsSchema.exactOptional() }),
        ),
        CursorPaginationSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationActionsRunners: t.procedure
    .input(
      z.object({
        runner: z.xor([
          z.intersection(
            AutomationActionsRunnerSidecarPostBodySchema,
            z.object({ runner_type: z.literal('AutomationActionsRunnerSidecarPostBody') }),
          ),
          z.intersection(
            AutomationActionsRunnerRunbookPostBodySchema,
            z.object({ runner_type: z.literal('AutomationActionsRunnerRunbookPostBody') }),
          ),
        ]),
      }),
    )
    .output(
      z.object({
        runner: z.intersection(
          AutomationActionsRunnerSchema,
          z.object({
            secret: z
              .string()
              .meta({ description: 'Secret used for authentication of sidecar runner_types' })
              .exactOptional(),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActionsRunnersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ runner: AutomationActionsRunnerSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAutomationActionsRunnersId: t.procedure
    .input(
      z.object({
        id: z.string(),
        runner: z.xor([
          z.intersection(
            AutomationActionsRunnerSidecarBodySchema,
            z.object({ runner_type: z.literal('AutomationActionsRunnerSidecarBody') }),
          ),
          z.intersection(
            AutomationActionsRunnerRunbookBodySchema,
            z.object({ runner_type: z.literal('AutomationActionsRunnerRunbookBody') }),
          ),
        ]),
      }),
    )
    .output(z.object({ runner: AutomationActionsRunnerSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationActionsRunnersId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAutomationActionsRunnersIdTeams: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ teams: z.array(TeamReferenceSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationActionsRunnersIdTeams: t.procedure
    .input(z.object({ id: z.string(), team: TeamReferenceSchema }))
    .output(z.object({ team: TeamReferenceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActionsRunnersIdTeamsTeamId: t.procedure
    .input(z.object({ id: z.string(), team_id: z.string() }))
    .output(z.object({ team: TeamReferenceSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationActionsRunnersIdTeamsTeamId: t.procedure
    .input(z.object({ id: z.string(), team_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
