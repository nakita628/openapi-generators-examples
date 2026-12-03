import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          data: Schema.optionalKey(CommandCodingAgentSessionCreateRequestSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(CommandCodingAgentSessionResponseSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommandCodingAgentSessionsSessionGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          session_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(CommandCodingAgentSessionResponseSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommandCodingAgents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          offset: Schema.optionalKey(Schema.String),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['name', 'offset', 'path', 'uri', 'workspace', 'workspace.name']),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(CommandCodingAgentCompactSchema)),
          next_page: Schema.optionalKey(NextPageSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommandLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(Schema.Array(Schema.Literals(['color', 'name']))),
          data: Schema.optionalKey(CommandLabelCreateRequestSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(CommandLabelCompactSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommandLabelsLabelGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          label_gid: Schema.String,
          teamspace: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommandReleases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          workspace: Schema.String,
          teamspace: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          offset: Schema.optionalKey(Schema.String),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(CommandReleaseCompactSchema)),
          next_page: Schema.optionalKey(NextPageSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommandReleases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          data: Schema.optionalKey(CommandReleaseCreateRequestSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(CommandReleaseResponseSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommandReleasesReleaseGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          release_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(CommandReleaseResponseSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCommandReleasesReleaseGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          release_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          data: Schema.optionalKey(CommandReleaseUpdateRequestSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(CommandReleaseResponseSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommandReleasesReleaseGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          release_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommandReleasesReleaseGidTickets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          release_gid: Schema.String,
          completed_since: Schema.optionalKey(Schema.String),
          modified_since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          offset: Schema.optionalKey(Schema.String),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(CommandTicketCompactSchema)),
          next_page: Schema.optionalKey(NextPageSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommandReleasesReleaseGidTicketsAdd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          release_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          data: Schema.optionalKey(CommandReleaseTicketsRequestSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(CommandReleaseResponseSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommandReleasesReleaseGidTicketsRemove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          release_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          data: Schema.optionalKey(CommandReleaseTicketsRequestSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(CommandReleaseResponseSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommandReleasesReleaseGidTeamspacesAdd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          release_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          data: Schema.optionalKey(CommandReleaseTeamspacesRequestSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(CommandReleaseResponseSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommandReleasesReleaseGidTeamspacesRemove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          release_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          data: Schema.optionalKey(CommandReleaseTeamspacesRequestSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(CommandReleaseResponseSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommandTeamspaces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          workspace: Schema.String,
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          offset: Schema.optionalKey(Schema.String),
          is_archived: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(CommandTeamspaceCompactSchema)),
          next_page: Schema.optionalKey(NextPageSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommandTeamspaces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          data: Schema.optionalKey(CommandTeamspaceCreateRequestSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(CommandTeamspaceResponseSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommandTeamspacesTeamspaceGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          teamspace_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(CommandTeamspaceResponseSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCommandTeamspacesTeamspaceGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          teamspace_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          data: Schema.optionalKey(CommandTeamspaceUpdateRequestSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(CommandTeamspaceResponseSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommandTeamspacesTeamspaceGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          teamspace_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommandTeamspacesTeamspaceGidTickets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          teamspace_gid: Schema.String,
          completed_since: Schema.optionalKey(Schema.String),
          modified_since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          type: Schema.optionalKey(Schema.Literals(['feature', 'bug', 'chore'])),
          work_stage: Schema.optionalKey(Schema.String),
          labels: Schema.optionalKey(Schema.String),
          assignee: Schema.optionalKey(Schema.String),
          releases: Schema.optionalKey(Schema.String),
          is_completed: Schema.optionalKey(Schema.Boolean),
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          offset: Schema.optionalKey(Schema.String),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(CommandTicketCompactSchema)),
          next_page: Schema.optionalKey(NextPageSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommandTickets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          data: Schema.optionalKey(CommandTicketCreateRequestSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(CommandTicketResponseSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommandTicketsTicketGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(CommandTicketResponseSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCommandTicketsTicketGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          data: Schema.optionalKey(CommandTicketUpdateRequestSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(CommandTicketResponseSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommandTicketsTicketGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommandTicketsTicketGidLabelsAdd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          data: Schema.optionalKey(CommandTicketLabelsRequestSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(CommandTicketResponseSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommandTicketsTicketGidLabelsRemove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          data: Schema.optionalKey(CommandTicketLabelsRequestSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(CommandTicketResponseSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommandTodosTodoGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          todo_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(CommandTodoResponseSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCommandTodosTodoGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          todo_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          data: Schema.optionalKey(CommandTodoUpdateRequestSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(CommandTodoResponseSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommandTodosTodoGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ todo_gid: Schema.String, opt_pretty: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommandTicketsTicketGidTodos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          data: Schema.optionalKey(CommandTodoCreateRequestSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(CommandTodoResponseSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
