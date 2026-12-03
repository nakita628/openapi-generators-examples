import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AddCustomFieldSettingRequestSchema,
  AddFollowersRequestSchema,
  AddMembersRequestSchema,
  CustomFieldSettingResponseSchema,
  EmptyResponseSchema,
  JobCompactSchema,
  ProjectBriefRequestSchema,
  ProjectBriefResponseSchema,
  ProjectCompactSchema,
  ProjectDuplicateRequestSchema,
  ProjectMembershipCompactSchema,
  ProjectRequestSchema,
  ProjectResponseSchema,
  ProjectSaveAsTemplateRequestSchema,
  ProjectSectionInsertRequestSchema,
  ProjectStatusBaseSchema,
  ProjectStatusCompactSchema,
  ProjectStatusResponseSchema,
  RemoveCustomFieldSettingRequestSchema,
  RemoveFollowersRequestSchema,
  RemoveMembersRequestSchema,
  SectionCompactSchema,
  SectionRequestSchema,
  SectionResponseSchema,
  TaskCompactSchema,
  TaskCountResponseSchema,
} from '../components'

export const getProjects = os
  .route({
    method: 'GET',
    path: '/projects',
    tags: ['Projects'],
    summary: 'Get multiple projects',
    description:
      'Returns the compact project records for some filtered set of projects. Use one or more of the parameters provided to filter the projects returned.\n*Note: This endpoint may timeout for large domains. Try filtering by team!*',
    successDescription: 'Successfully retrieved projects.',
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
          v.array(v.string()),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(v.string()),
      workspace: v.optional(v.string()),
      team: v.optional(v.string()),
      archived: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.array(ProjectCompactSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjects = os
  .route({
    method: 'POST',
    path: '/projects',
    tags: ['Projects'],
    summary: 'Create a project',
    description:
      'Create a new project in a workspace or team.\n\nEvery project is required to be created in a specific workspace or\norganization, and this cannot be changed once set. Note that you can use\nthe `workspace` parameter regardless of whether or not it is an\norganization.\n\nIf the workspace for your project is an organization, you must also\nsupply a `team` to share the project with.\n\nReturns the full record of the newly created project.',
    successStatus: 201,
    successDescription: 'Successfully retrieved projects.',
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
          v.array(v.string()),
        ),
      ),
      data: v.optional(ProjectRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: ProjectResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectGid = os
  .route({
    method: 'GET',
    path: '/projects/{project_gid}',
    tags: ['Projects'],
    summary: 'Get a project',
    description: 'Returns the complete project record for a single project.',
    successDescription: 'Successfully retrieved the requested project.',
  })
  .input(
    v.object({
      project_gid: v.string(),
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
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: ProjectResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectsProjectGid = os
  .route({
    method: 'PUT',
    path: '/projects/{project_gid}',
    tags: ['Projects'],
    summary: 'Update a project',
    description:
      'A specific, existing project can be updated by making a PUT request on\nthe URL for that project. Only the fields provided in the `data` block\nwill be updated; any unspecified fields will remain unchanged.\n\nWhen using this method, it is best to specify only those fields you wish\nto change, or else you may overwrite changes made by another user since\nyou last retrieved the task.\n\nReturns the complete updated project record.',
    successDescription: 'Successfully updated the project.',
  })
  .input(
    v.object({
      project_gid: v.string(),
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
          v.array(v.string()),
        ),
      ),
      data: v.optional(ProjectRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: ProjectResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsProjectGid = os
  .route({
    method: 'DELETE',
    path: '/projects/{project_gid}',
    tags: ['Projects'],
    summary: 'Delete a project',
    description:
      'A specific, existing project can be deleted by making a DELETE request on\nthe URL for that project.\n\nReturns an empty data record.',
    successDescription: 'Successfully deleted the specified project.',
  })
  .input(
    v.object({
      project_gid: v.string(),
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
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: EmptyResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectGidAddCustomFieldSetting = os
  .route({
    method: 'POST',
    path: '/projects/{project_gid}/addCustomFieldSetting',
    tags: ['Projects'],
    summary: 'Add a custom field to a project',
    description:
      'Custom fields are associated with projects by way of custom field settings.  This method creates a setting for the project.',
    successDescription: 'Successfully added the custom field to the project.',
  })
  .input(
    v.object({
      project_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      data: v.optional(AddCustomFieldSettingRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: CustomFieldSettingResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectGidAddFollowers = os
  .route({
    method: 'POST',
    path: '/projects/{project_gid}/addFollowers',
    tags: ['Projects'],
    summary: 'Add followers to a project',
    description:
      'Adds the specified list of users as followers to the project. Followers are a subset of members who have opted in to receive "tasks added" notifications for a project. Therefore, if the users are not already members of the project, they will also become members as a result of this operation.\nReturns the updated project record.',
    successDescription: 'Successfully added followers to the project.',
  })
  .input(
    v.object({
      project_gid: v.string(),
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
          v.array(v.string()),
        ),
      ),
      data: v.optional(AddFollowersRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: ProjectResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectGidAddMembers = os
  .route({
    method: 'POST',
    path: '/projects/{project_gid}/addMembers',
    tags: ['Projects'],
    summary: 'Add users to a project',
    description:
      'Adds the specified list of users as members of the project. Note that a user being added as a member may also be added as a *follower* as a result of this operation. This is because the user\'s default notification settings (i.e., in the "Notifcations" tab of "My Profile Settings") will override this endpoint\'s default behavior of setting "Tasks added" notifications to `false`.\nReturns the updated project record.',
    successDescription: 'Successfully added members to the project.',
  })
  .input(
    v.object({
      project_gid: v.string(),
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
          v.array(v.string()),
        ),
      ),
      data: v.optional(AddMembersRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: ProjectResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectGidCustomFieldSettings = os
  .route({
    method: 'GET',
    path: '/projects/{project_gid}/custom_field_settings',
    tags: ['Custom field settings'],
    summary: "Get a project's custom fields",
    description:
      'Returns a list of all of the custom fields settings on a project, in compact form. Note that, as in all queries to collections which return compact representation, `opt_fields` can be used to include more data than is returned in the compact representation. See the [getting started guide on input/output options](https://developers.asana.com/docs/#input-output-options) for more information.',
    successDescription: 'Successfully retrieved custom field settings objects for a project.',
  })
  .input(
    v.object({
      project_gid: v.string(),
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
          v.array(v.string()),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(v.string()),
    }),
  )
  .output(v.partial(v.object({ data: v.array(CustomFieldSettingResponseSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectGidDuplicate = os
  .route({
    method: 'POST',
    path: '/projects/{project_gid}/duplicate',
    tags: ['Projects'],
    summary: 'Duplicate a project',
    description: 'Creates and returns a job that will asynchronously handle the duplication.',
    successStatus: 201,
    successDescription: 'Successfully created the job to handle duplication.',
  })
  .input(
    v.object({
      project_gid: v.string(),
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
          v.array(v.string()),
        ),
      ),
      data: v.optional(ProjectDuplicateRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: JobCompactSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectGidProjectBriefs = os
  .route({
    method: 'POST',
    path: '/projects/{project_gid}/project_briefs',
    tags: ['Project briefs'],
    summary: 'Create a project brief',
    description:
      'Creates a new project brief.\n\nReturns the full record of the newly created project brief.',
    successStatus: 201,
    successDescription: 'Successfully created a new project brief.',
  })
  .input(
    v.object({
      project_gid: v.string(),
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
          v.array(v.string()),
        ),
      ),
      data: v.optional(ProjectBriefRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: ProjectBriefResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectGidProjectMemberships = os
  .route({
    method: 'GET',
    path: '/projects/{project_gid}/project_memberships',
    tags: ['Project memberships'],
    summary: 'Get memberships from a project',
    description: 'Returns the compact project membership records for the project.',
    successDescription: "Successfully retrieved the requested project's memberships.",
  })
  .input(
    v.object({
      project_gid: v.string(),
      user: v.optional(v.string()),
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
          v.array(v.string()),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(v.string()),
    }),
  )
  .output(v.partial(v.object({ data: v.array(ProjectMembershipCompactSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectGidProjectStatuses = os
  .route({
    method: 'GET',
    path: '/projects/{project_gid}/project_statuses',
    tags: ['Project statuses'],
    summary: 'Get statuses from a project',
    description:
      '*Deprecated: new integrations should prefer the `/status_updates` route.*\n\nReturns the compact project status update records for all updates on the project.',
    successDescription: "Successfully retrieved the specified project's status updates.",
  })
  .input(
    v.object({
      project_gid: v.string(),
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
          v.array(v.string()),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(v.string()),
    }),
  )
  .output(v.partial(v.object({ data: v.array(ProjectStatusCompactSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectGidProjectStatuses = os
  .route({
    method: 'POST',
    path: '/projects/{project_gid}/project_statuses',
    tags: ['Project statuses'],
    summary: 'Create a project status',
    description:
      '*Deprecated: new integrations should prefer the `/status_updates` route.*\n\nCreates a new status update on the project.\n\nReturns the full record of the newly created project status update.',
    successStatus: 201,
    successDescription: 'Successfully created a new story.',
  })
  .input(
    v.object({
      project_gid: v.string(),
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
          v.array(v.string()),
        ),
      ),
      data: v.optional(ProjectStatusBaseSchema),
    }),
  )
  .output(v.partial(v.object({ data: ProjectStatusResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectGidRemoveCustomFieldSetting = os
  .route({
    method: 'POST',
    path: '/projects/{project_gid}/removeCustomFieldSetting',
    tags: ['Projects'],
    summary: 'Remove a custom field from a project',
    description: 'Removes a custom field setting from a project.',
    successDescription: 'Successfully removed the custom field from the project.',
  })
  .input(
    v.object({
      project_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      data: v.optional(RemoveCustomFieldSettingRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: EmptyResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectGidRemoveFollowers = os
  .route({
    method: 'POST',
    path: '/projects/{project_gid}/removeFollowers',
    tags: ['Projects'],
    summary: 'Remove followers from a project',
    description:
      'Removes the specified list of users from following the project, this will not affect project membership status.\nReturns the updated project record.',
    successDescription: 'Successfully removed followers from the project.',
  })
  .input(
    v.object({
      project_gid: v.string(),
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
          v.array(v.string()),
        ),
      ),
      data: v.optional(RemoveFollowersRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: ProjectResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectGidRemoveMembers = os
  .route({
    method: 'POST',
    path: '/projects/{project_gid}/removeMembers',
    tags: ['Projects'],
    summary: 'Remove users from a project',
    description:
      'Removes the specified list of users from members of the project.\nReturns the updated project record.',
    successDescription: 'Successfully removed the members from the project.',
  })
  .input(
    v.object({
      project_gid: v.string(),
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
          v.array(v.string()),
        ),
      ),
      data: v.optional(RemoveMembersRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: ProjectResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectGidSaveAsTemplate = os
  .route({
    method: 'POST',
    path: '/projects/{project_gid}/saveAsTemplate',
    tags: ['Projects'],
    summary: 'Create a project template from a project',
    description:
      "Creates and returns a job that will asynchronously handle the project template creation. Note that\nwhile the resulting project template can be accessed with the API, it won't be visible in the Asana\nUI until Project Templates 2.0 is launched in the app. See more in [this forum post](https://forum.asana.com/t/a-new-api-for-project-templates/156432).",
    successStatus: 201,
    successDescription: 'Successfully created the job to handle project template creation.',
  })
  .input(
    v.object({
      project_gid: v.string(),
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
          v.array(v.string()),
        ),
      ),
      data: v.optional(ProjectSaveAsTemplateRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: JobCompactSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectGidSections = os
  .route({
    method: 'GET',
    path: '/projects/{project_gid}/sections',
    tags: ['Sections'],
    summary: 'Get sections in a project',
    description: 'Returns the compact records for all sections in the specified project.',
    successDescription: 'Successfully retrieved sections in project.',
  })
  .input(
    v.object({
      project_gid: v.string(),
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
          v.array(v.string()),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(v.string()),
    }),
  )
  .output(v.partial(v.object({ data: v.array(SectionCompactSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectGidSections = os
  .route({
    method: 'POST',
    path: '/projects/{project_gid}/sections',
    tags: ['Sections'],
    summary: 'Create a section in a project',
    description:
      'Creates a new section in a project.\nReturns the full record of the newly created section.',
    successStatus: 201,
    successDescription: 'Successfully created the specified section.',
  })
  .input(
    v.object({
      project_gid: v.string(),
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
          v.array(v.string()),
        ),
      ),
      data: v.optional(SectionRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: SectionResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectGidSectionsInsert = os
  .route({
    method: 'POST',
    path: '/projects/{project_gid}/sections/insert',
    tags: ['Sections'],
    summary: 'Move or Insert sections',
    description:
      'Move sections relative to each other. One of\n`before_section` or `after_section` is required.\n\nSections cannot be moved between projects.\n\nReturns an empty data block.',
    successDescription: 'Successfully moved the specified section.',
  })
  .input(
    v.object({
      project_gid: v.string(),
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
          v.array(v.string()),
        ),
      ),
      data: v.optional(ProjectSectionInsertRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: EmptyResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectGidTaskCounts = os
  .route({
    method: 'GET',
    path: '/projects/{project_gid}/task_counts',
    tags: ['Projects'],
    summary: 'Get task count of a project',
    description:
      'Get an object that holds task count fields. **All fields are excluded by default**. You must [opt in](/docs/input-output-options) using `opt_fields` to get any information from this endpoint.\n\nThis endpoint has an additional [rate limit](/docs/standard-rate-limits) and each field counts especially high against our [cost limits](/docs/cost-limits).\n\nMilestones are just tasks, so they are included in the `num_tasks`, `num_incomplete_tasks`, and `num_completed_tasks` counts.',
    successDescription: "Successfully retrieved the requested project's task counts.",
  })
  .input(
    v.object({
      project_gid: v.string(),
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
          v.array(v.string()),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(v.string()),
    }),
  )
  .output(v.partial(v.object({ data: TaskCountResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectGidTasks = os
  .route({
    method: 'GET',
    path: '/projects/{project_gid}/tasks',
    tags: ['Tasks'],
    summary: 'Get tasks from a project',
    description:
      'Returns the compact task records for all tasks within the given project, ordered by their priority within the project. Tasks can exist in more than one project at a time.',
    successDescription: "Successfully retrieved the requested project's tasks.",
  })
  .input(
    v.object({
      project_gid: v.string(),
      completed_since: v.optional(v.string()),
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
          v.array(v.string()),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(v.string()),
    }),
  )
  .output(v.partial(v.object({ data: v.array(TaskCompactSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
