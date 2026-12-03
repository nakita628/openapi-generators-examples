import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
        data: CommandCodingAgentSessionCreateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: CommandCodingAgentSessionResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommandCodingAgentSessionsSessionGid: t.procedure
    .input(
      z.object({
        session_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CommandCodingAgentSessionResponseSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommandCodingAgents: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        limit: z.int().min(1).max(100).exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .array(z.enum(['name', 'offset', 'path', 'uri', 'workspace', 'workspace.name']))
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(CommandCodingAgentCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommandLabels: t.procedure
    .input(
      z.object({
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.enum(['color', 'name'])).exactOptional(),
        data: CommandLabelCreateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: CommandLabelCompactSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommandLabelsLabelGid: t.procedure
    .input(
      z.object({
        label_gid: z.string(),
        teamspace: z.string(),
        opt_pretty: z.boolean().exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommandReleases: t.procedure
    .input(
      z.object({
        opt_pretty: z.boolean().exactOptional(),
        workspace: z.string(),
        teamspace: z.string().exactOptional(),
        name: z.string().exactOptional(),
        limit: z.int().min(1).max(100).exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(CommandReleaseCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommandReleases: t.procedure
    .input(
      z.object({
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
        data: CommandReleaseCreateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: CommandReleaseResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommandReleasesReleaseGid: t.procedure
    .input(
      z.object({
        release_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CommandReleaseResponseSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCommandReleasesReleaseGid: t.procedure
    .input(
      z.object({
        release_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
        data: CommandReleaseUpdateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: CommandReleaseResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommandReleasesReleaseGid: t.procedure
    .input(z.object({ release_gid: z.string(), opt_pretty: z.boolean().exactOptional() }))
    .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommandReleasesReleaseGidTickets: t.procedure
    .input(
      z.object({
        release_gid: z.string(),
        completed_since: z.string().exactOptional(),
        modified_since: z.iso.datetime({ offset: true }).exactOptional(),
        opt_pretty: z.boolean().exactOptional(),
        limit: z.int().min(1).max(100).exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(CommandTicketCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommandReleasesReleaseGidTicketsAdd: t.procedure
    .input(
      z.object({
        release_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
        data: CommandReleaseTicketsRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: CommandReleaseResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommandReleasesReleaseGidTicketsRemove: t.procedure
    .input(
      z.object({
        release_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
        data: CommandReleaseTicketsRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: CommandReleaseResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommandReleasesReleaseGidTeamspacesAdd: t.procedure
    .input(
      z.object({
        release_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
        data: CommandReleaseTeamspacesRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: CommandReleaseResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommandReleasesReleaseGidTeamspacesRemove: t.procedure
    .input(
      z.object({
        release_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
        data: CommandReleaseTeamspacesRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: CommandReleaseResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommandTeamspaces: t.procedure
    .input(
      z.object({
        opt_pretty: z.boolean().exactOptional(),
        workspace: z.string(),
        limit: z.int().min(1).max(100).exactOptional(),
        offset: z.string().exactOptional(),
        is_archived: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(CommandTeamspaceCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommandTeamspaces: t.procedure
    .input(
      z.object({
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
        data: CommandTeamspaceCreateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: CommandTeamspaceResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommandTeamspacesTeamspaceGid: t.procedure
    .input(
      z.object({
        teamspace_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CommandTeamspaceResponseSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCommandTeamspacesTeamspaceGid: t.procedure
    .input(
      z.object({
        teamspace_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
        data: CommandTeamspaceUpdateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: CommandTeamspaceResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommandTeamspacesTeamspaceGid: t.procedure
    .input(z.object({ teamspace_gid: z.string(), opt_pretty: z.boolean().exactOptional() }))
    .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommandTeamspacesTeamspaceGidTickets: t.procedure
    .input(
      z.object({
        teamspace_gid: z.string(),
        completed_since: z.string().exactOptional(),
        modified_since: z.iso.datetime({ offset: true }).exactOptional(),
        type: z.enum(['feature', 'bug', 'chore']).exactOptional(),
        work_stage: z.string().exactOptional(),
        labels: z.string().exactOptional(),
        assignee: z.string().exactOptional(),
        releases: z.string().exactOptional(),
        is_completed: z.boolean().exactOptional(),
        opt_pretty: z.boolean().exactOptional(),
        limit: z.int().min(1).max(100).exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(CommandTicketCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommandTickets: t.procedure
    .input(
      z.object({
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
        data: CommandTicketCreateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: CommandTicketResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommandTicketsTicketGid: t.procedure
    .input(
      z.object({
        ticket_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CommandTicketResponseSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCommandTicketsTicketGid: t.procedure
    .input(
      z.object({
        ticket_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
        data: CommandTicketUpdateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: CommandTicketResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommandTicketsTicketGid: t.procedure
    .input(z.object({ ticket_gid: z.string(), opt_pretty: z.boolean().exactOptional() }))
    .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommandTicketsTicketGidLabelsAdd: t.procedure
    .input(
      z.object({
        ticket_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
        data: CommandTicketLabelsRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: CommandTicketResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommandTicketsTicketGidLabelsRemove: t.procedure
    .input(
      z.object({
        ticket_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
        data: CommandTicketLabelsRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: CommandTicketResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommandTodosTodoGid: t.procedure
    .input(
      z.object({
        todo_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CommandTodoResponseSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCommandTodosTodoGid: t.procedure
    .input(
      z.object({
        todo_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
        data: CommandTodoUpdateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: CommandTodoResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommandTodosTodoGid: t.procedure
    .input(z.object({ todo_gid: z.string(), opt_pretty: z.boolean().exactOptional() }))
    .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommandTicketsTicketGidTodos: t.procedure
    .input(
      z.object({
        ticket_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
        data: CommandTodoCreateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: CommandTodoResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
