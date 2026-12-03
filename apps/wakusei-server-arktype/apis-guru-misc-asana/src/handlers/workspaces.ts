import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AsanaNamedResourceSchema,
  AuditLogEventSchema,
  CustomFieldResponseSchema,
  EmptyResponseSchema,
  ProjectCompactSchema,
  ProjectRequestSchema,
  ProjectResponseSchema,
  TagCompactSchema,
  TagResponseSchema,
  TaskCompactSchema,
  TeamCompactSchema,
  UserBaseResponseSchema,
  UserCompactSchema,
  WorkspaceAddUserRequestSchema,
  WorkspaceCompactSchema,
  WorkspaceMembershipCompactSchema,
  WorkspaceRemoveUserRequestSchema,
  WorkspaceResponseSchema,
} from '../components'

export const getWorkspaces = os
  .route({
    method: 'GET',
    path: '/workspaces',
    tags: ['Workspaces'],
    summary: 'Get multiple workspaces',
    description: 'Returns the compact records for all workspaces visible to the authorized user.',
    successDescription: 'Return all workspaces visible to the authorized user.',
  })
  .input(
    type({
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string'),
    }),
  )
  .output(type({ 'data?': type(WorkspaceCompactSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspacesWorkspaceGid = os
  .route({
    method: 'GET',
    path: '/workspaces/{workspace_gid}',
    tags: ['Workspaces'],
    summary: 'Get a workspace',
    description: 'Returns the full workspace record for a single workspace.',
    successDescription: 'Return the full workspace record.',
  })
  .input(
    type({
      workspace_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type({ 'data?': WorkspaceResponseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWorkspacesWorkspaceGid = os
  .route({
    method: 'PUT',
    path: '/workspaces/{workspace_gid}',
    tags: ['Workspaces'],
    summary: 'Update a workspace',
    description:
      'A specific, existing workspace can be updated by making a PUT request on the URL for that workspace. Only the fields provided in the data block will be updated; any unspecified fields will remain unchanged.\nCurrently the only field that can be modified for a workspace is its name.\nReturns the complete, updated workspace record.',
    successDescription: 'Update for the workspace was successful.',
  })
  .input(
    type({
      workspace_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'data?': WorkspaceCompactSchema,
    }),
  )
  .output(type({ 'data?': WorkspaceResponseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkspacesWorkspaceGidAddUser = os
  .route({
    method: 'POST',
    path: '/workspaces/{workspace_gid}/addUser',
    tags: ['Workspaces'],
    summary: 'Add a user to a workspace or organization',
    description:
      'Add a user to a workspace or organization.\nThe user can be referenced by their globally unique user ID or their email address. Returns the full user record for the invited user.',
    successDescription: 'The user was added successfully to the workspace or organization.',
  })
  .input(
    type({
      workspace_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'data?': WorkspaceAddUserRequestSchema,
    }),
  )
  .output(type({ 'data?': UserBaseResponseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspacesWorkspaceGidAuditLogEvents = os
  .route({
    method: 'GET',
    path: '/workspaces/{workspace_gid}/audit_log_events',
    tags: ['Audit log API'],
    summary: 'Get audit log events',
    description:
      'Retrieve the audit log events that have been captured in your domain.\n\nThis endpoint will return a list of [AuditLogEvent](/docs/audit-log-event) objects, sorted by creation time in ascending order. Note that the Audit Log API captures events from October 8th, 2021 and later. Queries for events before this date will not return results.\n\nThere are a number of query parameters (below) that can be used to filter the set of [AuditLogEvent](/docs/audit-log-event) objects that are returned in the response. Any combination of query parameters is valid. When no filters are provided, all of the events that have been captured in your domain will match.\n\nThe list of events will always be [paginated](/docs/pagination). The default limit is 1000 events. The next set of events can be retrieved using the `offset` from the previous response. If there are no events that match the provided filters in your domain, the endpoint will return `null` for the `next_page` field. Querying again with the same filters may return new events if they were captured after the last request. Once a response includes a `next_page` with an `offset`, subsequent requests can be made with the latest `offset` to poll for new events that match the provided filters.\n\nWhen no `offset` is provided, the response will begin with the oldest events that match the provided filters. It is important to note that [AuditLogEvent](/docs/audit-log-event) objects will be permanently deleted from our systems after 90 days. If you wish to keep a permanent record of these events, we recommend using a SIEM tool to ingest and store these logs.',
    successDescription: 'AuditLogEvents were successfully retrieved.',
  })
  .input(
    type({
      workspace_gid: type('string'),
      'start_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'event_type?': type('string'),
      'actor_type?': type(
        "'user' | 'asana' | 'asana_support' | 'anonymous' | 'external_administrator'",
      ),
      'actor_gid?': type('string'),
      'resource_gid?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string'),
    }),
  )
  .output(type({ 'data?': type(AuditLogEventSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspacesWorkspaceGidCustomFields = os
  .route({
    method: 'GET',
    path: '/workspaces/{workspace_gid}/custom_fields',
    tags: ['Custom fields'],
    summary: "Get a workspace's custom fields",
    description:
      'Returns a list of the compact representation of all of the custom fields in a workspace.',
    successDescription: 'Successfully retrieved all custom fields for the given workspace.',
  })
  .input(
    type({
      workspace_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string'),
    }),
  )
  .output(type({ 'data?': type(CustomFieldResponseSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspacesWorkspaceGidProjects = os
  .route({
    method: 'GET',
    path: '/workspaces/{workspace_gid}/projects',
    tags: ['Projects'],
    summary: 'Get all projects in a workspace',
    description:
      'Returns the compact project records for all projects in the workspace.\n*Note: This endpoint may timeout for large domains. Prefer the `/teams/{team_gid}/projects` endpoint.*',
    successDescription: "Successfully retrieved the requested workspace's projects.",
  })
  .input(
    type({
      workspace_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string'),
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({ 'data?': type(ProjectCompactSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkspacesWorkspaceGidProjects = os
  .route({
    method: 'POST',
    path: '/workspaces/{workspace_gid}/projects',
    tags: ['Projects'],
    summary: 'Create a project in a workspace',
    description:
      'Returns the compact project records for all projects in the workspace.\n\nIf the workspace for your project is an organization, you must also\nsupply a team to share the project with.\n\nReturns the full record of the newly created project.',
    successStatus: 201,
    successDescription: 'Successfully created a new project in the specified workspace.',
  })
  .input(
    type({
      workspace_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'data?': ProjectRequestSchema,
    }),
  )
  .output(type({ 'data?': ProjectResponseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkspacesWorkspaceGidRemoveUser = os
  .route({
    method: 'POST',
    path: '/workspaces/{workspace_gid}/removeUser',
    tags: ['Workspaces'],
    summary: 'Remove a user from a workspace or organization',
    description:
      'Remove a user from a workspace or organization.\nThe user making this call must be an admin in the workspace. The user can be referenced by their globally unique user ID or their email address.\nReturns an empty data record.',
    successStatus: 204,
    successDescription: 'The user was removed successfully to the workspace or organization.',
  })
  .input(
    type({
      workspace_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'data?': WorkspaceRemoveUserRequestSchema,
    }),
  )
  .output(type({ 'data?': EmptyResponseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspacesWorkspaceGidTags = os
  .route({
    method: 'GET',
    path: '/workspaces/{workspace_gid}/tags',
    tags: ['Tags'],
    summary: 'Get tags in a workspace',
    description:
      'Returns the compact tag records for some filtered set of tags. Use one or more of the parameters provided to filter the tags returned.',
    successDescription: 'Successfully retrieved the specified set of tags.',
  })
  .input(
    type({
      workspace_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string'),
    }),
  )
  .output(type({ 'data?': type(TagCompactSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkspacesWorkspaceGidTags = os
  .route({
    method: 'POST',
    path: '/workspaces/{workspace_gid}/tags',
    tags: ['Tags'],
    summary: 'Create a tag in a workspace',
    description:
      'Creates a new tag in a workspace or organization.\n\nEvery tag is required to be created in a specific workspace or\norganization, and this cannot be changed once set. Note that you can use\nthe workspace parameter regardless of whether or not it is an\norganization.\n\nReturns the full record of the newly created tag.',
    successStatus: 201,
    successDescription: 'Successfully created the newly specified tag.',
  })
  .input(
    type({
      workspace_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'data?': TagResponseSchema,
    }),
  )
  .output(type({ 'data?': TagResponseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspacesWorkspaceGidTasksSearch = os
  .route({
    method: 'GET',
    path: '/workspaces/{workspace_gid}/tasks/search',
    tags: ['Tasks'],
    summary: 'Search tasks in a workspace',
    description:
      "To mirror the functionality of the Asana web app's advanced search feature, the Asana API has a task search endpoint that allows you to build complex filters to find and retrieve the exact data you need.\n#### Premium access\nLike the Asana web product's advance search feature, this search endpoint will only be available to premium Asana users. A user is premium if any of the following is true:\n\n- The workspace in which the search is being performed is a premium workspace - The user is a member of a premium team inside the workspace\n\nEven if a user is only a member of a premium team inside a non-premium workspace, search will allow them to find data anywhere in the workspace, not just inside the premium team. Making a search request using credentials of a non-premium user will result in a `402 Payment Required` error.\n#### Pagination\nSearch results are not stable; repeating the same query multiple times may return the data in a different order, even if the data do not change. Because of this, the traditional [pagination](https://developers.asana.com/docs/#pagination) available elsewhere in the Asana API is not available here. However, you can paginate manually by sorting the search results by their creation time and then modifying each subsequent query to exclude data you have already seen. Page sizes are limited to a maximum of 100 items, and can be specified by the `limit` query parameter.\n#### Eventual consistency\nChanges in Asana (regardless of whether they’re made though the web product or the API) are forwarded to our search infrastructure to be indexed. This process can take between 10 and 60 seconds to complete under normal operation, and longer during some production incidents. Making a change to a task that would alter its presence in a particular search query will not be reflected immediately. This is also true of the advanced search feature in the web product.\n#### Rate limits\nYou may receive a `429 Too Many Requests` response if you hit any of our [rate limits](https://developers.asana.com/docs/#rate-limits).\n#### Custom field parameters\n| Parameter name | Custom field type | Accepted type |\n|---|---|---|\n| custom_fields.{gid}.is_set | All | Boolean |\n| custom_fields.{gid}.value | Text | String |\n| custom_fields.{gid}.value | Number | Number |\n| custom_fields.{gid}.value | Enum | Enum option ID |\n| custom_fields.{gid}.starts_with | Text only | String |\n| custom_fields.{gid}.ends_with | Text only | String |\n| custom_fields.{gid}.contains | Text only | String |\n| custom_fields.{gid}.less_than | Number only | Number |\n| custom_fields.{gid}.greater_than | Number only | Number |\n\n\nFor example, if the gid of the custom field is 12345, these query parameter to find tasks where it is set would be `custom_fields.12345.is_set=true`. To match an exact value for an enum custom field, use the gid of the desired enum option and not the name of the enum option: `custom_fields.12345.value=67890`.\n\n**Not Supported**: searching for multiple exact matches of a custom field, searching for multi-enum custom field\n\n*Note: If you specify `projects.any` and `sections.any`, you will receive tasks for the project **and** tasks for the section. If you're looking for only tasks in a section, omit the `projects.any` from the request.*",
    successDescription: "Successfully retrieved the section's tasks.",
  })
  .input(
    type({
      workspace_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'text?': type('string'),
      'resource_subtype?': type("'default_task' | 'milestone'"),
      'assignee.any?': type('string'),
      'assignee.not?': type('string'),
      'portfolios.any?': type('string'),
      'projects.any?': type('string'),
      'projects.not?': type('string'),
      'projects.all?': type('string'),
      'sections.any?': type('string'),
      'sections.not?': type('string'),
      'sections.all?': type('string'),
      'tags.any?': type('string'),
      'tags.not?': type('string'),
      'tags.all?': type('string'),
      'teams.any?': type('string'),
      'followers.not?': type('string'),
      'created_by.any?': type('string'),
      'created_by.not?': type('string'),
      'assigned_by.any?': type('string'),
      'assigned_by.not?': type('string'),
      'liked_by.not?': type('string'),
      'commented_on_by.not?': type('string'),
      'due_on.before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'due_on.after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'due_on?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).or('null'),
      'due_at.before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'due_at.after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'start_on.before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'start_on.after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'start_on?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).or('null'),
      'created_on.before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_on.after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_on?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).or('null'),
      'created_at.before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'created_at.after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'completed_on.before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'completed_on.after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'completed_on?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).or('null'),
      'completed_at.before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'completed_at.after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'modified_on.before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'modified_on.after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'modified_on?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).or('null'),
      'modified_at.before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'modified_at.after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'is_blocking?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'is_blocked?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'has_attachment?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'completed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'is_subtask?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_by?': type("'due_date' | 'created_at' | 'completed_at' | 'likes' | 'modified_at'"),
      'sort_ascending?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({ 'data?': type(TaskCompactSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspacesWorkspaceGidTeams = os
  .route({
    method: 'GET',
    path: '/workspaces/{workspace_gid}/teams',
    tags: ['Teams'],
    summary: 'Get teams in a workspace',
    description:
      'Returns the compact records for all teams in the workspace visible to the authorized user.',
    successDescription:
      'Returns the team records for all teams in the organization or workspace accessible to the authenticated user.',
  })
  .input(
    type({
      workspace_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string'),
    }),
  )
  .output(type({ 'data?': type(TeamCompactSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspacesWorkspaceGidTypeahead = os
  .route({
    method: 'GET',
    path: '/workspaces/{workspace_gid}/typeahead',
    tags: ['Typeahead'],
    summary: 'Get objects via typeahead',
    description:
      "Retrieves objects in the workspace based via an auto-completion/typeahead\nsearch algorithm. This feature is meant to provide results quickly, so do\nnot rely on this API to provide extremely accurate search results. The\nresult set is limited to a single page of results with a maximum size, so\nyou won’t be able to fetch large numbers of results.\n\nThe typeahead search API provides search for objects from a single\nworkspace. This endpoint should be used to query for objects when\ncreating an auto-completion/typeahead search feature. This API is meant\nto provide results quickly and should not be relied upon for accurate or\nexhaustive search results. The results sets are limited in size and\ncannot be paginated.\n\nQueries return a compact representation of each object which is typically\nthe gid and name fields. Interested in a specific set of fields or all of\nthe fields?! Of course you are. Use field selectors to manipulate what\ndata is included in a response.\n\nResources with type `user` are returned in order of most contacted to\nleast contacted. This is determined by task assignments, adding the user\nto projects, and adding the user as a follower to tasks, messages,\netc.\n\nResources with type `project` are returned in order of recency. This is\ndetermined when the user visits the project, is added to the project, and\ncompletes tasks in the project.\n\nResources with type `task` are returned with priority placed on tasks\nthe user is following, but no guarantee on the order of those tasks.\n\nResources with type `project_template` are returned with priority\nplaced on favorited project templates.\n\nLeaving the `query` string empty or omitted will give you results, still\nfollowing the resource ordering above. This could be used to list users or\nprojects that are relevant for the requesting user's api token.",
    successDescription: 'Successfully retrieved objects via a typeahead search algorithm.',
  })
  .input(
    type({
      workspace_gid: type('string'),
      resource_type: type(
        "'custom_field' | 'project' | 'project_template' | 'portfolio' | 'tag' | 'task' | 'user'",
      ),
      'type?': type("'custom_field' | 'portfolio' | 'project' | 'tag' | 'task' | 'user'"),
      'query?': type('string'),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(
    type({ 'data?': type(AsanaNamedResourceSchema).array() }).describe(
      'A generic list of objects, such as those returned by the typeahead search endpoint.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspacesWorkspaceGidUsers = os
  .route({
    method: 'GET',
    path: '/workspaces/{workspace_gid}/users',
    tags: ['Users'],
    summary: 'Get users in a workspace or organization',
    description:
      'Returns the compact records for all users in the specified workspace or organization.\nResults are sorted alphabetically and limited to 2000. For more results use the `/users` endpoint.',
    successDescription: 'Return the users in the specified workspace or org.',
  })
  .input(
    type({
      workspace_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'offset?': type('string'),
    }),
  )
  .output(type({ 'data?': type(UserCompactSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspacesWorkspaceGidWorkspaceMemberships = os
  .route({
    method: 'GET',
    path: '/workspaces/{workspace_gid}/workspace_memberships',
    tags: ['Workspace memberships'],
    summary: 'Get the workspace memberships for a workspace',
    description: 'Returns the compact workspace membership records for the workspace.',
    successDescription: "Successfully retrieved the requested workspace's memberships.",
  })
  .input(
    type({
      workspace_gid: type('string'),
      'user?': type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string'),
    }),
  )
  .output(type({ 'data?': type(WorkspaceMembershipCompactSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
