import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CommandCodingAgentCompactSchema,
  CommandCodingAgentSessionCreateRequestSchema,
  CommandCodingAgentSessionResponseSchema,
  CommandLabelCompactSchema,
  CommandLabelCreateRequestSchema,
  CommandReleaseCompactSchema,
  CommandReleaseCreateRequestSchema,
  CommandReleaseResponseSchema,
  CommandReleaseTeamspacesRequestSchema,
  CommandReleaseTicketsRequestSchema,
  CommandReleaseUpdateRequestSchema,
  CommandTeamspaceCompactSchema,
  CommandTeamspaceCreateRequestSchema,
  CommandTeamspaceResponseSchema,
  CommandTeamspaceUpdateRequestSchema,
  CommandTicketCompactSchema,
  CommandTicketCreateRequestSchema,
  CommandTicketLabelsRequestSchema,
  CommandTicketResponseSchema,
  CommandTicketUpdateRequestSchema,
  CommandTodoCreateRequestSchema,
  CommandTodoResponseSchema,
  CommandTodoUpdateRequestSchema,
  EmptyResponseSchema,
  NextPageSchema,
} from '../components'

const t = initTRPC.create()

export const commandRouter = t.router({
  postCommandCodingAgentSessions: t.procedure
    .input(
      v.partial(
        v.object({
          opt_pretty: v.boolean(),
          opt_fields: v.array(
            v.picklist([
              'coding_agent',
              'coding_agent.name',
              'created_at',
              'created_by',
              'created_by.name',
              'external_url',
              'fail_reason',
              'status',
              'target',
              'workspace',
              'workspace.name',
            ]),
          ),
          data: CommandCodingAgentSessionCreateRequestSchema,
        }),
      ),
    )
    .output(v.partial(v.object({ data: CommandCodingAgentSessionResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommandCodingAgentSessionsSessionGid: t.procedure
    .input(
      v.object({
        session_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
              'coding_agent',
              'coding_agent.name',
              'created_at',
              'created_by',
              'created_by.name',
              'external_url',
              'fail_reason',
              'status',
              'target',
              'workspace',
              'workspace.name',
            ]),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CommandCodingAgentSessionResponseSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommandCodingAgents: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        opt_pretty: v.optional(v.boolean()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        offset: v.optional(v.string()),
        opt_fields: v.optional(
          v.array(v.picklist(['name', 'offset', 'path', 'uri', 'workspace', 'workspace.name'])),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({ data: v.array(CommandCodingAgentCompactSchema), next_page: NextPageSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommandLabels: t.procedure
    .input(
      v.partial(
        v.object({
          opt_pretty: v.boolean(),
          opt_fields: v.array(v.picklist(['color', 'name'])),
          data: CommandLabelCreateRequestSchema,
        }),
      ),
    )
    .output(v.partial(v.object({ data: CommandLabelCompactSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommandLabelsLabelGid: t.procedure
    .input(
      v.object({
        label_gid: v.string(),
        teamspace: v.string(),
        opt_pretty: v.optional(v.boolean()),
      }),
    )
    .output(v.partial(v.object({ data: EmptyResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommandReleases: t.procedure
    .input(
      v.object({
        opt_pretty: v.optional(v.boolean()),
        workspace: v.string(),
        teamspace: v.optional(v.string()),
        name: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        offset: v.optional(v.string()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
              'completed_at',
              'created_at',
              'description',
              'due_on',
              'forecast',
              'html_description',
              'is_completed',
              'modified_at',
              'name',
              'offset',
              'owner',
              'owner.name',
              'path',
              'permalink_url',
              'start_on',
              'status',
              'teamspaces',
              'teamspaces.is_archived',
              'teamspaces.name',
              'uri',
              'workspace',
              'workspace.name',
            ]),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({ data: v.array(CommandReleaseCompactSchema), next_page: NextPageSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommandReleases: t.procedure
    .input(
      v.partial(
        v.object({
          opt_pretty: v.boolean(),
          opt_fields: v.array(
            v.picklist([
              'completed_at',
              'created_at',
              'description',
              'due_on',
              'forecast',
              'html_description',
              'is_completed',
              'modified_at',
              'name',
              'owner',
              'owner.name',
              'permalink_url',
              'start_on',
              'status',
              'teamspaces',
              'teamspaces.is_archived',
              'teamspaces.name',
              'workspace',
              'workspace.name',
            ]),
          ),
          data: CommandReleaseCreateRequestSchema,
        }),
      ),
    )
    .output(v.partial(v.object({ data: CommandReleaseResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommandReleasesReleaseGid: t.procedure
    .input(
      v.object({
        release_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
              'completed_at',
              'created_at',
              'description',
              'due_on',
              'forecast',
              'html_description',
              'is_completed',
              'modified_at',
              'name',
              'owner',
              'owner.name',
              'permalink_url',
              'start_on',
              'status',
              'teamspaces',
              'teamspaces.is_archived',
              'teamspaces.name',
              'workspace',
              'workspace.name',
            ]),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CommandReleaseResponseSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCommandReleasesReleaseGid: t.procedure
    .input(
      v.object({
        release_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
              'completed_at',
              'created_at',
              'description',
              'due_on',
              'forecast',
              'html_description',
              'is_completed',
              'modified_at',
              'name',
              'owner',
              'owner.name',
              'permalink_url',
              'start_on',
              'status',
              'teamspaces',
              'teamspaces.is_archived',
              'teamspaces.name',
              'workspace',
              'workspace.name',
            ]),
          ),
        ),
        data: v.optional(CommandReleaseUpdateRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: CommandReleaseResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommandReleasesReleaseGid: t.procedure
    .input(v.object({ release_gid: v.string(), opt_pretty: v.optional(v.boolean()) }))
    .output(v.partial(v.object({ data: EmptyResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommandReleasesReleaseGidTickets: t.procedure
    .input(
      v.object({
        release_gid: v.string(),
        completed_since: v.optional(v.string()),
        modified_since: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        opt_pretty: v.optional(v.boolean()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        offset: v.optional(v.string()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
              'assignee',
              'assignee.name',
              'code_changes',
              'code_changes.author',
              'code_changes.author.username',
              'code_changes.coding_agent_session',
              'code_changes.coding_agent_session.status',
              'code_changes.created_at',
              'code_changes.merged_at',
              'code_changes.number',
              'code_changes.provider',
              'code_changes.repository',
              'code_changes.repository.name',
              'code_changes.repository.url',
              'code_changes.state',
              'code_changes.title',
              'code_changes.url',
              'coding_agent_sessions',
              'coding_agent_sessions.status',
              'completed_at',
              'created_at',
              'delegated_coding_agents',
              'delegated_coding_agents.name',
              'dependencies',
              'dependents',
              'description',
              'html_description',
              'is_completed',
              'labels',
              'labels.color',
              'labels.name',
              'modified_at',
              'name',
              'offset',
              'path',
              'permalink_url',
              'predicted_completion_on',
              'predicted_start_on',
              'releases',
              'releases.name',
              'short_id',
              'size',
              'teamspace',
              'teamspace.is_archived',
              'teamspace.name',
              'todos',
              'todos.name',
              'type',
              'uri',
              'work_stage',
              'work_stage.category',
              'work_stage.name',
              'workspace',
              'workspace.name',
            ]),
          ),
        ),
      }),
    )
    .output(
      v.partial(v.object({ data: v.array(CommandTicketCompactSchema), next_page: NextPageSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommandReleasesReleaseGidTicketsAdd: t.procedure
    .input(
      v.object({
        release_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
              'completed_at',
              'created_at',
              'description',
              'due_on',
              'forecast',
              'html_description',
              'is_completed',
              'modified_at',
              'name',
              'owner',
              'owner.name',
              'permalink_url',
              'start_on',
              'status',
              'teamspaces',
              'teamspaces.is_archived',
              'teamspaces.name',
              'workspace',
              'workspace.name',
            ]),
          ),
        ),
        data: v.optional(CommandReleaseTicketsRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: CommandReleaseResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommandReleasesReleaseGidTicketsRemove: t.procedure
    .input(
      v.object({
        release_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
              'completed_at',
              'created_at',
              'description',
              'due_on',
              'forecast',
              'html_description',
              'is_completed',
              'modified_at',
              'name',
              'owner',
              'owner.name',
              'permalink_url',
              'start_on',
              'status',
              'teamspaces',
              'teamspaces.is_archived',
              'teamspaces.name',
              'workspace',
              'workspace.name',
            ]),
          ),
        ),
        data: v.optional(CommandReleaseTicketsRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: CommandReleaseResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommandReleasesReleaseGidTeamspacesAdd: t.procedure
    .input(
      v.object({
        release_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
              'completed_at',
              'created_at',
              'description',
              'due_on',
              'forecast',
              'html_description',
              'is_completed',
              'modified_at',
              'name',
              'owner',
              'owner.name',
              'permalink_url',
              'start_on',
              'status',
              'teamspaces',
              'teamspaces.is_archived',
              'teamspaces.name',
              'workspace',
              'workspace.name',
            ]),
          ),
        ),
        data: v.optional(CommandReleaseTeamspacesRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: CommandReleaseResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommandReleasesReleaseGidTeamspacesRemove: t.procedure
    .input(
      v.object({
        release_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
              'completed_at',
              'created_at',
              'description',
              'due_on',
              'forecast',
              'html_description',
              'is_completed',
              'modified_at',
              'name',
              'owner',
              'owner.name',
              'permalink_url',
              'start_on',
              'status',
              'teamspaces',
              'teamspaces.is_archived',
              'teamspaces.name',
              'workspace',
              'workspace.name',
            ]),
          ),
        ),
        data: v.optional(CommandReleaseTeamspacesRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: CommandReleaseResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommandTeamspaces: t.procedure
    .input(
      v.object({
        opt_pretty: v.optional(v.boolean()),
        workspace: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        offset: v.optional(v.string()),
        is_archived: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
              'created_at',
              'current_cycle',
              'current_cycle.end_on',
              'current_cycle.start_on',
              'cycle_length_weeks',
              'cycle_start_on',
              'description',
              'html_description',
              'is_archived',
              'labels',
              'labels.color',
              'labels.name',
              'modified_at',
              'name',
              'offset',
              'owner',
              'owner.name',
              'path',
              'permalink_url',
              'ticket_prefix',
              'uri',
              'work_stages',
              'work_stages.category',
              'work_stages.name',
              'workspace',
              'workspace.name',
            ]),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({ data: v.array(CommandTeamspaceCompactSchema), next_page: NextPageSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommandTeamspaces: t.procedure
    .input(
      v.partial(
        v.object({
          opt_pretty: v.boolean(),
          opt_fields: v.array(
            v.picklist([
              'created_at',
              'current_cycle',
              'current_cycle.end_on',
              'current_cycle.start_on',
              'cycle_length_weeks',
              'cycle_start_on',
              'description',
              'html_description',
              'is_archived',
              'labels',
              'labels.color',
              'labels.name',
              'modified_at',
              'name',
              'owner',
              'owner.name',
              'permalink_url',
              'ticket_prefix',
              'work_stages',
              'work_stages.category',
              'work_stages.name',
              'workspace',
              'workspace.name',
            ]),
          ),
          data: CommandTeamspaceCreateRequestSchema,
        }),
      ),
    )
    .output(v.partial(v.object({ data: CommandTeamspaceResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommandTeamspacesTeamspaceGid: t.procedure
    .input(
      v.object({
        teamspace_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
              'created_at',
              'current_cycle',
              'current_cycle.end_on',
              'current_cycle.start_on',
              'cycle_length_weeks',
              'cycle_start_on',
              'description',
              'html_description',
              'is_archived',
              'labels',
              'labels.color',
              'labels.name',
              'modified_at',
              'name',
              'owner',
              'owner.name',
              'permalink_url',
              'ticket_prefix',
              'work_stages',
              'work_stages.category',
              'work_stages.name',
              'workspace',
              'workspace.name',
            ]),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CommandTeamspaceResponseSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCommandTeamspacesTeamspaceGid: t.procedure
    .input(
      v.object({
        teamspace_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
              'created_at',
              'current_cycle',
              'current_cycle.end_on',
              'current_cycle.start_on',
              'cycle_length_weeks',
              'cycle_start_on',
              'description',
              'html_description',
              'is_archived',
              'labels',
              'labels.color',
              'labels.name',
              'modified_at',
              'name',
              'owner',
              'owner.name',
              'permalink_url',
              'ticket_prefix',
              'work_stages',
              'work_stages.category',
              'work_stages.name',
              'workspace',
              'workspace.name',
            ]),
          ),
        ),
        data: v.optional(CommandTeamspaceUpdateRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: CommandTeamspaceResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommandTeamspacesTeamspaceGid: t.procedure
    .input(v.object({ teamspace_gid: v.string(), opt_pretty: v.optional(v.boolean()) }))
    .output(v.partial(v.object({ data: EmptyResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommandTeamspacesTeamspaceGidTickets: t.procedure
    .input(
      v.object({
        teamspace_gid: v.string(),
        completed_since: v.optional(v.string()),
        modified_since: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        type: v.optional(v.picklist(['feature', 'bug', 'chore'])),
        work_stage: v.optional(v.string()),
        labels: v.optional(v.string()),
        assignee: v.optional(v.string()),
        releases: v.optional(v.string()),
        is_completed: v.optional(v.boolean()),
        opt_pretty: v.optional(v.boolean()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        offset: v.optional(v.string()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
              'assignee',
              'assignee.name',
              'code_changes',
              'code_changes.author',
              'code_changes.author.username',
              'code_changes.coding_agent_session',
              'code_changes.coding_agent_session.status',
              'code_changes.created_at',
              'code_changes.merged_at',
              'code_changes.number',
              'code_changes.provider',
              'code_changes.repository',
              'code_changes.repository.name',
              'code_changes.repository.url',
              'code_changes.state',
              'code_changes.title',
              'code_changes.url',
              'coding_agent_sessions',
              'coding_agent_sessions.status',
              'completed_at',
              'created_at',
              'delegated_coding_agents',
              'delegated_coding_agents.name',
              'dependencies',
              'dependents',
              'description',
              'html_description',
              'is_completed',
              'labels',
              'labels.color',
              'labels.name',
              'modified_at',
              'name',
              'offset',
              'path',
              'permalink_url',
              'predicted_completion_on',
              'predicted_start_on',
              'releases',
              'releases.name',
              'short_id',
              'size',
              'teamspace',
              'teamspace.is_archived',
              'teamspace.name',
              'todos',
              'todos.name',
              'type',
              'uri',
              'work_stage',
              'work_stage.category',
              'work_stage.name',
              'workspace',
              'workspace.name',
            ]),
          ),
        ),
      }),
    )
    .output(
      v.partial(v.object({ data: v.array(CommandTicketCompactSchema), next_page: NextPageSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommandTickets: t.procedure
    .input(
      v.partial(
        v.object({
          opt_pretty: v.boolean(),
          opt_fields: v.array(
            v.picklist([
              'assignee',
              'assignee.name',
              'code_changes',
              'code_changes.author',
              'code_changes.author.username',
              'code_changes.coding_agent_session',
              'code_changes.coding_agent_session.status',
              'code_changes.created_at',
              'code_changes.merged_at',
              'code_changes.number',
              'code_changes.provider',
              'code_changes.repository',
              'code_changes.repository.name',
              'code_changes.repository.url',
              'code_changes.state',
              'code_changes.title',
              'code_changes.url',
              'coding_agent_sessions',
              'coding_agent_sessions.status',
              'completed_at',
              'created_at',
              'delegated_coding_agents',
              'delegated_coding_agents.name',
              'dependencies',
              'dependents',
              'description',
              'html_description',
              'is_completed',
              'labels',
              'labels.color',
              'labels.name',
              'modified_at',
              'name',
              'permalink_url',
              'predicted_completion_on',
              'predicted_start_on',
              'releases',
              'releases.name',
              'short_id',
              'size',
              'teamspace',
              'teamspace.is_archived',
              'teamspace.name',
              'todos',
              'todos.name',
              'type',
              'work_stage',
              'work_stage.category',
              'work_stage.name',
              'workspace',
              'workspace.name',
            ]),
          ),
          data: CommandTicketCreateRequestSchema,
        }),
      ),
    )
    .output(v.partial(v.object({ data: CommandTicketResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommandTicketsTicketGid: t.procedure
    .input(
      v.object({
        ticket_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
              'assignee',
              'assignee.name',
              'code_changes',
              'code_changes.author',
              'code_changes.author.username',
              'code_changes.coding_agent_session',
              'code_changes.coding_agent_session.status',
              'code_changes.created_at',
              'code_changes.merged_at',
              'code_changes.number',
              'code_changes.provider',
              'code_changes.repository',
              'code_changes.repository.name',
              'code_changes.repository.url',
              'code_changes.state',
              'code_changes.title',
              'code_changes.url',
              'coding_agent_sessions',
              'coding_agent_sessions.status',
              'completed_at',
              'created_at',
              'delegated_coding_agents',
              'delegated_coding_agents.name',
              'dependencies',
              'dependents',
              'description',
              'html_description',
              'is_completed',
              'labels',
              'labels.color',
              'labels.name',
              'modified_at',
              'name',
              'permalink_url',
              'predicted_completion_on',
              'predicted_start_on',
              'releases',
              'releases.name',
              'short_id',
              'size',
              'teamspace',
              'teamspace.is_archived',
              'teamspace.name',
              'todos',
              'todos.name',
              'type',
              'work_stage',
              'work_stage.category',
              'work_stage.name',
              'workspace',
              'workspace.name',
            ]),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CommandTicketResponseSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCommandTicketsTicketGid: t.procedure
    .input(
      v.object({
        ticket_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
              'assignee',
              'assignee.name',
              'code_changes',
              'code_changes.author',
              'code_changes.author.username',
              'code_changes.coding_agent_session',
              'code_changes.coding_agent_session.status',
              'code_changes.created_at',
              'code_changes.merged_at',
              'code_changes.number',
              'code_changes.provider',
              'code_changes.repository',
              'code_changes.repository.name',
              'code_changes.repository.url',
              'code_changes.state',
              'code_changes.title',
              'code_changes.url',
              'coding_agent_sessions',
              'coding_agent_sessions.status',
              'completed_at',
              'created_at',
              'delegated_coding_agents',
              'delegated_coding_agents.name',
              'dependencies',
              'dependents',
              'description',
              'html_description',
              'is_completed',
              'labels',
              'labels.color',
              'labels.name',
              'modified_at',
              'name',
              'permalink_url',
              'predicted_completion_on',
              'predicted_start_on',
              'releases',
              'releases.name',
              'short_id',
              'size',
              'teamspace',
              'teamspace.is_archived',
              'teamspace.name',
              'todos',
              'todos.name',
              'type',
              'work_stage',
              'work_stage.category',
              'work_stage.name',
              'workspace',
              'workspace.name',
            ]),
          ),
        ),
        data: v.optional(CommandTicketUpdateRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: CommandTicketResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommandTicketsTicketGid: t.procedure
    .input(v.object({ ticket_gid: v.string(), opt_pretty: v.optional(v.boolean()) }))
    .output(v.partial(v.object({ data: EmptyResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommandTicketsTicketGidLabelsAdd: t.procedure
    .input(
      v.object({
        ticket_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
              'assignee',
              'assignee.name',
              'code_changes',
              'code_changes.author',
              'code_changes.author.username',
              'code_changes.coding_agent_session',
              'code_changes.coding_agent_session.status',
              'code_changes.created_at',
              'code_changes.merged_at',
              'code_changes.number',
              'code_changes.provider',
              'code_changes.repository',
              'code_changes.repository.name',
              'code_changes.repository.url',
              'code_changes.state',
              'code_changes.title',
              'code_changes.url',
              'coding_agent_sessions',
              'coding_agent_sessions.status',
              'completed_at',
              'created_at',
              'delegated_coding_agents',
              'delegated_coding_agents.name',
              'dependencies',
              'dependents',
              'description',
              'html_description',
              'is_completed',
              'labels',
              'labels.color',
              'labels.name',
              'modified_at',
              'name',
              'permalink_url',
              'predicted_completion_on',
              'predicted_start_on',
              'releases',
              'releases.name',
              'short_id',
              'size',
              'teamspace',
              'teamspace.is_archived',
              'teamspace.name',
              'todos',
              'todos.name',
              'type',
              'work_stage',
              'work_stage.category',
              'work_stage.name',
              'workspace',
              'workspace.name',
            ]),
          ),
        ),
        data: v.optional(CommandTicketLabelsRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: CommandTicketResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommandTicketsTicketGidLabelsRemove: t.procedure
    .input(
      v.object({
        ticket_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
              'assignee',
              'assignee.name',
              'code_changes',
              'code_changes.author',
              'code_changes.author.username',
              'code_changes.coding_agent_session',
              'code_changes.coding_agent_session.status',
              'code_changes.created_at',
              'code_changes.merged_at',
              'code_changes.number',
              'code_changes.provider',
              'code_changes.repository',
              'code_changes.repository.name',
              'code_changes.repository.url',
              'code_changes.state',
              'code_changes.title',
              'code_changes.url',
              'coding_agent_sessions',
              'coding_agent_sessions.status',
              'completed_at',
              'created_at',
              'delegated_coding_agents',
              'delegated_coding_agents.name',
              'dependencies',
              'dependents',
              'description',
              'html_description',
              'is_completed',
              'labels',
              'labels.color',
              'labels.name',
              'modified_at',
              'name',
              'permalink_url',
              'predicted_completion_on',
              'predicted_start_on',
              'releases',
              'releases.name',
              'short_id',
              'size',
              'teamspace',
              'teamspace.is_archived',
              'teamspace.name',
              'todos',
              'todos.name',
              'type',
              'work_stage',
              'work_stage.category',
              'work_stage.name',
              'workspace',
              'workspace.name',
            ]),
          ),
        ),
        data: v.optional(CommandTicketLabelsRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: CommandTicketResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommandTodosTodoGid: t.procedure
    .input(
      v.object({
        todo_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
              'assignee',
              'assignee.name',
              'completed_at',
              'created_at',
              'delegated_coding_agents',
              'delegated_coding_agents.name',
              'is_completed',
              'modified_at',
              'name',
              'ticket',
              'ticket.name',
              'ticket.short_id',
              'workspace',
              'workspace.name',
            ]),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CommandTodoResponseSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCommandTodosTodoGid: t.procedure
    .input(
      v.object({
        todo_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
              'assignee',
              'assignee.name',
              'completed_at',
              'created_at',
              'delegated_coding_agents',
              'delegated_coding_agents.name',
              'is_completed',
              'modified_at',
              'name',
              'ticket',
              'ticket.name',
              'ticket.short_id',
              'workspace',
              'workspace.name',
            ]),
          ),
        ),
        data: v.optional(CommandTodoUpdateRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: CommandTodoResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommandTodosTodoGid: t.procedure
    .input(v.object({ todo_gid: v.string(), opt_pretty: v.optional(v.boolean()) }))
    .output(v.partial(v.object({ data: EmptyResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommandTicketsTicketGidTodos: t.procedure
    .input(
      v.object({
        ticket_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
              'assignee',
              'assignee.name',
              'completed_at',
              'created_at',
              'delegated_coding_agents',
              'delegated_coding_agents.name',
              'is_completed',
              'modified_at',
              'name',
              'ticket',
              'ticket.name',
              'ticket.short_id',
              'workspace',
              'workspace.name',
            ]),
          ),
        ),
        data: v.optional(CommandTodoCreateRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: CommandTodoResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
