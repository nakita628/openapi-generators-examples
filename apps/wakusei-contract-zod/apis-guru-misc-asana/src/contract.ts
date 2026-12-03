import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AddCustomFieldSettingRequestSchema,
  AddFollowersRequestSchema,
  AddMembersRequestSchema,
  AsanaNamedResourceSchema,
  AttachmentCompactSchema,
  AttachmentResponseSchema,
  AuditLogEventSchema,
  BatchRequestSchema,
  BatchResponseSchema,
  CustomFieldRequestSchema,
  CustomFieldResponseSchema,
  CustomFieldSettingResponseSchema,
  EmptyResponseSchema,
  EnumOptionInsertRequestSchema,
  EnumOptionRequestSchema,
  EnumOptionSchema,
  EventResponseSchema,
  GoalAddSupportingRelationshipRequestSchema,
  GoalCompactSchema,
  GoalMetricBaseSchema,
  GoalMetricCurrentValueRequestSchema,
  GoalRelationshipCompactSchema,
  GoalRelationshipRequestSchema,
  GoalRelationshipResponseSchema,
  GoalRemoveSupportingRelationshipRequestSchema,
  GoalRequestSchema,
  GoalResponseSchema,
  JobCompactSchema,
  ModifyDependenciesRequestSchema,
  ModifyDependentsRequestSchema,
  OrganizationExportCompactSchema,
  OrganizationExportRequestSchema,
  PortfolioAddItemRequestSchema,
  PortfolioCompactSchema,
  PortfolioMembershipCompactSchema,
  PortfolioRemoveItemRequestSchema,
  PortfolioRequestSchema,
  PortfolioResponseSchema,
  ProjectBriefRequestSchema,
  ProjectBriefResponseSchema,
  ProjectCompactSchema,
  ProjectDuplicateRequestSchema,
  ProjectMembershipCompactSchema,
  ProjectMembershipResponseSchema,
  ProjectRequestSchema,
  ProjectResponseSchema,
  ProjectSaveAsTemplateRequestSchema,
  ProjectSectionInsertRequestSchema,
  ProjectStatusBaseSchema,
  ProjectStatusCompactSchema,
  ProjectStatusResponseSchema,
  ProjectTemplateCompactSchema,
  ProjectTemplateInstantiateProjectRequestSchema,
  ProjectTemplateResponseSchema,
  RemoveCustomFieldSettingRequestSchema,
  RemoveFollowersRequestSchema,
  RemoveMembersRequestSchema,
  SectionCompactSchema,
  SectionRequestSchema,
  SectionResponseSchema,
  SectionTaskInsertRequestSchema,
  StatusUpdateCompactSchema,
  StatusUpdateRequestSchema,
  StatusUpdateResponseSchema,
  StoryBaseSchema,
  StoryResponseSchema,
  TagCompactSchema,
  TagRequestSchema,
  TagResponseSchema,
  TaskAddFollowersRequestSchema,
  TaskAddProjectRequestSchema,
  TaskAddTagRequestSchema,
  TaskCompactSchema,
  TaskCountResponseSchema,
  TaskDuplicateRequestSchema,
  TaskRemoveFollowersRequestSchema,
  TaskRemoveProjectRequestSchema,
  TaskRemoveTagRequestSchema,
  TaskRequestSchema,
  TaskResponseSchema,
  TaskSetParentRequestSchema,
  TeamAddUserRequestSchema,
  TeamCompactSchema,
  TeamMembershipCompactSchema,
  TeamRemoveUserRequestSchema,
  TeamRequestSchema,
  TeamResponseSchema,
  TimePeriodCompactSchema,
  TimePeriodResponseSchema,
  UserBaseResponseSchema,
  UserCompactSchema,
  UserResponseSchema,
  UserTaskListCompactSchema,
  WebhookRequestSchema,
  WebhookResponseSchema,
  WebhookUpdateRequestSchema,
  WorkspaceAddUserRequestSchema,
  WorkspaceCompactSchema,
  WorkspaceMembershipCompactSchema,
  WorkspaceMembershipResponseSchema,
  WorkspaceRemoveUserRequestSchema,
  WorkspaceResponseSchema,
} from './components'

