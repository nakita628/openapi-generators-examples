import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          cursor: v.string(),
          name: v.string(),
          runner_id: v.string(),
          classification: AutomationActionsActionClassificationEnumSchema,
          team_id: v.string(),
          service_id: v.string(),
          action_type: v.pipe(
            v.picklist(['script', 'process_automation']),
            v.metadata({ examples: ['process_automation'] }),
          ),
        }),
      ),
    )
    .output(
      v.intersect([
        v.object({
          actions: v.array(
            v.union([
              v.intersect([
                AutomationActionsScriptActionSchema,
                v.object({ action_type: v.literal('script') }),
              ]),
              v.intersect([
                AutomationActionsProcessAutomationJobActionSchema,
                v.object({ action_type: v.literal('process_automation') }),
              ]),
            ]),
          ),
        }),
        v.partial(v.object({ privileges: AutomationActionsUserPermissionsSchema })),
        CursorPaginationSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationActionsActions: t.procedure
    .input(
      v.object({
        action: v.union([
          v.intersect([
            AutomationActionsScriptActionPostBodySchema,
            v.object({ action_type: v.literal('script') }),
          ]),
          v.intersect([
            AutomationActionsProcessAutomationJobActionPostBodySchema,
            v.object({ action_type: v.literal('process_automation') }),
          ]),
        ]),
      }),
    )
    .output(
      v.object({
        action: v.union([
          v.intersect([
            AutomationActionsScriptActionWithTeamsSchema,
            v.object({ action_type: v.literal('script') }),
          ]),
          v.intersect([
            AutomationActionsProcessAutomationJobActionWithTeamsSchema,
            v.object({ action_type: v.literal('process_automation') }),
          ]),
        ]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActionsActionsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(
      v.object({
        action: v.union([
          v.intersect([
            AutomationActionsScriptActionWithTeamsSchema,
            v.object({ action_type: v.literal('script') }),
          ]),
          v.intersect([
            AutomationActionsProcessAutomationJobActionWithTeamsSchema,
            v.object({ action_type: v.literal('process_automation') }),
          ]),
        ]),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAutomationActionsActionsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        action: v.union([
          v.intersect([
            AutomationActionsScriptActionPutBodySchema,
            v.object({ action_type: v.literal('script') }),
          ]),
          v.intersect([
            AutomationActionsProcessAutomationJobActionPutBodySchema,
            v.object({ action_type: v.literal('process_automation') }),
          ]),
        ]),
      }),
    )
    .output(
      v.object({
        action: v.union([
          v.intersect([
            AutomationActionsScriptActionWithTeamsSchema,
            v.object({ action_type: v.literal('script') }),
          ]),
          v.intersect([
            AutomationActionsProcessAutomationJobActionWithTeamsSchema,
            v.object({ action_type: v.literal('process_automation') }),
          ]),
        ]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationActionsActionsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAutomationActionsActionsIdInvocations: t.procedure
    .input(
      v.object({
        id: v.string(),
        invocation: v.object({
          metadata: v.object({ incident_id: v.string(), alert_id: v.optional(v.string()) }),
        }),
      }),
    )
    .output(
      v.object({ invocation: v.intersect([AutomationActionsInvocationSchema, v.object({})]) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActionsActionsIdServices: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ services: v.array(ServiceReferenceSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationActionsActionsIdServices: t.procedure
    .input(v.object({ id: v.string(), service: ServiceReferenceSchema }))
    .output(v.object({ service: ServiceReferenceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActionsActionsIdServicesServiceId: t.procedure
    .input(v.object({ id: v.string(), service_id: v.string() }))
    .output(v.partial(v.object({ service: ServiceReferenceSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationActionsActionsIdServicesServiceId: t.procedure
    .input(v.object({ id: v.string(), service_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActionsActionsIdTeams: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ teams: v.array(TeamReferenceSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationActionsActionsIdTeams: t.procedure
    .input(v.object({ id: v.string(), team: TeamReferenceSchema }))
    .output(v.object({ team: TeamReferenceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActionsActionsIdTeamsTeamId: t.procedure
    .input(v.object({ id: v.string(), team_id: v.string() }))
    .output(v.partial(v.object({ team: TeamReferenceSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationActionsActionsIdTeamsTeamId: t.procedure
    .input(v.object({ id: v.string(), team_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActionsInvocations: t.procedure
    .input(
      v.partial(
        v.object({
          invocation_state: v.pipe(
            v.picklist([
              'prepared',
              'created',
              'sent',
              'queued',
              'running',
              'aborted',
              'completed',
              'error',
              'unknown',
            ]),
            v.description(
              'prepared -- the invocation exists and can be referenced, but is NOT available to a Runner <br> created -- the invocation exists and is waiting for a Runner <br> sent -- invocation sent to a Runner <br> queued -- invocation queued by a Runner <br> running -- invocation is being ran by a Runner <br> aborted -- invocation was aborted on a Runner <br> completed -- invocation completed on a Runner <br> error -- invocation encountered an error on a Runner unknown -- transient error encountered when fetching invocation state',
            ),
            v.metadata({ examples: ['sent'] }),
          ),
          not_invocation_state: AutomationActionsInvocationStateSchemaParamsSchema,
          incident_id: v.pipe(v.string(), v.metadata({ examples: ['Q2LAR4ADCXC8IB'] })),
          action_id: v.pipe(v.string(), v.metadata({ examples: ['01DAW70HK24JZORNE0P9C2V1L9'] })),
        }),
      ),
    )
    .output(
      v.object({
        invocations: v.pipe(
          v.array(AutomationActionsInvocationSchema),
          v.description(
            'List of invocations sorted by creation_time in reverse chronological order (newest invocations first). At most 25 invocations are returned.',
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActionsInvocationsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.object({ invocation: AutomationActionsInvocationSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActionsRunners: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          cursor: v.string(),
          name: v.string(),
          'include[]': v.pipe(
            v.array(
              v.pipe(
                v.literal('associated_actions'),
                v.metadata({ examples: ['associated_actions'] }),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(
      v.intersect([
        v.partial(v.object({ runners: v.array(AutomationActionsRunnerSchema) })),
        v.partial(v.object({ privileges: AutomationActionsUserPermissionsSchema })),
        CursorPaginationSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationActionsRunners: t.procedure
    .input(
      v.object({
        runner: v.union([
          v.intersect([
            AutomationActionsRunnerSidecarPostBodySchema,
            v.object({ runner_type: v.literal('AutomationActionsRunnerSidecarPostBody') }),
          ]),
          v.intersect([
            AutomationActionsRunnerRunbookPostBodySchema,
            v.object({ runner_type: v.literal('AutomationActionsRunnerRunbookPostBody') }),
          ]),
        ]),
      }),
    )
    .output(
      v.object({
        runner: v.intersect([
          AutomationActionsRunnerSchema,
          v.partial(
            v.object({
              secret: v.pipe(
                v.string(),
                v.description('Secret used for authentication of sidecar runner_types'),
              ),
            }),
          ),
        ]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActionsRunnersId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.object({ runner: AutomationActionsRunnerSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAutomationActionsRunnersId: t.procedure
    .input(
      v.object({
        id: v.string(),
        runner: v.union([
          v.intersect([
            AutomationActionsRunnerSidecarBodySchema,
            v.object({ runner_type: v.literal('AutomationActionsRunnerSidecarBody') }),
          ]),
          v.intersect([
            AutomationActionsRunnerRunbookBodySchema,
            v.object({ runner_type: v.literal('AutomationActionsRunnerRunbookBody') }),
          ]),
        ]),
      }),
    )
    .output(v.object({ runner: AutomationActionsRunnerSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationActionsRunnersId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAutomationActionsRunnersIdTeams: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ teams: v.array(TeamReferenceSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationActionsRunnersIdTeams: t.procedure
    .input(v.object({ id: v.string(), team: TeamReferenceSchema }))
    .output(v.object({ team: TeamReferenceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActionsRunnersIdTeamsTeamId: t.procedure
    .input(v.object({ id: v.string(), team_id: v.string() }))
    .output(v.partial(v.object({ team: TeamReferenceSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationActionsRunnersIdTeamsTeamId: t.procedure
    .input(v.object({ id: v.string(), team_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
