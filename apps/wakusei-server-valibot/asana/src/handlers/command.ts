import { os } from '@orpc/server'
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

export const postCommandCodingAgentSessions = os
  .route({
    method: 'POST',
    path: '/command/coding_agent_sessions',
    tags: ['Command Coding Agent Sessions'],
    summary: 'Start a coding agent session',
    description:
      "<b>Required scope: </b><code>command_coding_agent_sessions:write</code>\n\nStarts a coding agent session on a ticket or to-do, as delegating to a coding agent in Asana does. Requires permission to comment on the target and to use the coding agent. The target must be in a Command teamspace, and the user must have connected their account and set up the coding agent's settings in that teamspace; otherwise the request fails with `403` and the error `coding_agent_not_ready`. A ticket and its to-dos can have at most 10 sessions in status `launching` or `active` at once; starting another fails with `403` and the error `too_many_running_coding_agent_sessions`. The session is returned with status `launching`; problems found while launching show up later as status `failed` with a `fail_reason`.",
    successStatus: 201,
    successDescription: 'Successfully started the coding agent session.',
  })
  .input(
    v.object({
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      data: v.optional(CommandCodingAgentSessionCreateRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: CommandCodingAgentSessionResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommandCodingAgentSessionsSessionGid = os
  .route({
    method: 'GET',
    path: '/command/coding_agent_sessions/{session_gid}',
    tags: ['Command Coding Agent Sessions'],
    summary: 'Get a coding agent session',
    description:
      "<b>Required scope: </b><code>command_coding_agent_sessions:read</code>\n\nReturns the full record for a single coding agent session. Its status moves from `launching` to `active`, then to `completed` or `failed`. The gid of anything that isn't a coding agent session on a ticket or to-do returns 404.",
    successDescription: 'Successfully retrieved the coding agent session.',
  })
  .input(
    v.object({
      session_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
    }),
  )
  .output(v.partial(v.object({ data: CommandCodingAgentSessionResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommandCodingAgents = os
  .route({
    method: 'GET',
    path: '/command/coding_agents',
    tags: ['Command Coding Agent Sessions'],
    summary: 'Get coding agents in a workspace',
    description:
      '<b>Required scope: </b><code>command_coding_agents:read</code>\n\nReturns compact records for the coding agents turned on in a workspace.',
    successDescription: 'Successfully retrieved the coding agents.',
  })
  .input(
    v.object({
      workspace: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      limit: v.optional(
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
      ),
      offset: v.optional(v.string()),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['name', 'offset', 'path', 'uri', 'workspace', 'workspace.name'])),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({ data: v.array(CommandCodingAgentCompactSchema), next_page: NextPageSchema }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommandLabels = os
  .route({
    method: 'POST',
    path: '/command/labels',
    tags: ['Command Labels'],
    summary: 'Create a label',
    description:
      "<b>Required scope: </b><code>command_labels:write</code>\n\nAdds a label to a teamspace's labels, after its existing labels. The user needs edit access to the teamspace's Labels field. The gid of a project that isn't a teamspace returns 404. Returns the full record of the new label.",
    successStatus: 201,
    successDescription: 'Successfully created the label.',
  })
  .input(
    v.object({
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['color', 'name'])),
        ),
      ),
      data: v.optional(CommandLabelCreateRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: CommandLabelCompactSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCommandLabelsLabelGid = os
  .route({
    method: 'DELETE',
    path: '/command/labels/{label_gid}',
    tags: ['Command Labels'],
    summary: 'Delete a label',
    description:
      "<b>Required scope: </b><code>command_labels:delete</code>\n\nRemoves a label from a teamspace's labels. Tickets that have the label stop showing it. The user needs edit access to the teamspace's Labels field. A gid that isn't one of the teamspace's labels returns 404. Returns an empty data record.",
    successDescription: 'Successfully deleted the label.',
  })
  .input(
    v.object({
      label_gid: v.string(),
      teamspace: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: EmptyResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommandReleases = os
  .route({
    method: 'GET',
    path: '/command/releases',
    tags: ['Command Releases'],
    summary: 'Get releases in a workspace',
    description:
      '<b>Required scope: </b><code>command_releases:read</code>\n\nReturns compact records for the Command releases in a workspace that the user can see. Pass `teamspace` to only return releases linked to that teamspace, and `name` to only return releases whose name contains that text.',
    successDescription: 'Successfully retrieved the releases.',
  })
  .input(
    v.object({
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      workspace: v.string(),
      teamspace: v.optional(v.string()),
      name: v.optional(v.string()),
      limit: v.optional(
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
      ),
      offset: v.optional(v.string()),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
    }),
  )
  .output(
    v.partial(v.object({ data: v.array(CommandReleaseCompactSchema), next_page: NextPageSchema })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommandReleases = os
  .route({
    method: 'POST',
    path: '/command/releases',
    tags: ['Command Releases'],
    summary: 'Create a release',
    description:
      '<b>Required scope: </b><code>command_releases:write</code>\n\nCreates a Command release the way the web app does and links it to the teamspaces sent. New releases are visible to their members only. Returns the full record of the new release.',
    successStatus: 201,
    successDescription: 'Successfully created the release.',
  })
  .input(
    v.object({
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      data: v.optional(CommandReleaseCreateRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: CommandReleaseResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommandReleasesReleaseGid = os
  .route({
    method: 'GET',
    path: '/command/releases/{release_gid}',
    tags: ['Command Releases'],
    summary: 'Get a release',
    description:
      "<b>Required scope: </b><code>command_releases:read</code>\n\nReturns the full record for a single Command release. The gid of a project that isn't a release returns 404.",
    successDescription: 'Successfully retrieved the requested release.',
  })
  .input(
    v.object({
      release_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
    }),
  )
  .output(v.partial(v.object({ data: CommandReleaseResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCommandReleasesReleaseGid = os
  .route({
    method: 'PUT',
    path: '/command/releases/{release_gid}',
    tags: ['Command Releases'],
    summary: 'Update a release',
    description:
      "<b>Required scope: </b><code>command_releases:write</code>\n\nUpdates the fields sent; fields left out keep their values. The gid of a project that isn't a release returns 404. Returns the full record of the updated release.",
    successDescription: 'Successfully updated the release.',
  })
  .input(
    v.object({
      release_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      data: v.optional(CommandReleaseUpdateRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: CommandReleaseResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCommandReleasesReleaseGid = os
  .route({
    method: 'DELETE',
    path: '/command/releases/{release_gid}',
    tags: ['Command Releases'],
    summary: 'Delete a release',
    description:
      "<b>Required scope: </b><code>command_releases:delete</code>\n\nMoves the release to the trash, where it can be restored, as deleting a project does. Allowed for release admins and organization admins. The gid of a project that isn't a release returns 404. Returns an empty data record.",
    successDescription: 'Successfully deleted the release.',
  })
  .input(
    v.object({
      release_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: EmptyResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommandReleasesReleaseGidTickets = os
  .route({
    method: 'GET',
    path: '/command/releases/{release_gid}/tickets',
    tags: ['Command Releases'],
    summary: 'Get tickets in a release',
    description:
      "<b>Required scope: </b><code>command_tickets:read</code>\n\nReturns compact records for the Command tickets in a release, including tickets without a teamspace. The gid of a project that isn't a release returns 404.",
    successDescription: 'Successfully retrieved the tickets in the release.',
  })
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
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      limit: v.optional(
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
      ),
      offset: v.optional(v.string()),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
    }),
  )
  .output(
    v.partial(v.object({ data: v.array(CommandTicketCompactSchema), next_page: NextPageSchema })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommandReleasesReleaseGidTicketsAdd = os
  .route({
    method: 'POST',
    path: '/command/releases/{release_gid}/tickets/add',
    tags: ['Command Releases'],
    summary: 'Add tickets to a release',
    description:
      "<b>Required scope: </b><code>command_releases:write</code>\n\nAdds tickets to the release. Adding a ticket links the release to the ticket's teamspace if it isn't linked yet. Tickets already in the release are ignored. The gid of a project that isn't a release returns 404. Returns the full record of the release.",
    successDescription: 'Successfully added the tickets to the release.',
  })
  .input(
    v.object({
      release_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      data: v.optional(CommandReleaseTicketsRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: CommandReleaseResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommandReleasesReleaseGidTicketsRemove = os
  .route({
    method: 'POST',
    path: '/command/releases/{release_gid}/tickets/remove',
    tags: ['Command Releases'],
    summary: 'Remove tickets from a release',
    description:
      "<b>Required scope: </b><code>command_releases:write</code>\n\nRemoves tickets from the release. The tickets stay in their teamspaces. A ticket without a teamspace can't be removed from its last release. Tickets that aren't in the release are ignored. The gid of a project that isn't a release returns 404. Returns the full record of the release.",
    successDescription: 'Successfully removed the tickets from the release.',
  })
  .input(
    v.object({
      release_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      data: v.optional(CommandReleaseTicketsRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: CommandReleaseResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommandReleasesReleaseGidTeamspacesAdd = os
  .route({
    method: 'POST',
    path: '/command/releases/{release_gid}/teamspaces/add',
    tags: ['Command Releases'],
    summary: 'Link a release to teamspaces',
    description:
      "<b>Required scope: </b><code>command_releases:write</code>\n\nLinks the release to teamspaces. Linking needs admin access to the release and edit access to each teamspace. Members of a linked teamspace get access to the release. Teamspaces already linked are ignored. The gid of a project that isn't a release returns 404. Returns the full record of the release.",
    successDescription: 'Successfully linked the release to the teamspaces.',
  })
  .input(
    v.object({
      release_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      data: v.optional(CommandReleaseTeamspacesRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: CommandReleaseResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommandReleasesReleaseGidTeamspacesRemove = os
  .route({
    method: 'POST',
    path: '/command/releases/{release_gid}/teamspaces/remove',
    tags: ['Command Releases'],
    summary: 'Unlink a release from teamspaces',
    description:
      "<b>Required scope: </b><code>command_releases:write</code>\n\nUnlinks the release from teamspaces. Unlinking needs edit access to the release and to each teamspace. It also removes that teamspace's tickets from the release; the tickets stay in their teamspace. Teamspaces that aren't linked are ignored. The gid of a project that isn't a release returns 404. Returns the full record of the release.",
    successDescription: 'Successfully unlinked the release from the teamspaces.',
  })
  .input(
    v.object({
      release_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      data: v.optional(CommandReleaseTeamspacesRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: CommandReleaseResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommandTeamspaces = os
  .route({
    method: 'GET',
    path: '/command/teamspaces',
    tags: ['Command Teamspaces'],
    summary: 'Get teamspaces in a workspace',
    description:
      "<b>Required scope: </b><code>command_teamspaces:read</code>\n\nReturns compact records for the Command teamspaces in a workspace that you can see. Trashed teamspaces aren't included. Use `is_archived` to filter by archived state; when omitted, both archived and non-archived teamspaces are returned.",
    successDescription: 'Successfully retrieved the teamspaces.',
  })
  .input(
    v.object({
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      workspace: v.string(),
      limit: v.optional(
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
      ),
      offset: v.optional(v.string()),
      is_archived: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
    }),
  )
  .output(
    v.partial(
      v.object({ data: v.array(CommandTeamspaceCompactSchema), next_page: NextPageSchema }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommandTeamspaces = os
  .route({
    method: 'POST',
    path: '/command/teamspaces',
    tags: ['Command Teamspaces'],
    summary: 'Create a teamspace',
    description:
      '<b>Required scope: </b><code>command_teamspaces:write</code>\n\nCreates a Command teamspace and sets it up the way the web app does: its board view, the Command fields (ticket type, work stage, releases, ticket ID and predicted dates) and the Insights dashboard. The Insights dashboard can finish setting up shortly after the response. Returns the full record of the new teamspace.',
    successStatus: 201,
    successDescription: 'Successfully created the teamspace.',
  })
  .input(
    v.object({
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      data: v.optional(CommandTeamspaceCreateRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: CommandTeamspaceResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommandTeamspacesTeamspaceGid = os
  .route({
    method: 'GET',
    path: '/command/teamspaces/{teamspace_gid}',
    tags: ['Command Teamspaces'],
    summary: 'Get a teamspace',
    description:
      "<b>Required scope: </b><code>command_teamspaces:read</code>\n\nReturns the full record for a single Command teamspace. The gid of a project that isn't a teamspace returns 404.",
    successDescription: 'Successfully retrieved the requested teamspace.',
  })
  .input(
    v.object({
      teamspace_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
    }),
  )
  .output(v.partial(v.object({ data: CommandTeamspaceResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCommandTeamspacesTeamspaceGid = os
  .route({
    method: 'PUT',
    path: '/command/teamspaces/{teamspace_gid}',
    tags: ['Command Teamspaces'],
    summary: 'Update a teamspace',
    description:
      "<b>Required scope: </b><code>command_teamspaces:write</code>\n\nUpdates the fields sent; fields left out keep their values. Needs edit access to the teamspace, and the cycle fields need permission to change the teamspace's settings. The gid of a project that isn't a teamspace returns 404. Returns the full record of the updated teamspace.",
    successDescription: 'Successfully updated the teamspace.',
  })
  .input(
    v.object({
      teamspace_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      data: v.optional(CommandTeamspaceUpdateRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: CommandTeamspaceResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCommandTeamspacesTeamspaceGid = os
  .route({
    method: 'DELETE',
    path: '/command/teamspaces/{teamspace_gid}',
    tags: ['Command Teamspaces'],
    summary: 'Delete a teamspace',
    description:
      "<b>Required scope: </b><code>command_teamspaces:delete</code>\n\nMoves the teamspace to the trash, where it can be restored, as deleting a project does. Allowed for teamspace admins with full Command access and for organization admins. The gid of a project that isn't a teamspace returns 404. Returns an empty data record.",
    successDescription: 'Successfully deleted the teamspace.',
  })
  .input(
    v.object({
      teamspace_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: EmptyResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommandTeamspacesTeamspaceGidTickets = os
  .route({
    method: 'GET',
    path: '/command/teamspaces/{teamspace_gid}/tickets',
    tags: ['Command Teamspaces'],
    summary: 'Get tickets in a teamspace',
    description:
      "<b>Required scope: </b><code>command_tickets:read</code>\n\nReturns compact records for the Command tickets in a teamspace. Filters combine with AND. With filters, a page can hold fewer than `limit` tickets, or none, while `next_page` is still set, so keep following `next_page` until it's `null`. The gid of a project that isn't a teamspace returns 404.",
    successDescription: 'Successfully retrieved the tickets in the teamspace.',
  })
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
      is_completed: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      limit: v.optional(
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
      ),
      offset: v.optional(v.string()),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
    }),
  )
  .output(
    v.partial(v.object({ data: v.array(CommandTicketCompactSchema), next_page: NextPageSchema })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommandTickets = os
  .route({
    method: 'POST',
    path: '/command/tickets',
    tags: ['Command Tickets'],
    summary: 'Create a ticket',
    description:
      '<b>Required scope: </b><code>command_tickets:write</code>\n\nCreates a ticket that is fully set up when the response returns. Send `teamspace`, `releases` or both. Returns the full record of the new ticket.',
    successStatus: 201,
    successDescription: 'Successfully created the ticket.',
  })
  .input(
    v.object({
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      data: v.optional(CommandTicketCreateRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: CommandTicketResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommandTicketsTicketGid = os
  .route({
    method: 'GET',
    path: '/command/tickets/{ticket_gid}',
    tags: ['Command Tickets'],
    summary: 'Get a ticket',
    description:
      "<b>Required scope: </b><code>command_tickets:read</code>\n\nReturns the full record for a single Command ticket. The gid of a task that isn't a ticket returns 404.",
    successDescription: 'Successfully retrieved the requested ticket.',
  })
  .input(
    v.object({
      ticket_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
    }),
  )
  .output(v.partial(v.object({ data: CommandTicketResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCommandTicketsTicketGid = os
  .route({
    method: 'PUT',
    path: '/command/tickets/{ticket_gid}',
    tags: ['Command Tickets'],
    summary: 'Update a ticket',
    description:
      "<b>Required scope: </b><code>command_tickets:write</code>\n\nUpdates the fields sent; fields left out keep their values. The gid of a task that isn't a ticket returns 404. Returns the full record of the updated ticket.",
    successDescription: 'Successfully updated the ticket.',
  })
  .input(
    v.object({
      ticket_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      data: v.optional(CommandTicketUpdateRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: CommandTicketResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCommandTicketsTicketGid = os
  .route({
    method: 'DELETE',
    path: '/command/tickets/{ticket_gid}',
    tags: ['Command Tickets'],
    summary: 'Delete a ticket',
    description:
      "<b>Required scope: </b><code>command_tickets:delete</code>\n\nMoves the ticket to the trash, where it can be restored, as deleting a task does. The gid of a task that isn't a ticket returns 404. Returns an empty data record.",
    successDescription: 'Successfully deleted the ticket.',
  })
  .input(
    v.object({
      ticket_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: EmptyResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommandTicketsTicketGidLabelsAdd = os
  .route({
    method: 'POST',
    path: '/command/tickets/{ticket_gid}/labels/add',
    tags: ['Command Tickets'],
    summary: 'Add labels to a ticket',
    description:
      "<b>Required scope: </b><code>command_tickets:write</code>\n\nAdds labels from the ticket's teamspace to the ticket. Labels already on the ticket are ignored. The gid of a task that isn't a ticket returns 404. Returns the full record of the ticket.",
    successDescription: 'Successfully added the labels to the ticket.',
  })
  .input(
    v.object({
      ticket_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      data: v.optional(CommandTicketLabelsRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: CommandTicketResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommandTicketsTicketGidLabelsRemove = os
  .route({
    method: 'POST',
    path: '/command/tickets/{ticket_gid}/labels/remove',
    tags: ['Command Tickets'],
    summary: 'Remove labels from a ticket',
    description:
      "<b>Required scope: </b><code>command_tickets:write</code>\n\nRemoves labels from the ticket. Labels that aren't on the ticket are ignored. The gid of a task that isn't a ticket returns 404. Returns the full record of the ticket.",
    successDescription: 'Successfully removed the labels from the ticket.',
  })
  .input(
    v.object({
      ticket_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      data: v.optional(CommandTicketLabelsRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: CommandTicketResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommandTodosTodoGid = os
  .route({
    method: 'GET',
    path: '/command/todos/{todo_gid}',
    tags: ['Command To-dos'],
    summary: 'Get a to-do',
    description:
      "<b>Required scope: </b><code>command_tickets:read</code>\n\nReturns the full record for a single Command to-do. The gid of a task that isn't a to-do returns 404.",
    successDescription: 'Successfully retrieved the requested to-do.',
  })
  .input(
    v.object({
      todo_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
    }),
  )
  .output(v.partial(v.object({ data: CommandTodoResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCommandTodosTodoGid = os
  .route({
    method: 'PUT',
    path: '/command/todos/{todo_gid}',
    tags: ['Command To-dos'],
    summary: 'Update a to-do',
    description:
      "<b>Required scope: </b><code>command_tickets:write</code>\n\nUpdates the fields sent; fields left out keep their values. The gid of a task that isn't a to-do returns 404. Returns the full record of the updated to-do.",
    successDescription: 'Successfully updated the to-do.',
  })
  .input(
    v.object({
      todo_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      data: v.optional(CommandTodoUpdateRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: CommandTodoResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCommandTodosTodoGid = os
  .route({
    method: 'DELETE',
    path: '/command/todos/{todo_gid}',
    tags: ['Command To-dos'],
    summary: 'Delete a to-do',
    description:
      "<b>Required scope: </b><code>command_tickets:delete</code>\n\nMoves the to-do to the trash, where it can be restored, as deleting a task does. The gid of a task that isn't a to-do returns 404. Returns an empty data record.",
    successDescription: 'Successfully deleted the to-do.',
  })
  .input(
    v.object({
      todo_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: EmptyResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommandTicketsTicketGidTodos = os
  .route({
    method: 'POST',
    path: '/command/tickets/{ticket_gid}/todos',
    tags: ['Command To-dos'],
    summary: 'Create a to-do',
    description:
      "<b>Required scope: </b><code>command_tickets:write</code>\n\nCreates a to-do on the ticket. Without `insert_before` or `insert_after`, the to-do goes at the end of the ticket's to-dos. A ticket can have at most 45 to-dos. Returns the full record of the new to-do.",
    successStatus: 201,
    successDescription: 'Successfully created the to-do.',
  })
  .input(
    v.object({
      ticket_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      data: v.optional(CommandTodoCreateRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: CommandTodoResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