export const contract = {
  getAttachments: oc
    .route({
      method: 'GET',
      path: '/attachments',
      tags: ['Attachments'],
      summary: 'Get attachments from an object',
      description:
        'Returns the compact records for all attachments on the object.\n\nThere are three possible `parent` values for this request: `project`, `project_brief`, and `task`. For a project, an attachment refers to a file uploaded to the "Key resources" section in the project Overview. For a project brief, an attachment refers to inline files in the project brief itself. For a task, an attachment refers to a file directly associated to that task.',
      successDescription: "Successfully retrieved the specified object's attachments.",
    })
    .input(
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        parent: z.string(),
      }),
    )
    .output(z.object({ data: z.array(AttachmentCompactSchema).exactOptional() })),
  postAttachments: oc
    .route({
      method: 'POST',
      path: '/attachments',
      tags: ['Attachments'],
      summary: 'Upload an attachment',
      description:
        'Upload an attachment.\n\nThis method uploads an attachment on an object and returns the compact\nrecord for the created attachment object. This is possible by either:\n\n- Providing the URL of the external resource being attached, or\n- Downloading the file content first and then uploading it as any other attachment. Note that it is not possible to attach\nfiles from third party services such as Dropbox, Box, Vimeo & Google Drive via the API\n\nThe 100MB size limit on attachments in Asana is enforced on this endpoint.\n\nThis endpoint expects a multipart/form-data encoded request containing the full contents of the file to be uploaded.\n\nRequests made should follow the HTTP/1.1 specification that line\nterminators are of the form `CRLF` or `\\r\\n` outlined\n[here](http://www.w3.org/Protocols/HTTP/1.1/draft-ietf-http-v11-spec-01#Basic-Rules) in order for the server to reliably and properly handle the request.',
      successDescription: 'Successfully uploaded the attachment to the parent object.',
    })
    .input(
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: AttachmentResponseSchema.exactOptional() })),
  getAttachmentsAttachmentGid: oc
    .route({
      method: 'GET',
      path: '/attachments/{attachment_gid}',
      tags: ['Attachments'],
      summary: 'Get an attachment',
      description: 'Get the full record for a single attachment.',
      successDescription: 'Successfully retrieved the record for a single attachment.',
    })
    .input(
      z.object({
        attachment_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: AttachmentResponseSchema.exactOptional() })),
  deleteAttachmentsAttachmentGid: oc
    .route({
      method: 'DELETE',
      path: '/attachments/{attachment_gid}',
      tags: ['Attachments'],
      summary: 'Delete an attachment',
      description: 'Deletes a specific, existing attachment.\n\nReturns an empty data record.',
      successDescription: 'Successfully deleted the specified attachment.',
    })
    .input(
      z.object({
        attachment_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  postBatch: oc
    .route({
      method: 'POST',
      path: '/batch',
      tags: ['Batch API'],
      summary: 'Submit parallel requests',
      description: "Make multiple requests in parallel to Asana's API.",
      successDescription: 'Successfully completed the requested batch API operations.',
    })
    .input(
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: BatchRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(BatchResponseSchema).exactOptional() })),
  postCustomFields: oc
    .route({
      method: 'POST',
      path: '/custom_fields',
      tags: ['Custom fields'],
      summary: 'Create a custom field',
      description:
        'Creates a new custom field in a workspace. Every custom field is required\nto be created in a specific workspace, and this workspace cannot be\nchanged once set.\n\nA custom field’s name must be unique within a workspace and not conflict\nwith names of existing task properties such as `Due Date` or `Assignee`.\nA custom field’s type must be one of `text`, `enum`, `multi_enum`, `number`,\n`date`, or `people`.\n\nReturns the full record of the newly created custom field.',
      successStatus: 201,
      successDescription: 'Custom field successfully created.',
    })
    .input(
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        data: CustomFieldRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: CustomFieldResponseSchema.exactOptional() })),
  getCustomFieldsCustomFieldGid: oc
    .route({
      method: 'GET',
      path: '/custom_fields/{custom_field_gid}',
      tags: ['Custom fields'],
      summary: 'Get a custom field',
      description:
        'Get the complete definition of a custom field’s metadata.\n\nSince custom fields can be defined for one of a number of types, and\nthese types have different data and behaviors, there are fields that are\nrelevant to a particular type. For instance, as noted above, enum_options\nis only relevant for the enum type and defines the set of choices that\nthe enum could represent. The examples below show some of these\ntype-specific custom field definitions.',
      successDescription:
        'Successfully retrieved the complete definition of a custom field’s metadata.',
    })
    .input(
      z.object({
        custom_field_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CustomFieldResponseSchema.exactOptional() })),
  putCustomFieldsCustomFieldGid: oc
    .route({
      method: 'PUT',
      path: '/custom_fields/{custom_field_gid}',
      tags: ['Custom fields'],
      summary: 'Update a custom field',
      description:
        'A specific, existing custom field can be updated by making a PUT request on the URL for that custom field. Only the fields provided in the `data` block will be updated; any unspecified fields will remain unchanged\nWhen using this method, it is best to specify only those fields you wish to change, or else you may overwrite changes made by another user since you last retrieved the custom field.\nA custom field’s `type` cannot be updated.\nAn enum custom field’s `enum_options` cannot be updated with this endpoint. Instead see “Work With Enum Options” for information on how to update `enum_options`.\nLocked custom fields can only be updated by the user who locked the field.\nReturns the complete updated custom field record.',
      successDescription: 'The custom field was successfully updated.',
    })
    .input(
      z.object({
        custom_field_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: CustomFieldRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: CustomFieldResponseSchema.exactOptional() })),
  deleteCustomFieldsCustomFieldGid: oc
    .route({
      method: 'DELETE',
      path: '/custom_fields/{custom_field_gid}',
      tags: ['Custom fields'],
      summary: 'Delete a custom field',
      description:
        'A specific, existing custom field can be deleted by making a DELETE request on the URL for that custom field.\nLocked custom fields can only be deleted by the user who locked the field.\nReturns an empty data record.',
      successDescription: 'The custom field was successfully deleted.',
    })
    .input(
      z.object({
        custom_field_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  postCustomFieldsCustomFieldGidEnumOptions: oc
    .route({
      method: 'POST',
      path: '/custom_fields/{custom_field_gid}/enum_options',
      tags: ['Custom fields'],
      summary: 'Create an enum option',
      description:
        'Creates an enum option and adds it to this custom field’s list of enum options. A custom field can have at most 500 enum options (including disabled options). By default new enum options are inserted at the end of a custom field’s list.\nLocked custom fields can only have enum options added by the user who locked the field.\nReturns the full record of the newly created enum option.',
      successStatus: 201,
      successDescription: 'Custom field enum option successfully created.',
    })
    .input(
      z.object({
        custom_field_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        data: EnumOptionRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: EnumOptionSchema.exactOptional() })),
  postCustomFieldsCustomFieldGidEnumOptionsInsert: oc
    .route({
      method: 'POST',
      path: '/custom_fields/{custom_field_gid}/enum_options/insert',
      tags: ['Custom fields'],
      summary: "Reorder a custom field's enum",
      description:
        'Moves a particular enum option to be either before or after another specified enum option in the custom field.\nLocked custom fields can only be reordered by the user who locked the field.',
      successDescription: 'Custom field enum option successfully reordered.',
    })
    .input(
      z.object({
        custom_field_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: EnumOptionInsertRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: EnumOptionSchema.exactOptional() })),
  putEnumOptionsEnumOptionGid: oc
    .route({
      method: 'PUT',
      path: '/enum_options/{enum_option_gid}',
      tags: ['Custom fields'],
      summary: 'Update an enum option',
      description:
        'Updates an existing enum option. Enum custom fields require at least one enabled enum option.\nLocked custom fields can only be updated by the user who locked the field.\nReturns the full record of the updated enum option.',
      successDescription: 'Successfully updated the specified custom field enum.',
    })
    .input(
      z.object({
        enum_option_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: EnumOptionRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: EnumOptionSchema.exactOptional() })),
  getEvents: oc
    .route({
      method: 'GET',
      path: '/events',
      tags: ['Events'],
      summary: 'Get events on a resource',
      description:
        'Returns the full record for all events that have occurred since the sync\ntoken was created.\n\nA `GET` request to the endpoint `/[path_to_resource]/events` can be made in\nlieu of including the resource ID in the data for the request.\n\nAsana limits a single sync token to 100 events. If more than 100 events exist\nfor a given resource, `has_more: true` will be returned in the response, indicating\nthat there are more events to pull. \n\n*Note: The resource returned will be the resource that triggered the\nevent. This may be different from the one that the events were requested\nfor. For example, a subscription to a project will contain events for\ntasks contained within the project.*',
      successDescription: 'Successfully retrieved events.',
    })
    .input(
      z.object({
        resource: z.string(),
        sync: z.string().exactOptional(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(EventResponseSchema).exactOptional(),
          has_more: z
            .boolean()
            .meta({
              description: 'Indicates whether there are more events to pull.',
              examples: [true],
            })
            .exactOptional(),
          sync: z
            .string()
            .meta({
              description: 'A sync token to be used with the next call to the /events endpoint.',
              examples: ['de4774f6915eae04714ca93bb2f5ee81'],
            })
            .exactOptional(),
        })
        .meta({
          description:
            'The full record for all events that have occurred since the sync token was created.',
        }),
    ),
  getGoalRelationships: oc
    .route({
      method: 'GET',
      path: '/goal_relationships',
      tags: ['Goal relationships'],
      summary: 'Get goal relationships',
      description: 'Returns compact goal relationship records.',
      successDescription: 'Successfully retrieved the requested goal relationships.',
    })
    .input(
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        supported_goal: z.string(),
        resource_subtype: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(GoalRelationshipCompactSchema).exactOptional() })),
  getGoalRelationshipsGoalRelationshipGid: oc
    .route({
      method: 'GET',
      path: '/goal_relationships/{goal_relationship_gid}',
      tags: ['Goal relationships'],
      summary: 'Get a goal relationship',
      description:
        'Returns the complete updated goal relationship record for a single goal relationship.',
      successDescription: 'Successfully retrieved the record for the goal relationship.',
    })
    .input(
      z.object({
        goal_relationship_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: GoalRelationshipResponseSchema.exactOptional() })),
  putGoalRelationshipsGoalRelationshipGid: oc
    .route({
      method: 'PUT',
      path: '/goal_relationships/{goal_relationship_gid}',
      tags: ['Goal relationships'],
      summary: 'Update a goal relationship',
      description:
        'An existing goal relationship can be updated by making a PUT request on the URL for\nthat goal relationship. Only the fields provided in the `data` block will be updated;\nany unspecified fields will remain unchanged.\n\nReturns the complete updated goal relationship record.',
      successDescription: 'Successfully updated the goal relationship.',
    })
    .input(
      z.object({
        goal_relationship_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: GoalRelationshipRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: GoalRelationshipResponseSchema.exactOptional() })),
  getGoals: oc
    .route({
      method: 'GET',
      path: '/goals',
      tags: ['Goals'],
      summary: 'Get goals',
      description: 'Returns compact goal records.',
      successDescription: 'Successfully retrieved the requested goals.',
    })
    .input(
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        portfolio: z.string().exactOptional(),
        project: z.string().exactOptional(),
        is_workspace_level: z.stringbool().exactOptional(),
        team: z.string().exactOptional(),
        workspace: z.string().exactOptional(),
        time_periods: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(GoalCompactSchema).exactOptional() })),
  postGoals: oc
    .route({
      method: 'POST',
      path: '/goals',
      tags: ['Goals'],
      summary: 'Create a goal',
      description:
        'Creates a new goal in a workspace or team.\n\nReturns the full record of the newly created goal.',
      successStatus: 201,
      successDescription: 'Successfully created a new goal.',
    })
    .input(
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        data: GoalRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: GoalResponseSchema.exactOptional() })),
  getGoalsGoalGid: oc
    .route({
      method: 'GET',
      path: '/goals/{goal_gid}',
      tags: ['Goals'],
      summary: 'Get a goal',
      description: 'Returns the complete goal record for a single goal.',
      successDescription: 'Successfully retrieved the record for a single goal.',
    })
    .input(
      z.object({
        goal_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: GoalResponseSchema.exactOptional() })),
  putGoalsGoalGid: oc
    .route({
      method: 'PUT',
      path: '/goals/{goal_gid}',
      tags: ['Goals'],
      summary: 'Update a goal',
      description:
        'An existing goal can be updated by making a PUT request on the URL for\nthat goal. Only the fields provided in the `data` block will be updated;\nany unspecified fields will remain unchanged.\n\nReturns the complete updated goal record.',
      successDescription: 'Successfully updated the goal.',
    })
    .input(
      z.object({
        goal_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: GoalRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: GoalResponseSchema.exactOptional() })),
  deleteGoalsGoalGid: oc
    .route({
      method: 'DELETE',
      path: '/goals/{goal_gid}',
      tags: ['Goals'],
      summary: 'Delete a goal',
      description:
        'A specific, existing goal can be deleted by making a DELETE request on the URL for that goal.\n\nReturns an empty data record.',
      successDescription: 'Successfully deleted the specified goal.',
    })
    .input(
      z.object({
        goal_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  postGoalsGoalGidAddFollowers: oc
    .route({
      method: 'POST',
      path: '/goals/{goal_gid}/addFollowers',
      tags: ['Goals'],
      summary: 'Add a collaborator to a goal',
      description:
        'Adds followers to a goal. Returns the goal the followers were added to.\nEach goal can be associated with zero or more followers in the system.\nRequests to add/remove followers, if successful, will return the complete updated goal record, described above.',
      successDescription: 'Successfully added users as collaborators.',
    })
    .input(
      z.object({
        goal_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: TaskAddFollowersRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: GoalResponseSchema.exactOptional() })),
  postGoalsGoalGidAddSupportingRelationship: oc
    .route({
      method: 'POST',
      path: '/goals/{goal_gid}/addSupportingRelationship',
      tags: ['Goal relationships'],
      summary: 'Add a supporting goal relationship',
      description:
        'Creates a goal relationship by adding a supporting resource to a given goal.\n\nReturns the newly created goal relationship record.',
      successDescription: 'Successfully created the goal relationship.',
    })
    .input(
      z.object({
        goal_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: GoalAddSupportingRelationshipRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: GoalRelationshipResponseSchema.exactOptional() })),
  getGoalsGoalGidParentGoals: oc
    .route({
      method: 'GET',
      path: '/goals/{goal_gid}/parentGoals',
      tags: ['Goals'],
      summary: 'Get parent goals from a goal',
      description: 'Returns a compact representation of all of the parent goals of a goal.',
      successDescription: "Successfully retrieved the specified goal's parent goals.",
    })
    .input(
      z.object({
        goal_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(GoalCompactSchema).exactOptional() })),
  postGoalsGoalGidRemoveFollowers: oc
    .route({
      method: 'POST',
      path: '/goals/{goal_gid}/removeFollowers',
      tags: ['Goals'],
      summary: 'Remove a collaborator from a goal',
      description:
        'Removes followers from a goal. Returns the goal the followers were removed from.\nEach goal can be associated with zero or more followers in the system.\nRequests to add/remove followers, if successful, will return the complete updated goal record, described above.',
      successDescription: 'Successfully removed users as collaborators.',
    })
    .input(
      z.object({
        goal_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: TaskAddFollowersRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: GoalResponseSchema.exactOptional() })),
  postGoalsGoalGidRemoveSupportingRelationship: oc
    .route({
      method: 'POST',
      path: '/goals/{goal_gid}/removeSupportingRelationship',
      tags: ['Goal relationships'],
      summary: 'Removes a supporting goal relationship',
      description: 'Removes a goal relationship for a given parent goal.',
      successDescription: 'Successfully removed the goal relationship.',
    })
    .input(
      z.object({
        goal_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: GoalRemoveSupportingRelationshipRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  postGoalsGoalGidSetMetric: oc
    .route({
      method: 'POST',
      path: '/goals/{goal_gid}/setMetric',
      tags: ['Goals'],
      summary: 'Create a goal metric',
      description:
        'Creates and adds a goal metric to a specified goal. Note that this replaces an existing goal metric if one already exists.',
      successDescription: 'Successfully created a new goal metric.',
    })
    .input(
      z.object({
        goal_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: GoalMetricBaseSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: GoalResponseSchema.exactOptional() })),
  postGoalsGoalGidSetMetricCurrentValue: oc
    .route({
      method: 'POST',
      path: '/goals/{goal_gid}/setMetricCurrentValue',
      tags: ['Goals'],
      summary: 'Update a goal metric',
      description:
        "Updates a goal's existing metric's `current_number_value` if one exists,\notherwise responds with a 400 status code.\n\nReturns the complete updated goal metric record.",
      successDescription: 'Successfully updated the goal metric.',
    })
    .input(
      z.object({
        goal_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: GoalMetricCurrentValueRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: GoalResponseSchema.exactOptional() })),
  getJobsJobGid: oc
    .route({
      method: 'GET',
      path: '/jobs/{job_gid}',
      tags: ['Jobs'],
      summary: 'Get a job by id',
      description: 'Returns the full record for a job.',
      successDescription: 'Successfully retrieved Job.',
    })
    .input(
      z.object({
        job_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: JobCompactSchema.exactOptional() })),
  postOrganizationExports: oc
    .route({
      method: 'POST',
      path: '/organization_exports',
      tags: ['Organization exports'],
      summary: 'Create an organization export request',
      description:
        'This method creates a request to export an Organization. Asana will complete the export at some point after you create the request.',
      successStatus: 201,
      successDescription: 'Successfully created organization export request.',
    })
    .input(
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        data: OrganizationExportRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: OrganizationExportCompactSchema.exactOptional() })),
  getOrganizationExportsOrganizationExportGid: oc
    .route({
      method: 'GET',
      path: '/organization_exports/{organization_export_gid}',
      tags: ['Organization exports'],
      summary: 'Get details on an org export request',
      description: 'Returns details of a previously-requested Organization export.',
      successDescription: 'Successfully retrieved organization export object.',
    })
    .input(
      z.object({
        organization_export_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: OrganizationExportCompactSchema.exactOptional() })),
  getPortfolioMemberships: oc
    .route({
      method: 'GET',
      path: '/portfolio_memberships',
      tags: ['Portfolio memberships'],
      summary: 'Get multiple portfolio memberships',
      description:
        'Returns a list of portfolio memberships in compact representation. You must specify `portfolio`, `portfolio` and `user`, or `workspace` and `user`.',
      successDescription: 'Successfully retrieved portfolio memberships.',
    })
    .input(
      z.object({
        portfolio: z.string().exactOptional(),
        workspace: z.string().exactOptional(),
        user: z.string().exactOptional(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(PortfolioMembershipCompactSchema).exactOptional() })),
  getPortfolioMembershipsPortfolioMembershipGid: oc
    .route({
      method: 'GET',
      path: '/portfolio_memberships/{portfolio_membership_gid}',
      tags: ['Portfolio memberships'],
      summary: 'Get a portfolio membership',
      description: 'Returns the complete portfolio record for a single portfolio membership.',
      successDescription: 'Successfully retrieved the requested portfolio membership.',
    })
    .input(
      z.object({
        portfolio_membership_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: PortfolioMembershipCompactSchema.exactOptional() })),
  getPortfolios: oc
    .route({
      method: 'GET',
      path: '/portfolios',
      tags: ['Portfolios'],
      summary: 'Get multiple portfolios',
      description:
        'Returns a list of the portfolios in compact representation that are owned by the current API user.',
      successDescription: 'Successfully retrieved portfolios.',
    })
    .input(
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        workspace: z.string(),
        owner: z.string(),
      }),
    )
    .output(z.object({ data: z.array(PortfolioCompactSchema).exactOptional() })),
  postPortfolios: oc
    .route({
      method: 'POST',
      path: '/portfolios',
      tags: ['Portfolios'],
      summary: 'Create a portfolio',
      description:
        'Creates a new portfolio in the given workspace with the supplied name.\n\nNote that portfolios created in the Asana UI may have some state\n(like the “Priority” custom field) which is automatically added\nto the portfolio when it is created. Portfolios created via our\nAPI will *not* be created with the same initial state to allow\nintegrations to create their own starting state on a portfolio.',
      successStatus: 201,
      successDescription: 'Successfully created portfolio.',
    })
    .input(
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: PortfolioRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: PortfolioResponseSchema.exactOptional() })),
  getPortfoliosPortfolioGid: oc
    .route({
      method: 'GET',
      path: '/portfolios/{portfolio_gid}',
      tags: ['Portfolios'],
      summary: 'Get a portfolio',
      description: 'Returns the complete portfolio record for a single portfolio.',
      successDescription: 'Successfully retrieved the requested portfolio.',
    })
    .input(
      z.object({
        portfolio_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: PortfolioResponseSchema.exactOptional() })),
  putPortfoliosPortfolioGid: oc
    .route({
      method: 'PUT',
      path: '/portfolios/{portfolio_gid}',
      tags: ['Portfolios'],
      summary: 'Update a portfolio',
      description:
        'An existing portfolio can be updated by making a PUT request on the URL for\nthat portfolio. Only the fields provided in the `data` block will be updated;\nany unspecified fields will remain unchanged.\n\nReturns the complete updated portfolio record.',
      successDescription: 'Successfully updated the portfolio.',
    })
    .input(
      z.object({
        portfolio_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: PortfolioRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: PortfolioResponseSchema.exactOptional() })),
  deletePortfoliosPortfolioGid: oc
    .route({
      method: 'DELETE',
      path: '/portfolios/{portfolio_gid}',
      tags: ['Portfolios'],
      summary: 'Delete a portfolio',
      description:
        'An existing portfolio can be deleted by making a DELETE request on\nthe URL for that portfolio.\n\nReturns an empty data record.',
      successDescription: 'Successfully deleted the specified portfolio.',
    })
    .input(
      z.object({
        portfolio_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  postPortfoliosPortfolioGidAddCustomFieldSetting: oc
    .route({
      method: 'POST',
      path: '/portfolios/{portfolio_gid}/addCustomFieldSetting',
      tags: ['Portfolios'],
      summary: 'Add a custom field to a portfolio',
      description:
        'Custom fields are associated with portfolios by way of custom field settings.  This method creates a setting for the portfolio.',
      successDescription: 'Successfully added the custom field to the portfolio.',
    })
    .input(
      z.object({
        portfolio_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        data: AddCustomFieldSettingRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: CustomFieldSettingResponseSchema.exactOptional() })),
  postPortfoliosPortfolioGidAddItem: oc
    .route({
      method: 'POST',
      path: '/portfolios/{portfolio_gid}/addItem',
      tags: ['Portfolios'],
      summary: 'Add a portfolio item',
      description: 'Add an item to a portfolio.\nReturns an empty data block.',
      successDescription: 'Successfully added the item to the portfolio.',
    })
    .input(
      z.object({
        portfolio_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: PortfolioAddItemRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  postPortfoliosPortfolioGidAddMembers: oc
    .route({
      method: 'POST',
      path: '/portfolios/{portfolio_gid}/addMembers',
      tags: ['Portfolios'],
      summary: 'Add users to a portfolio',
      description:
        'Adds the specified list of users as members of the portfolio.\nReturns the updated portfolio record.',
      successDescription: 'Successfully added members to the portfolio.',
    })
    .input(
      z.object({
        portfolio_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: AddMembersRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: PortfolioResponseSchema.exactOptional() })),
  getPortfoliosPortfolioGidCustomFieldSettings: oc
    .route({
      method: 'GET',
      path: '/portfolios/{portfolio_gid}/custom_field_settings',
      tags: ['Custom field settings'],
      summary: "Get a portfolio's custom fields",
      description:
        'Returns a list of all of the custom fields settings on a portfolio, in compact form.',
      successDescription: 'Successfully retrieved custom field settings objects for a portfolio.',
    })
    .input(
      z.object({
        portfolio_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(CustomFieldSettingResponseSchema).exactOptional() })),
  getPortfoliosPortfolioGidItems: oc
    .route({
      method: 'GET',
      path: '/portfolios/{portfolio_gid}/items',
      tags: ['Portfolios'],
      summary: 'Get portfolio items',
      description: 'Get a list of the items in compact form in a portfolio.',
      successDescription: "Successfully retrieved the requested portfolio's items.",
    })
    .input(
      z.object({
        portfolio_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(ProjectCompactSchema).exactOptional() })),
  getPortfoliosPortfolioGidPortfolioMemberships: oc
    .route({
      method: 'GET',
      path: '/portfolios/{portfolio_gid}/portfolio_memberships',
      tags: ['Portfolio memberships'],
      summary: 'Get memberships from a portfolio',
      description: 'Returns the compact portfolio membership records for the portfolio.',
      successDescription: "Successfully retrieved the requested portfolio's memberships.",
    })
    .input(
      z.object({
        portfolio_gid: z.string(),
        user: z.string().exactOptional(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(PortfolioMembershipCompactSchema).exactOptional() })),
  postPortfoliosPortfolioGidRemoveCustomFieldSetting: oc
    .route({
      method: 'POST',
      path: '/portfolios/{portfolio_gid}/removeCustomFieldSetting',
      tags: ['Portfolios'],
      summary: 'Remove a custom field from a portfolio',
      description: 'Removes a custom field setting from a portfolio.',
      successDescription: 'Successfully removed the custom field from the portfolio.',
    })
    .input(
      z.object({
        portfolio_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        data: RemoveCustomFieldSettingRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  postPortfoliosPortfolioGidRemoveItem: oc
    .route({
      method: 'POST',
      path: '/portfolios/{portfolio_gid}/removeItem',
      tags: ['Portfolios'],
      summary: 'Remove a portfolio item',
      description: 'Remove an item from a portfolio.\nReturns an empty data block.',
      successDescription: 'Successfully removed the item from the portfolio.',
    })
    .input(
      z.object({
        portfolio_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: PortfolioRemoveItemRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  postPortfoliosPortfolioGidRemoveMembers: oc
    .route({
      method: 'POST',
      path: '/portfolios/{portfolio_gid}/removeMembers',
      tags: ['Portfolios'],
      summary: 'Remove users from a portfolio',
      description:
        'Removes the specified list of users from members of the portfolio.\nReturns the updated portfolio record.',
      successDescription: 'Successfully removed the members from the portfolio.',
    })
    .input(
      z.object({
        portfolio_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: RemoveMembersRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: PortfolioResponseSchema.exactOptional() })),
  getProjectBriefsProjectBriefGid: oc
    .route({
      method: 'GET',
      path: '/project_briefs/{project_brief_gid}',
      tags: ['Project briefs'],
      summary: 'Get a project brief',
      description: 'Get the full record for a project brief.',
      successDescription: 'Successfully retrieved the record for a project brief.',
    })
    .input(
      z.object({
        project_brief_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: ProjectBriefResponseSchema.exactOptional() })),
  putProjectBriefsProjectBriefGid: oc
    .route({
      method: 'PUT',
      path: '/project_briefs/{project_brief_gid}',
      tags: ['Project briefs'],
      summary: 'Update a project brief',
      description:
        'An existing project brief can be updated by making a PUT request on the URL for\nthat project brief. Only the fields provided in the `data` block will be updated;\nany unspecified fields will remain unchanged.\n\nReturns the complete updated project brief record.',
      successDescription: 'Successfully updated the project brief.',
    })
    .input(
      z.object({
        project_brief_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: ProjectBriefRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: ProjectBriefResponseSchema.exactOptional() })),
  deleteProjectBriefsProjectBriefGid: oc
    .route({
      method: 'DELETE',
      path: '/project_briefs/{project_brief_gid}',
      tags: ['Project briefs'],
      summary: 'Delete a project brief',
      description: 'Deletes a specific, existing project brief.\n\nReturns an empty data record.',
      successDescription: 'Successfully deleted the specified project brief.',
    })
    .input(
      z.object({
        project_brief_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  getProjectMembershipsProjectMembershipGid: oc
    .route({
      method: 'GET',
      path: '/project_memberships/{project_membership_gid}',
      tags: ['Project memberships'],
      summary: 'Get a project membership',
      description: 'Returns the complete project record for a single project membership.',
      successDescription: 'Successfully retrieved the requested project membership.',
    })
    .input(
      z.object({
        project_membership_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: ProjectMembershipResponseSchema.exactOptional() })),
  getProjectStatusesProjectStatusGid: oc
    .route({
      method: 'GET',
      path: '/project_statuses/{project_status_gid}',
      tags: ['Project statuses'],
      summary: 'Get a project status',
      description:
        '*Deprecated: new integrations should prefer the `/status_updates/{status_gid}` route.*\n\nReturns the complete record for a single status update.',
      successDescription: "Successfully retrieved the specified project's status updates.",
    })
    .input(
      z.object({
        project_status_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: ProjectStatusResponseSchema.exactOptional() })),
  deleteProjectStatusesProjectStatusGid: oc
    .route({
      method: 'DELETE',
      path: '/project_statuses/{project_status_gid}',
      tags: ['Project statuses'],
      summary: 'Delete a project status',
      description:
        '*Deprecated: new integrations should prefer the `/status_updates/{status_gid}` route.*\n\nDeletes a specific, existing project status update.\n\nReturns an empty data record.',
      successDescription: 'Successfully deleted the specified project status.',
    })
    .input(
      z.object({
        project_status_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  getProjectTemplates: oc
    .route({
      method: 'GET',
      path: '/project_templates',
      tags: ['Project templates'],
      summary: 'Get multiple project templates',
      description:
        'Returns the compact project template records for all project templates in the given team or workspace.',
      successDescription:
        "Successfully retrieved the requested team's or workspace's project templates.",
    })
    .input(
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        workspace: z.string().exactOptional(),
        team: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(ProjectTemplateCompactSchema).exactOptional() })),
  getProjectTemplatesProjectTemplateGid: oc
    .route({
      method: 'GET',
      path: '/project_templates/{project_template_gid}',
      tags: ['Project templates'],
      summary: 'Get a project template',
      description: 'Returns the complete project template record for a single project template.',
      successDescription: 'Successfully retrieved the requested project template.',
    })
    .input(
      z.object({
        project_template_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: ProjectTemplateResponseSchema.exactOptional() })),
  postProjectTemplatesProjectTemplateGidInstantiateProject: oc
    .route({
      method: 'POST',
      path: '/project_templates/{project_template_gid}/instantiateProject',
      tags: ['Project templates'],
      summary: 'Instantiate a project from a project template',
      description:
        'Creates and returns a job that will asynchronously handle the project instantiation.\n\nTo form this request, it is recommended to first make a request to [get a project template](/docs/get-a-project-template). Then, from the response, copy the `gid` from the object in the `requested_dates` array. This `gid` should be used in `requested_dates` to instantiate a project.\n\n_Note: The body of this request will differ if your workspace is an organization. To determine if your workspace is an organization, use the [is_organization](/docs/workspace) parameter._',
      successStatus: 201,
      successDescription: 'Successfully created the job to handle project instantiation.',
    })
    .input(
      z.object({
        project_template_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: ProjectTemplateInstantiateProjectRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: JobCompactSchema.exactOptional() })),
  getProjects: oc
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
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        workspace: z.string().exactOptional(),
        team: z.string().exactOptional(),
        archived: z.stringbool().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(ProjectCompactSchema).exactOptional() })),
  postProjects: oc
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
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: ProjectRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: ProjectResponseSchema.exactOptional() })),
  getProjectsProjectGid: oc
    .route({
      method: 'GET',
      path: '/projects/{project_gid}',
      tags: ['Projects'],
      summary: 'Get a project',
      description: 'Returns the complete project record for a single project.',
      successDescription: 'Successfully retrieved the requested project.',
    })
    .input(
      z.object({
        project_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: ProjectResponseSchema.exactOptional() })),
  putProjectsProjectGid: oc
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
      z.object({
        project_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: ProjectRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: ProjectResponseSchema.exactOptional() })),
  deleteProjectsProjectGid: oc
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
      z.object({
        project_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  postProjectsProjectGidAddCustomFieldSetting: oc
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
      z.object({
        project_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        data: AddCustomFieldSettingRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: CustomFieldSettingResponseSchema.exactOptional() })),
  postProjectsProjectGidAddFollowers: oc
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
      z.object({
        project_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: AddFollowersRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: ProjectResponseSchema.exactOptional() })),
  postProjectsProjectGidAddMembers: oc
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
      z.object({
        project_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: AddMembersRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: ProjectResponseSchema.exactOptional() })),
  getProjectsProjectGidCustomFieldSettings: oc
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
      z.object({
        project_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(CustomFieldSettingResponseSchema).exactOptional() })),
  postProjectsProjectGidDuplicate: oc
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
      z.object({
        project_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: ProjectDuplicateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: JobCompactSchema.exactOptional() })),
  postProjectsProjectGidProjectBriefs: oc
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
      z.object({
        project_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: ProjectBriefRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: ProjectBriefResponseSchema.exactOptional() })),
  getProjectsProjectGidProjectMemberships: oc
    .route({
      method: 'GET',
      path: '/projects/{project_gid}/project_memberships',
      tags: ['Project memberships'],
      summary: 'Get memberships from a project',
      description: 'Returns the compact project membership records for the project.',
      successDescription: "Successfully retrieved the requested project's memberships.",
    })
    .input(
      z.object({
        project_gid: z.string(),
        user: z.string().exactOptional(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(ProjectMembershipCompactSchema).exactOptional() })),
  getProjectsProjectGidProjectStatuses: oc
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
      z.object({
        project_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(ProjectStatusCompactSchema).exactOptional() })),
  postProjectsProjectGidProjectStatuses: oc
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
      z.object({
        project_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: ProjectStatusBaseSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: ProjectStatusResponseSchema.exactOptional() })),
  postProjectsProjectGidRemoveCustomFieldSetting: oc
    .route({
      method: 'POST',
      path: '/projects/{project_gid}/removeCustomFieldSetting',
      tags: ['Projects'],
      summary: 'Remove a custom field from a project',
      description: 'Removes a custom field setting from a project.',
      successDescription: 'Successfully removed the custom field from the project.',
    })
    .input(
      z.object({
        project_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        data: RemoveCustomFieldSettingRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  postProjectsProjectGidRemoveFollowers: oc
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
      z.object({
        project_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: RemoveFollowersRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: ProjectResponseSchema.exactOptional() })),
  postProjectsProjectGidRemoveMembers: oc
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
      z.object({
        project_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: RemoveMembersRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: ProjectResponseSchema.exactOptional() })),
  postProjectsProjectGidSaveAsTemplate: oc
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
      z.object({
        project_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: ProjectSaveAsTemplateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: JobCompactSchema.exactOptional() })),
  getProjectsProjectGidSections: oc
    .route({
      method: 'GET',
      path: '/projects/{project_gid}/sections',
      tags: ['Sections'],
      summary: 'Get sections in a project',
      description: 'Returns the compact records for all sections in the specified project.',
      successDescription: 'Successfully retrieved sections in project.',
    })
    .input(
      z.object({
        project_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(SectionCompactSchema).exactOptional() })),
  postProjectsProjectGidSections: oc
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
      z.object({
        project_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: SectionRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: SectionResponseSchema.exactOptional() })),
  postProjectsProjectGidSectionsInsert: oc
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
      z.object({
        project_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: ProjectSectionInsertRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  getProjectsProjectGidTaskCounts: oc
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
      z.object({
        project_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: TaskCountResponseSchema.exactOptional() })),
  getProjectsProjectGidTasks: oc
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
      z.object({
        project_gid: z.string(),
        completed_since: z.string().exactOptional(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(TaskCompactSchema).exactOptional() })),
  getSectionsSectionGid: oc
    .route({
      method: 'GET',
      path: '/sections/{section_gid}',
      tags: ['Sections'],
      summary: 'Get a section',
      description: 'Returns the complete record for a single section.',
      successDescription: 'Successfully retrieved section.',
    })
    .input(
      z.object({
        section_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: SectionResponseSchema.exactOptional() })),
  putSectionsSectionGid: oc
    .route({
      method: 'PUT',
      path: '/sections/{section_gid}',
      tags: ['Sections'],
      summary: 'Update a section',
      description:
        'A specific, existing section can be updated by making a PUT request on\nthe URL for that project. Only the fields provided in the `data` block\nwill be updated; any unspecified fields will remain unchanged. (note that\nat this time, the only field that can be updated is the `name` field.)\n\nWhen using this method, it is best to specify only those fields you wish\nto change, or else you may overwrite changes made by another user since\nyou last retrieved the task.\n\nReturns the complete updated section record.',
      successDescription: 'Successfully updated the specified section.',
    })
    .input(
      z.object({
        section_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: SectionRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: SectionResponseSchema.exactOptional() })),
  deleteSectionsSectionGid: oc
    .route({
      method: 'DELETE',
      path: '/sections/{section_gid}',
      tags: ['Sections'],
      summary: 'Delete a section',
      description:
        'A specific, existing section can be deleted by making a DELETE request on\nthe URL for that section.\n\nNote that sections must be empty to be deleted.\n\nThe last remaining section cannot be deleted.\n\nReturns an empty data block.',
      successDescription: 'Successfully deleted the specified section.',
    })
    .input(
      z.object({
        section_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  postSectionsSectionGidAddTask: oc
    .route({
      method: 'POST',
      path: '/sections/{section_gid}/addTask',
      tags: ['Sections'],
      summary: 'Add task to section',
      description:
        'Add a task to a specific, existing section. This will remove the task from other sections of the project.\n\nThe task will be inserted at the top of a section unless an insert_before or insert_after parameter is declared.\n\nThis does not work for separators (tasks with the resource_subtype of section).',
      successDescription: 'Successfully added the task.',
    })
    .input(
      z.object({
        section_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: SectionTaskInsertRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  getSectionsSectionGidTasks: oc
    .route({
      method: 'GET',
      path: '/sections/{section_gid}/tasks',
      tags: ['Tasks'],
      summary: 'Get tasks from a section',
      description:
        '*Board view only*: Returns the compact section records for all tasks within the given section.',
      successDescription: "Successfully retrieved the section's tasks.",
    })
    .input(
      z.object({
        section_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(TaskCompactSchema).exactOptional() })),
  getStatusUpdates: oc
    .route({
      method: 'GET',
      path: '/status_updates',
      tags: ['Status updates'],
      summary: 'Get status updates from an object',
      description: 'Returns the compact status update records for all updates on the object.',
      successDescription: "Successfully retrieved the specified object's status updates.",
    })
    .input(
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        parent: z.string(),
        created_since: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(StatusUpdateCompactSchema).exactOptional() })),
  postStatusUpdates: oc
    .route({
      method: 'POST',
      path: '/status_updates',
      tags: ['Status updates'],
      summary: 'Create a status update',
      description:
        'Creates a new status update on an object.\nReturns the full record of the newly created status update.',
      successStatus: 201,
      successDescription: 'Successfully created a new status update.',
    })
    .input(
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        data: StatusUpdateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: StatusUpdateResponseSchema.exactOptional() })),
  getStatusUpdatesStatusGid: oc
    .route({
      method: 'GET',
      path: '/status_updates/{status_gid}',
      tags: ['Status updates'],
      summary: 'Get a status update',
      description: 'Returns the complete record for a single status update.',
      successDescription: "Successfully retrieved the specified object's status updates.",
    })
    .input(
      z.object({
        status_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: StatusUpdateResponseSchema.exactOptional() })),
  deleteStatusUpdatesStatusGid: oc
    .route({
      method: 'DELETE',
      path: '/status_updates/{status_gid}',
      tags: ['Status updates'],
      summary: 'Delete a status update',
      description: 'Deletes a specific, existing status update.\n\nReturns an empty data record.',
      successDescription: 'Successfully deleted the specified status.',
    })
    .input(
      z.object({
        status_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  getStoriesStoryGid: oc
    .route({
      method: 'GET',
      path: '/stories/{story_gid}',
      tags: ['Stories'],
      summary: 'Get a story',
      description: 'Returns the full record for a single story.',
      successDescription: 'Successfully retrieved the specified story.',
    })
    .input(
      z.object({
        story_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: StoryResponseSchema.exactOptional() })),
  putStoriesStoryGid: oc
    .route({
      method: 'PUT',
      path: '/stories/{story_gid}',
      tags: ['Stories'],
      summary: 'Update a story',
      description:
        'Updates the story and returns the full record for the updated story. Only comment stories can have their text updated, and only comment stories and attachment stories can be pinned. Only one of `text` and `html_text` can be specified.',
      successDescription: 'Successfully retrieved the specified story.',
    })
    .input(
      z.object({
        story_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: StoryBaseSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: StoryResponseSchema.exactOptional() })),
  deleteStoriesStoryGid: oc
    .route({
      method: 'DELETE',
      path: '/stories/{story_gid}',
      tags: ['Stories'],
      summary: 'Delete a story',
      description:
        'Deletes a story. A user can only delete stories they have created.\n\nReturns an empty data record.',
      successDescription: 'Successfully deleted the specified story.',
    })
    .input(
      z.object({
        story_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  getTags: oc
    .route({
      method: 'GET',
      path: '/tags',
      tags: ['Tags'],
      summary: 'Get multiple tags',
      description:
        'Returns the compact tag records for some filtered set of tags. Use one or more of the parameters provided to filter the tags returned.',
      successDescription: 'Successfully retrieved the specified set of tags.',
    })
    .input(
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        workspace: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(TagCompactSchema).exactOptional() })),
  postTags: oc
    .route({
      method: 'POST',
      path: '/tags',
      tags: ['Tags'],
      summary: 'Create a tag',
      description:
        'Creates a new tag in a workspace or organization.\n\nEvery tag is required to be created in a specific workspace or\norganization, and this cannot be changed once set. Note that you can use\nthe workspace parameter regardless of whether or not it is an\norganization.\n\nReturns the full record of the newly created tag.',
      successStatus: 201,
      successDescription: 'Successfully created the newly specified tag.',
    })
    .input(
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: TagRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: TagResponseSchema.exactOptional() })),
  getTagsTagGid: oc
    .route({
      method: 'GET',
      path: '/tags/{tag_gid}',
      tags: ['Tags'],
      summary: 'Get a tag',
      description: 'Returns the complete tag record for a single tag.',
      successDescription: 'Successfully retrieved the specified tag.',
    })
    .input(
      z.object({
        tag_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: TagResponseSchema.exactOptional() })),
  putTagsTagGid: oc
    .route({
      method: 'PUT',
      path: '/tags/{tag_gid}',
      tags: ['Tags'],
      summary: 'Update a tag',
      description:
        'Updates the properties of a tag. Only the fields provided in the `data`\nblock will be updated; any unspecified fields will remain unchanged.\n\nWhen using this method, it is best to specify only those fields you wish\nto change, or else you may overwrite changes made by another user since\nyou last retrieved the tag.\n\nReturns the complete updated tag record.',
      successDescription: 'Successfully updated the specified tag.',
    })
    .input(
      z.object({
        tag_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: TagResponseSchema.exactOptional() })),
  deleteTagsTagGid: oc
    .route({
      method: 'DELETE',
      path: '/tags/{tag_gid}',
      tags: ['Tags'],
      summary: 'Delete a tag',
      description:
        'A specific, existing tag can be deleted by making a DELETE request on\nthe URL for that tag.\n\nReturns an empty data record.',
      successDescription: 'Successfully deleted the specified tag.',
    })
    .input(
      z.object({
        tag_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  getTagsTagGidTasks: oc
    .route({
      method: 'GET',
      path: '/tags/{tag_gid}/tasks',
      tags: ['Tasks'],
      summary: 'Get tasks from a tag',
      description:
        'Returns the compact task records for all tasks with the given tag. Tasks can have more than one tag at a time.',
      successDescription: 'Successfully retrieved the tasks associated with the specified tag.',
    })
    .input(
      z.object({
        tag_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(TaskCompactSchema).exactOptional() })),
  getTasks: oc
    .route({
      method: 'GET',
      path: '/tasks',
      tags: ['Tasks'],
      summary: 'Get multiple tasks',
      description:
        'Returns the compact task records for some filtered set of tasks. Use one or more of the parameters provided to filter the tasks returned. You must specify a `project` or `tag` if you do not specify `assignee` and `workspace`.\n\nFor more complex task retrieval, use [workspaces/{workspace_gid}/tasks/search](/docs/search-tasks-in-a-workspace).',
      successDescription: 'Successfully retrieved requested tasks.',
    })
    .input(
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        assignee: z.string().exactOptional(),
        project: z.string().exactOptional(),
        section: z.string().exactOptional(),
        workspace: z.string().exactOptional(),
        completed_since: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2012-02-22T02:06:58.158Z'] })
          .exactOptional(),
        modified_since: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(TaskCompactSchema).exactOptional() })),
  postTasks: oc
    .route({
      method: 'POST',
      path: '/tasks',
      tags: ['Tasks'],
      summary: 'Create a task',
      description:
        'Creating a new task is as easy as POSTing to the `/tasks` endpoint with a\ndata block containing the fields you’d like to set on the task. Any\nunspecified fields will take on default values.\n\nEvery task is required to be created in a specific workspace, and this\nworkspace cannot be changed once set. The workspace need not be set\nexplicitly if you specify `projects` or a `parent` task instead.',
      successStatus: 201,
      successDescription: 'Successfully created a new task.',
    })
    .input(
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: TaskRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: TaskResponseSchema.exactOptional() })),
  getTasksTaskGid: oc
    .route({
      method: 'GET',
      path: '/tasks/{task_gid}',
      tags: ['Tasks'],
      summary: 'Get a task',
      description: 'Returns the complete task record for a single task.',
      successDescription: 'Successfully retrieved the specified task.',
    })
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: TaskResponseSchema.exactOptional() })),
  putTasksTaskGid: oc
    .route({
      method: 'PUT',
      path: '/tasks/{task_gid}',
      tags: ['Tasks'],
      summary: 'Update a task',
      description:
        'A specific, existing task can be updated by making a PUT request on the\nURL for that task. Only the fields provided in the `data` block will be\nupdated; any unspecified fields will remain unchanged.\n\nWhen using this method, it is best to specify only those fields you wish\nto change, or else you may overwrite changes made by another user since\nyou last retrieved the task.\n\nReturns the complete updated task record.',
      successDescription: 'Successfully updated the specified task.',
    })
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: TaskRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: TaskResponseSchema.exactOptional() })),
  deleteTasksTaskGid: oc
    .route({
      method: 'DELETE',
      path: '/tasks/{task_gid}',
      tags: ['Tasks'],
      summary: 'Delete a task',
      description:
        'A specific, existing task can be deleted by making a DELETE request on\nthe URL for that task. Deleted tasks go into the “trash” of the user\nmaking the delete request. Tasks can be recovered from the trash within a\nperiod of 30 days; afterward they are completely removed from the system.\n\nReturns an empty data record.',
      successDescription: 'Successfully deleted the specified task.',
    })
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  postTasksTaskGidAddDependencies: oc
    .route({
      method: 'POST',
      path: '/tasks/{task_gid}/addDependencies',
      tags: ['Tasks'],
      summary: 'Set dependencies for a task',
      description:
        'Marks a set of tasks as dependencies of this task, if they are not already dependencies. *A task can have at most 30 dependents and dependencies combined*.',
      successDescription: 'Successfully set the specified dependencies on the task.',
    })
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: ModifyDependenciesRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  postTasksTaskGidAddDependents: oc
    .route({
      method: 'POST',
      path: '/tasks/{task_gid}/addDependents',
      tags: ['Tasks'],
      summary: 'Set dependents for a task',
      description:
        'Marks a set of tasks as dependents of this task, if they are not already dependents. *A task can have at most 30 dependents and dependencies combined*.',
      successDescription: 'Successfully set the specified dependents on the given task.',
    })
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: ModifyDependentsRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  postTasksTaskGidAddFollowers: oc
    .route({
      method: 'POST',
      path: '/tasks/{task_gid}/addFollowers',
      tags: ['Tasks'],
      summary: 'Add followers to a task',
      description:
        'Adds followers to a task. Returns an empty data block.\nEach task can be associated with zero or more followers in the system.\nRequests to add/remove followers, if successful, will return the complete updated task record, described above.',
      successDescription: 'Successfully added the specified followers to the task.',
    })
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: TaskAddFollowersRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: TaskResponseSchema.exactOptional() })),
  postTasksTaskGidAddProject: oc
    .route({
      method: 'POST',
      path: '/tasks/{task_gid}/addProject',
      tags: ['Tasks'],
      summary: 'Add a project to a task',
      description:
        'Adds the task to the specified project, in the optional location\nspecified. If no location arguments are given, the task will be added to\nthe end of the project.\n\n`addProject` can also be used to reorder a task within a project or\nsection that already contains it.\n\nAt most one of `insert_before`, `insert_after`, or `section` should be\nspecified. Inserting into a section in an non-order-dependent way can be\ndone by specifying section, otherwise, to insert within a section in a\nparticular place, specify `insert_before` or `insert_after` and a task\nwithin the section to anchor the position of this task.\n\nReturns an empty data block.',
      successDescription: 'Successfully added the specified project to the task.',
    })
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: TaskAddProjectRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  postTasksTaskGidAddTag: oc
    .route({
      method: 'POST',
      path: '/tasks/{task_gid}/addTag',
      tags: ['Tasks'],
      summary: 'Add a tag to a task',
      description: 'Adds a tag to a task. Returns an empty data block.',
      successDescription: 'Successfully added the specified tag to the task.',
    })
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: TaskAddTagRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  getTasksTaskGidDependencies: oc
    .route({
      method: 'GET',
      path: '/tasks/{task_gid}/dependencies',
      tags: ['Tasks'],
      summary: 'Get dependencies from a task',
      description: 'Returns the compact representations of all of the dependencies of a task.',
      successDescription: "Successfully retrieved the specified task's dependencies.",
    })
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(TaskCompactSchema).exactOptional() })),
  getTasksTaskGidDependents: oc
    .route({
      method: 'GET',
      path: '/tasks/{task_gid}/dependents',
      tags: ['Tasks'],
      summary: 'Get dependents from a task',
      description: 'Returns the compact representations of all of the dependents of a task.',
      successDescription: 'Successfully retrieved the specified dependents of the task.',
    })
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(TaskCompactSchema).exactOptional() })),
  postTasksTaskGidDuplicate: oc
    .route({
      method: 'POST',
      path: '/tasks/{task_gid}/duplicate',
      tags: ['Tasks'],
      summary: 'Duplicate a task',
      description: 'Creates and returns a job that will asynchronously handle the duplication.',
      successStatus: 201,
      successDescription: 'Successfully created the job to handle duplication.',
    })
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: TaskDuplicateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: JobCompactSchema.exactOptional() })),
  getTasksTaskGidProjects: oc
    .route({
      method: 'GET',
      path: '/tasks/{task_gid}/projects',
      tags: ['Projects'],
      summary: 'Get projects a task is in',
      description: 'Returns a compact representation of all of the projects the task is in.',
      successDescription: 'Successfully retrieved the projects for the given task.',
    })
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(ProjectCompactSchema).exactOptional() })),
  postTasksTaskGidRemoveDependencies: oc
    .route({
      method: 'POST',
      path: '/tasks/{task_gid}/removeDependencies',
      tags: ['Tasks'],
      summary: 'Unlink dependencies from a task',
      description: 'Unlinks a set of dependencies from this task.',
      successDescription: 'Successfully unlinked the dependencies from the specified task.',
    })
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: ModifyDependenciesRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  postTasksTaskGidRemoveDependents: oc
    .route({
      method: 'POST',
      path: '/tasks/{task_gid}/removeDependents',
      tags: ['Tasks'],
      summary: 'Unlink dependents from a task',
      description: 'Unlinks a set of dependents from this task.',
      successDescription: 'Successfully unlinked the specified tasks as dependents.',
    })
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: ModifyDependentsRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  postTasksTaskGidRemoveFollowers: oc
    .route({
      method: 'POST',
      path: '/tasks/{task_gid}/removeFollowers',
      tags: ['Tasks'],
      summary: 'Remove followers from a task',
      description:
        'Removes each of the specified followers from the task if they are following. Returns the complete, updated record for the affected task.',
      successDescription: 'Successfully removed the specified followers from the task.',
    })
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: TaskRemoveFollowersRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: TaskResponseSchema.exactOptional() })),
  postTasksTaskGidRemoveProject: oc
    .route({
      method: 'POST',
      path: '/tasks/{task_gid}/removeProject',
      tags: ['Tasks'],
      summary: 'Remove a project from a task',
      description:
        'Removes the task from the specified project. The task will still exist in\nthe system, but it will not be in the project anymore.\n\nReturns an empty data block.',
      successDescription: 'Successfully removed the specified project from the task.',
    })
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: TaskRemoveProjectRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  postTasksTaskGidRemoveTag: oc
    .route({
      method: 'POST',
      path: '/tasks/{task_gid}/removeTag',
      tags: ['Tasks'],
      summary: 'Remove a tag from a task',
      description: 'Removes a tag from a task. Returns an empty data block.',
      successDescription: 'Successfully removed the specified tag from the task.',
    })
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: TaskRemoveTagRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  postTasksTaskGidSetParent: oc
    .route({
      method: 'POST',
      path: '/tasks/{task_gid}/setParent',
      tags: ['Tasks'],
      summary: 'Set the parent of a task',
      description:
        'parent, or no parent task at all. Returns an empty data block. When using `insert_before` and `insert_after`, at most one of those two options can be specified, and they must already be subtasks of the parent.',
      successDescription: 'Successfully changed the parent of the specified subtask.',
    })
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: TaskSetParentRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: TaskResponseSchema.exactOptional() })),
  getTasksTaskGidStories: oc
    .route({
      method: 'GET',
      path: '/tasks/{task_gid}/stories',
      tags: ['Stories'],
      summary: 'Get stories from a task',
      description: 'Returns the compact records for all stories on the task.',
      successDescription: "Successfully retrieved the specified task's stories.",
    })
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.any().exactOptional() })),
  postTasksTaskGidStories: oc
    .route({
      method: 'POST',
      path: '/tasks/{task_gid}/stories',
      tags: ['Stories'],
      summary: 'Create a story on a task',
      description:
        'Adds a story to a task. This endpoint currently only allows for comment\nstories to be created. The comment will be authored by the currently\nauthenticated user, and timestamped when the server receives the request.\n\nReturns the full record for the new story added to the task.',
      successStatus: 201,
      successDescription: 'Successfully created a new story.',
    })
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: StoryBaseSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: StoryResponseSchema.exactOptional() })),
  getTasksTaskGidSubtasks: oc
    .route({
      method: 'GET',
      path: '/tasks/{task_gid}/subtasks',
      tags: ['Tasks'],
      summary: 'Get subtasks from a task',
      description: 'Returns a compact representation of all of the subtasks of a task.',
      successDescription: "Successfully retrieved the specified task's subtasks.",
    })
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(TaskCompactSchema).exactOptional() })),
  postTasksTaskGidSubtasks: oc
    .route({
      method: 'POST',
      path: '/tasks/{task_gid}/subtasks',
      tags: ['Tasks'],
      summary: 'Create a subtask',
      description:
        'Creates a new subtask and adds it to the parent task. Returns the full record for the newly created subtask.',
      successStatus: 201,
      successDescription: 'Successfully created the specified subtask.',
    })
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: TaskRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: TaskResponseSchema.exactOptional() })),
  getTasksTaskGidTags: oc
    .route({
      method: 'GET',
      path: '/tasks/{task_gid}/tags',
      tags: ['Tags'],
      summary: "Get a task's tags",
      description: 'Get a compact representation of all of the tags the task has.',
      successDescription: 'Successfully retrieved the tags for the given task.',
    })
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(TagCompactSchema).exactOptional() })),
  getTeamMemberships: oc
    .route({
      method: 'GET',
      path: '/team_memberships',
      tags: ['Team memberships'],
      summary: 'Get team memberships',
      description: 'Returns compact team membership records.',
      successDescription: 'Successfully retrieved the requested team memberships.',
    })
    .input(
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        team: z.string().exactOptional(),
        user: z.string().exactOptional(),
        workspace: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(TeamMembershipCompactSchema).exactOptional() })),
  getTeamMembershipsTeamMembershipGid: oc
    .route({
      method: 'GET',
      path: '/team_memberships/{team_membership_gid}',
      tags: ['Team memberships'],
      summary: 'Get a team membership',
      description: 'Returns the complete team membership record for a single team membership.',
      successDescription: 'Successfully retrieved the requested team membership.',
    })
    .input(
      z.object({
        team_membership_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: TeamMembershipCompactSchema.exactOptional() })),
  postTeams: oc
    .route({
      method: 'POST',
      path: '/teams',
      tags: ['Teams'],
      summary: 'Create a team',
      description: 'Creates a team within the current workspace.',
      successStatus: 201,
      successDescription: 'Successfully created a new team.',
    })
    .input(
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        data: TeamRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: TeamResponseSchema.exactOptional() })),
  putTeams: oc
    .route({
      method: 'PUT',
      path: '/teams',
      tags: ['Teams'],
      summary: 'Update a team',
      description: 'Updates a team within the current workspace.',
      successDescription: 'Successfully updated the team.',
    })
    .input(
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        data: TeamRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: TeamResponseSchema.exactOptional() })),
  getTeamsTeamGid: oc
    .route({
      method: 'GET',
      path: '/teams/{team_gid}',
      tags: ['Teams'],
      summary: 'Get a team',
      description: 'Returns the full record for a single team.',
      successDescription: 'Successfully retrieved the record for a single team.',
    })
    .input(
      z.object({
        team_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: TeamResponseSchema.exactOptional() })),
  postTeamsTeamGidAddUser: oc
    .route({
      method: 'POST',
      path: '/teams/{team_gid}/addUser',
      tags: ['Teams'],
      summary: 'Add a user to a team',
      description:
        'The user making this call must be a member of the team in order to add others. The user being added must exist in the same organization as the team.\n\nReturns the complete team membership record for the newly added user.',
      successDescription: 'Successfully added user to the team.',
    })
    .input(
      z.object({
        team_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: TeamAddUserRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: TeamMembershipCompactSchema.exactOptional() })),
  getTeamsTeamGidProjectTemplates: oc
    .route({
      method: 'GET',
      path: '/teams/{team_gid}/project_templates',
      tags: ['Project templates'],
      summary: "Get a team's project templates",
      description:
        'Returns the compact project template records for all project templates in the team.',
      successDescription: "Successfully retrieved the requested team's project templates.",
    })
    .input(
      z.object({
        team_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(ProjectTemplateCompactSchema).exactOptional() })),
  getTeamsTeamGidProjects: oc
    .route({
      method: 'GET',
      path: '/teams/{team_gid}/projects',
      tags: ['Projects'],
      summary: "Get a team's projects",
      description: 'Returns the compact project records for all projects in the team.',
      successDescription: "Successfully retrieved the requested team's projects.",
    })
    .input(
      z.object({
        team_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        archived: z.stringbool().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(ProjectCompactSchema).exactOptional() })),
  postTeamsTeamGidProjects: oc
    .route({
      method: 'POST',
      path: '/teams/{team_gid}/projects',
      tags: ['Projects'],
      summary: 'Create a project in a team',
      description:
        'Creates a project shared with the given team.\n\nReturns the full record of the newly created project.',
      successStatus: 201,
      successDescription: 'Successfully created the specified project.',
    })
    .input(
      z.object({
        team_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: ProjectRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: ProjectResponseSchema.exactOptional() })),
  postTeamsTeamGidRemoveUser: oc
    .route({
      method: 'POST',
      path: '/teams/{team_gid}/removeUser',
      tags: ['Teams'],
      summary: 'Remove a user from a team',
      description:
        'The user making this call must be a member of the team in order to remove themselves or others.',
      successStatus: 204,
      successDescription: 'Returns an empty data record',
    })
    .input(
      z.object({
        team_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: TeamRemoveUserRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  getTeamsTeamGidTeamMemberships: oc
    .route({
      method: 'GET',
      path: '/teams/{team_gid}/team_memberships',
      tags: ['Team memberships'],
      summary: 'Get memberships from a team',
      description: 'Returns the compact team memberships for the team.',
      successDescription: "Successfully retrieved the requested team's memberships.",
    })
    .input(
      z.object({
        team_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(TeamMembershipCompactSchema).exactOptional() })),
  getTeamsTeamGidUsers: oc
    .route({
      method: 'GET',
      path: '/teams/{team_gid}/users',
      tags: ['Users'],
      summary: 'Get users in a team',
      description:
        'Returns the compact records for all users that are members of the team.\nResults are sorted alphabetically and limited to 2000. For more results use the `/users` endpoint.',
      successDescription:
        'Returns the user records for all the members of the team, including guests and limited access users',
    })
    .input(
      z.object({
        team_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(UserCompactSchema).exactOptional() })),
  getTimePeriods: oc
    .route({
      method: 'GET',
      path: '/time_periods',
      tags: ['Time periods'],
      summary: 'Get time periods',
      description: 'Returns compact time period records.',
      successDescription: 'Successfully retrieved the requested time periods.',
    })
    .input(
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        start_on: z.iso.date().exactOptional(),
        end_on: z.iso.date().exactOptional(),
        workspace: z.string(),
      }),
    )
    .output(z.object({ data: z.array(TimePeriodCompactSchema).exactOptional() })),
  getTimePeriodsTimePeriodGid: oc
    .route({
      method: 'GET',
      path: '/time_periods/{time_period_gid}',
      tags: ['Time periods'],
      summary: 'Get a time period',
      description: 'Returns the full record for a single time period.',
      successDescription: 'Successfully retrieved the record for a single time period.',
    })
    .input(
      z.object({
        time_period_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: TimePeriodResponseSchema.exactOptional() })),
  getUserTaskListsUserTaskListGid: oc
    .route({
      method: 'GET',
      path: '/user_task_lists/{user_task_list_gid}',
      tags: ['User task lists'],
      summary: 'Get a user task list',
      description: 'Returns the full record for a user task list.',
      successDescription: 'Successfully retrieved the user task list.',
    })
    .input(
      z.object({
        user_task_list_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: UserTaskListCompactSchema.exactOptional() })),
  getUserTaskListsUserTaskListGidTasks: oc
    .route({
      method: 'GET',
      path: '/user_task_lists/{user_task_list_gid}/tasks',
      tags: ['Tasks'],
      summary: 'Get tasks from a user task list',
      description:
        'Returns the compact list of tasks in a user’s My Tasks list.\n*Note: Access control is enforced for this endpoint as with all Asana API endpoints, meaning a user’s private tasks will be filtered out if the API-authenticated user does not have access to them.*\n*Note: Both complete and incomplete tasks are returned by default unless they are filtered out (for example, setting `completed_since=now` will return only incomplete tasks, which is the default view for “My Tasks” in Asana.)*',
      successDescription: "Successfully retrieved the user task list's tasks.",
    })
    .input(
      z.object({
        user_task_list_gid: z.string(),
        completed_since: z.string().exactOptional(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(TaskCompactSchema).exactOptional() })),
  getUsers: oc
    .route({
      method: 'GET',
      path: '/users',
      tags: ['Users'],
      summary: 'Get multiple users',
      description:
        'Returns the user records for all users in all workspaces and organizations accessible to the authenticated user. Accepts an optional workspace ID parameter.\nResults are sorted by user ID.',
      successDescription: 'Successfully retrieved the requested user records.',
    })
    .input(
      z.object({
        workspace: z.string().exactOptional(),
        team: z.string().exactOptional(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(UserCompactSchema).exactOptional() })),
  getUsersUserGid: oc
    .route({
      method: 'GET',
      path: '/users/{user_gid}',
      tags: ['Users'],
      summary: 'Get a user',
      description: 'Returns the full user record for the single user with the provided ID.',
      successDescription: 'Returns the user specified.',
    })
    .input(
      z.object({
        user_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: UserResponseSchema.exactOptional() })),
  getUsersUserGidFavorites: oc
    .route({
      method: 'GET',
      path: '/users/{user_gid}/favorites',
      tags: ['Users'],
      summary: "Get a user's favorites",
      description:
        "Returns all of a user's favorites in the given workspace, of the given type.\nResults are given in order (The same order as Asana's sidebar).",
      successDescription: "Returns the specified user's favorites.",
    })
    .input(
      z.object({
        user_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        resource_type: z
          .enum(['portfolio', 'project', 'tag', 'task', 'user', 'project_template'])
          .default('project'),
        workspace: z.string(),
      }),
    )
    .output(z.object({ data: z.array(AsanaNamedResourceSchema).exactOptional() })),
  getUsersUserGidTeamMemberships: oc
    .route({
      method: 'GET',
      path: '/users/{user_gid}/team_memberships',
      tags: ['Team memberships'],
      summary: 'Get memberships from a user',
      description: 'Returns the compact team membership records for the user.',
      successDescription: "Successfully retrieved the requested users's memberships.",
    })
    .input(
      z.object({
        user_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        workspace: z.string(),
      }),
    )
    .output(z.object({ data: z.array(TeamMembershipCompactSchema).exactOptional() })),
  getUsersUserGidTeams: oc
    .route({
      method: 'GET',
      path: '/users/{user_gid}/teams',
      tags: ['Teams'],
      summary: 'Get teams for a user',
      description: 'Returns the compact records for all teams to which the given user is assigned.',
      successDescription:
        'Returns the team records for all teams in the organization or workspace to which the given user is assigned.',
    })
    .input(
      z.object({
        user_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        organization: z.string(),
      }),
    )
    .output(z.object({ data: z.array(TeamCompactSchema).exactOptional() })),
  getUsersUserGidUserTaskList: oc
    .route({
      method: 'GET',
      path: '/users/{user_gid}/user_task_list',
      tags: ['User task lists'],
      summary: "Get a user's task list",
      description: "Returns the full record for a user's task list.",
      successDescription: "Successfully retrieved the user's task list.",
    })
    .input(
      z.object({
        user_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        workspace: z.string(),
      }),
    )
    .output(z.object({ data: UserTaskListCompactSchema.exactOptional() })),
  getUsersUserGidWorkspaceMemberships: oc
    .route({
      method: 'GET',
      path: '/users/{user_gid}/workspace_memberships',
      tags: ['Workspace memberships'],
      summary: 'Get workspace memberships for a user',
      description: 'Returns the compact workspace membership records for the user.',
      successDescription: "Successfully retrieved the requested user's workspace memberships.",
    })
    .input(
      z.object({
        user_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(WorkspaceMembershipCompactSchema).exactOptional() })),
  getWebhooks: oc
    .route({
      method: 'GET',
      path: '/webhooks',
      tags: ['Webhooks'],
      summary: 'Get multiple webhooks',
      description:
        'Get the compact representation of all webhooks your app has registered for the authenticated user in the given workspace.',
      successDescription: 'Successfully retrieved the requested webhooks.',
    })
    .input(
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        workspace: z.string(),
        resource: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(WebhookResponseSchema).exactOptional() })),
  postWebhooks: oc
    .route({
      method: 'POST',
      path: '/webhooks',
      tags: ['Webhooks'],
      summary: 'Establish a webhook',
      description:
        'Establishing a webhook is a two-part process. First, a simple HTTP POST\nrequest initiates the creation similar to creating any other resource.\n\nNext, in the middle of this request comes the confirmation handshake.\nWhen a webhook is created, we will send a test POST to the target with an\n`X-Hook-Secret` header. The target must respond with a `200 OK` or `204\nNo Content` and a matching `X-Hook-Secret` header to confirm that this\nwebhook subscription is indeed expected. We strongly recommend storing\nthis secret to be used to verify future webhook event signatures.\n\nThe POST request to create the webhook will then return with the status\nof the request. If you do not acknowledge the webhook’s confirmation\nhandshake it will fail to setup, and you will receive an error in\nresponse to your attempt to create it. This means you need to be able to\nreceive and complete the webhook *while* the POST request is in-flight\n(in other words, have a server that can handle requests asynchronously).\n\nInvalid hostnames like localhost will recieve a 403 Forbidden status code.\n\n```\n# Request\ncurl -H "Authorization: Bearer <personal_access_token>" \\\n-X POST https://app.asana.com/api/1.0/webhooks \\\n-d "resource=8675309" \\\n-d "target=https://example.com/receive-webhook/7654"\n```\n\n```\n# Handshake sent to https://example.com/\nPOST /receive-webhook/7654\nX-Hook-Secret: b537207f20cbfa02357cf448134da559e8bd39d61597dcd5631b8012eae53e81\n```\n\n```\n# Handshake response sent by example.com\nHTTP/1.1 200\nX-Hook-Secret: b537207f20cbfa02357cf448134da559e8bd39d61597dcd5631b8012eae53e81\n```\n\n```\n# Response\nHTTP/1.1 201\n{\n  "data": {\n    "gid": "43214",\n    "resource": {\n      "gid": "8675309",\n      "name": "Bugs"\n    },\n    "target": "https://example.com/receive-webhook/7654",\n    "active": false,\n    "last_success_at": null,\n    "last_failure_at": null,\n    "last_failure_content": null\n  }\n}\n```',
      successStatus: 201,
      successDescription: 'Successfully created the requested webhook.',
    })
    .input(
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: WebhookRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: WebhookResponseSchema.exactOptional() })),
  getWebhooksWebhookGid: oc
    .route({
      method: 'GET',
      path: '/webhooks/{webhook_gid}',
      tags: ['Webhooks'],
      summary: 'Get a webhook',
      description: 'Returns the full record for the given webhook.',
      successDescription: 'Successfully retrieved the requested webhook.',
    })
    .input(
      z.object({
        webhook_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: WebhookResponseSchema.exactOptional() })),
  putWebhooksWebhookGid: oc
    .route({
      method: 'PUT',
      path: '/webhooks/{webhook_gid}',
      tags: ['Webhooks'],
      summary: 'Update a webhook',
      description:
        "An existing webhook's filters can be updated by making a PUT request on the URL for that webhook. Note that the webhook's previous `filters` array will be completely overwritten by the `filters` sent in the PUT request.",
      successDescription: 'Successfully updated the webhook.',
    })
    .input(
      z.object({
        webhook_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: WebhookUpdateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: WebhookResponseSchema.exactOptional() })),
  deleteWebhooksWebhookGid: oc
    .route({
      method: 'DELETE',
      path: '/webhooks/{webhook_gid}',
      tags: ['Webhooks'],
      summary: 'Delete a webhook',
      description:
        'This method *permanently* removes a webhook. Note that it may be possible to receive a request that was already in flight after deleting the webhook, but no further requests will be issued.',
      successDescription: 'Successfully retrieved the requested webhook.',
    })
    .input(
      z.object({
        webhook_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  getWorkspaceMembershipsWorkspaceMembershipGid: oc
    .route({
      method: 'GET',
      path: '/workspace_memberships/{workspace_membership_gid}',
      tags: ['Workspace memberships'],
      summary: 'Get a workspace membership',
      description: 'Returns the complete workspace record for a single workspace membership.',
      successDescription: 'Successfully retrieved the requested workspace membership.',
    })
    .input(
      z.object({
        workspace_membership_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: WorkspaceMembershipResponseSchema.exactOptional() })),
  getWorkspaces: oc
    .route({
      method: 'GET',
      path: '/workspaces',
      tags: ['Workspaces'],
      summary: 'Get multiple workspaces',
      description: 'Returns the compact records for all workspaces visible to the authorized user.',
      successDescription: 'Return all workspaces visible to the authorized user.',
    })
    .input(
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(WorkspaceCompactSchema).exactOptional() })),
  getWorkspacesWorkspaceGid: oc
    .route({
      method: 'GET',
      path: '/workspaces/{workspace_gid}',
      tags: ['Workspaces'],
      summary: 'Get a workspace',
      description: 'Returns the full workspace record for a single workspace.',
      successDescription: 'Return the full workspace record.',
    })
    .input(
      z.object({
        workspace_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: WorkspaceResponseSchema.exactOptional() })),
  putWorkspacesWorkspaceGid: oc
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
      z.object({
        workspace_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: WorkspaceCompactSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: WorkspaceResponseSchema.exactOptional() })),
  postWorkspacesWorkspaceGidAddUser: oc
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
      z.object({
        workspace_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: WorkspaceAddUserRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: UserBaseResponseSchema.exactOptional() })),
  getWorkspacesWorkspaceGidAuditLogEvents: oc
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
      z.object({
        workspace_gid: z.string(),
        start_at: z.iso.datetime({ offset: true }).exactOptional(),
        end_at: z.iso.datetime({ offset: true }).exactOptional(),
        event_type: z.string().exactOptional(),
        actor_type: z
          .enum(['user', 'asana', 'asana_support', 'anonymous', 'external_administrator'])
          .exactOptional(),
        actor_gid: z.string().exactOptional(),
        resource_gid: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(AuditLogEventSchema).exactOptional() })),
  getWorkspacesWorkspaceGidCustomFields: oc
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
      z.object({
        workspace_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(CustomFieldResponseSchema).exactOptional() })),
  getWorkspacesWorkspaceGidProjects: oc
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
      z.object({
        workspace_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        archived: z.stringbool().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(ProjectCompactSchema).exactOptional() })),
  postWorkspacesWorkspaceGidProjects: oc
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
      z.object({
        workspace_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: ProjectRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: ProjectResponseSchema.exactOptional() })),
  postWorkspacesWorkspaceGidRemoveUser: oc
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
      z.object({
        workspace_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: WorkspaceRemoveUserRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  getWorkspacesWorkspaceGidTags: oc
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
      z.object({
        workspace_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(TagCompactSchema).exactOptional() })),
  postWorkspacesWorkspaceGidTags: oc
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
      z.object({
        workspace_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        data: TagResponseSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: TagResponseSchema.exactOptional() })),
  getWorkspacesWorkspaceGidTasksSearch: oc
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
      z.object({
        workspace_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        text: z.string().exactOptional(),
        resource_subtype: z
          .enum(['default_task', 'milestone'])
          .default('milestone')
          .exactOptional(),
        'assignee.any': z.string().exactOptional(),
        'assignee.not': z.string().exactOptional(),
        'portfolios.any': z.string().exactOptional(),
        'projects.any': z.string().exactOptional(),
        'projects.not': z.string().exactOptional(),
        'projects.all': z.string().exactOptional(),
        'sections.any': z.string().exactOptional(),
        'sections.not': z.string().exactOptional(),
        'sections.all': z.string().exactOptional(),
        'tags.any': z.string().exactOptional(),
        'tags.not': z.string().exactOptional(),
        'tags.all': z.string().exactOptional(),
        'teams.any': z.string().exactOptional(),
        'followers.not': z.string().exactOptional(),
        'created_by.any': z.string().exactOptional(),
        'created_by.not': z.string().exactOptional(),
        'assigned_by.any': z.string().exactOptional(),
        'assigned_by.not': z.string().exactOptional(),
        'liked_by.not': z.string().exactOptional(),
        'commented_on_by.not': z.string().exactOptional(),
        'due_on.before': z.iso.date().exactOptional(),
        'due_on.after': z.iso.date().exactOptional(),
        due_on: z.iso.date().nullable().exactOptional(),
        'due_at.before': z.iso.datetime({ offset: true }).exactOptional(),
        'due_at.after': z.iso.datetime({ offset: true }).exactOptional(),
        'start_on.before': z.iso.date().exactOptional(),
        'start_on.after': z.iso.date().exactOptional(),
        start_on: z.iso.date().nullable().exactOptional(),
        'created_on.before': z.iso.date().exactOptional(),
        'created_on.after': z.iso.date().exactOptional(),
        created_on: z.iso.date().nullable().exactOptional(),
        'created_at.before': z.iso.datetime({ offset: true }).exactOptional(),
        'created_at.after': z.iso.datetime({ offset: true }).exactOptional(),
        'completed_on.before': z.iso.date().exactOptional(),
        'completed_on.after': z.iso.date().exactOptional(),
        completed_on: z.iso.date().nullable().exactOptional(),
        'completed_at.before': z.iso.datetime({ offset: true }).exactOptional(),
        'completed_at.after': z.iso.datetime({ offset: true }).exactOptional(),
        'modified_on.before': z.iso.date().exactOptional(),
        'modified_on.after': z.iso.date().exactOptional(),
        modified_on: z.iso.date().nullable().exactOptional(),
        'modified_at.before': z.iso.datetime({ offset: true }).exactOptional(),
        'modified_at.after': z.iso.datetime({ offset: true }).exactOptional(),
        is_blocking: z.stringbool().exactOptional(),
        is_blocked: z.stringbool().exactOptional(),
        has_attachment: z.stringbool().exactOptional(),
        completed: z.stringbool().exactOptional(),
        is_subtask: z.stringbool().exactOptional(),
        sort_by: z
          .enum(['due_date', 'created_at', 'completed_at', 'likes', 'modified_at'])
          .default('modified_at')
          .exactOptional(),
        sort_ascending: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(TaskCompactSchema).exactOptional() })),
  getWorkspacesWorkspaceGidTeams: oc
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
      z.object({
        workspace_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(TeamCompactSchema).exactOptional() })),
  getWorkspacesWorkspaceGidTypeahead: oc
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
      z.object({
        workspace_gid: z.string(),
        resource_type: z
          .enum(['custom_field', 'project', 'project_template', 'portfolio', 'tag', 'task', 'user'])
          .default('user'),
        type: z
          .enum(['custom_field', 'portfolio', 'project', 'tag', 'task', 'user'])
          .default('user')
          .exactOptional(),
        query: z.string().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({ data: z.array(AsanaNamedResourceSchema).exactOptional() })
        .meta({
          description:
            'A generic list of objects, such as those returned by the typeahead search endpoint.',
        }),
    ),
  getWorkspacesWorkspaceGidUsers: oc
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
      z.object({
        workspace_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(UserCompactSchema).exactOptional() })),
  getWorkspacesWorkspaceGidWorkspaceMemberships: oc
    .route({
      method: 'GET',
      path: '/workspaces/{workspace_gid}/workspace_memberships',
      tags: ['Workspace memberships'],
      summary: 'Get the workspace memberships for a workspace',
      description: 'Returns the compact workspace membership records for the workspace.',
      successDescription: "Successfully retrieved the requested workspace's memberships.",
    })
    .input(
      z.object({
        workspace_gid: z.string(),
        user: z.string().exactOptional(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(WorkspaceMembershipCompactSchema).exactOptional() })),
}
