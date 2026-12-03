import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AccessRequestCreateRequestSchema,
  AccessRequestResponseSchema,
  AddCustomFieldSettingRequestSchema,
  AddFollowersRequestSchema,
  AddMembersRequestSchema,
  AgentCompactSchema,
  AgentResponseSchema,
  AiStudioRunResponseSchema,
  AiStudioSeatResponseSchema,
  AllocationRequestSchema,
  AllocationResponseSchema,
  AsanaNamedResourceSchema,
  AttachmentCompactSchema,
  AttachmentResponseSchema,
  AuditLogEventSchema,
  BatchRequestSchema,
  BatchResponseSchema,
  BudgetRequestSchema,
  BudgetResponseSchema,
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
  CreateMembershipRequestSchema,
  CreateTimeTrackingEntryRequestSchema,
  CreateTimesheetApprovalStatusRequestSchema,
  CustomFieldCreateRequestSchema,
  CustomFieldRequestSchema,
  CustomFieldResponseSchema,
  CustomFieldSettingResponseSchema,
  CustomFieldTableSettingResponseSchema,
  CustomTypeResponseSchema,
  DependencyTypeRequestSchema,
  DeprecatedPortfolioMembershipCompactSchema,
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
  GoalUpdateRequestSchema,
  GraphExportRequestSchema,
  GraphExportResponseSchema,
  JobCompactSchema,
  MarkNotificationsRequestSchema,
  MarkNotificationsResponseSchema,
  MembershipCompactSchema,
  MembershipRequestSchema,
  MembershipResponseSchema,
  ModifyDependenciesRequestSchema,
  ModifyDependentsRequestSchema,
  NextPageSchema,
  NotificationResponseSchema,
  OooEntryBaseSchema,
  OooEntryCreateRequestSchema,
  OooEntryResponseSchema,
  OrganizationExportCompactSchema,
  OrganizationExportRequestSchema,
  PortfolioAddItemRequestSchema,
  PortfolioCompactSchema,
  PortfolioDuplicateRequestSchema,
  PortfolioItemCompactSchema,
  PortfolioRemoveItemRequestSchema,
  PortfolioRequestSchema,
  PortfolioResponseSchema,
  PortfolioUpdateRequestSchema,
  ProjectBriefRequestSchema,
  ProjectBriefResponseSchema,
  ProjectCompactSchema,
  ProjectDuplicateRequestSchema,
  ProjectMembershipCompactSchema,
  ProjectMembershipNormalResponseSchema,
  ProjectPortfolioSettingCompactSchema,
  ProjectPortfolioSettingResponseSchema,
  ProjectPortfolioSettingUpdateRequestSchema,
  ProjectRequestSchema,
  ProjectResponseSchema,
  ProjectSaveAsTemplateRequestSchema,
  ProjectSectionInsertRequestSchema,
  ProjectStatusCompactSchema,
  ProjectStatusRequestSchema,
  ProjectStatusResponseSchema,
  ProjectTemplateCompactSchema,
  ProjectTemplateInstantiateProjectRequestSchema,
  ProjectTemplateResponseSchema,
  ProjectUpdateRequestSchema,
  RateOrPlaceholderCompactSchema,
  RateRequestSchema,
  RateResponseSchema,
  RateUpdateRequestSchema,
  RbacRoleCompactSchema,
  RbacRoleRequestSchema,
  RbacRoleResponseSchema,
  RbacRoleUpdateRequestSchema,
  ReactionCompactSchema,
  RecordItemCompactSchema,
  RecordItemRequestSchema,
  RecordItemResponseSchema,
  RecordItemUpdateRequestSchema,
  RemoveCustomFieldSettingRequestSchema,
  RemoveFollowersRequestSchema,
  RemoveMembersRequestSchema,
  ResourceExportRequestSchema,
  ResourceExportResponseSchema,
  RuleTriggerRequestSchema,
  RuleTriggerResponseSchema,
  SectionCompactSchema,
  SectionRequestSchema,
  SectionResponseSchema,
  SectionTaskInsertRequestSchema,
  StatusUpdateCompactSchema,
  StatusUpdateRequestSchema,
  StatusUpdateResponseSchema,
  StoryBaseSchema,
  StoryCompactSchema,
  StoryResponseSchema,
  TableCompactSchema,
  TableRequestSchema,
  TableResponseSchema,
  TableUpdateRequestSchema,
  TagBaseSchema,
  TagCompactSchema,
  TagCreateRequestSchema,
  TagCreateTagForWorkspaceRequestSchema,
  TagResponseSchema,
  TaskAddFollowersRequestSchema,
  TaskAddProjectRequestSchema,
  TaskAddTagRequestSchema,
  TaskCompactSchema,
  TaskCountResponseSchema,
  TaskCreateRequestSchema,
  TaskDuplicateRequestSchema,
  TaskRemoveFollowersRequestSchema,
  TaskRemoveProjectRequestSchema,
  TaskRemoveTagRequestSchema,
  TaskResponseSchema,
  TaskSetParentRequestSchema,
  TaskStoryCreateRequestSchema,
  TaskTemplateCompactSchema,
  TaskTemplateInstantiateTaskRequestSchema,
  TaskTemplateResponseSchema,
  TaskUpdateRequestSchema,
  TeamAddUserRequestSchema,
  TeamCompactSchema,
  TeamMembershipCompactSchema,
  TeamRemoveUserRequestSchema,
  TeamRequestSchema,
  TeamResponseSchema,
  TimePeriodBaseSchema,
  TimePeriodCompactSchema,
  TimeTrackingCategoryCompactSchema,
  TimeTrackingCategoryCreateRequestSchema,
  TimeTrackingCategoryResponseSchema,
  TimeTrackingCategoryUpdateRequestSchema,
  TimeTrackingEntryBaseSchema,
  TimeTrackingEntryCompactSchema,
  TimesheetApprovalStatusCompactSchema,
  TimesheetApprovalStatusResponseSchema,
  UpdateTimeTrackingEntryRequestSchema,
  UpdateTimesheetApprovalStatusRequestSchema,
  UserBaseResponseSchema,
  UserCompactSchema,
  UserResponseSchema,
  UserTaskListCompactSchema,
  UserUpdateRequestSchema,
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
  getAccessRequests: oc
    .route({
      method: 'GET',
      path: '/access_requests',
      tags: ['Access requests'],
      summary: 'Get access requests',
      description:
        'Returns the pending access requests for a target object or a target object filtered by user.',
      successDescription: 'Successfully retrieved access requests.',
    })
    .input(
      z.object({
        target: z.string(),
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
              z.array(
                z.enum(['approval_status', 'message', 'requester', 'requester.name', 'target']),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(AccessRequestResponseSchema).exactOptional() })),
  postAccessRequests: oc
    .route({
      method: 'POST',
      path: '/access_requests',
      tags: ['Access requests'],
      summary: 'Create an access request',
      description:
        'Submits a new access request for a private object. Currently supports projects and portfolios.',
      successStatus: 201,
      successDescription: 'Successfully created a new access request.',
    })
    .input(z.object({ data: AccessRequestCreateRequestSchema.exactOptional() }))
    .output(z.object({ data: AccessRequestResponseSchema.exactOptional() })),
  postAccessRequestsAccessRequestGidApprove: oc
    .route({
      method: 'POST',
      path: '/access_requests/{access_request_gid}/approve',
      tags: ['Access requests'],
      summary: 'Approve an access request',
      description: 'Approves an access request for a target object.',
      successDescription: 'Successfully approved an access request.',
    })
    .input(z.object({ access_request_gid: z.string() }))
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  postAccessRequestsAccessRequestGidReject: oc
    .route({
      method: 'POST',
      path: '/access_requests/{access_request_gid}/reject',
      tags: ['Access requests'],
      summary: 'Reject an access request',
      description: 'Rejects an access request for a target object.',
      successDescription: 'Successfully rejected an access request.',
    })
    .input(z.object({ access_request_gid: z.string() }))
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  getWorkspacesWorkspaceGidAgents: oc
    .route({
      method: 'GET',
      path: '/workspaces/{workspace_gid}/agents',
      tags: ['Agents'],
      summary: 'Get a list of agents in a workspace',
      description:
        'Returns the compact records of agents (AI Teammates) configured. Use `opt_fields` to request additional fields in the workspace.',
      successDescription: "Successfully retrieved the requested workspace's agents.",
    })
    .input(
      z.object({
        workspace_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'behavior_guidance',
                  'description',
                  'name',
                  'offset',
                  'path',
                  'photo',
                  'photo.image_1024x1024',
                  'photo.image_128x128',
                  'photo.image_21x21',
                  'photo.image_27x27',
                  'photo.image_36x36',
                  'photo.image_60x60',
                  'resource_subtype',
                  'uri',
                  'workspace',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(AgentCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  getAgentsAgentGid: oc
    .route({
      method: 'GET',
      path: '/agents/{agent_gid}',
      tags: ['Agents'],
      summary: 'Get an agent',
      description: 'Returns the complete record for a single agent (AI Teammate).',
      successDescription: 'Successfully retrieved the requested agent.',
    })
    .input(
      z.object({
        agent_gid: z.string(),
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
              z.array(
                z.enum([
                  'behavior_guidance',
                  'description',
                  'name',
                  'photo',
                  'photo.image_1024x1024',
                  'photo.image_128x128',
                  'photo.image_21x21',
                  'photo.image_27x27',
                  'photo.image_36x36',
                  'photo.image_60x60',
                  'resource_subtype',
                  'workspace',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: AgentResponseSchema.exactOptional() })),
  getWorkspacesWorkspaceGidAiStudioRuns: oc
    .route({
      method: 'GET',
      path: '/workspaces/{workspace_gid}/ai_studio/runs',
      tags: ['AI Studio usage API'],
      summary: 'Get AI Studio credit utilization',
      description:
        'Returns one row per AI Studio run (rule execution) for the workspace, in ascending order (oldest first) so that incremental consumers can poll forward. Each row describes what ran, who it is attributed to, the model used, and the credits consumed.\n\nCredit data is available from January 8th, 2025 onward, and is queryable for the full history since then (there is no limit on how far back you can query). A `start_at` earlier than January 8th, 2025 is silently clamped; it is not an error.\n\nThe list is always [paginated](/docs/pagination). When more results exist, the response includes a `next_page` with an `offset` that can be used to retrieve the next set of rows. The row `gid` is stable and can be used to de-duplicate rows across incremental loads.\n\nThis endpoint is restricted to [service accounts](https://help.asana.com/s/article/service-accounts) in organizations licensed for AI Studio.',
      successDescription: 'Successfully retrieved AI Studio credit utilization rows.',
    })
    .input(
      z.object({
        workspace_gid: z.string(),
        start_at: z.iso.datetime({ offset: true }).exactOptional(),
        end_at: z.iso.datetime({ offset: true }).exactOptional(),
        division_gid: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(AiStudioRunResponseSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  getWorkspacesWorkspaceGidAiStudioSeats: oc
    .route({
      method: 'GET',
      path: '/workspaces/{workspace_gid}/ai_studio/seats',
      tags: ['AI Studio usage API'],
      summary: 'Get AI Studio seats',
      description:
        'Returns a current snapshot of AI Studio seat allocations for the workspace — who has access, at what license tier, and the state of each seat. This is a point-in-time snapshot; customers build their own history tables on top of periodic pulls.\n\nThe list is always [paginated](/docs/pagination). When more results exist, the response includes a `next_page` with an `offset` that can be used to retrieve the next set of rows.\n\nThis endpoint is restricted to [service accounts](https://help.asana.com/s/article/service-accounts) in organizations licensed for AI Studio.',
      successDescription: 'Successfully retrieved AI Studio seats.',
    })
    .input(
      z.object({
        workspace_gid: z.string(),
        state: z.enum(['active', 'revoked']).exactOptional(),
        division_gid: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(AiStudioSeatResponseSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  getAllocationsAllocationGid: oc
    .route({
      method: 'GET',
      path: '/allocations/{allocation_gid}',
      tags: ['Allocations'],
      summary: 'Get an allocation',
      description: 'Returns the complete allocation record for a single allocation.',
      successDescription: 'Successfully retrieved the record for a single allocation.',
    })
    .input(
      z.object({
        allocation_gid: z.string(),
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
              z.array(
                z.enum([
                  'assignee',
                  'assignee.name',
                  'created_by',
                  'created_by.name',
                  'effort',
                  'effort.type',
                  'effort.value',
                  'end_date',
                  'parent',
                  'parent.name',
                  'parent.resource_subtype',
                  'resource_subtype',
                  'start_date',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: AllocationResponseSchema.exactOptional() })),
  putAllocationsAllocationGid: oc
    .route({
      method: 'PUT',
      path: '/allocations/{allocation_gid}',
      tags: ['Allocations'],
      summary: 'Update an allocation',
      description:
        'An existing allocation can be updated by making a PUT request on the URL for\nthat allocation. Only the fields provided in the `data` block will be updated;\nany unspecified fields will remain unchanged.\n\nReturns the complete updated allocation record.',
      successDescription: 'Successfully updated the allocation.',
    })
    .input(
      z.object({
        allocation_gid: z.string(),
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
              z.array(
                z.enum([
                  'assignee',
                  'assignee.name',
                  'created_by',
                  'created_by.name',
                  'effort',
                  'effort.type',
                  'effort.value',
                  'end_date',
                  'parent',
                  'parent.name',
                  'parent.resource_subtype',
                  'resource_subtype',
                  'start_date',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: AllocationRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: AllocationResponseSchema.exactOptional() })),
  deleteAllocationsAllocationGid: oc
    .route({
      method: 'DELETE',
      path: '/allocations/{allocation_gid}',
      tags: ['Allocations'],
      summary: 'Delete an allocation',
      description:
        'A specific, existing allocation can be deleted by making a DELETE request on the URL for that allocation.\n\nReturns an empty data record.',
      successDescription: 'Successfully deleted the specified allocation.',
    })
    .input(
      z.object({
        allocation_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  getAllocations: oc
    .route({
      method: 'GET',
      path: '/allocations',
      tags: ['Allocations'],
      summary: 'Get multiple allocations',
      description:
        'Returns a list of allocations filtered to a specific project, user or placeholder.',
      successDescription: 'Successfully retrieved the requested allocations.',
    })
    .input(
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        parent: z.string().exactOptional(),
        assignee: z.string().exactOptional(),
        workspace: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'assignee',
                  'assignee.name',
                  'created_by',
                  'created_by.name',
                  'effort',
                  'effort.type',
                  'effort.value',
                  'end_date',
                  'offset',
                  'parent',
                  'parent.name',
                  'parent.resource_subtype',
                  'path',
                  'resource_subtype',
                  'start_date',
                  'uri',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(AllocationResponseSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  postAllocations: oc
    .route({
      method: 'POST',
      path: '/allocations',
      tags: ['Allocations'],
      summary: 'Create an allocation',
      description:
        'Creates a new allocation.\n\nReturns the full record of the newly created allocation.',
      successStatus: 201,
      successDescription: 'Successfully created a new allocation.',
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
              z.array(
                z.enum([
                  'assignee',
                  'assignee.name',
                  'created_by',
                  'created_by.name',
                  'effort',
                  'effort.type',
                  'effort.value',
                  'end_date',
                  'parent',
                  'parent.name',
                  'parent.resource_subtype',
                  'resource_subtype',
                  'start_date',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: z
          .intersection(
            AllocationRequestSchema,
            z
              .looseObject({})
              .refine((val) =>
                ['assignee', 'end_date', 'parent', 'start_date'].every((key) => key in val),
              ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: AllocationResponseSchema.exactOptional() })),
  getAttachmentsAttachmentGid: oc
    .route({
      method: 'GET',
      path: '/attachments/{attachment_gid}',
      tags: ['Attachments'],
      summary: 'Get an attachment',
      description:
        '<b>Required scope: </b><code>attachments:read</code>\n\nGet the full record for a single attachment.',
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
              z.array(
                z.enum([
                  'connected_to_app',
                  'created_at',
                  'download_url',
                  'host',
                  'name',
                  'parent',
                  'parent.created_by',
                  'parent.name',
                  'parent.resource_subtype',
                  'permanent_url',
                  'resource_subtype',
                  'size',
                  'view_url',
                ]),
              ),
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
      description:
        '<b>Required scope: </b><code>attachments:delete</code>\n\nDeletes a specific, existing attachment.\n\nReturns an empty data record.',
      successDescription: 'Successfully deleted the specified attachment.',
    })
    .input(
      z.object({
        attachment_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  getAttachments: oc
    .route({
      method: 'GET',
      path: '/attachments',
      tags: ['Attachments'],
      summary: 'Get attachments from an object',
      description:
        '<b>Required scope: </b><code>attachments:read</code>\n\nReturns the compact records for all attachments on the object.\nThere are three possible `parent` values for this request: `project`, `project_brief`, and `task`. For a project, an attachment refers to a file uploaded to the "Key resources" section in the project Overview. For a project brief, an attachment refers to inline files in the project brief itself. For a task, an attachment refers to a file directly associated to that task.\n\nNote that within the Asana app, inline images in the task description do not appear in the index of image thumbnails nor as stories in the task. However, requests made to `GET /attachments` for a task will return all of the images in the task, including inline images.',
      successDescription: "Successfully retrieved the specified object's attachments.",
    })
    .input(
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        parent: z.string(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'connected_to_app',
                  'created_at',
                  'download_url',
                  'host',
                  'name',
                  'offset',
                  'parent',
                  'parent.created_by',
                  'parent.name',
                  'parent.resource_subtype',
                  'path',
                  'permanent_url',
                  'resource_subtype',
                  'size',
                  'uri',
                  'view_url',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(AttachmentCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  postAttachments: oc
    .route({
      method: 'POST',
      path: '/attachments',
      tags: ['Attachments'],
      summary: 'Upload an attachment',
      description:
        '<b>Required scope: </b><code>attachments:write</code>\n\nUpload an attachment.\n\nThis method uploads an attachment on an object and returns the compact\nrecord for the created attachment object. This is possible by either:\n\n- Providing the URL of the external resource being attached, or\n- Downloading the file content first and then uploading it as any other attachment. Note that it is not possible to attach\nfiles from third party services such as Dropbox, Box, Vimeo & Google Drive via the API\n\nThe 100MB size limit on attachments in Asana is enforced on this endpoint.\n\nThis endpoint expects a multipart/form-data encoded request containing the full contents of the file to be uploaded.\n\nRequests made should follow the HTTP/1.1 specification that line\nterminators are of the form `CRLF` or `\\r\\n` outlined\n[here](http://www.w3.org/Protocols/HTTP/1.1/draft-ietf-http-v11-spec-01#Basic-Rules) in order for the server to reliably and properly handle the request.\n\nFor file names that contain non-ASCII characters, the file name should be URL-encoded. For example, a file named `résumé.pdf` should be encoded as\n`r%C3%A9sum%C3%A9.pdf` and the `filename` parameter in the `Content-Disposition` header should be set to the encoded file name.\n\nBelow is an example of a cURL request with the `Content-Disposition` header:\n\n```\nexport ASANA_PAT="<YOUR_ASANA_PERSONAL_ACCESS_TOKEN>"\nexport PARENT_ID="<PARENT_GID>"\nexport ENCODED_NAME="r%C3%A9sum%C3%A9.pdf"\ncurl --location \'https://app.asana.com/api/1.0/attachments\' \\\n  --header \'Content-Type: multipart/form-data\' \\\n  --header \'Accept: application/json\' \\\n  --header "Authorization: Bearer $ASANA_PAT" \\\n  --form "parent=$PARENT_ID" \\\n  --form "file=@/Users/exampleUser/Downloads/résumé.pdf;headers=\\"Content-Disposition: form-data; name="file"; filename="$ENCODED_NAME.pdf"; filename*=UTF-8\'\'$ENCODED_NAME.pdf\\""\n```',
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
              z.array(
                z.enum([
                  'connected_to_app',
                  'created_at',
                  'download_url',
                  'host',
                  'name',
                  'parent',
                  'parent.created_by',
                  'parent.name',
                  'parent.resource_subtype',
                  'permanent_url',
                  'resource_subtype',
                  'size',
                  'view_url',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: AttachmentResponseSchema.exactOptional() })),
  getWorkspacesWorkspaceGidAuditLogEvents: oc
    .route({
      method: 'GET',
      path: '/workspaces/{workspace_gid}/audit_log_events',
      tags: ['Audit log API'],
      summary: 'Get audit log events',
      description:
        'Retrieve the audit log events that have been captured in your domain.\n\nThis endpoint will return a list of [AuditLogEvent](/reference/audit-log-api) objects, sorted by creation time in ascending order. Note that the Audit Log API captures events from October 8th, 2021 and later. Queries for events before this date will not return results.\n\nThere are a number of query parameters (below) that can be used to filter the set of [AuditLogEvent](/reference/audit-log-api) objects that are returned in the response. Any combination of query parameters is valid. When no filters are provided, all of the events that have been captured in your domain will match.\n\nThe list of events will always be [paginated](/docs/pagination). The default limit is 1000 events. The next set of events can be retrieved using the `offset` from the previous response. If there are no events that match the provided filters in your domain, the endpoint will return `null` for the `next_page` field. Querying again with the same filters may return new events if they were captured after the last request. Once a response includes a `next_page` with an `offset`, subsequent requests can be made with the latest `offset` to poll for new events that match the provided filters.\n\n*Note: If the filters you provided match events in your domain and `next_page` is present in the response, we will continue to send `next_page` on subsequent requests even when there are no more events that match the filters. This was put in place so that you can implement an audit log stream that will return future events that match these filters. If you are not interested in future events that match the filters you have defined, you can rely on checking empty `data` response for the end of current events that match your filters.*\n\nWhen no `offset` is provided, the response will begin with the oldest events that match the provided filters. It is important to note that [AuditLogEvent](/reference/audit-log-api) objects will be permanently deleted from our systems after 90 days. If you wish to keep a permanent record of these events, we recommend using a SIEM tool to ingest and store these logs.',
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
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(AuditLogEventSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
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
              z.array(z.enum(['body', 'headers', 'status_code'])),
            ),
          )
          .exactOptional(),
        data: BatchRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(BatchResponseSchema).exactOptional() })),
  getBudgets: oc
    .route({
      method: 'GET',
      path: '/budgets',
      tags: ['Budgets'],
      summary: 'Get all budgets',
      description:
        'Gets all budgets for a given *parent*. This will at most return a list of size 1 for a given *parent*.',
      successDescription: 'Successfully retrieved the requested budgets.',
    })
    .input(
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        parent: z.string(),
      }),
    )
    .output(z.object({ data: z.array(BudgetResponseSchema).exactOptional() })),
  postBudgets: oc
    .route({
      method: 'POST',
      path: '/budgets',
      tags: ['Budgets'],
      summary: 'Create a budget',
      description: 'Creates a new budget.',
      successStatus: 201,
      successDescription: 'Successfully created a new budget.',
    })
    .input(
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        data: BudgetRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: BudgetResponseSchema.exactOptional() })),
  getBudgetsBudgetGid: oc
    .route({
      method: 'GET',
      path: '/budgets/{budget_gid}',
      tags: ['Budgets'],
      summary: 'Get a budget',
      description: 'Returns the complete budget record for a single budget.',
      successDescription: 'Successfully retrieved the requested budget.',
    })
    .input(
      z.object({
        budget_gid: z.string(),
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
              z.array(
                z.enum([
                  'actual',
                  'actual.billable_status_filter',
                  'actual.units',
                  'actual.value',
                  'budget_type',
                  'estimate',
                  'estimate.billable_status_filter',
                  'estimate.enabled',
                  'estimate.source',
                  'estimate.units',
                  'estimate.value',
                  'parent',
                  'parent.name',
                  'parent.resource_subtype',
                  'total',
                  'total.enabled',
                  'total.units',
                  'total.value',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: BudgetResponseSchema.exactOptional() })),
  putBudgetsBudgetGid: oc
    .route({
      method: 'PUT',
      path: '/budgets/{budget_gid}',
      tags: ['Budgets'],
      summary: 'Update a budget',
      description:
        'An existing budget can be updated by making a PUT request on the URL for\nthat budget. Only the fields provided in the `data` block will be updated;\nany unspecified fields will remain unchanged.',
      successDescription: 'Successfully updated the budget.',
    })
    .input(
      z.object({
        budget_gid: z.string(),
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
              z.array(
                z.enum([
                  'actual',
                  'actual.billable_status_filter',
                  'actual.units',
                  'actual.value',
                  'budget_type',
                  'estimate',
                  'estimate.billable_status_filter',
                  'estimate.enabled',
                  'estimate.source',
                  'estimate.units',
                  'estimate.value',
                  'parent',
                  'parent.name',
                  'parent.resource_subtype',
                  'total',
                  'total.enabled',
                  'total.units',
                  'total.value',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: BudgetRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: BudgetResponseSchema.exactOptional() })),
  deleteBudgetsBudgetGid: oc
    .route({
      method: 'DELETE',
      path: '/budgets/{budget_gid}',
      tags: ['Budgets'],
      summary: 'Delete a budget',
      description:
        'A specific, existing budget can be deleted by making a DELETE request on the URL for that budget.\n\nReturns an empty data record.',
      successDescription: 'Successfully deleted the specified budget.',
    })
    .input(
      z.object({
        budget_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  postCommandCodingAgentSessions: oc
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
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        data: CommandCodingAgentSessionCreateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: CommandCodingAgentSessionResponseSchema.exactOptional() })),
  getCommandCodingAgentSessionsSessionGid: oc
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
      z.object({
        session_gid: z.string(),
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
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CommandCodingAgentSessionResponseSchema.exactOptional() })),
  getCommandCodingAgents: oc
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
      z.object({
        workspace: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['name', 'offset', 'path', 'uri', 'workspace', 'workspace.name'])),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(CommandCodingAgentCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  postCommandLabels: oc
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
              z.array(z.enum(['color', 'name'])),
            ),
          )
          .exactOptional(),
        data: CommandLabelCreateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: CommandLabelCompactSchema.exactOptional() })),
  deleteCommandLabelsLabelGid: oc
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
      z.object({
        label_gid: z.string(),
        teamspace: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  getCommandReleases: oc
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
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        workspace: z.string(),
        teamspace: z.string().exactOptional(),
        name: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(CommandReleaseCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  postCommandReleases: oc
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
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        data: CommandReleaseCreateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: CommandReleaseResponseSchema.exactOptional() })),
  getCommandReleasesReleaseGid: oc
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
      z.object({
        release_gid: z.string(),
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
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CommandReleaseResponseSchema.exactOptional() })),
  putCommandReleasesReleaseGid: oc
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
      z.object({
        release_gid: z.string(),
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
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        data: CommandReleaseUpdateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: CommandReleaseResponseSchema.exactOptional() })),
  deleteCommandReleasesReleaseGid: oc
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
      z.object({
        release_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  getCommandReleasesReleaseGidTickets: oc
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
      z.object({
        release_gid: z.string(),
        completed_since: z.string().exactOptional(),
        modified_since: z.iso.datetime({ offset: true }).exactOptional(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(CommandTicketCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  postCommandReleasesReleaseGidTicketsAdd: oc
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
      z.object({
        release_gid: z.string(),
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
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        data: CommandReleaseTicketsRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: CommandReleaseResponseSchema.exactOptional() })),
  postCommandReleasesReleaseGidTicketsRemove: oc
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
      z.object({
        release_gid: z.string(),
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
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        data: CommandReleaseTicketsRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: CommandReleaseResponseSchema.exactOptional() })),
  postCommandReleasesReleaseGidTeamspacesAdd: oc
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
      z.object({
        release_gid: z.string(),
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
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        data: CommandReleaseTeamspacesRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: CommandReleaseResponseSchema.exactOptional() })),
  postCommandReleasesReleaseGidTeamspacesRemove: oc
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
      z.object({
        release_gid: z.string(),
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
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        data: CommandReleaseTeamspacesRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: CommandReleaseResponseSchema.exactOptional() })),
  getCommandTeamspaces: oc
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
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        workspace: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        is_archived: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(CommandTeamspaceCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  postCommandTeamspaces: oc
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
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        data: CommandTeamspaceCreateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: CommandTeamspaceResponseSchema.exactOptional() })),
  getCommandTeamspacesTeamspaceGid: oc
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
      z.object({
        teamspace_gid: z.string(),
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
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CommandTeamspaceResponseSchema.exactOptional() })),
  putCommandTeamspacesTeamspaceGid: oc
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
      z.object({
        teamspace_gid: z.string(),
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
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        data: CommandTeamspaceUpdateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: CommandTeamspaceResponseSchema.exactOptional() })),
  deleteCommandTeamspacesTeamspaceGid: oc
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
      z.object({
        teamspace_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  getCommandTeamspacesTeamspaceGidTickets: oc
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
      z.object({
        teamspace_gid: z.string(),
        completed_since: z.string().exactOptional(),
        modified_since: z.iso.datetime({ offset: true }).exactOptional(),
        type: z.enum(['feature', 'bug', 'chore']).exactOptional(),
        work_stage: z.string().exactOptional(),
        labels: z.string().exactOptional(),
        assignee: z.string().exactOptional(),
        releases: z.string().exactOptional(),
        is_completed: z.stringbool().exactOptional(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(CommandTicketCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  postCommandTickets: oc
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
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        data: CommandTicketCreateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: CommandTicketResponseSchema.exactOptional() })),
  getCommandTicketsTicketGid: oc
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
      z.object({
        ticket_gid: z.string(),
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
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CommandTicketResponseSchema.exactOptional() })),
  putCommandTicketsTicketGid: oc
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
      z.object({
        ticket_gid: z.string(),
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
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        data: CommandTicketUpdateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: CommandTicketResponseSchema.exactOptional() })),
  deleteCommandTicketsTicketGid: oc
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
      z.object({
        ticket_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  postCommandTicketsTicketGidLabelsAdd: oc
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
      z.object({
        ticket_gid: z.string(),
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
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        data: CommandTicketLabelsRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: CommandTicketResponseSchema.exactOptional() })),
  postCommandTicketsTicketGidLabelsRemove: oc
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
      z.object({
        ticket_gid: z.string(),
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
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        data: CommandTicketLabelsRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: CommandTicketResponseSchema.exactOptional() })),
  getCommandTodosTodoGid: oc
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
      z.object({
        todo_gid: z.string(),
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
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CommandTodoResponseSchema.exactOptional() })),
  putCommandTodosTodoGid: oc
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
      z.object({
        todo_gid: z.string(),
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
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        data: CommandTodoUpdateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: CommandTodoResponseSchema.exactOptional() })),
  deleteCommandTodosTodoGid: oc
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
      z.object({
        todo_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  postCommandTicketsTicketGidTodos: oc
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
      z.object({
        ticket_gid: z.string(),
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
              z.array(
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
              ),
            ),
          )
          .exactOptional(),
        data: CommandTodoCreateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: CommandTodoResponseSchema.exactOptional() })),
  getProjectsProjectGidCustomFieldSettings: oc
    .route({
      method: 'GET',
      path: '/projects/{project_gid}/custom_field_settings',
      tags: ['Custom field settings'],
      summary: "Get a project's custom fields",
      description:
        '<b>Required scope: </b><code>projects:read</code>\n\nReturns a list of all of the custom fields settings on a project, in compact form. Note that, as in all queries to collections which return compact representation, `opt_fields` can be used to include more data than is returned in the compact representation. See the [documentation for input/output options](https://developers.asana.com/docs/inputoutput-options) for more information.',
      successDescription: 'Successfully retrieved custom field settings objects for a project.',
    })
    .input(
      z.object({
        project_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'custom_field',
                  'custom_field.asana_created_field',
                  'custom_field.created_by',
                  'custom_field.created_by.name',
                  'custom_field.currency_code',
                  'custom_field.custom_label',
                  'custom_field.custom_label_position',
                  'custom_field.date_value',
                  'custom_field.date_value.date',
                  'custom_field.date_value.date_time',
                  'custom_field.default_access_level',
                  'custom_field.description',
                  'custom_field.display_value',
                  'custom_field.enabled',
                  'custom_field.enum_options',
                  'custom_field.enum_options.color',
                  'custom_field.enum_options.enabled',
                  'custom_field.enum_options.name',
                  'custom_field.enum_value',
                  'custom_field.enum_value.color',
                  'custom_field.enum_value.enabled',
                  'custom_field.enum_value.name',
                  'custom_field.format',
                  'custom_field.has_notifications_enabled',
                  'custom_field.html_text_value',
                  'custom_field.id_prefix',
                  'custom_field.input_restrictions',
                  'custom_field.is_formula_field',
                  'custom_field.is_global_to_workspace',
                  'custom_field.is_lookup_field',
                  'custom_field.is_value_read_only',
                  'custom_field.multi_enum_values',
                  'custom_field.multi_enum_values.color',
                  'custom_field.multi_enum_values.enabled',
                  'custom_field.multi_enum_values.name',
                  'custom_field.name',
                  'custom_field.number_value',
                  'custom_field.people_value',
                  'custom_field.people_value.name',
                  'custom_field.precision',
                  'custom_field.privacy_setting',
                  'custom_field.reference_value',
                  'custom_field.reference_value.name',
                  'custom_field.representation_type',
                  'custom_field.resource_subtype',
                  'custom_field.text_value',
                  'custom_field.type',
                  'is_important',
                  'offset',
                  'parent',
                  'parent.name',
                  'parent.resource_subtype',
                  'path',
                  'project',
                  'project.name',
                  'project.resource_subtype',
                  'uri',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(CustomFieldSettingResponseSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  getPortfoliosPortfolioGidCustomFieldSettings: oc
    .route({
      method: 'GET',
      path: '/portfolios/{portfolio_gid}/custom_field_settings',
      tags: ['Custom field settings'],
      summary: "Get a portfolio's custom fields",
      description:
        '<b>Required scope: </b><code>portfolios:read</code>\n\nReturns a list of all of the custom fields settings on a portfolio, in compact form.',
      successDescription: 'Successfully retrieved custom field settings objects for a portfolio.',
    })
    .input(
      z.object({
        portfolio_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'custom_field',
                  'custom_field.asana_created_field',
                  'custom_field.created_by',
                  'custom_field.created_by.name',
                  'custom_field.currency_code',
                  'custom_field.custom_label',
                  'custom_field.custom_label_position',
                  'custom_field.date_value',
                  'custom_field.date_value.date',
                  'custom_field.date_value.date_time',
                  'custom_field.default_access_level',
                  'custom_field.description',
                  'custom_field.display_value',
                  'custom_field.enabled',
                  'custom_field.enum_options',
                  'custom_field.enum_options.color',
                  'custom_field.enum_options.enabled',
                  'custom_field.enum_options.name',
                  'custom_field.enum_value',
                  'custom_field.enum_value.color',
                  'custom_field.enum_value.enabled',
                  'custom_field.enum_value.name',
                  'custom_field.format',
                  'custom_field.has_notifications_enabled',
                  'custom_field.html_text_value',
                  'custom_field.id_prefix',
                  'custom_field.input_restrictions',
                  'custom_field.is_formula_field',
                  'custom_field.is_global_to_workspace',
                  'custom_field.is_lookup_field',
                  'custom_field.is_value_read_only',
                  'custom_field.multi_enum_values',
                  'custom_field.multi_enum_values.color',
                  'custom_field.multi_enum_values.enabled',
                  'custom_field.multi_enum_values.name',
                  'custom_field.name',
                  'custom_field.number_value',
                  'custom_field.people_value',
                  'custom_field.people_value.name',
                  'custom_field.precision',
                  'custom_field.privacy_setting',
                  'custom_field.reference_value',
                  'custom_field.reference_value.name',
                  'custom_field.representation_type',
                  'custom_field.resource_subtype',
                  'custom_field.text_value',
                  'custom_field.type',
                  'is_important',
                  'offset',
                  'parent',
                  'parent.name',
                  'parent.resource_subtype',
                  'path',
                  'project',
                  'project.name',
                  'project.resource_subtype',
                  'uri',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(CustomFieldSettingResponseSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  getGoalsGoalGidCustomFieldSettings: oc
    .route({
      method: 'GET',
      path: '/goals/{goal_gid}/custom_field_settings',
      tags: ['Custom field settings'],
      summary: "Get a goal's custom fields",
      description:
        '<b>Required scope: </b><code>goals:read</code>\n\nReturns a list of all of the custom fields settings on a goal, in compact form. Note that, as in all queries to collections which return compact representation, `opt_fields` can be used to include more data than is returned in the compact representation. See the [documentation for input/output options](https://developers.asana.com/docs/inputoutput-options) for more information.',
      successDescription: 'Successfully retrieved custom field settings objects for a goal.',
    })
    .input(
      z.object({
        goal_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'custom_field',
                  'custom_field.asana_created_field',
                  'custom_field.created_by',
                  'custom_field.created_by.name',
                  'custom_field.currency_code',
                  'custom_field.custom_label',
                  'custom_field.custom_label_position',
                  'custom_field.date_value',
                  'custom_field.date_value.date',
                  'custom_field.date_value.date_time',
                  'custom_field.default_access_level',
                  'custom_field.description',
                  'custom_field.display_value',
                  'custom_field.enabled',
                  'custom_field.enum_options',
                  'custom_field.enum_options.color',
                  'custom_field.enum_options.enabled',
                  'custom_field.enum_options.name',
                  'custom_field.enum_value',
                  'custom_field.enum_value.color',
                  'custom_field.enum_value.enabled',
                  'custom_field.enum_value.name',
                  'custom_field.format',
                  'custom_field.has_notifications_enabled',
                  'custom_field.html_text_value',
                  'custom_field.id_prefix',
                  'custom_field.input_restrictions',
                  'custom_field.is_formula_field',
                  'custom_field.is_global_to_workspace',
                  'custom_field.is_lookup_field',
                  'custom_field.is_value_read_only',
                  'custom_field.multi_enum_values',
                  'custom_field.multi_enum_values.color',
                  'custom_field.multi_enum_values.enabled',
                  'custom_field.multi_enum_values.name',
                  'custom_field.name',
                  'custom_field.number_value',
                  'custom_field.people_value',
                  'custom_field.people_value.name',
                  'custom_field.precision',
                  'custom_field.privacy_setting',
                  'custom_field.reference_value',
                  'custom_field.reference_value.name',
                  'custom_field.representation_type',
                  'custom_field.resource_subtype',
                  'custom_field.text_value',
                  'custom_field.type',
                  'is_important',
                  'offset',
                  'parent',
                  'parent.name',
                  'parent.resource_subtype',
                  'path',
                  'project',
                  'project.name',
                  'project.resource_subtype',
                  'uri',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(CustomFieldSettingResponseSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  getTeamsTeamGidCustomFieldSettings: oc
    .route({
      method: 'GET',
      path: '/teams/{team_gid}/custom_field_settings',
      tags: ['Custom field settings'],
      summary: "Get a team's custom fields",
      description:
        '<b>Required scope: </b><code>teams:read</code>\n\nReturns a list of all of the custom fields settings on a team, in compact form. Note that, as in all queries to collections which return compact representation, `opt_fields` can be used to include more data than is returned in the compact representation. See the [documentation for input/output options](https://developers.asana.com/docs/inputoutput-options) for more information.',
      successDescription: 'Successfully retrieved custom field settings objects for a team.',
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
              z.array(
                z.enum([
                  'custom_field',
                  'custom_field.asana_created_field',
                  'custom_field.created_by',
                  'custom_field.created_by.name',
                  'custom_field.currency_code',
                  'custom_field.custom_label',
                  'custom_field.custom_label_position',
                  'custom_field.date_value',
                  'custom_field.date_value.date',
                  'custom_field.date_value.date_time',
                  'custom_field.default_access_level',
                  'custom_field.description',
                  'custom_field.display_value',
                  'custom_field.enabled',
                  'custom_field.enum_options',
                  'custom_field.enum_options.color',
                  'custom_field.enum_options.enabled',
                  'custom_field.enum_options.name',
                  'custom_field.enum_value',
                  'custom_field.enum_value.color',
                  'custom_field.enum_value.enabled',
                  'custom_field.enum_value.name',
                  'custom_field.format',
                  'custom_field.has_notifications_enabled',
                  'custom_field.html_text_value',
                  'custom_field.id_prefix',
                  'custom_field.input_restrictions',
                  'custom_field.is_formula_field',
                  'custom_field.is_global_to_workspace',
                  'custom_field.is_lookup_field',
                  'custom_field.is_value_read_only',
                  'custom_field.multi_enum_values',
                  'custom_field.multi_enum_values.color',
                  'custom_field.multi_enum_values.enabled',
                  'custom_field.multi_enum_values.name',
                  'custom_field.name',
                  'custom_field.number_value',
                  'custom_field.people_value',
                  'custom_field.people_value.name',
                  'custom_field.precision',
                  'custom_field.privacy_setting',
                  'custom_field.reference_value',
                  'custom_field.reference_value.name',
                  'custom_field.representation_type',
                  'custom_field.resource_subtype',
                  'custom_field.text_value',
                  'custom_field.type',
                  'is_important',
                  'parent',
                  'parent.name',
                  'parent.resource_subtype',
                  'project',
                  'project.name',
                  'project.resource_subtype',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(CustomFieldSettingResponseSchema).exactOptional() })),
  postCustomFields: oc
    .route({
      method: 'POST',
      path: '/custom_fields',
      tags: ['Custom fields'],
      summary: 'Create a custom field',
      description:
        '<b>Required scope: </b><code>custom_fields:write</code>\n\nCreates a new custom field in a workspace. Every custom field is required\nto be created in a specific workspace, and this workspace cannot be\nchanged once set.\n\nA custom field’s name must be unique within a workspace and not conflict\nwith names of existing task properties such as `Due Date` or `Assignee`.\nA custom field’s type must be one of `text`, `enum`, `multi_enum`, `number`,\n`date`, or `people`.\n\nReturns the full record of the newly created custom field.',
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
              z.array(
                z.enum([
                  'asana_created_field',
                  'created_by',
                  'created_by.name',
                  'currency_code',
                  'custom_label',
                  'custom_label_position',
                  'date_value',
                  'date_value.date',
                  'date_value.date_time',
                  'default_access_level',
                  'description',
                  'display_value',
                  'enabled',
                  'enum_options',
                  'enum_options.color',
                  'enum_options.enabled',
                  'enum_options.name',
                  'enum_value',
                  'enum_value.color',
                  'enum_value.enabled',
                  'enum_value.name',
                  'format',
                  'has_notifications_enabled',
                  'html_text_value',
                  'id_prefix',
                  'input_restrictions',
                  'is_formula_field',
                  'is_global_to_workspace',
                  'is_lookup_field',
                  'is_value_read_only',
                  'multi_enum_values',
                  'multi_enum_values.color',
                  'multi_enum_values.enabled',
                  'multi_enum_values.name',
                  'name',
                  'number_value',
                  'people_value',
                  'people_value.name',
                  'precision',
                  'privacy_setting',
                  'reference_value',
                  'reference_value.name',
                  'representation_type',
                  'resource_subtype',
                  'text_value',
                  'type',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: CustomFieldCreateRequestSchema.exactOptional(),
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
        '<b>Required scope: </b><code>custom_fields:read</code>\n\nGet the complete definition of a custom field’s metadata.\n\nSince custom fields can be defined for one of a number of types, and\nthese types have different data and behaviors, there are fields that are\nrelevant to a particular type. For instance, as noted above, enum_options\nis only relevant for the enum type and defines the set of choices that\nthe enum could represent. The examples below show some of these\ntype-specific custom field definitions.',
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
              z.array(
                z.enum([
                  'asana_created_field',
                  'created_by',
                  'created_by.name',
                  'currency_code',
                  'custom_label',
                  'custom_label_position',
                  'date_value',
                  'date_value.date',
                  'date_value.date_time',
                  'default_access_level',
                  'description',
                  'display_value',
                  'enabled',
                  'enum_options',
                  'enum_options.color',
                  'enum_options.enabled',
                  'enum_options.name',
                  'enum_value',
                  'enum_value.color',
                  'enum_value.enabled',
                  'enum_value.name',
                  'format',
                  'has_notifications_enabled',
                  'html_text_value',
                  'id_prefix',
                  'input_restrictions',
                  'is_formula_field',
                  'is_global_to_workspace',
                  'is_lookup_field',
                  'is_value_read_only',
                  'multi_enum_values',
                  'multi_enum_values.color',
                  'multi_enum_values.enabled',
                  'multi_enum_values.name',
                  'name',
                  'number_value',
                  'people_value',
                  'people_value.name',
                  'precision',
                  'privacy_setting',
                  'reference_value',
                  'reference_value.name',
                  'representation_type',
                  'resource_subtype',
                  'text_value',
                  'type',
                ]),
              ),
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
        '<b>Required scope: </b><code>custom_fields:write</code>\n\nA specific, existing custom field can be updated by making a PUT request on the URL for that custom field. Only the fields provided in the `data` block will be updated; any unspecified fields will remain unchanged\nWhen using this method, it is best to specify only those fields you wish to change, or else you may overwrite changes made by another user since you last retrieved the custom field.\nA custom field’s `type` cannot be updated.\nAn enum custom field’s `enum_options` cannot be updated with this endpoint. Instead see “Work With Enum Options” for information on how to update `enum_options`.\nLocked custom fields can only be updated by the user who locked the field.\nReturns the complete updated custom field record.',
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
              z.array(
                z.enum([
                  'asana_created_field',
                  'created_by',
                  'created_by.name',
                  'currency_code',
                  'custom_label',
                  'custom_label_position',
                  'date_value',
                  'date_value.date',
                  'date_value.date_time',
                  'default_access_level',
                  'description',
                  'display_value',
                  'enabled',
                  'enum_options',
                  'enum_options.color',
                  'enum_options.enabled',
                  'enum_options.name',
                  'enum_value',
                  'enum_value.color',
                  'enum_value.enabled',
                  'enum_value.name',
                  'format',
                  'has_notifications_enabled',
                  'html_text_value',
                  'id_prefix',
                  'input_restrictions',
                  'is_formula_field',
                  'is_global_to_workspace',
                  'is_lookup_field',
                  'is_value_read_only',
                  'multi_enum_values',
                  'multi_enum_values.color',
                  'multi_enum_values.enabled',
                  'multi_enum_values.name',
                  'name',
                  'number_value',
                  'people_value',
                  'people_value.name',
                  'precision',
                  'privacy_setting',
                  'reference_value',
                  'reference_value.name',
                  'representation_type',
                  'resource_subtype',
                  'text_value',
                  'type',
                ]),
              ),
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
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  getWorkspacesWorkspaceGidCustomFields: oc
    .route({
      method: 'GET',
      path: '/workspaces/{workspace_gid}/custom_fields',
      tags: ['Custom fields'],
      summary: "Get a workspace's custom fields",
      description:
        '<b>Required scope: </b><code>custom_fields:read</code>\n\nReturns a list of the compact representation of all of the custom fields in a workspace.',
      successDescription: 'Successfully retrieved all custom fields for the given workspace.',
    })
    .input(
      z.object({
        workspace_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'asana_created_field',
                  'created_by',
                  'created_by.name',
                  'currency_code',
                  'custom_label',
                  'custom_label_position',
                  'date_value',
                  'date_value.date',
                  'date_value.date_time',
                  'default_access_level',
                  'description',
                  'display_value',
                  'enabled',
                  'enum_options',
                  'enum_options.color',
                  'enum_options.enabled',
                  'enum_options.name',
                  'enum_value',
                  'enum_value.color',
                  'enum_value.enabled',
                  'enum_value.name',
                  'format',
                  'has_notifications_enabled',
                  'html_text_value',
                  'id_prefix',
                  'input_restrictions',
                  'is_formula_field',
                  'is_global_to_workspace',
                  'is_lookup_field',
                  'is_value_read_only',
                  'multi_enum_values',
                  'multi_enum_values.color',
                  'multi_enum_values.enabled',
                  'multi_enum_values.name',
                  'name',
                  'number_value',
                  'offset',
                  'path',
                  'people_value',
                  'people_value.name',
                  'precision',
                  'privacy_setting',
                  'reference_value',
                  'reference_value.name',
                  'representation_type',
                  'resource_subtype',
                  'text_value',
                  'type',
                  'uri',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(CustomFieldResponseSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  postCustomFieldsCustomFieldGidEnumOptions: oc
    .route({
      method: 'POST',
      path: '/custom_fields/{custom_field_gid}/enum_options',
      tags: ['Custom fields'],
      summary: 'Create an enum option',
      description:
        '<b>Required scope: </b><code>custom_fields:write</code>\n\nCreates an enum option and adds it to this custom field’s list of enum options. A custom field can have at most 500 enum options (including disabled options). By default new enum options are inserted at the end of a custom field’s list.\nLocked custom fields can only have enum options added by the user who locked the field.\nReturns the full record of the newly created enum option.',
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
              z.array(z.enum(['color', 'enabled', 'name'])),
            ),
          )
          .exactOptional(),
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
        '<b>Required scope: </b><code>custom_fields:write</code>\n\nMoves a particular enum option to be either before or after another specified enum option in the custom field.\nLocked custom fields can only be reordered by the user who locked the field.',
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
              z.array(z.enum(['color', 'enabled', 'name'])),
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
        '<b>Required scope: </b><code>custom_fields:write</code>\n\nUpdates an existing enum option. Enum custom fields require at least one enabled enum option.\nLocked custom fields can only be updated by the user who locked the field.\nReturns the full record of the updated enum option.',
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
              z.array(z.enum(['color', 'enabled', 'name'])),
            ),
          )
          .exactOptional(),
        data: EnumOptionSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: EnumOptionSchema.exactOptional() })),
  getCustomTypes: oc
    .route({
      method: 'GET',
      path: '/custom_types',
      tags: ['Custom types'],
      summary: 'Get all custom types associated with an object',
      description:
        '<b>Required scope: </b><code>custom_types:read</code>\n\nReturns a list of all of the custom types associated with an object. Exactly one of `project` or `workspace` must be provided as a query parameter. When `workspace` is provided, all custom types in the workspace are listed, including types created by Asana products. Note that, as in all queries to collections which return compact representation, `opt_fields` can be used to include more data than is returned in the compact representation. See the [documentation for input/output options](https://developers.asana.com/docs/inputoutput-options) for more information.',
      successDescription: 'Successfully retrieved custom types',
    })
    .input(
      z.object({
        project: z.string().exactOptional(),
        workspace: z.string().exactOptional(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'asana_created_type_identifier',
                  'name',
                  'offset',
                  'path',
                  'status_options',
                  'status_options.color',
                  'status_options.completion_state',
                  'status_options.enabled',
                  'status_options.name',
                  'uri',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(CustomTypeResponseSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  getCustomTypesCustomTypeGid: oc
    .route({
      method: 'GET',
      path: '/custom_types/{custom_type_gid}',
      tags: ['Custom types'],
      summary: 'Get a custom type',
      description:
        '<b>Required scope: </b><code>custom_types:read</code>\n\nReturns the complete custom type record for a single custom type.',
      successDescription: 'Successfully retrieved the requested custom type.',
    })
    .input(
      z.object({
        custom_type_gid: z.string(),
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
              z.array(
                z.enum([
                  'asana_created_type_identifier',
                  'name',
                  'status_options',
                  'status_options.color',
                  'status_options.completion_state',
                  'status_options.enabled',
                  'status_options.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CustomTypeResponseSchema.exactOptional() })),
  getEvents: oc
    .route({
      method: 'GET',
      path: '/events',
      tags: ['Events'],
      summary: 'Get events on a resource',
      description:
        'Returns the full record for all events that have occurred since the sync\ntoken was created.\n\nA `GET` request to the endpoint `/[path_to_resource]/events` can be made in\nlieu of including the resource ID in the data for the request.\n\nAsana limits a single sync token to 100 events. If more than 100 events exist\nfor a given resource, `has_more: true` will be returned in the response, indicating\nthat there are more events to pull.\n\n*Note: The resource returned will be the resource that triggered the\nevent. This may be different from the one that the events were requested\nfor. For example, a subscription to a project will contain events for\ntasks contained within the project.*',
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
              z.array(
                z.enum([
                  'action',
                  'change',
                  'change.action',
                  'change.added_value',
                  'change.field',
                  'change.new_value',
                  'change.removed_value',
                  'created_at',
                  'parent',
                  'parent.name',
                  'resource',
                  'resource.name',
                  'type',
                  'user',
                  'user.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(EventResponseSchema).exactOptional(),
          sync: z
            .string()
            .meta({
              description: 'A sync token to be used with the next call to the /events endpoint.',
              examples: ['de4774f6915eae04714ca93bb2f5ee81'],
            })
            .exactOptional(),
          has_more: z
            .boolean()
            .meta({
              description: 'Indicates whether there are more events to pull.',
              examples: [true],
            })
            .exactOptional(),
        })
        .meta({
          description:
            'The full record for all events that have occurred since the sync token was created.',
        }),
    ),
  postExportsGraph: oc
    .route({
      method: 'POST',
      path: '/exports/graph',
      tags: ['Exports'],
      summary: 'Initiate a graph export',
      description:
        'Initiates a graph export job for a given parent object\n(goal, team, portfolio, or project). The export will be processed asynchronously.\nOnce initiated, use the [jobs](/reference/getjob) endpoint to monitor progress.\n\n**Export Caching:** When exporting more than 1,000 tasks, the results are cached for 4 hours. Any new export requests made within this 4-hour window will return the same cached results rather than generating a fresh export.',
      successStatus: 201,
      successDescription: 'Successfully created Graph export request.',
    })
    .input(z.object({ data: GraphExportRequestSchema.exactOptional() }))
    .output(z.object({ data: GraphExportResponseSchema.exactOptional() })),
  postExportsResource: oc
    .route({
      method: 'POST',
      path: '/exports/resource',
      tags: ['Exports'],
      summary: 'Initiate a resource export',
      description:
        'Initiates a bulk export of resources for a workspace. The export will be processed asynchronously. Once the export has been requested, its progress can be monitored using the [jobs](/reference/getjob) endpoint.\n\n## Supported resource types\nThis endpoint currently supports exporting tasks, teams and messages within a workspace. Resources can be requested to be part of the export by providing the `export_request_parameters` parameter. The following resource types are supported:\n\n### Tasks:\nTasks are formatted for exports with some differences from their documented [schema](/reference/tasks):\n  - `attachments` are included by default and returns an array of associated attachments.\n  - Attachment objects do not include `download_url` or `view_url`. The `attachments` [endpoint](/reference/attachment) should be queried for up-to-date URLs.\n  - `stories` are included by default and returns an array of comments and other changes made to a task\n\n### Teams:\nTeams are formatted for exports with these differences from their documented [schema](/reference/teams):\n  - `members` are included by default and returns an array of Users that are members of the team\n  - Filtering is not supported for teams.\n\n### Messages:\nThe returned schema encompasses both default messages and status updates and is similar to the status update schema.\nThe available fields for messages are:\n  - `gid` - The globally unique identifier for the message.\n  - `resource_type` - The type of resource, which is always "message".\n  - `resource_subtype` - Optional. The subtype of the message, which can be "default" or "status_update".\n  - `status_type` - The type associated with the status update. This can be one of: “on_track”, “at_risk”, “off_track”, “on_hold”, “complete”, “achieved”, “partial”, “missed”, “dropped”\n  - `created_by` - The user who created the message.\n  - `created_at` - The time at which this resource was created and sent available to other users.\n  - `modified_at` - The time at which this resource was last modified.\n  - `title` - The title of the message.\n  - `text` - The text content of the message.\n  - `html_notes` - The text content of the message with formatting as HTML. Not included by default. Can be included by using “fields” in the initial request.\n  - `num_likes` - The number of users who have liked this message.\n  - `likes` - An array of users who have liked this message.\n  - `stories` - Optional. Array of stories applied to the message.\n  - `attachments` - Optional. Array of attachments added to the message.\n  - `followers` - Optional. Array of users currently following the message. Users that were sent the message are treated as followers.\n  - `parents` - Array of objects the message was sent to. Can be a Project, Portfolio, Team or Goal. Limited to a single object for status updates.\n\n\n## Export file\nThe final export file will be in JSON Lines format and compressed in a gzip container.\n\nObjects are formatted according to their corresponding API schema, or limited to the fields\nincluded in the `fields` parameter. Exports currently include undeleted objects.\n\nAn object in the export will be up to date anywhere between the exports `created_at` and `completed_at`. There is no guaranteed ordering of objects in the export.\n\nAccess to the export file expires 30 days after its completion.\n\n## Exporting specific fields\nBy default, each object in an export includes a predefined set of fields based on its schema. If a more limited set of fields\nor fields not included by default are required, the Export API allows for specifying which fields to include in the requested export.\n\nFields can be specified using the `fields` parameter. The fields parameter conforms to the fields\noptional parameter available for all Asana endpoints which is documented [here](https://developers.asana.com/docs/inputoutput-options).\n\nUtilizing the `fields` parameter is recommended if the full object is not required, especially when a large number of objects are being exported, to reduce the overall export time.\n\n## Filtering resources\nA disjunction of two or more filters can be achieved by providing multiple `export_request_parameters` for the same resource, each with different filters.\nHowever, this approach may result in duplicate resources being returned.\n\n## Rate Limits\nA workspace is currently limited to *one* in progress export request at a given time. The request will return with a 403 Forbidden status code if the limit is exceeded.',
      successStatus: 201,
      successDescription: 'Successfully created a Resource export request.',
    })
    .input(z.object({ data: ResourceExportRequestSchema.exactOptional() }))
    .output(z.object({ data: ResourceExportResponseSchema.exactOptional() })),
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
              z.array(
                z.enum([
                  'contribution_weight',
                  'resource_subtype',
                  'supported_goal',
                  'supported_goal.name',
                  'supported_goal.owner',
                  'supported_goal.owner.name',
                  'supporting_resource',
                  'supporting_resource.name',
                  'supporting_resource.resource_subtype',
                ]),
              ),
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
              z.array(
                z.enum([
                  'contribution_weight',
                  'resource_subtype',
                  'supported_goal',
                  'supported_goal.name',
                  'supported_goal.owner',
                  'supported_goal.owner.name',
                  'supporting_resource',
                  'supporting_resource.name',
                  'supporting_resource.resource_subtype',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: GoalRelationshipRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: GoalRelationshipResponseSchema.exactOptional() })),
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
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        supported_goal: z.string(),
        resource_subtype: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'contribution_weight',
                  'offset',
                  'path',
                  'resource_subtype',
                  'supported_goal',
                  'supported_goal.name',
                  'supported_goal.owner',
                  'supported_goal.owner.name',
                  'supporting_resource',
                  'supporting_resource.name',
                  'supporting_resource.resource_subtype',
                  'uri',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(GoalRelationshipCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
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
              z.array(
                z.enum([
                  'contribution_weight',
                  'resource_subtype',
                  'supported_goal',
                  'supported_goal.name',
                  'supported_goal.owner',
                  'supported_goal.owner.name',
                  'supporting_resource',
                  'supporting_resource.name',
                  'supporting_resource.resource_subtype',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: GoalAddSupportingRelationshipRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: GoalRelationshipResponseSchema.exactOptional() })),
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
        data: GoalRemoveSupportingRelationshipRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  getGoalsGoalGid: oc
    .route({
      method: 'GET',
      path: '/goals/{goal_gid}',
      tags: ['Goals'],
      summary: 'Get a goal',
      description:
        '<b>Required scope: </b><code>goals:read</code>\n\n<table>\n  <tr>\n    <th>Field</th>\n    <th>Required Scope</th>\n  </tr>\n  <tr>\n    <td><code>time_period</code></td>\n    <td><code>time_periods:read</code></td>\n  </tr>\n</table>\n\nReturns the complete goal record for a single goal.',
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
              z.array(
                z.enum([
                  'current_status_update',
                  'current_status_update.resource_subtype',
                  'current_status_update.title',
                  'custom_field_settings',
                  'custom_field_settings.custom_field',
                  'custom_field_settings.custom_field.asana_created_field',
                  'custom_field_settings.custom_field.created_by',
                  'custom_field_settings.custom_field.created_by.name',
                  'custom_field_settings.custom_field.currency_code',
                  'custom_field_settings.custom_field.custom_label',
                  'custom_field_settings.custom_field.custom_label_position',
                  'custom_field_settings.custom_field.date_value',
                  'custom_field_settings.custom_field.date_value.date',
                  'custom_field_settings.custom_field.date_value.date_time',
                  'custom_field_settings.custom_field.default_access_level',
                  'custom_field_settings.custom_field.description',
                  'custom_field_settings.custom_field.display_value',
                  'custom_field_settings.custom_field.enabled',
                  'custom_field_settings.custom_field.enum_options',
                  'custom_field_settings.custom_field.enum_options.color',
                  'custom_field_settings.custom_field.enum_options.enabled',
                  'custom_field_settings.custom_field.enum_options.name',
                  'custom_field_settings.custom_field.enum_value',
                  'custom_field_settings.custom_field.enum_value.color',
                  'custom_field_settings.custom_field.enum_value.enabled',
                  'custom_field_settings.custom_field.enum_value.name',
                  'custom_field_settings.custom_field.format',
                  'custom_field_settings.custom_field.has_notifications_enabled',
                  'custom_field_settings.custom_field.html_text_value',
                  'custom_field_settings.custom_field.id_prefix',
                  'custom_field_settings.custom_field.input_restrictions',
                  'custom_field_settings.custom_field.is_formula_field',
                  'custom_field_settings.custom_field.is_global_to_workspace',
                  'custom_field_settings.custom_field.is_lookup_field',
                  'custom_field_settings.custom_field.is_value_read_only',
                  'custom_field_settings.custom_field.multi_enum_values',
                  'custom_field_settings.custom_field.multi_enum_values.color',
                  'custom_field_settings.custom_field.multi_enum_values.enabled',
                  'custom_field_settings.custom_field.multi_enum_values.name',
                  'custom_field_settings.custom_field.name',
                  'custom_field_settings.custom_field.number_value',
                  'custom_field_settings.custom_field.people_value',
                  'custom_field_settings.custom_field.people_value.name',
                  'custom_field_settings.custom_field.precision',
                  'custom_field_settings.custom_field.privacy_setting',
                  'custom_field_settings.custom_field.reference_value',
                  'custom_field_settings.custom_field.reference_value.name',
                  'custom_field_settings.custom_field.representation_type',
                  'custom_field_settings.custom_field.resource_subtype',
                  'custom_field_settings.custom_field.text_value',
                  'custom_field_settings.custom_field.type',
                  'custom_field_settings.is_important',
                  'custom_field_settings.parent',
                  'custom_field_settings.parent.name',
                  'custom_field_settings.parent.resource_subtype',
                  'custom_field_settings.project',
                  'custom_field_settings.project.name',
                  'custom_field_settings.project.resource_subtype',
                  'custom_fields',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_lookup_field',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.representation_type',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'default_access_level',
                  'due_on',
                  'followers',
                  'followers.name',
                  'html_notes',
                  'is_workspace_level',
                  'liked',
                  'likes',
                  'likes.user',
                  'likes.user.name',
                  'metric',
                  'metric.can_manage',
                  'metric.currency_code',
                  'metric.current_display_value',
                  'metric.current_number_value',
                  'metric.initial_number_value',
                  'metric.is_custom_weight',
                  'metric.precision',
                  'metric.progress_source',
                  'metric.resource_subtype',
                  'metric.target_number_value',
                  'metric.unit',
                  'name',
                  'notes',
                  'num_likes',
                  'owner',
                  'owner.name',
                  'privacy_setting',
                  'start_on',
                  'status',
                  'team',
                  'team.name',
                  'time_period',
                  'time_period.display_name',
                  'time_period.end_on',
                  'time_period.period',
                  'time_period.start_on',
                  'workspace',
                  'workspace.name',
                ]),
              ),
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
              z.array(
                z.enum([
                  'current_status_update',
                  'current_status_update.resource_subtype',
                  'current_status_update.title',
                  'custom_field_settings',
                  'custom_field_settings.custom_field',
                  'custom_field_settings.custom_field.asana_created_field',
                  'custom_field_settings.custom_field.created_by',
                  'custom_field_settings.custom_field.created_by.name',
                  'custom_field_settings.custom_field.currency_code',
                  'custom_field_settings.custom_field.custom_label',
                  'custom_field_settings.custom_field.custom_label_position',
                  'custom_field_settings.custom_field.date_value',
                  'custom_field_settings.custom_field.date_value.date',
                  'custom_field_settings.custom_field.date_value.date_time',
                  'custom_field_settings.custom_field.default_access_level',
                  'custom_field_settings.custom_field.description',
                  'custom_field_settings.custom_field.display_value',
                  'custom_field_settings.custom_field.enabled',
                  'custom_field_settings.custom_field.enum_options',
                  'custom_field_settings.custom_field.enum_options.color',
                  'custom_field_settings.custom_field.enum_options.enabled',
                  'custom_field_settings.custom_field.enum_options.name',
                  'custom_field_settings.custom_field.enum_value',
                  'custom_field_settings.custom_field.enum_value.color',
                  'custom_field_settings.custom_field.enum_value.enabled',
                  'custom_field_settings.custom_field.enum_value.name',
                  'custom_field_settings.custom_field.format',
                  'custom_field_settings.custom_field.has_notifications_enabled',
                  'custom_field_settings.custom_field.html_text_value',
                  'custom_field_settings.custom_field.id_prefix',
                  'custom_field_settings.custom_field.input_restrictions',
                  'custom_field_settings.custom_field.is_formula_field',
                  'custom_field_settings.custom_field.is_global_to_workspace',
                  'custom_field_settings.custom_field.is_lookup_field',
                  'custom_field_settings.custom_field.is_value_read_only',
                  'custom_field_settings.custom_field.multi_enum_values',
                  'custom_field_settings.custom_field.multi_enum_values.color',
                  'custom_field_settings.custom_field.multi_enum_values.enabled',
                  'custom_field_settings.custom_field.multi_enum_values.name',
                  'custom_field_settings.custom_field.name',
                  'custom_field_settings.custom_field.number_value',
                  'custom_field_settings.custom_field.people_value',
                  'custom_field_settings.custom_field.people_value.name',
                  'custom_field_settings.custom_field.precision',
                  'custom_field_settings.custom_field.privacy_setting',
                  'custom_field_settings.custom_field.reference_value',
                  'custom_field_settings.custom_field.reference_value.name',
                  'custom_field_settings.custom_field.representation_type',
                  'custom_field_settings.custom_field.resource_subtype',
                  'custom_field_settings.custom_field.text_value',
                  'custom_field_settings.custom_field.type',
                  'custom_field_settings.is_important',
                  'custom_field_settings.parent',
                  'custom_field_settings.parent.name',
                  'custom_field_settings.parent.resource_subtype',
                  'custom_field_settings.project',
                  'custom_field_settings.project.name',
                  'custom_field_settings.project.resource_subtype',
                  'custom_fields',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_lookup_field',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.representation_type',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'default_access_level',
                  'due_on',
                  'followers',
                  'followers.name',
                  'html_notes',
                  'is_workspace_level',
                  'liked',
                  'likes',
                  'likes.user',
                  'likes.user.name',
                  'metric',
                  'metric.can_manage',
                  'metric.currency_code',
                  'metric.current_display_value',
                  'metric.current_number_value',
                  'metric.initial_number_value',
                  'metric.is_custom_weight',
                  'metric.precision',
                  'metric.progress_source',
                  'metric.resource_subtype',
                  'metric.target_number_value',
                  'metric.unit',
                  'name',
                  'notes',
                  'num_likes',
                  'owner',
                  'owner.name',
                  'privacy_setting',
                  'start_on',
                  'status',
                  'team',
                  'team.name',
                  'time_period',
                  'time_period.display_name',
                  'time_period.end_on',
                  'time_period.period',
                  'time_period.start_on',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: GoalUpdateRequestSchema.exactOptional(),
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
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  getGoals: oc
    .route({
      method: 'GET',
      path: '/goals',
      tags: ['Goals'],
      summary: 'Get goals',
      description:
        '<b>Required scope: </b><code>goals:read</code>\n\nReturns compact goal records.',
      successDescription: 'Successfully retrieved the requested goals.',
    })
    .input(
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        portfolio: z.string().exactOptional(),
        project: z.string().exactOptional(),
        task: z.string().exactOptional(),
        is_workspace_level: z.stringbool().exactOptional(),
        team: z.string().exactOptional(),
        workspace: z.string().exactOptional(),
        time_periods: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'current_status_update',
                  'current_status_update.resource_subtype',
                  'current_status_update.title',
                  'custom_field_settings',
                  'custom_field_settings.custom_field',
                  'custom_field_settings.custom_field.asana_created_field',
                  'custom_field_settings.custom_field.created_by',
                  'custom_field_settings.custom_field.created_by.name',
                  'custom_field_settings.custom_field.currency_code',
                  'custom_field_settings.custom_field.custom_label',
                  'custom_field_settings.custom_field.custom_label_position',
                  'custom_field_settings.custom_field.date_value',
                  'custom_field_settings.custom_field.date_value.date',
                  'custom_field_settings.custom_field.date_value.date_time',
                  'custom_field_settings.custom_field.default_access_level',
                  'custom_field_settings.custom_field.description',
                  'custom_field_settings.custom_field.display_value',
                  'custom_field_settings.custom_field.enabled',
                  'custom_field_settings.custom_field.enum_options',
                  'custom_field_settings.custom_field.enum_options.color',
                  'custom_field_settings.custom_field.enum_options.enabled',
                  'custom_field_settings.custom_field.enum_options.name',
                  'custom_field_settings.custom_field.enum_value',
                  'custom_field_settings.custom_field.enum_value.color',
                  'custom_field_settings.custom_field.enum_value.enabled',
                  'custom_field_settings.custom_field.enum_value.name',
                  'custom_field_settings.custom_field.format',
                  'custom_field_settings.custom_field.has_notifications_enabled',
                  'custom_field_settings.custom_field.html_text_value',
                  'custom_field_settings.custom_field.id_prefix',
                  'custom_field_settings.custom_field.input_restrictions',
                  'custom_field_settings.custom_field.is_formula_field',
                  'custom_field_settings.custom_field.is_global_to_workspace',
                  'custom_field_settings.custom_field.is_lookup_field',
                  'custom_field_settings.custom_field.is_value_read_only',
                  'custom_field_settings.custom_field.multi_enum_values',
                  'custom_field_settings.custom_field.multi_enum_values.color',
                  'custom_field_settings.custom_field.multi_enum_values.enabled',
                  'custom_field_settings.custom_field.multi_enum_values.name',
                  'custom_field_settings.custom_field.name',
                  'custom_field_settings.custom_field.number_value',
                  'custom_field_settings.custom_field.people_value',
                  'custom_field_settings.custom_field.people_value.name',
                  'custom_field_settings.custom_field.precision',
                  'custom_field_settings.custom_field.privacy_setting',
                  'custom_field_settings.custom_field.reference_value',
                  'custom_field_settings.custom_field.reference_value.name',
                  'custom_field_settings.custom_field.representation_type',
                  'custom_field_settings.custom_field.resource_subtype',
                  'custom_field_settings.custom_field.text_value',
                  'custom_field_settings.custom_field.type',
                  'custom_field_settings.is_important',
                  'custom_field_settings.parent',
                  'custom_field_settings.parent.name',
                  'custom_field_settings.parent.resource_subtype',
                  'custom_field_settings.project',
                  'custom_field_settings.project.name',
                  'custom_field_settings.project.resource_subtype',
                  'custom_fields',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_lookup_field',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.representation_type',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'default_access_level',
                  'due_on',
                  'followers',
                  'followers.name',
                  'html_notes',
                  'is_workspace_level',
                  'liked',
                  'likes',
                  'likes.user',
                  'likes.user.name',
                  'metric',
                  'metric.can_manage',
                  'metric.currency_code',
                  'metric.current_display_value',
                  'metric.current_number_value',
                  'metric.initial_number_value',
                  'metric.is_custom_weight',
                  'metric.precision',
                  'metric.progress_source',
                  'metric.resource_subtype',
                  'metric.target_number_value',
                  'metric.unit',
                  'name',
                  'notes',
                  'num_likes',
                  'offset',
                  'owner',
                  'owner.name',
                  'path',
                  'privacy_setting',
                  'start_on',
                  'status',
                  'team',
                  'team.name',
                  'time_period',
                  'time_period.display_name',
                  'time_period.end_on',
                  'time_period.period',
                  'time_period.start_on',
                  'uri',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(GoalCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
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
              z.array(
                z.enum([
                  'current_status_update',
                  'current_status_update.resource_subtype',
                  'current_status_update.title',
                  'custom_field_settings',
                  'custom_field_settings.custom_field',
                  'custom_field_settings.custom_field.asana_created_field',
                  'custom_field_settings.custom_field.created_by',
                  'custom_field_settings.custom_field.created_by.name',
                  'custom_field_settings.custom_field.currency_code',
                  'custom_field_settings.custom_field.custom_label',
                  'custom_field_settings.custom_field.custom_label_position',
                  'custom_field_settings.custom_field.date_value',
                  'custom_field_settings.custom_field.date_value.date',
                  'custom_field_settings.custom_field.date_value.date_time',
                  'custom_field_settings.custom_field.default_access_level',
                  'custom_field_settings.custom_field.description',
                  'custom_field_settings.custom_field.display_value',
                  'custom_field_settings.custom_field.enabled',
                  'custom_field_settings.custom_field.enum_options',
                  'custom_field_settings.custom_field.enum_options.color',
                  'custom_field_settings.custom_field.enum_options.enabled',
                  'custom_field_settings.custom_field.enum_options.name',
                  'custom_field_settings.custom_field.enum_value',
                  'custom_field_settings.custom_field.enum_value.color',
                  'custom_field_settings.custom_field.enum_value.enabled',
                  'custom_field_settings.custom_field.enum_value.name',
                  'custom_field_settings.custom_field.format',
                  'custom_field_settings.custom_field.has_notifications_enabled',
                  'custom_field_settings.custom_field.html_text_value',
                  'custom_field_settings.custom_field.id_prefix',
                  'custom_field_settings.custom_field.input_restrictions',
                  'custom_field_settings.custom_field.is_formula_field',
                  'custom_field_settings.custom_field.is_global_to_workspace',
                  'custom_field_settings.custom_field.is_lookup_field',
                  'custom_field_settings.custom_field.is_value_read_only',
                  'custom_field_settings.custom_field.multi_enum_values',
                  'custom_field_settings.custom_field.multi_enum_values.color',
                  'custom_field_settings.custom_field.multi_enum_values.enabled',
                  'custom_field_settings.custom_field.multi_enum_values.name',
                  'custom_field_settings.custom_field.name',
                  'custom_field_settings.custom_field.number_value',
                  'custom_field_settings.custom_field.people_value',
                  'custom_field_settings.custom_field.people_value.name',
                  'custom_field_settings.custom_field.precision',
                  'custom_field_settings.custom_field.privacy_setting',
                  'custom_field_settings.custom_field.reference_value',
                  'custom_field_settings.custom_field.reference_value.name',
                  'custom_field_settings.custom_field.representation_type',
                  'custom_field_settings.custom_field.resource_subtype',
                  'custom_field_settings.custom_field.text_value',
                  'custom_field_settings.custom_field.type',
                  'custom_field_settings.is_important',
                  'custom_field_settings.parent',
                  'custom_field_settings.parent.name',
                  'custom_field_settings.parent.resource_subtype',
                  'custom_field_settings.project',
                  'custom_field_settings.project.name',
                  'custom_field_settings.project.resource_subtype',
                  'custom_fields',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_lookup_field',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.representation_type',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'default_access_level',
                  'due_on',
                  'followers',
                  'followers.name',
                  'html_notes',
                  'is_workspace_level',
                  'liked',
                  'likes',
                  'likes.user',
                  'likes.user.name',
                  'metric',
                  'metric.can_manage',
                  'metric.currency_code',
                  'metric.current_display_value',
                  'metric.current_number_value',
                  'metric.initial_number_value',
                  'metric.is_custom_weight',
                  'metric.precision',
                  'metric.progress_source',
                  'metric.resource_subtype',
                  'metric.target_number_value',
                  'metric.unit',
                  'name',
                  'notes',
                  'num_likes',
                  'owner',
                  'owner.name',
                  'privacy_setting',
                  'start_on',
                  'status',
                  'team',
                  'team.name',
                  'time_period',
                  'time_period.display_name',
                  'time_period.end_on',
                  'time_period.period',
                  'time_period.start_on',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: GoalRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: GoalResponseSchema.exactOptional() })),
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
              z.array(
                z.enum([
                  'current_status_update',
                  'current_status_update.resource_subtype',
                  'current_status_update.title',
                  'custom_field_settings',
                  'custom_field_settings.custom_field',
                  'custom_field_settings.custom_field.asana_created_field',
                  'custom_field_settings.custom_field.created_by',
                  'custom_field_settings.custom_field.created_by.name',
                  'custom_field_settings.custom_field.currency_code',
                  'custom_field_settings.custom_field.custom_label',
                  'custom_field_settings.custom_field.custom_label_position',
                  'custom_field_settings.custom_field.date_value',
                  'custom_field_settings.custom_field.date_value.date',
                  'custom_field_settings.custom_field.date_value.date_time',
                  'custom_field_settings.custom_field.default_access_level',
                  'custom_field_settings.custom_field.description',
                  'custom_field_settings.custom_field.display_value',
                  'custom_field_settings.custom_field.enabled',
                  'custom_field_settings.custom_field.enum_options',
                  'custom_field_settings.custom_field.enum_options.color',
                  'custom_field_settings.custom_field.enum_options.enabled',
                  'custom_field_settings.custom_field.enum_options.name',
                  'custom_field_settings.custom_field.enum_value',
                  'custom_field_settings.custom_field.enum_value.color',
                  'custom_field_settings.custom_field.enum_value.enabled',
                  'custom_field_settings.custom_field.enum_value.name',
                  'custom_field_settings.custom_field.format',
                  'custom_field_settings.custom_field.has_notifications_enabled',
                  'custom_field_settings.custom_field.html_text_value',
                  'custom_field_settings.custom_field.id_prefix',
                  'custom_field_settings.custom_field.input_restrictions',
                  'custom_field_settings.custom_field.is_formula_field',
                  'custom_field_settings.custom_field.is_global_to_workspace',
                  'custom_field_settings.custom_field.is_lookup_field',
                  'custom_field_settings.custom_field.is_value_read_only',
                  'custom_field_settings.custom_field.multi_enum_values',
                  'custom_field_settings.custom_field.multi_enum_values.color',
                  'custom_field_settings.custom_field.multi_enum_values.enabled',
                  'custom_field_settings.custom_field.multi_enum_values.name',
                  'custom_field_settings.custom_field.name',
                  'custom_field_settings.custom_field.number_value',
                  'custom_field_settings.custom_field.people_value',
                  'custom_field_settings.custom_field.people_value.name',
                  'custom_field_settings.custom_field.precision',
                  'custom_field_settings.custom_field.privacy_setting',
                  'custom_field_settings.custom_field.reference_value',
                  'custom_field_settings.custom_field.reference_value.name',
                  'custom_field_settings.custom_field.representation_type',
                  'custom_field_settings.custom_field.resource_subtype',
                  'custom_field_settings.custom_field.text_value',
                  'custom_field_settings.custom_field.type',
                  'custom_field_settings.is_important',
                  'custom_field_settings.parent',
                  'custom_field_settings.parent.name',
                  'custom_field_settings.parent.resource_subtype',
                  'custom_field_settings.project',
                  'custom_field_settings.project.name',
                  'custom_field_settings.project.resource_subtype',
                  'custom_fields',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_lookup_field',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.representation_type',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'default_access_level',
                  'due_on',
                  'followers',
                  'followers.name',
                  'html_notes',
                  'is_workspace_level',
                  'liked',
                  'likes',
                  'likes.user',
                  'likes.user.name',
                  'metric',
                  'metric.can_manage',
                  'metric.currency_code',
                  'metric.current_display_value',
                  'metric.current_number_value',
                  'metric.initial_number_value',
                  'metric.is_custom_weight',
                  'metric.precision',
                  'metric.progress_source',
                  'metric.resource_subtype',
                  'metric.target_number_value',
                  'metric.unit',
                  'name',
                  'notes',
                  'num_likes',
                  'owner',
                  'owner.name',
                  'privacy_setting',
                  'start_on',
                  'status',
                  'team',
                  'team.name',
                  'time_period',
                  'time_period.display_name',
                  'time_period.end_on',
                  'time_period.period',
                  'time_period.start_on',
                  'workspace',
                  'workspace.name',
                ]),
              ),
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
              z.array(
                z.enum([
                  'current_status_update',
                  'current_status_update.resource_subtype',
                  'current_status_update.title',
                  'custom_field_settings',
                  'custom_field_settings.custom_field',
                  'custom_field_settings.custom_field.asana_created_field',
                  'custom_field_settings.custom_field.created_by',
                  'custom_field_settings.custom_field.created_by.name',
                  'custom_field_settings.custom_field.currency_code',
                  'custom_field_settings.custom_field.custom_label',
                  'custom_field_settings.custom_field.custom_label_position',
                  'custom_field_settings.custom_field.date_value',
                  'custom_field_settings.custom_field.date_value.date',
                  'custom_field_settings.custom_field.date_value.date_time',
                  'custom_field_settings.custom_field.default_access_level',
                  'custom_field_settings.custom_field.description',
                  'custom_field_settings.custom_field.display_value',
                  'custom_field_settings.custom_field.enabled',
                  'custom_field_settings.custom_field.enum_options',
                  'custom_field_settings.custom_field.enum_options.color',
                  'custom_field_settings.custom_field.enum_options.enabled',
                  'custom_field_settings.custom_field.enum_options.name',
                  'custom_field_settings.custom_field.enum_value',
                  'custom_field_settings.custom_field.enum_value.color',
                  'custom_field_settings.custom_field.enum_value.enabled',
                  'custom_field_settings.custom_field.enum_value.name',
                  'custom_field_settings.custom_field.format',
                  'custom_field_settings.custom_field.has_notifications_enabled',
                  'custom_field_settings.custom_field.html_text_value',
                  'custom_field_settings.custom_field.id_prefix',
                  'custom_field_settings.custom_field.input_restrictions',
                  'custom_field_settings.custom_field.is_formula_field',
                  'custom_field_settings.custom_field.is_global_to_workspace',
                  'custom_field_settings.custom_field.is_lookup_field',
                  'custom_field_settings.custom_field.is_value_read_only',
                  'custom_field_settings.custom_field.multi_enum_values',
                  'custom_field_settings.custom_field.multi_enum_values.color',
                  'custom_field_settings.custom_field.multi_enum_values.enabled',
                  'custom_field_settings.custom_field.multi_enum_values.name',
                  'custom_field_settings.custom_field.name',
                  'custom_field_settings.custom_field.number_value',
                  'custom_field_settings.custom_field.people_value',
                  'custom_field_settings.custom_field.people_value.name',
                  'custom_field_settings.custom_field.precision',
                  'custom_field_settings.custom_field.privacy_setting',
                  'custom_field_settings.custom_field.reference_value',
                  'custom_field_settings.custom_field.reference_value.name',
                  'custom_field_settings.custom_field.representation_type',
                  'custom_field_settings.custom_field.resource_subtype',
                  'custom_field_settings.custom_field.text_value',
                  'custom_field_settings.custom_field.type',
                  'custom_field_settings.is_important',
                  'custom_field_settings.parent',
                  'custom_field_settings.parent.name',
                  'custom_field_settings.parent.resource_subtype',
                  'custom_field_settings.project',
                  'custom_field_settings.project.name',
                  'custom_field_settings.project.resource_subtype',
                  'custom_fields',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_lookup_field',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.representation_type',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'default_access_level',
                  'due_on',
                  'followers',
                  'followers.name',
                  'html_notes',
                  'is_workspace_level',
                  'liked',
                  'likes',
                  'likes.user',
                  'likes.user.name',
                  'metric',
                  'metric.can_manage',
                  'metric.currency_code',
                  'metric.current_display_value',
                  'metric.current_number_value',
                  'metric.initial_number_value',
                  'metric.is_custom_weight',
                  'metric.precision',
                  'metric.progress_source',
                  'metric.resource_subtype',
                  'metric.target_number_value',
                  'metric.unit',
                  'name',
                  'notes',
                  'num_likes',
                  'owner',
                  'owner.name',
                  'privacy_setting',
                  'start_on',
                  'status',
                  'team',
                  'team.name',
                  'time_period',
                  'time_period.display_name',
                  'time_period.end_on',
                  'time_period.period',
                  'time_period.start_on',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: GoalMetricCurrentValueRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: GoalResponseSchema.exactOptional() })),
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
              z.array(
                z.enum([
                  'current_status_update',
                  'current_status_update.resource_subtype',
                  'current_status_update.title',
                  'custom_field_settings',
                  'custom_field_settings.custom_field',
                  'custom_field_settings.custom_field.asana_created_field',
                  'custom_field_settings.custom_field.created_by',
                  'custom_field_settings.custom_field.created_by.name',
                  'custom_field_settings.custom_field.currency_code',
                  'custom_field_settings.custom_field.custom_label',
                  'custom_field_settings.custom_field.custom_label_position',
                  'custom_field_settings.custom_field.date_value',
                  'custom_field_settings.custom_field.date_value.date',
                  'custom_field_settings.custom_field.date_value.date_time',
                  'custom_field_settings.custom_field.default_access_level',
                  'custom_field_settings.custom_field.description',
                  'custom_field_settings.custom_field.display_value',
                  'custom_field_settings.custom_field.enabled',
                  'custom_field_settings.custom_field.enum_options',
                  'custom_field_settings.custom_field.enum_options.color',
                  'custom_field_settings.custom_field.enum_options.enabled',
                  'custom_field_settings.custom_field.enum_options.name',
                  'custom_field_settings.custom_field.enum_value',
                  'custom_field_settings.custom_field.enum_value.color',
                  'custom_field_settings.custom_field.enum_value.enabled',
                  'custom_field_settings.custom_field.enum_value.name',
                  'custom_field_settings.custom_field.format',
                  'custom_field_settings.custom_field.has_notifications_enabled',
                  'custom_field_settings.custom_field.html_text_value',
                  'custom_field_settings.custom_field.id_prefix',
                  'custom_field_settings.custom_field.input_restrictions',
                  'custom_field_settings.custom_field.is_formula_field',
                  'custom_field_settings.custom_field.is_global_to_workspace',
                  'custom_field_settings.custom_field.is_lookup_field',
                  'custom_field_settings.custom_field.is_value_read_only',
                  'custom_field_settings.custom_field.multi_enum_values',
                  'custom_field_settings.custom_field.multi_enum_values.color',
                  'custom_field_settings.custom_field.multi_enum_values.enabled',
                  'custom_field_settings.custom_field.multi_enum_values.name',
                  'custom_field_settings.custom_field.name',
                  'custom_field_settings.custom_field.number_value',
                  'custom_field_settings.custom_field.people_value',
                  'custom_field_settings.custom_field.people_value.name',
                  'custom_field_settings.custom_field.precision',
                  'custom_field_settings.custom_field.privacy_setting',
                  'custom_field_settings.custom_field.reference_value',
                  'custom_field_settings.custom_field.reference_value.name',
                  'custom_field_settings.custom_field.representation_type',
                  'custom_field_settings.custom_field.resource_subtype',
                  'custom_field_settings.custom_field.text_value',
                  'custom_field_settings.custom_field.type',
                  'custom_field_settings.is_important',
                  'custom_field_settings.parent',
                  'custom_field_settings.parent.name',
                  'custom_field_settings.parent.resource_subtype',
                  'custom_field_settings.project',
                  'custom_field_settings.project.name',
                  'custom_field_settings.project.resource_subtype',
                  'custom_fields',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_lookup_field',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.representation_type',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'default_access_level',
                  'due_on',
                  'followers',
                  'followers.name',
                  'html_notes',
                  'is_workspace_level',
                  'liked',
                  'likes',
                  'likes.user',
                  'likes.user.name',
                  'metric',
                  'metric.can_manage',
                  'metric.currency_code',
                  'metric.current_display_value',
                  'metric.current_number_value',
                  'metric.initial_number_value',
                  'metric.is_custom_weight',
                  'metric.precision',
                  'metric.progress_source',
                  'metric.resource_subtype',
                  'metric.target_number_value',
                  'metric.unit',
                  'name',
                  'notes',
                  'num_likes',
                  'owner',
                  'owner.name',
                  'privacy_setting',
                  'start_on',
                  'status',
                  'team',
                  'team.name',
                  'time_period',
                  'time_period.display_name',
                  'time_period.end_on',
                  'time_period.period',
                  'time_period.start_on',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: TaskAddFollowersRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: GoalResponseSchema.exactOptional() })),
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
              z.array(
                z.enum([
                  'current_status_update',
                  'current_status_update.resource_subtype',
                  'current_status_update.title',
                  'custom_field_settings',
                  'custom_field_settings.custom_field',
                  'custom_field_settings.custom_field.asana_created_field',
                  'custom_field_settings.custom_field.created_by',
                  'custom_field_settings.custom_field.created_by.name',
                  'custom_field_settings.custom_field.currency_code',
                  'custom_field_settings.custom_field.custom_label',
                  'custom_field_settings.custom_field.custom_label_position',
                  'custom_field_settings.custom_field.date_value',
                  'custom_field_settings.custom_field.date_value.date',
                  'custom_field_settings.custom_field.date_value.date_time',
                  'custom_field_settings.custom_field.default_access_level',
                  'custom_field_settings.custom_field.description',
                  'custom_field_settings.custom_field.display_value',
                  'custom_field_settings.custom_field.enabled',
                  'custom_field_settings.custom_field.enum_options',
                  'custom_field_settings.custom_field.enum_options.color',
                  'custom_field_settings.custom_field.enum_options.enabled',
                  'custom_field_settings.custom_field.enum_options.name',
                  'custom_field_settings.custom_field.enum_value',
                  'custom_field_settings.custom_field.enum_value.color',
                  'custom_field_settings.custom_field.enum_value.enabled',
                  'custom_field_settings.custom_field.enum_value.name',
                  'custom_field_settings.custom_field.format',
                  'custom_field_settings.custom_field.has_notifications_enabled',
                  'custom_field_settings.custom_field.html_text_value',
                  'custom_field_settings.custom_field.id_prefix',
                  'custom_field_settings.custom_field.input_restrictions',
                  'custom_field_settings.custom_field.is_formula_field',
                  'custom_field_settings.custom_field.is_global_to_workspace',
                  'custom_field_settings.custom_field.is_lookup_field',
                  'custom_field_settings.custom_field.is_value_read_only',
                  'custom_field_settings.custom_field.multi_enum_values',
                  'custom_field_settings.custom_field.multi_enum_values.color',
                  'custom_field_settings.custom_field.multi_enum_values.enabled',
                  'custom_field_settings.custom_field.multi_enum_values.name',
                  'custom_field_settings.custom_field.name',
                  'custom_field_settings.custom_field.number_value',
                  'custom_field_settings.custom_field.people_value',
                  'custom_field_settings.custom_field.people_value.name',
                  'custom_field_settings.custom_field.precision',
                  'custom_field_settings.custom_field.privacy_setting',
                  'custom_field_settings.custom_field.reference_value',
                  'custom_field_settings.custom_field.reference_value.name',
                  'custom_field_settings.custom_field.representation_type',
                  'custom_field_settings.custom_field.resource_subtype',
                  'custom_field_settings.custom_field.text_value',
                  'custom_field_settings.custom_field.type',
                  'custom_field_settings.is_important',
                  'custom_field_settings.parent',
                  'custom_field_settings.parent.name',
                  'custom_field_settings.parent.resource_subtype',
                  'custom_field_settings.project',
                  'custom_field_settings.project.name',
                  'custom_field_settings.project.resource_subtype',
                  'custom_fields',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_lookup_field',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.representation_type',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'default_access_level',
                  'due_on',
                  'followers',
                  'followers.name',
                  'html_notes',
                  'is_workspace_level',
                  'liked',
                  'likes',
                  'likes.user',
                  'likes.user.name',
                  'metric',
                  'metric.can_manage',
                  'metric.currency_code',
                  'metric.current_display_value',
                  'metric.current_number_value',
                  'metric.initial_number_value',
                  'metric.is_custom_weight',
                  'metric.precision',
                  'metric.progress_source',
                  'metric.resource_subtype',
                  'metric.target_number_value',
                  'metric.unit',
                  'name',
                  'notes',
                  'num_likes',
                  'owner',
                  'owner.name',
                  'privacy_setting',
                  'start_on',
                  'status',
                  'team',
                  'team.name',
                  'time_period',
                  'time_period.display_name',
                  'time_period.end_on',
                  'time_period.period',
                  'time_period.start_on',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: TaskAddFollowersRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: GoalResponseSchema.exactOptional() })),
  getGoalsGoalGidParentGoals: oc
    .route({
      method: 'GET',
      path: '/goals/{goal_gid}/parentGoals',
      tags: ['Goals'],
      summary: 'Get parent goals from a goal',
      description:
        '<b>Required scope: </b><code>goals:read</code>\n\nReturns a compact representation of all of the parent goals of a goal.',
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
              z.array(
                z.enum([
                  'current_status_update',
                  'current_status_update.resource_subtype',
                  'current_status_update.title',
                  'custom_field_settings',
                  'custom_field_settings.custom_field',
                  'custom_field_settings.custom_field.asana_created_field',
                  'custom_field_settings.custom_field.created_by',
                  'custom_field_settings.custom_field.created_by.name',
                  'custom_field_settings.custom_field.currency_code',
                  'custom_field_settings.custom_field.custom_label',
                  'custom_field_settings.custom_field.custom_label_position',
                  'custom_field_settings.custom_field.date_value',
                  'custom_field_settings.custom_field.date_value.date',
                  'custom_field_settings.custom_field.date_value.date_time',
                  'custom_field_settings.custom_field.default_access_level',
                  'custom_field_settings.custom_field.description',
                  'custom_field_settings.custom_field.display_value',
                  'custom_field_settings.custom_field.enabled',
                  'custom_field_settings.custom_field.enum_options',
                  'custom_field_settings.custom_field.enum_options.color',
                  'custom_field_settings.custom_field.enum_options.enabled',
                  'custom_field_settings.custom_field.enum_options.name',
                  'custom_field_settings.custom_field.enum_value',
                  'custom_field_settings.custom_field.enum_value.color',
                  'custom_field_settings.custom_field.enum_value.enabled',
                  'custom_field_settings.custom_field.enum_value.name',
                  'custom_field_settings.custom_field.format',
                  'custom_field_settings.custom_field.has_notifications_enabled',
                  'custom_field_settings.custom_field.html_text_value',
                  'custom_field_settings.custom_field.id_prefix',
                  'custom_field_settings.custom_field.input_restrictions',
                  'custom_field_settings.custom_field.is_formula_field',
                  'custom_field_settings.custom_field.is_global_to_workspace',
                  'custom_field_settings.custom_field.is_lookup_field',
                  'custom_field_settings.custom_field.is_value_read_only',
                  'custom_field_settings.custom_field.multi_enum_values',
                  'custom_field_settings.custom_field.multi_enum_values.color',
                  'custom_field_settings.custom_field.multi_enum_values.enabled',
                  'custom_field_settings.custom_field.multi_enum_values.name',
                  'custom_field_settings.custom_field.name',
                  'custom_field_settings.custom_field.number_value',
                  'custom_field_settings.custom_field.people_value',
                  'custom_field_settings.custom_field.people_value.name',
                  'custom_field_settings.custom_field.precision',
                  'custom_field_settings.custom_field.privacy_setting',
                  'custom_field_settings.custom_field.reference_value',
                  'custom_field_settings.custom_field.reference_value.name',
                  'custom_field_settings.custom_field.representation_type',
                  'custom_field_settings.custom_field.resource_subtype',
                  'custom_field_settings.custom_field.text_value',
                  'custom_field_settings.custom_field.type',
                  'custom_field_settings.is_important',
                  'custom_field_settings.parent',
                  'custom_field_settings.parent.name',
                  'custom_field_settings.parent.resource_subtype',
                  'custom_field_settings.project',
                  'custom_field_settings.project.name',
                  'custom_field_settings.project.resource_subtype',
                  'custom_fields',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_lookup_field',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.representation_type',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'default_access_level',
                  'due_on',
                  'followers',
                  'followers.name',
                  'html_notes',
                  'is_workspace_level',
                  'liked',
                  'likes',
                  'likes.user',
                  'likes.user.name',
                  'metric',
                  'metric.can_manage',
                  'metric.currency_code',
                  'metric.current_display_value',
                  'metric.current_number_value',
                  'metric.initial_number_value',
                  'metric.is_custom_weight',
                  'metric.precision',
                  'metric.progress_source',
                  'metric.resource_subtype',
                  'metric.target_number_value',
                  'metric.unit',
                  'name',
                  'notes',
                  'num_likes',
                  'owner',
                  'owner.name',
                  'privacy_setting',
                  'start_on',
                  'status',
                  'team',
                  'team.name',
                  'time_period',
                  'time_period.display_name',
                  'time_period.end_on',
                  'time_period.period',
                  'time_period.start_on',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(GoalCompactSchema).exactOptional() })),
  postGoalsGoalGidAddCustomFieldSetting: oc
    .route({
      method: 'POST',
      path: '/goals/{goal_gid}/addCustomFieldSetting',
      tags: ['Goals'],
      summary: 'Add a custom field to a goal',
      description:
        '<b>Required scope: </b><code>goals:write</code>\n\nCustom fields are associated with goals by way of custom field settings.  This method creates a setting for the goal.',
      successDescription: 'Successfully added the custom field to the goal.',
    })
    .input(
      z.object({
        goal_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        data: AddCustomFieldSettingRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: CustomFieldSettingResponseSchema.exactOptional() })),
  postGoalsGoalGidRemoveCustomFieldSetting: oc
    .route({
      method: 'POST',
      path: '/goals/{goal_gid}/removeCustomFieldSetting',
      tags: ['Goals'],
      summary: 'Remove a custom field from a goal',
      description:
        '<b>Required scope: </b><code>goals:write</code>\n\nRemoves a custom field setting from a goal.',
      successDescription: 'Successfully removed the custom field from the goal.',
    })
    .input(
      z.object({
        goal_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        data: RemoveCustomFieldSettingRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  getJobsJobGid: oc
    .route({
      method: 'GET',
      path: '/jobs/{job_gid}',
      tags: ['Jobs'],
      summary: 'Get a job by id',
      description:
        '<b>Required scope: </b><code>jobs:read</code>\n\nReturns the full record for a job.',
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
              z.array(
                z.enum([
                  'dates_rollup_progress',
                  'dates_rollup_progress.total_tasks',
                  'dates_rollup_progress.updated_tasks',
                  'new_graph_export',
                  'new_graph_export.completed_at',
                  'new_graph_export.created_at',
                  'new_graph_export.download_url',
                  'new_portfolio',
                  'new_portfolio.name',
                  'new_portfolio.resource_subtype',
                  'new_project',
                  'new_project.name',
                  'new_project.resource_subtype',
                  'new_project_template',
                  'new_project_template.name',
                  'new_resource_export',
                  'new_resource_export.completed_at',
                  'new_resource_export.created_at',
                  'new_resource_export.download_url',
                  'new_task',
                  'new_task.created_by',
                  'new_task.name',
                  'new_task.resource_subtype',
                  'resource_subtype',
                  'status',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: JobCompactSchema.exactOptional() })),
  getMemberships: oc
    .route({
      method: 'GET',
      path: '/memberships',
      tags: ['Memberships'],
      summary: 'Get multiple memberships',
      description:
        'Returns compact `goal_membership`, `project_membership`, `portfolio_membership`, `custom_type_membership`, `custom_field_membership`, `table_membership`, or `record_membership` records. The possible types for `parent` in this request are `goal`, `project`, `portfolio`, `custom_type`, `custom_field`, `table`, or `record`. An additional member (user GID or team GID) can be passed in to filter to a specific membership.\n\nAlternatively, when `parent` is absent, you can use the `member` and `resource_subtype` parameters together to fetch all memberships of a specific type for a given member. For example, passing `member` as a team GID and `resource_subtype` as `project_membership` will return all project memberships for that team.',
      successDescription: 'Successfully retrieved the requested membership.',
    })
    .input(
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        parent: z.string().exactOptional(),
        member: z.string().exactOptional(),
        resource_subtype: z.literal('project_membership').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['offset', 'path', 'uri'])),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(MembershipCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  postMemberships: oc
    .route({
      method: 'POST',
      path: '/memberships',
      tags: ['Memberships'],
      summary: 'Create a membership',
      description:
        'Creates a new membership in a `goal`, `project`, `portfolio`, `custom_type`, `custom_field`, `table`, or `record`, where members can be Teams or Users.\n\nReturns the full record of the newly created membership.',
      successStatus: 201,
      successDescription: 'Successfully created the requested membership.',
    })
    .input(
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        data: CreateMembershipRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: MembershipResponseSchema.exactOptional() })),
  getMembershipsMembershipGid: oc
    .route({
      method: 'GET',
      path: '/memberships/{membership_gid}',
      tags: ['Memberships'],
      summary: 'Get a membership',
      description:
        'Returns a `project_membership`, `goal_membership`, `portfolio_membership`, `custom_type_membership`, `custom_field_membership`, `table_membership`, or `record_membership` record for a membership id.',
      successDescription: 'Successfully retrieved the record for a single membership.',
    })
    .input(
      z.object({
        membership_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
      }),
    )
    .output(z.object({ data: MembershipResponseSchema.exactOptional() })),
  putMembershipsMembershipGid: oc
    .route({
      method: 'PUT',
      path: '/memberships/{membership_gid}',
      tags: ['Memberships'],
      summary: 'Update a membership',
      description:
        'An existing membership can be updated by making a `PUT` request on the membership. Only the fields provided in the `data` block will be updated;\nany unspecified fields will remain unchanged. Memberships on `goals`, `projects`, `portfolios`, `custom_types`, `custom_fields`, `tables`, and `records` can be updated.\nReturns the full record of the updated membership.',
      successDescription: 'Successfully updated the requested membership.',
    })
    .input(
      z.object({
        membership_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        data: MembershipRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: MembershipResponseSchema.exactOptional() })),
  deleteMembershipsMembershipGid: oc
    .route({
      method: 'DELETE',
      path: '/memberships/{membership_gid}',
      tags: ['Memberships'],
      summary: 'Delete a membership',
      description:
        'A specific, existing membership for a `goal`, `project`, `portfolio`, `custom_type`, `custom_field`, `table`, or `record` can be deleted by making a `DELETE` request\non the URL for that membership.\n\nReturns an empty data record.',
      successDescription: 'Successfully deleted the requested membership.',
    })
    .input(
      z.object({
        membership_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  getUsersUserGidNotifications: oc
    .route({
      method: 'GET',
      path: '/users/{user_gid}/notifications',
      tags: ['Notifications'],
      summary: 'Get notifications for a user',
      description:
        '<b>Required scope: </b><code>notifications:read</code>\n\nReturns a paginated collection of active, unarchived notifications for the current user in newest-first Inbox order. A user may only list their own notifications. The default page size is 50 notifications.',
      successDescription: 'Successfully retrieved the requested notifications.',
    })
    .input(
      z.object({
        user_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        workspace: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'created_at',
                  'created_by',
                  'created_by.name',
                  'is_read',
                  'offset',
                  'path',
                  'priority_classification',
                  'story',
                  'story_resource_subtype',
                  'uri',
                  'work_objects',
                  'work_objects.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(NotificationResponseSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  postUsersUserGidNotificationsMarkRead: oc
    .route({
      method: 'POST',
      path: '/users/{user_gid}/notifications/markRead',
      tags: ['Notifications'],
      summary: 'Mark notifications as read',
      description:
        "<b>Required scope: </b><code>notifications:write</code>\n\nMarks only the given notifications as read for the authenticated user. A user may only mark their own notifications. GIDs that don't exist, don't belong to the caller, or have been deleted are reported in failed_gids rather than failing the whole request.",
      successDescription:
        'Successfully processed the request. Check failed_gids for any notifications that could not be updated.',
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
              z.array(z.literal('failed_gids')),
            ),
          )
          .exactOptional(),
        data: MarkNotificationsRequestSchema,
      }),
    )
    .output(z.object({ data: MarkNotificationsResponseSchema.exactOptional() })),
  postUsersUserGidNotificationsMarkUnread: oc
    .route({
      method: 'POST',
      path: '/users/{user_gid}/notifications/markUnread',
      tags: ['Notifications'],
      summary: 'Mark notifications as unread',
      description:
        "<b>Required scope: </b><code>notifications:write</code>\n\nMarks only the given notifications as unread for the authenticated user. A notification that is archived is also unarchived and moves to the top of Inbox, matching the Inbox UI's unarchive action. Notifications already in Inbox keep their existing position. A user may only mark their own notifications. GIDs that don't exist, don't belong to the caller, or have been deleted are reported in failed_gids rather than failing the whole request.",
      successDescription:
        'Successfully processed the request. Check failed_gids for any notifications that could not be updated.',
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
              z.array(z.literal('failed_gids')),
            ),
          )
          .exactOptional(),
        data: MarkNotificationsRequestSchema,
      }),
    )
    .output(z.object({ data: MarkNotificationsResponseSchema.exactOptional() })),
  getOooEntriesOooEntryGid: oc
    .route({
      method: 'GET',
      path: '/ooo_entries/{ooo_entry_gid}',
      tags: ['Ooo entries'],
      summary: 'Get an OOO entry',
      description:
        '<b>Required scope: </b><code>ooo_entries:read</code>\n\nReturns the complete OOO entry record for a single OOO entry.',
      successDescription: 'Successfully retrieved the record for a single OOO entry.',
    })
    .input(
      z.object({
        ooo_entry_gid: z.string(),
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
              z.array(
                z.enum([
                  'created_by',
                  'created_by.name',
                  'end_date',
                  'start_date',
                  'user',
                  'user.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: OooEntryResponseSchema.exactOptional() })),
  putOooEntriesOooEntryGid: oc
    .route({
      method: 'PUT',
      path: '/ooo_entries/{ooo_entry_gid}',
      tags: ['Ooo entries'],
      summary: 'Update an OOO entry',
      description:
        '<b>Required scope: </b><code>ooo_entries:write</code>\n\nAn existing OOO entry can be updated by making a PUT request on the URL for\nthat OOO entry. Only the fields provided in the `data` block will be updated;\nany unspecified fields will remain unchanged.\n\nReturns the complete updated OOO entry record.',
      successDescription: 'Successfully updated the OOO entry.',
    })
    .input(
      z.object({
        ooo_entry_gid: z.string(),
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
              z.array(
                z.enum([
                  'created_by',
                  'created_by.name',
                  'end_date',
                  'start_date',
                  'user',
                  'user.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: OooEntryBaseSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: OooEntryResponseSchema.exactOptional() })),
  deleteOooEntriesOooEntryGid: oc
    .route({
      method: 'DELETE',
      path: '/ooo_entries/{ooo_entry_gid}',
      tags: ['Ooo entries'],
      summary: 'Delete an OOO entry',
      description:
        '<b>Required scope: </b><code>ooo_entries:delete</code>\n\nA specific, existing OOO entry can be deleted by making a DELETE request on the URL for that OOO entry.\n\nReturns an empty data record.',
      successDescription: 'Successfully deleted the specified OOO entry.',
    })
    .input(
      z.object({
        ooo_entry_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  getOooEntries: oc
    .route({
      method: 'GET',
      path: '/ooo_entries',
      tags: ['Ooo entries'],
      summary: 'Get OOO entries for a user',
      description:
        '<b>Required scope: </b><code>ooo_entries:read</code>\n\nReturns a list of OOO entries for the specified user.',
      successDescription: 'Successfully retrieved the requested OOO entries.',
    })
    .input(
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        user: z.string(),
        workspace: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        start_date: z.iso.date().exactOptional(),
        end_date: z.iso.date().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'created_by',
                  'created_by.name',
                  'end_date',
                  'offset',
                  'path',
                  'start_date',
                  'uri',
                  'user',
                  'user.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(OooEntryResponseSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  postOooEntries: oc
    .route({
      method: 'POST',
      path: '/ooo_entries',
      tags: ['Ooo entries'],
      summary: 'Create an OOO entry',
      description:
        '<b>Required scope: </b><code>ooo_entries:write</code>\n\nCreates a new OOO entry.\n\nReturns the full record of the newly created OOO entry.',
      successStatus: 201,
      successDescription: 'Successfully created a new OOO entry.',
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
              z.array(
                z.enum([
                  'created_by',
                  'created_by.name',
                  'end_date',
                  'start_date',
                  'user',
                  'user.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: z
          .intersection(
            OooEntryCreateRequestSchema,
            z
              .looseObject({})
              .refine((val) =>
                ['user', 'workspace', 'start_date', 'end_date'].every((key) => key in val),
              ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: OooEntryResponseSchema.exactOptional() })),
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
              z.array(
                z.enum([
                  'created_at',
                  'download_url',
                  'organization',
                  'organization.name',
                  'state',
                ]),
              ),
            ),
          )
          .exactOptional(),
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
              z.array(
                z.enum([
                  'created_at',
                  'download_url',
                  'organization',
                  'organization.name',
                  'state',
                ]),
              ),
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
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'access_level',
                  'offset',
                  'path',
                  'portfolio',
                  'portfolio.name',
                  'portfolio.resource_subtype',
                  'uri',
                  'user',
                  'user.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(DeprecatedPortfolioMembershipCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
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
              z.array(
                z.enum([
                  'access_level',
                  'portfolio',
                  'portfolio.name',
                  'portfolio.resource_subtype',
                  'user',
                  'user.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: DeprecatedPortfolioMembershipCompactSchema.exactOptional() })),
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
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'access_level',
                  'offset',
                  'path',
                  'portfolio',
                  'portfolio.name',
                  'portfolio.resource_subtype',
                  'uri',
                  'user',
                  'user.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(DeprecatedPortfolioMembershipCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  getPortfolios: oc
    .route({
      method: 'GET',
      path: '/portfolios',
      tags: ['Portfolios'],
      summary: 'Get multiple portfolios',
      description:
        '<b>Required scope: </b><code>portfolios:read</code>\n\nReturns a list of the portfolios in compact representation.\nThe portfolios are filtered based on the following criteria:\n- If the request is made from a regular API user (PAT or OAuth), only portfolios owned by the current API user are returned. If the `owner` parameter is omitted, it defaults to the current API user. If specified, it must identify that user; use `owner=me` to refer to the current API user.\n- If the request is made from a Service Account without the `owner` parameter, then all portfolios across the workspace are returned.\n- If the request is made from a Service Account with the `owner` parameter, then only portfolios owned by the specified user are returned.',
      successDescription: 'Successfully retrieved portfolios.',
    })
    .input(
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        workspace: z.string(),
        owner: z.string().exactOptional(),
        custom_type: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'archived',
                  'color',
                  'created_at',
                  'created_by',
                  'created_by.name',
                  'current_status_update',
                  'current_status_update.resource_subtype',
                  'current_status_update.title',
                  'custom_field_settings',
                  'custom_field_settings.custom_field',
                  'custom_field_settings.custom_field.asana_created_field',
                  'custom_field_settings.custom_field.created_by',
                  'custom_field_settings.custom_field.created_by.name',
                  'custom_field_settings.custom_field.currency_code',
                  'custom_field_settings.custom_field.custom_label',
                  'custom_field_settings.custom_field.custom_label_position',
                  'custom_field_settings.custom_field.date_value',
                  'custom_field_settings.custom_field.date_value.date',
                  'custom_field_settings.custom_field.date_value.date_time',
                  'custom_field_settings.custom_field.default_access_level',
                  'custom_field_settings.custom_field.description',
                  'custom_field_settings.custom_field.display_value',
                  'custom_field_settings.custom_field.enabled',
                  'custom_field_settings.custom_field.enum_options',
                  'custom_field_settings.custom_field.enum_options.color',
                  'custom_field_settings.custom_field.enum_options.enabled',
                  'custom_field_settings.custom_field.enum_options.name',
                  'custom_field_settings.custom_field.enum_value',
                  'custom_field_settings.custom_field.enum_value.color',
                  'custom_field_settings.custom_field.enum_value.enabled',
                  'custom_field_settings.custom_field.enum_value.name',
                  'custom_field_settings.custom_field.format',
                  'custom_field_settings.custom_field.has_notifications_enabled',
                  'custom_field_settings.custom_field.html_text_value',
                  'custom_field_settings.custom_field.id_prefix',
                  'custom_field_settings.custom_field.input_restrictions',
                  'custom_field_settings.custom_field.is_formula_field',
                  'custom_field_settings.custom_field.is_global_to_workspace',
                  'custom_field_settings.custom_field.is_lookup_field',
                  'custom_field_settings.custom_field.is_value_read_only',
                  'custom_field_settings.custom_field.multi_enum_values',
                  'custom_field_settings.custom_field.multi_enum_values.color',
                  'custom_field_settings.custom_field.multi_enum_values.enabled',
                  'custom_field_settings.custom_field.multi_enum_values.name',
                  'custom_field_settings.custom_field.name',
                  'custom_field_settings.custom_field.number_value',
                  'custom_field_settings.custom_field.people_value',
                  'custom_field_settings.custom_field.people_value.name',
                  'custom_field_settings.custom_field.precision',
                  'custom_field_settings.custom_field.privacy_setting',
                  'custom_field_settings.custom_field.reference_value',
                  'custom_field_settings.custom_field.reference_value.name',
                  'custom_field_settings.custom_field.representation_type',
                  'custom_field_settings.custom_field.resource_subtype',
                  'custom_field_settings.custom_field.text_value',
                  'custom_field_settings.custom_field.type',
                  'custom_field_settings.is_important',
                  'custom_field_settings.parent',
                  'custom_field_settings.parent.name',
                  'custom_field_settings.parent.resource_subtype',
                  'custom_field_settings.project',
                  'custom_field_settings.project.name',
                  'custom_field_settings.project.resource_subtype',
                  'custom_fields',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_lookup_field',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.representation_type',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'custom_type',
                  'custom_type.asana_created_type_identifier',
                  'custom_type.name',
                  'default_access_level',
                  'due_on',
                  'members',
                  'members.name',
                  'name',
                  'offset',
                  'owner',
                  'owner.name',
                  'path',
                  'permalink_url',
                  'privacy_setting',
                  'project_templates',
                  'project_templates.name',
                  'public',
                  'resource_subtype',
                  'start_on',
                  'uri',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(PortfolioCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  postPortfolios: oc
    .route({
      method: 'POST',
      path: '/portfolios',
      tags: ['Portfolios'],
      summary: 'Create a portfolio',
      description:
        '<b>Required scope: </b><code>portfolios:write</code>\n\nCreates a new portfolio in the given workspace with the supplied name.\n\nNote that portfolios created in the Asana UI may have some state\n(like the “Priority” custom field) which is automatically added\nto the portfolio when it is created. Portfolios created via our\nAPI will *not* be created with the same initial state to allow\nintegrations to create their own starting state on a portfolio.',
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
              z.array(
                z.enum([
                  'archived',
                  'color',
                  'created_at',
                  'created_by',
                  'created_by.name',
                  'current_status_update',
                  'current_status_update.resource_subtype',
                  'current_status_update.title',
                  'custom_field_settings',
                  'custom_field_settings.custom_field',
                  'custom_field_settings.custom_field.asana_created_field',
                  'custom_field_settings.custom_field.created_by',
                  'custom_field_settings.custom_field.created_by.name',
                  'custom_field_settings.custom_field.currency_code',
                  'custom_field_settings.custom_field.custom_label',
                  'custom_field_settings.custom_field.custom_label_position',
                  'custom_field_settings.custom_field.date_value',
                  'custom_field_settings.custom_field.date_value.date',
                  'custom_field_settings.custom_field.date_value.date_time',
                  'custom_field_settings.custom_field.default_access_level',
                  'custom_field_settings.custom_field.description',
                  'custom_field_settings.custom_field.display_value',
                  'custom_field_settings.custom_field.enabled',
                  'custom_field_settings.custom_field.enum_options',
                  'custom_field_settings.custom_field.enum_options.color',
                  'custom_field_settings.custom_field.enum_options.enabled',
                  'custom_field_settings.custom_field.enum_options.name',
                  'custom_field_settings.custom_field.enum_value',
                  'custom_field_settings.custom_field.enum_value.color',
                  'custom_field_settings.custom_field.enum_value.enabled',
                  'custom_field_settings.custom_field.enum_value.name',
                  'custom_field_settings.custom_field.format',
                  'custom_field_settings.custom_field.has_notifications_enabled',
                  'custom_field_settings.custom_field.html_text_value',
                  'custom_field_settings.custom_field.id_prefix',
                  'custom_field_settings.custom_field.input_restrictions',
                  'custom_field_settings.custom_field.is_formula_field',
                  'custom_field_settings.custom_field.is_global_to_workspace',
                  'custom_field_settings.custom_field.is_lookup_field',
                  'custom_field_settings.custom_field.is_value_read_only',
                  'custom_field_settings.custom_field.multi_enum_values',
                  'custom_field_settings.custom_field.multi_enum_values.color',
                  'custom_field_settings.custom_field.multi_enum_values.enabled',
                  'custom_field_settings.custom_field.multi_enum_values.name',
                  'custom_field_settings.custom_field.name',
                  'custom_field_settings.custom_field.number_value',
                  'custom_field_settings.custom_field.people_value',
                  'custom_field_settings.custom_field.people_value.name',
                  'custom_field_settings.custom_field.precision',
                  'custom_field_settings.custom_field.privacy_setting',
                  'custom_field_settings.custom_field.reference_value',
                  'custom_field_settings.custom_field.reference_value.name',
                  'custom_field_settings.custom_field.representation_type',
                  'custom_field_settings.custom_field.resource_subtype',
                  'custom_field_settings.custom_field.text_value',
                  'custom_field_settings.custom_field.type',
                  'custom_field_settings.is_important',
                  'custom_field_settings.parent',
                  'custom_field_settings.parent.name',
                  'custom_field_settings.parent.resource_subtype',
                  'custom_field_settings.project',
                  'custom_field_settings.project.name',
                  'custom_field_settings.project.resource_subtype',
                  'custom_fields',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_lookup_field',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.representation_type',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'custom_type',
                  'custom_type.asana_created_type_identifier',
                  'custom_type.name',
                  'default_access_level',
                  'due_on',
                  'members',
                  'members.name',
                  'name',
                  'owner',
                  'owner.name',
                  'permalink_url',
                  'privacy_setting',
                  'project_templates',
                  'project_templates.name',
                  'public',
                  'resource_subtype',
                  'start_on',
                  'workspace',
                  'workspace.name',
                ]),
              ),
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
      description:
        '<b>Required scope: </b><code>portfolios:read</code>\n\n<table>\n  <tr>\n    <th>Field</th>\n    <th>Required Scope</th>\n  </tr>\n  <tr>\n    <td><code>custom_type</code></td>\n    <td><code>custom_types:read</code></td>\n  </tr>\n</table>\n\nReturns the complete portfolio record for a single portfolio.',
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
              z.array(
                z.enum([
                  'archived',
                  'color',
                  'created_at',
                  'created_by',
                  'created_by.name',
                  'current_status_update',
                  'current_status_update.resource_subtype',
                  'current_status_update.title',
                  'custom_field_settings',
                  'custom_field_settings.custom_field',
                  'custom_field_settings.custom_field.asana_created_field',
                  'custom_field_settings.custom_field.created_by',
                  'custom_field_settings.custom_field.created_by.name',
                  'custom_field_settings.custom_field.currency_code',
                  'custom_field_settings.custom_field.custom_label',
                  'custom_field_settings.custom_field.custom_label_position',
                  'custom_field_settings.custom_field.date_value',
                  'custom_field_settings.custom_field.date_value.date',
                  'custom_field_settings.custom_field.date_value.date_time',
                  'custom_field_settings.custom_field.default_access_level',
                  'custom_field_settings.custom_field.description',
                  'custom_field_settings.custom_field.display_value',
                  'custom_field_settings.custom_field.enabled',
                  'custom_field_settings.custom_field.enum_options',
                  'custom_field_settings.custom_field.enum_options.color',
                  'custom_field_settings.custom_field.enum_options.enabled',
                  'custom_field_settings.custom_field.enum_options.name',
                  'custom_field_settings.custom_field.enum_value',
                  'custom_field_settings.custom_field.enum_value.color',
                  'custom_field_settings.custom_field.enum_value.enabled',
                  'custom_field_settings.custom_field.enum_value.name',
                  'custom_field_settings.custom_field.format',
                  'custom_field_settings.custom_field.has_notifications_enabled',
                  'custom_field_settings.custom_field.html_text_value',
                  'custom_field_settings.custom_field.id_prefix',
                  'custom_field_settings.custom_field.input_restrictions',
                  'custom_field_settings.custom_field.is_formula_field',
                  'custom_field_settings.custom_field.is_global_to_workspace',
                  'custom_field_settings.custom_field.is_lookup_field',
                  'custom_field_settings.custom_field.is_value_read_only',
                  'custom_field_settings.custom_field.multi_enum_values',
                  'custom_field_settings.custom_field.multi_enum_values.color',
                  'custom_field_settings.custom_field.multi_enum_values.enabled',
                  'custom_field_settings.custom_field.multi_enum_values.name',
                  'custom_field_settings.custom_field.name',
                  'custom_field_settings.custom_field.number_value',
                  'custom_field_settings.custom_field.people_value',
                  'custom_field_settings.custom_field.people_value.name',
                  'custom_field_settings.custom_field.precision',
                  'custom_field_settings.custom_field.privacy_setting',
                  'custom_field_settings.custom_field.reference_value',
                  'custom_field_settings.custom_field.reference_value.name',
                  'custom_field_settings.custom_field.representation_type',
                  'custom_field_settings.custom_field.resource_subtype',
                  'custom_field_settings.custom_field.text_value',
                  'custom_field_settings.custom_field.type',
                  'custom_field_settings.is_important',
                  'custom_field_settings.parent',
                  'custom_field_settings.parent.name',
                  'custom_field_settings.parent.resource_subtype',
                  'custom_field_settings.project',
                  'custom_field_settings.project.name',
                  'custom_field_settings.project.resource_subtype',
                  'custom_fields',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_lookup_field',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.representation_type',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'custom_type',
                  'custom_type.asana_created_type_identifier',
                  'custom_type.name',
                  'default_access_level',
                  'due_on',
                  'members',
                  'members.name',
                  'name',
                  'owner',
                  'owner.name',
                  'permalink_url',
                  'privacy_setting',
                  'project_templates',
                  'project_templates.name',
                  'public',
                  'resource_subtype',
                  'start_on',
                  'workspace',
                  'workspace.name',
                ]),
              ),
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
        '<b>Required scope: </b><code>portfolios:write</code>\n\nAn existing portfolio can be updated by making a PUT request on the URL for\nthat portfolio. Only the fields provided in the `data` block will be updated;\nany unspecified fields will remain unchanged.\n\nReturns the complete updated portfolio record.',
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
              z.array(
                z.enum([
                  'archived',
                  'color',
                  'created_at',
                  'created_by',
                  'created_by.name',
                  'current_status_update',
                  'current_status_update.resource_subtype',
                  'current_status_update.title',
                  'custom_field_settings',
                  'custom_field_settings.custom_field',
                  'custom_field_settings.custom_field.asana_created_field',
                  'custom_field_settings.custom_field.created_by',
                  'custom_field_settings.custom_field.created_by.name',
                  'custom_field_settings.custom_field.currency_code',
                  'custom_field_settings.custom_field.custom_label',
                  'custom_field_settings.custom_field.custom_label_position',
                  'custom_field_settings.custom_field.date_value',
                  'custom_field_settings.custom_field.date_value.date',
                  'custom_field_settings.custom_field.date_value.date_time',
                  'custom_field_settings.custom_field.default_access_level',
                  'custom_field_settings.custom_field.description',
                  'custom_field_settings.custom_field.display_value',
                  'custom_field_settings.custom_field.enabled',
                  'custom_field_settings.custom_field.enum_options',
                  'custom_field_settings.custom_field.enum_options.color',
                  'custom_field_settings.custom_field.enum_options.enabled',
                  'custom_field_settings.custom_field.enum_options.name',
                  'custom_field_settings.custom_field.enum_value',
                  'custom_field_settings.custom_field.enum_value.color',
                  'custom_field_settings.custom_field.enum_value.enabled',
                  'custom_field_settings.custom_field.enum_value.name',
                  'custom_field_settings.custom_field.format',
                  'custom_field_settings.custom_field.has_notifications_enabled',
                  'custom_field_settings.custom_field.html_text_value',
                  'custom_field_settings.custom_field.id_prefix',
                  'custom_field_settings.custom_field.input_restrictions',
                  'custom_field_settings.custom_field.is_formula_field',
                  'custom_field_settings.custom_field.is_global_to_workspace',
                  'custom_field_settings.custom_field.is_lookup_field',
                  'custom_field_settings.custom_field.is_value_read_only',
                  'custom_field_settings.custom_field.multi_enum_values',
                  'custom_field_settings.custom_field.multi_enum_values.color',
                  'custom_field_settings.custom_field.multi_enum_values.enabled',
                  'custom_field_settings.custom_field.multi_enum_values.name',
                  'custom_field_settings.custom_field.name',
                  'custom_field_settings.custom_field.number_value',
                  'custom_field_settings.custom_field.people_value',
                  'custom_field_settings.custom_field.people_value.name',
                  'custom_field_settings.custom_field.precision',
                  'custom_field_settings.custom_field.privacy_setting',
                  'custom_field_settings.custom_field.reference_value',
                  'custom_field_settings.custom_field.reference_value.name',
                  'custom_field_settings.custom_field.representation_type',
                  'custom_field_settings.custom_field.resource_subtype',
                  'custom_field_settings.custom_field.text_value',
                  'custom_field_settings.custom_field.type',
                  'custom_field_settings.is_important',
                  'custom_field_settings.parent',
                  'custom_field_settings.parent.name',
                  'custom_field_settings.parent.resource_subtype',
                  'custom_field_settings.project',
                  'custom_field_settings.project.name',
                  'custom_field_settings.project.resource_subtype',
                  'custom_fields',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_lookup_field',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.representation_type',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'custom_type',
                  'custom_type.asana_created_type_identifier',
                  'custom_type.name',
                  'default_access_level',
                  'due_on',
                  'members',
                  'members.name',
                  'name',
                  'owner',
                  'owner.name',
                  'permalink_url',
                  'privacy_setting',
                  'project_templates',
                  'project_templates.name',
                  'public',
                  'resource_subtype',
                  'start_on',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: PortfolioUpdateRequestSchema.exactOptional(),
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
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  getPortfoliosPortfolioGidItems: oc
    .route({
      method: 'GET',
      path: '/portfolios/{portfolio_gid}/items',
      tags: ['Portfolios'],
      summary: 'Get portfolio items',
      description:
        '<b>Required scope: </b><code>portfolios:read</code>\n\nGet a list of the items in compact form in a portfolio.',
      successDescription: "Successfully retrieved the requested portfolio's items.",
    })
    .input(
      z.object({
        portfolio_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['offset', 'path', 'uri'])),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(PortfolioItemCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  postPortfoliosPortfolioGidAddItem: oc
    .route({
      method: 'POST',
      path: '/portfolios/{portfolio_gid}/addItem',
      tags: ['Portfolios'],
      summary: 'Add a portfolio item',
      description:
        '<b>Required scope: </b><code>portfolios:write</code>\n\nAdd an item to a portfolio.\nReturns an empty data block.',
      successDescription: 'Successfully added the item to the portfolio.',
    })
    .input(
      z.object({
        portfolio_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        data: PortfolioAddItemRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  postPortfoliosPortfolioGidRemoveItem: oc
    .route({
      method: 'POST',
      path: '/portfolios/{portfolio_gid}/removeItem',
      tags: ['Portfolios'],
      summary: 'Remove a portfolio item',
      description:
        '<b>Required scope: </b><code>portfolios:write</code>\n\nRemove an item from a portfolio.\nReturns an empty data block.',
      successDescription: 'Successfully removed the item from the portfolio.',
    })
    .input(
      z.object({
        portfolio_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        data: PortfolioRemoveItemRequestSchema.exactOptional(),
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
        '<b>Required scope: </b><code>portfolios:write</code>\n\nCustom fields are associated with portfolios by way of custom field settings.  This method creates a setting for the portfolio.',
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
  postPortfoliosPortfolioGidRemoveCustomFieldSetting: oc
    .route({
      method: 'POST',
      path: '/portfolios/{portfolio_gid}/removeCustomFieldSetting',
      tags: ['Portfolios'],
      summary: 'Remove a custom field from a portfolio',
      description:
        '<b>Required scope: </b><code>portfolios:write</code>\n\nRemoves a custom field setting from a portfolio.',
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
              z.array(
                z.enum([
                  'archived',
                  'color',
                  'created_at',
                  'created_by',
                  'created_by.name',
                  'current_status_update',
                  'current_status_update.resource_subtype',
                  'current_status_update.title',
                  'custom_field_settings',
                  'custom_field_settings.custom_field',
                  'custom_field_settings.custom_field.asana_created_field',
                  'custom_field_settings.custom_field.created_by',
                  'custom_field_settings.custom_field.created_by.name',
                  'custom_field_settings.custom_field.currency_code',
                  'custom_field_settings.custom_field.custom_label',
                  'custom_field_settings.custom_field.custom_label_position',
                  'custom_field_settings.custom_field.date_value',
                  'custom_field_settings.custom_field.date_value.date',
                  'custom_field_settings.custom_field.date_value.date_time',
                  'custom_field_settings.custom_field.default_access_level',
                  'custom_field_settings.custom_field.description',
                  'custom_field_settings.custom_field.display_value',
                  'custom_field_settings.custom_field.enabled',
                  'custom_field_settings.custom_field.enum_options',
                  'custom_field_settings.custom_field.enum_options.color',
                  'custom_field_settings.custom_field.enum_options.enabled',
                  'custom_field_settings.custom_field.enum_options.name',
                  'custom_field_settings.custom_field.enum_value',
                  'custom_field_settings.custom_field.enum_value.color',
                  'custom_field_settings.custom_field.enum_value.enabled',
                  'custom_field_settings.custom_field.enum_value.name',
                  'custom_field_settings.custom_field.format',
                  'custom_field_settings.custom_field.has_notifications_enabled',
                  'custom_field_settings.custom_field.html_text_value',
                  'custom_field_settings.custom_field.id_prefix',
                  'custom_field_settings.custom_field.input_restrictions',
                  'custom_field_settings.custom_field.is_formula_field',
                  'custom_field_settings.custom_field.is_global_to_workspace',
                  'custom_field_settings.custom_field.is_lookup_field',
                  'custom_field_settings.custom_field.is_value_read_only',
                  'custom_field_settings.custom_field.multi_enum_values',
                  'custom_field_settings.custom_field.multi_enum_values.color',
                  'custom_field_settings.custom_field.multi_enum_values.enabled',
                  'custom_field_settings.custom_field.multi_enum_values.name',
                  'custom_field_settings.custom_field.name',
                  'custom_field_settings.custom_field.number_value',
                  'custom_field_settings.custom_field.people_value',
                  'custom_field_settings.custom_field.people_value.name',
                  'custom_field_settings.custom_field.precision',
                  'custom_field_settings.custom_field.privacy_setting',
                  'custom_field_settings.custom_field.reference_value',
                  'custom_field_settings.custom_field.reference_value.name',
                  'custom_field_settings.custom_field.representation_type',
                  'custom_field_settings.custom_field.resource_subtype',
                  'custom_field_settings.custom_field.text_value',
                  'custom_field_settings.custom_field.type',
                  'custom_field_settings.is_important',
                  'custom_field_settings.parent',
                  'custom_field_settings.parent.name',
                  'custom_field_settings.parent.resource_subtype',
                  'custom_field_settings.project',
                  'custom_field_settings.project.name',
                  'custom_field_settings.project.resource_subtype',
                  'custom_fields',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_lookup_field',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.representation_type',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'custom_type',
                  'custom_type.asana_created_type_identifier',
                  'custom_type.name',
                  'default_access_level',
                  'due_on',
                  'members',
                  'members.name',
                  'name',
                  'owner',
                  'owner.name',
                  'permalink_url',
                  'privacy_setting',
                  'project_templates',
                  'project_templates.name',
                  'public',
                  'resource_subtype',
                  'start_on',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: AddMembersRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: PortfolioResponseSchema.exactOptional() })),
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
              z.array(
                z.enum([
                  'archived',
                  'color',
                  'created_at',
                  'created_by',
                  'created_by.name',
                  'current_status_update',
                  'current_status_update.resource_subtype',
                  'current_status_update.title',
                  'custom_field_settings',
                  'custom_field_settings.custom_field',
                  'custom_field_settings.custom_field.asana_created_field',
                  'custom_field_settings.custom_field.created_by',
                  'custom_field_settings.custom_field.created_by.name',
                  'custom_field_settings.custom_field.currency_code',
                  'custom_field_settings.custom_field.custom_label',
                  'custom_field_settings.custom_field.custom_label_position',
                  'custom_field_settings.custom_field.date_value',
                  'custom_field_settings.custom_field.date_value.date',
                  'custom_field_settings.custom_field.date_value.date_time',
                  'custom_field_settings.custom_field.default_access_level',
                  'custom_field_settings.custom_field.description',
                  'custom_field_settings.custom_field.display_value',
                  'custom_field_settings.custom_field.enabled',
                  'custom_field_settings.custom_field.enum_options',
                  'custom_field_settings.custom_field.enum_options.color',
                  'custom_field_settings.custom_field.enum_options.enabled',
                  'custom_field_settings.custom_field.enum_options.name',
                  'custom_field_settings.custom_field.enum_value',
                  'custom_field_settings.custom_field.enum_value.color',
                  'custom_field_settings.custom_field.enum_value.enabled',
                  'custom_field_settings.custom_field.enum_value.name',
                  'custom_field_settings.custom_field.format',
                  'custom_field_settings.custom_field.has_notifications_enabled',
                  'custom_field_settings.custom_field.html_text_value',
                  'custom_field_settings.custom_field.id_prefix',
                  'custom_field_settings.custom_field.input_restrictions',
                  'custom_field_settings.custom_field.is_formula_field',
                  'custom_field_settings.custom_field.is_global_to_workspace',
                  'custom_field_settings.custom_field.is_lookup_field',
                  'custom_field_settings.custom_field.is_value_read_only',
                  'custom_field_settings.custom_field.multi_enum_values',
                  'custom_field_settings.custom_field.multi_enum_values.color',
                  'custom_field_settings.custom_field.multi_enum_values.enabled',
                  'custom_field_settings.custom_field.multi_enum_values.name',
                  'custom_field_settings.custom_field.name',
                  'custom_field_settings.custom_field.number_value',
                  'custom_field_settings.custom_field.people_value',
                  'custom_field_settings.custom_field.people_value.name',
                  'custom_field_settings.custom_field.precision',
                  'custom_field_settings.custom_field.privacy_setting',
                  'custom_field_settings.custom_field.reference_value',
                  'custom_field_settings.custom_field.reference_value.name',
                  'custom_field_settings.custom_field.representation_type',
                  'custom_field_settings.custom_field.resource_subtype',
                  'custom_field_settings.custom_field.text_value',
                  'custom_field_settings.custom_field.type',
                  'custom_field_settings.is_important',
                  'custom_field_settings.parent',
                  'custom_field_settings.parent.name',
                  'custom_field_settings.parent.resource_subtype',
                  'custom_field_settings.project',
                  'custom_field_settings.project.name',
                  'custom_field_settings.project.resource_subtype',
                  'custom_fields',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_lookup_field',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.representation_type',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'custom_type',
                  'custom_type.asana_created_type_identifier',
                  'custom_type.name',
                  'default_access_level',
                  'due_on',
                  'members',
                  'members.name',
                  'name',
                  'owner',
                  'owner.name',
                  'permalink_url',
                  'privacy_setting',
                  'project_templates',
                  'project_templates.name',
                  'public',
                  'resource_subtype',
                  'start_on',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: RemoveMembersRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: PortfolioResponseSchema.exactOptional() })),
  postPortfoliosPortfolioGidDuplicate: oc
    .route({
      method: 'POST',
      path: '/portfolios/{portfolio_gid}/duplicate',
      tags: ['Portfolios'],
      summary: 'Duplicate a portfolio',
      description:
        '<b>Required scope: </b><code>portfolios:write</code>\n\nCreates and returns a job that will asynchronously handle the duplication.',
      successStatus: 201,
      successDescription: 'Successfully created the job to handle duplication.',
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
              z.array(
                z.enum([
                  'dates_rollup_progress',
                  'dates_rollup_progress.total_tasks',
                  'dates_rollup_progress.updated_tasks',
                  'new_graph_export',
                  'new_graph_export.completed_at',
                  'new_graph_export.created_at',
                  'new_graph_export.download_url',
                  'new_portfolio',
                  'new_portfolio.name',
                  'new_portfolio.resource_subtype',
                  'new_project',
                  'new_project.name',
                  'new_project.resource_subtype',
                  'new_project_template',
                  'new_project_template.name',
                  'new_resource_export',
                  'new_resource_export.completed_at',
                  'new_resource_export.created_at',
                  'new_resource_export.download_url',
                  'new_task',
                  'new_task.created_by',
                  'new_task.name',
                  'new_task.resource_subtype',
                  'resource_subtype',
                  'status',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: PortfolioDuplicateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: JobCompactSchema.exactOptional() })),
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
              z.array(
                z.enum([
                  'html_text',
                  'permalink_url',
                  'project',
                  'project.name',
                  'project.resource_subtype',
                  'text',
                  'title',
                ]),
              ),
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
              z.array(
                z.enum([
                  'html_text',
                  'permalink_url',
                  'project',
                  'project.name',
                  'project.resource_subtype',
                  'text',
                  'title',
                ]),
              ),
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
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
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
              z.array(
                z.enum([
                  'html_text',
                  'permalink_url',
                  'project',
                  'project.name',
                  'project.resource_subtype',
                  'text',
                  'title',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: ProjectBriefRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: ProjectBriefResponseSchema.exactOptional() })),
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
              z.array(
                z.enum([
                  'access_level',
                  'member',
                  'member.name',
                  'parent',
                  'parent.name',
                  'parent.resource_subtype',
                  'project',
                  'project.name',
                  'project.resource_subtype',
                  'user',
                  'user.name',
                  'write_access',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: ProjectMembershipNormalResponseSchema.exactOptional() })),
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
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'access_level',
                  'member',
                  'member.name',
                  'offset',
                  'parent',
                  'parent.name',
                  'parent.resource_subtype',
                  'path',
                  'uri',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(ProjectMembershipCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  getProjectPortfolioSettingsProjectPortfolioSettingGid: oc
    .route({
      method: 'GET',
      path: '/project_portfolio_settings/{project_portfolio_setting_gid}',
      tags: ['Project portfolio settings'],
      summary: 'Get a project portfolio setting',
      description:
        '<b>Required scope: </b><code>project_portfolio_settings:read</code>\n\nReturns the complete project portfolio setting record for a single project portfolio setting.',
      successDescription: 'Successfully retrieved the requested project portfolio setting.',
    })
    .input(
      z.object({
        project_portfolio_setting_gid: z.string(),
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
              z.array(
                z.enum(['created_at', 'is_access_control_inherited', 'portfolio', 'project']),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: ProjectPortfolioSettingResponseSchema.exactOptional() })),
  putProjectPortfolioSettingsProjectPortfolioSettingGid: oc
    .route({
      method: 'PUT',
      path: '/project_portfolio_settings/{project_portfolio_setting_gid}',
      tags: ['Project portfolio settings'],
      summary: 'Update a project portfolio setting',
      description:
        '<b>Required scope: </b><code>project_portfolio_settings:write</code>\n\nAn existing project portfolio setting can be updated by making a PUT\nrequest on the URL for that setting. Only the fields provided in the\n`data` block will be updated; any unspecified fields will remain\nunchanged.\n\nReturns the complete updated project portfolio setting record.',
      successDescription: 'Successfully updated the project portfolio setting.',
    })
    .input(
      z.object({
        project_portfolio_setting_gid: z.string(),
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
              z.array(
                z.enum(['created_at', 'is_access_control_inherited', 'portfolio', 'project']),
              ),
            ),
          )
          .exactOptional(),
        data: ProjectPortfolioSettingUpdateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: ProjectPortfolioSettingResponseSchema.exactOptional() })),
  getProjectsProjectGidProjectPortfolioSettings: oc
    .route({
      method: 'GET',
      path: '/projects/{project_gid}/project_portfolio_settings',
      tags: ['Project portfolio settings'],
      summary: 'Get project portfolio settings for a project',
      description:
        '<b>Required scope: </b><code>project_portfolio_settings:read</code>\n\nReturns a compact representation of all of the project portfolio settings for the given project.',
      successDescription:
        "Successfully retrieved the requested project's project portfolio settings.",
    })
    .input(
      z.object({
        project_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'created_at',
                  'is_access_control_inherited',
                  'offset',
                  'path',
                  'portfolio',
                  'project',
                  'uri',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(ProjectPortfolioSettingCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  getPortfoliosPortfolioGidProjectPortfolioSettings: oc
    .route({
      method: 'GET',
      path: '/portfolios/{portfolio_gid}/project_portfolio_settings',
      tags: ['Project portfolio settings'],
      summary: 'Get project portfolio settings for a portfolio',
      description:
        '<b>Required scope: </b><code>project_portfolio_settings:read</code>\n\nReturns a compact representation of all of the project portfolio settings for the given portfolio.',
      successDescription:
        "Successfully retrieved the requested portfolio's project portfolio settings.",
    })
    .input(
      z.object({
        portfolio_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'created_at',
                  'is_access_control_inherited',
                  'offset',
                  'path',
                  'portfolio',
                  'project',
                  'uri',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(ProjectPortfolioSettingCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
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
              z.array(
                z.enum([
                  'author',
                  'author.name',
                  'color',
                  'created_at',
                  'created_by',
                  'created_by.name',
                  'html_text',
                  'modified_at',
                  'text',
                  'title',
                ]),
              ),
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
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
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
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'author',
                  'author.name',
                  'color',
                  'created_at',
                  'created_by',
                  'created_by.name',
                  'html_text',
                  'modified_at',
                  'offset',
                  'path',
                  'text',
                  'title',
                  'uri',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(ProjectStatusCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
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
              z.array(
                z.enum([
                  'author',
                  'author.name',
                  'color',
                  'created_at',
                  'created_by',
                  'created_by.name',
                  'html_text',
                  'modified_at',
                  'text',
                  'title',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: ProjectStatusRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: ProjectStatusResponseSchema.exactOptional() })),
  getProjectTemplatesProjectTemplateGid: oc
    .route({
      method: 'GET',
      path: '/project_templates/{project_template_gid}',
      tags: ['Project templates'],
      summary: 'Get a project template',
      description:
        '<b>Required scope: </b><code>project_templates:read</code>\n\nReturns the complete project template record for a single project template.',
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
              z.array(
                z.enum([
                  'color',
                  'description',
                  'html_description',
                  'name',
                  'owner',
                  'public',
                  'requested_dates',
                  'requested_dates.description',
                  'requested_dates.name',
                  'requested_roles',
                  'requested_roles.name',
                  'team',
                  'team.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: ProjectTemplateResponseSchema.exactOptional() })),
  deleteProjectTemplatesProjectTemplateGid: oc
    .route({
      method: 'DELETE',
      path: '/project_templates/{project_template_gid}',
      tags: ['Project templates'],
      summary: 'Delete a project template',
      description:
        'A specific, existing project template can be deleted by making a DELETE request on the URL for that project template.\n\nReturns an empty data record.',
      successDescription: 'Successfully deleted the specified project template.',
    })
    .input(
      z.object({
        project_template_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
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
        '<b>Required scope: </b><code>project_templates:read</code>\n\nReturns the compact project template records for all project templates in the given team or workspace.',
      successDescription:
        "Successfully retrieved the requested team's or workspace's project templates.",
    })
    .input(
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        workspace: z.string().exactOptional(),
        team: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'color',
                  'description',
                  'html_description',
                  'name',
                  'offset',
                  'owner',
                  'path',
                  'public',
                  'requested_dates',
                  'requested_dates.description',
                  'requested_dates.name',
                  'requested_roles',
                  'requested_roles.name',
                  'team',
                  'team.name',
                  'uri',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(ProjectTemplateCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  getTeamsTeamGidProjectTemplates: oc
    .route({
      method: 'GET',
      path: '/teams/{team_gid}/project_templates',
      tags: ['Project templates'],
      summary: "Get a team's project templates",
      description:
        '<b>Required scope: </b><code>project_templates:read</code>\n\nReturns the compact project template records for all project templates in the team.',
      successDescription: "Successfully retrieved the requested team's project templates.",
    })
    .input(
      z.object({
        team_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'color',
                  'description',
                  'html_description',
                  'name',
                  'offset',
                  'owner',
                  'path',
                  'public',
                  'requested_dates',
                  'requested_dates.description',
                  'requested_dates.name',
                  'requested_roles',
                  'requested_roles.name',
                  'team',
                  'team.name',
                  'uri',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(ProjectTemplateCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  postProjectTemplatesProjectTemplateGidInstantiateProject: oc
    .route({
      method: 'POST',
      path: '/project_templates/{project_template_gid}/instantiateProject',
      tags: ['Project templates'],
      summary: 'Instantiate a project from a project template',
      description:
        '<b>Required scope: </b><code>projects:write</code>\n\nCreates and returns a job that will asynchronously handle the project instantiation.\n\nTo form this request, it is recommended to first make a request to [get a project template](/reference/getprojecttemplate). Then, from the response, copy the `gid` from the object in the `requested_dates` array. This `gid` should be used in `requested_dates` to instantiate a project.\n\n_Note: The body of this request will differ if your workspace is an organization. To determine if your workspace is an organization, use the [is_organization](/reference/workspaces) parameter._',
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
              z.array(
                z.enum([
                  'dates_rollup_progress',
                  'dates_rollup_progress.total_tasks',
                  'dates_rollup_progress.updated_tasks',
                  'new_graph_export',
                  'new_graph_export.completed_at',
                  'new_graph_export.created_at',
                  'new_graph_export.download_url',
                  'new_portfolio',
                  'new_portfolio.name',
                  'new_portfolio.resource_subtype',
                  'new_project',
                  'new_project.name',
                  'new_project.resource_subtype',
                  'new_project_template',
                  'new_project_template.name',
                  'new_resource_export',
                  'new_resource_export.completed_at',
                  'new_resource_export.created_at',
                  'new_resource_export.download_url',
                  'new_task',
                  'new_task.created_by',
                  'new_task.name',
                  'new_task.resource_subtype',
                  'resource_subtype',
                  'status',
                ]),
              ),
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
        '<b>Required scope: </b><code>projects:read</code>\n\nReturns the compact project records for some filtered set of projects. Use one or more of the parameters provided to filter the projects returned.\n*Note: This endpoint may timeout for large domains. Try filtering by team!*\n**The `team` filter is deprecated.** Please use `GET /memberships` with `{ member: team, resource_subtype: project_membership }` to find projects shared with a team.',
      successDescription: 'Successfully retrieved projects.',
    })
    .input(
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        workspace: z.string().exactOptional(),
        team: z.string().exactOptional(),
        archived: z.stringbool().exactOptional(),
        custom_type: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'archived',
                  'color',
                  'completed',
                  'completed_at',
                  'completed_by',
                  'completed_by.name',
                  'created_at',
                  'created_from_template',
                  'created_from_template.name',
                  'current_status',
                  'current_status.author',
                  'current_status.author.name',
                  'current_status.color',
                  'current_status.created_at',
                  'current_status.created_by',
                  'current_status.created_by.name',
                  'current_status.html_text',
                  'current_status.modified_at',
                  'current_status.text',
                  'current_status.title',
                  'current_status_update',
                  'current_status_update.resource_subtype',
                  'current_status_update.title',
                  'custom_field_settings',
                  'custom_field_settings.custom_field',
                  'custom_field_settings.custom_field.asana_created_field',
                  'custom_field_settings.custom_field.created_by',
                  'custom_field_settings.custom_field.created_by.name',
                  'custom_field_settings.custom_field.currency_code',
                  'custom_field_settings.custom_field.custom_label',
                  'custom_field_settings.custom_field.custom_label_position',
                  'custom_field_settings.custom_field.date_value',
                  'custom_field_settings.custom_field.date_value.date',
                  'custom_field_settings.custom_field.date_value.date_time',
                  'custom_field_settings.custom_field.default_access_level',
                  'custom_field_settings.custom_field.description',
                  'custom_field_settings.custom_field.display_value',
                  'custom_field_settings.custom_field.enabled',
                  'custom_field_settings.custom_field.enum_options',
                  'custom_field_settings.custom_field.enum_options.color',
                  'custom_field_settings.custom_field.enum_options.enabled',
                  'custom_field_settings.custom_field.enum_options.name',
                  'custom_field_settings.custom_field.enum_value',
                  'custom_field_settings.custom_field.enum_value.color',
                  'custom_field_settings.custom_field.enum_value.enabled',
                  'custom_field_settings.custom_field.enum_value.name',
                  'custom_field_settings.custom_field.format',
                  'custom_field_settings.custom_field.has_notifications_enabled',
                  'custom_field_settings.custom_field.html_text_value',
                  'custom_field_settings.custom_field.id_prefix',
                  'custom_field_settings.custom_field.input_restrictions',
                  'custom_field_settings.custom_field.is_formula_field',
                  'custom_field_settings.custom_field.is_global_to_workspace',
                  'custom_field_settings.custom_field.is_lookup_field',
                  'custom_field_settings.custom_field.is_value_read_only',
                  'custom_field_settings.custom_field.multi_enum_values',
                  'custom_field_settings.custom_field.multi_enum_values.color',
                  'custom_field_settings.custom_field.multi_enum_values.enabled',
                  'custom_field_settings.custom_field.multi_enum_values.name',
                  'custom_field_settings.custom_field.name',
                  'custom_field_settings.custom_field.number_value',
                  'custom_field_settings.custom_field.people_value',
                  'custom_field_settings.custom_field.people_value.name',
                  'custom_field_settings.custom_field.precision',
                  'custom_field_settings.custom_field.privacy_setting',
                  'custom_field_settings.custom_field.reference_value',
                  'custom_field_settings.custom_field.reference_value.name',
                  'custom_field_settings.custom_field.representation_type',
                  'custom_field_settings.custom_field.resource_subtype',
                  'custom_field_settings.custom_field.text_value',
                  'custom_field_settings.custom_field.type',
                  'custom_field_settings.is_important',
                  'custom_field_settings.parent',
                  'custom_field_settings.parent.name',
                  'custom_field_settings.parent.resource_subtype',
                  'custom_field_settings.project',
                  'custom_field_settings.project.name',
                  'custom_field_settings.project.resource_subtype',
                  'custom_fields',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_lookup_field',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.representation_type',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'custom_type',
                  'custom_type.asana_created_type_identifier',
                  'custom_type.name',
                  'default_access_level',
                  'default_view',
                  'due_date',
                  'due_on',
                  'followers',
                  'followers.name',
                  'html_notes',
                  'icon',
                  'members',
                  'members.name',
                  'minimum_access_level_for_customization',
                  'minimum_access_level_for_sharing',
                  'modified_at',
                  'name',
                  'notes',
                  'offset',
                  'owner',
                  'path',
                  'permalink_url',
                  'privacy_setting',
                  'project_brief',
                  'public',
                  'resource_subtype',
                  'start_on',
                  'team',
                  'team.name',
                  'uri',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(ProjectCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  postProjects: oc
    .route({
      method: 'POST',
      path: '/projects',
      tags: ['Projects'],
      summary: 'Create a project',
      description:
        '<b>Required scope: </b><code>projects:write</code>\n\nCreate a new project in a workspace or team.\n\nEvery project is required to be created in a specific workspace or\norganization, and this cannot be changed once set. Note that you can use\nthe `workspace` parameter regardless of whether or not it is an\norganization.\n\nIf the workspace for your project is an organization, you must also\nsupply a `team` to share the project with.\n\nReturns the full record of the newly created project.\n\n**Deprecation notice:** The `team` parameter and the `private_to_team`\nvalue for `privacy_setting` are deprecated. When either is included in\nthe request, the `Asana-Change` response header will indicate an affected\ndeprecation. Clients should switch to using `POST /memberships` with\n`{ parent: project, member: team }` to share a project with a team after\ncreation.',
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
              z.array(
                z.enum([
                  'archived',
                  'color',
                  'completed',
                  'completed_at',
                  'completed_by',
                  'completed_by.name',
                  'created_at',
                  'created_from_template',
                  'created_from_template.name',
                  'current_status',
                  'current_status.author',
                  'current_status.author.name',
                  'current_status.color',
                  'current_status.created_at',
                  'current_status.created_by',
                  'current_status.created_by.name',
                  'current_status.html_text',
                  'current_status.modified_at',
                  'current_status.text',
                  'current_status.title',
                  'current_status_update',
                  'current_status_update.resource_subtype',
                  'current_status_update.title',
                  'custom_field_settings',
                  'custom_field_settings.custom_field',
                  'custom_field_settings.custom_field.asana_created_field',
                  'custom_field_settings.custom_field.created_by',
                  'custom_field_settings.custom_field.created_by.name',
                  'custom_field_settings.custom_field.currency_code',
                  'custom_field_settings.custom_field.custom_label',
                  'custom_field_settings.custom_field.custom_label_position',
                  'custom_field_settings.custom_field.date_value',
                  'custom_field_settings.custom_field.date_value.date',
                  'custom_field_settings.custom_field.date_value.date_time',
                  'custom_field_settings.custom_field.default_access_level',
                  'custom_field_settings.custom_field.description',
                  'custom_field_settings.custom_field.display_value',
                  'custom_field_settings.custom_field.enabled',
                  'custom_field_settings.custom_field.enum_options',
                  'custom_field_settings.custom_field.enum_options.color',
                  'custom_field_settings.custom_field.enum_options.enabled',
                  'custom_field_settings.custom_field.enum_options.name',
                  'custom_field_settings.custom_field.enum_value',
                  'custom_field_settings.custom_field.enum_value.color',
                  'custom_field_settings.custom_field.enum_value.enabled',
                  'custom_field_settings.custom_field.enum_value.name',
                  'custom_field_settings.custom_field.format',
                  'custom_field_settings.custom_field.has_notifications_enabled',
                  'custom_field_settings.custom_field.html_text_value',
                  'custom_field_settings.custom_field.id_prefix',
                  'custom_field_settings.custom_field.input_restrictions',
                  'custom_field_settings.custom_field.is_formula_field',
                  'custom_field_settings.custom_field.is_global_to_workspace',
                  'custom_field_settings.custom_field.is_lookup_field',
                  'custom_field_settings.custom_field.is_value_read_only',
                  'custom_field_settings.custom_field.multi_enum_values',
                  'custom_field_settings.custom_field.multi_enum_values.color',
                  'custom_field_settings.custom_field.multi_enum_values.enabled',
                  'custom_field_settings.custom_field.multi_enum_values.name',
                  'custom_field_settings.custom_field.name',
                  'custom_field_settings.custom_field.number_value',
                  'custom_field_settings.custom_field.people_value',
                  'custom_field_settings.custom_field.people_value.name',
                  'custom_field_settings.custom_field.precision',
                  'custom_field_settings.custom_field.privacy_setting',
                  'custom_field_settings.custom_field.reference_value',
                  'custom_field_settings.custom_field.reference_value.name',
                  'custom_field_settings.custom_field.representation_type',
                  'custom_field_settings.custom_field.resource_subtype',
                  'custom_field_settings.custom_field.text_value',
                  'custom_field_settings.custom_field.type',
                  'custom_field_settings.is_important',
                  'custom_field_settings.parent',
                  'custom_field_settings.parent.name',
                  'custom_field_settings.parent.resource_subtype',
                  'custom_field_settings.project',
                  'custom_field_settings.project.name',
                  'custom_field_settings.project.resource_subtype',
                  'custom_fields',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_lookup_field',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.representation_type',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'custom_type',
                  'custom_type.asana_created_type_identifier',
                  'custom_type.name',
                  'default_access_level',
                  'default_view',
                  'due_date',
                  'due_on',
                  'followers',
                  'followers.name',
                  'html_notes',
                  'icon',
                  'members',
                  'members.name',
                  'minimum_access_level_for_customization',
                  'minimum_access_level_for_sharing',
                  'modified_at',
                  'name',
                  'notes',
                  'owner',
                  'permalink_url',
                  'privacy_setting',
                  'project_brief',
                  'public',
                  'resource_subtype',
                  'start_on',
                  'team',
                  'team.name',
                  'workspace',
                  'workspace.name',
                ]),
              ),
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
      description:
        '<b>Required scope: </b><code>projects:read</code>\n\n<table>\n  <tr>\n    <th>Field</th>\n    <th>Required Scope</th>\n  </tr>\n  <tr>\n    <td><code>team</code></td>\n    <td><code>teams:read</code></td>\n  </tr>\n  <tr>\n    <td><code>custom_type</code></td>\n    <td><code>custom_types:read</code></td>\n  </tr>\n</table>\n\nReturns the complete project record for a single project.',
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
              z.array(
                z.enum([
                  'archived',
                  'color',
                  'completed',
                  'completed_at',
                  'completed_by',
                  'completed_by.name',
                  'created_at',
                  'created_from_template',
                  'created_from_template.name',
                  'current_status',
                  'current_status.author',
                  'current_status.author.name',
                  'current_status.color',
                  'current_status.created_at',
                  'current_status.created_by',
                  'current_status.created_by.name',
                  'current_status.html_text',
                  'current_status.modified_at',
                  'current_status.text',
                  'current_status.title',
                  'current_status_update',
                  'current_status_update.resource_subtype',
                  'current_status_update.title',
                  'custom_field_settings',
                  'custom_field_settings.custom_field',
                  'custom_field_settings.custom_field.asana_created_field',
                  'custom_field_settings.custom_field.created_by',
                  'custom_field_settings.custom_field.created_by.name',
                  'custom_field_settings.custom_field.currency_code',
                  'custom_field_settings.custom_field.custom_label',
                  'custom_field_settings.custom_field.custom_label_position',
                  'custom_field_settings.custom_field.date_value',
                  'custom_field_settings.custom_field.date_value.date',
                  'custom_field_settings.custom_field.date_value.date_time',
                  'custom_field_settings.custom_field.default_access_level',
                  'custom_field_settings.custom_field.description',
                  'custom_field_settings.custom_field.display_value',
                  'custom_field_settings.custom_field.enabled',
                  'custom_field_settings.custom_field.enum_options',
                  'custom_field_settings.custom_field.enum_options.color',
                  'custom_field_settings.custom_field.enum_options.enabled',
                  'custom_field_settings.custom_field.enum_options.name',
                  'custom_field_settings.custom_field.enum_value',
                  'custom_field_settings.custom_field.enum_value.color',
                  'custom_field_settings.custom_field.enum_value.enabled',
                  'custom_field_settings.custom_field.enum_value.name',
                  'custom_field_settings.custom_field.format',
                  'custom_field_settings.custom_field.has_notifications_enabled',
                  'custom_field_settings.custom_field.html_text_value',
                  'custom_field_settings.custom_field.id_prefix',
                  'custom_field_settings.custom_field.input_restrictions',
                  'custom_field_settings.custom_field.is_formula_field',
                  'custom_field_settings.custom_field.is_global_to_workspace',
                  'custom_field_settings.custom_field.is_lookup_field',
                  'custom_field_settings.custom_field.is_value_read_only',
                  'custom_field_settings.custom_field.multi_enum_values',
                  'custom_field_settings.custom_field.multi_enum_values.color',
                  'custom_field_settings.custom_field.multi_enum_values.enabled',
                  'custom_field_settings.custom_field.multi_enum_values.name',
                  'custom_field_settings.custom_field.name',
                  'custom_field_settings.custom_field.number_value',
                  'custom_field_settings.custom_field.people_value',
                  'custom_field_settings.custom_field.people_value.name',
                  'custom_field_settings.custom_field.precision',
                  'custom_field_settings.custom_field.privacy_setting',
                  'custom_field_settings.custom_field.reference_value',
                  'custom_field_settings.custom_field.reference_value.name',
                  'custom_field_settings.custom_field.representation_type',
                  'custom_field_settings.custom_field.resource_subtype',
                  'custom_field_settings.custom_field.text_value',
                  'custom_field_settings.custom_field.type',
                  'custom_field_settings.is_important',
                  'custom_field_settings.parent',
                  'custom_field_settings.parent.name',
                  'custom_field_settings.parent.resource_subtype',
                  'custom_field_settings.project',
                  'custom_field_settings.project.name',
                  'custom_field_settings.project.resource_subtype',
                  'custom_fields',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_lookup_field',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.representation_type',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'custom_type',
                  'custom_type.asana_created_type_identifier',
                  'custom_type.name',
                  'default_access_level',
                  'default_view',
                  'due_date',
                  'due_on',
                  'followers',
                  'followers.name',
                  'html_notes',
                  'icon',
                  'members',
                  'members.name',
                  'minimum_access_level_for_customization',
                  'minimum_access_level_for_sharing',
                  'modified_at',
                  'name',
                  'notes',
                  'owner',
                  'permalink_url',
                  'privacy_setting',
                  'project_brief',
                  'public',
                  'resource_subtype',
                  'start_on',
                  'team',
                  'team.name',
                  'workspace',
                  'workspace.name',
                ]),
              ),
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
        '<b>Required scope: </b><code>projects:write</code>\n\nA specific, existing project can be updated by making a PUT request on\nthe URL for that project. Only the fields provided in the `data` block\nwill be updated; any unspecified fields will remain unchanged.\n\nWhen using this method, it is best to specify only those fields you wish\nto change, or else you may overwrite changes made by another user since\nyou last retrieved the task.\n\nReturns the complete updated project record.\n\n**Deprecation notice:** Updating the `team` field is deprecated. When this\nfield is included in the request, the `Asana-Change` response header will\nindicate an affected deprecation. Clients should switch to using\n`POST /memberships` with `{ parent: project, member: team }` to share a\nproject with a team.',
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
              z.array(
                z.enum([
                  'archived',
                  'color',
                  'completed',
                  'completed_at',
                  'completed_by',
                  'completed_by.name',
                  'created_at',
                  'created_from_template',
                  'created_from_template.name',
                  'current_status',
                  'current_status.author',
                  'current_status.author.name',
                  'current_status.color',
                  'current_status.created_at',
                  'current_status.created_by',
                  'current_status.created_by.name',
                  'current_status.html_text',
                  'current_status.modified_at',
                  'current_status.text',
                  'current_status.title',
                  'current_status_update',
                  'current_status_update.resource_subtype',
                  'current_status_update.title',
                  'custom_field_settings',
                  'custom_field_settings.custom_field',
                  'custom_field_settings.custom_field.asana_created_field',
                  'custom_field_settings.custom_field.created_by',
                  'custom_field_settings.custom_field.created_by.name',
                  'custom_field_settings.custom_field.currency_code',
                  'custom_field_settings.custom_field.custom_label',
                  'custom_field_settings.custom_field.custom_label_position',
                  'custom_field_settings.custom_field.date_value',
                  'custom_field_settings.custom_field.date_value.date',
                  'custom_field_settings.custom_field.date_value.date_time',
                  'custom_field_settings.custom_field.default_access_level',
                  'custom_field_settings.custom_field.description',
                  'custom_field_settings.custom_field.display_value',
                  'custom_field_settings.custom_field.enabled',
                  'custom_field_settings.custom_field.enum_options',
                  'custom_field_settings.custom_field.enum_options.color',
                  'custom_field_settings.custom_field.enum_options.enabled',
                  'custom_field_settings.custom_field.enum_options.name',
                  'custom_field_settings.custom_field.enum_value',
                  'custom_field_settings.custom_field.enum_value.color',
                  'custom_field_settings.custom_field.enum_value.enabled',
                  'custom_field_settings.custom_field.enum_value.name',
                  'custom_field_settings.custom_field.format',
                  'custom_field_settings.custom_field.has_notifications_enabled',
                  'custom_field_settings.custom_field.html_text_value',
                  'custom_field_settings.custom_field.id_prefix',
                  'custom_field_settings.custom_field.input_restrictions',
                  'custom_field_settings.custom_field.is_formula_field',
                  'custom_field_settings.custom_field.is_global_to_workspace',
                  'custom_field_settings.custom_field.is_lookup_field',
                  'custom_field_settings.custom_field.is_value_read_only',
                  'custom_field_settings.custom_field.multi_enum_values',
                  'custom_field_settings.custom_field.multi_enum_values.color',
                  'custom_field_settings.custom_field.multi_enum_values.enabled',
                  'custom_field_settings.custom_field.multi_enum_values.name',
                  'custom_field_settings.custom_field.name',
                  'custom_field_settings.custom_field.number_value',
                  'custom_field_settings.custom_field.people_value',
                  'custom_field_settings.custom_field.people_value.name',
                  'custom_field_settings.custom_field.precision',
                  'custom_field_settings.custom_field.privacy_setting',
                  'custom_field_settings.custom_field.reference_value',
                  'custom_field_settings.custom_field.reference_value.name',
                  'custom_field_settings.custom_field.representation_type',
                  'custom_field_settings.custom_field.resource_subtype',
                  'custom_field_settings.custom_field.text_value',
                  'custom_field_settings.custom_field.type',
                  'custom_field_settings.is_important',
                  'custom_field_settings.parent',
                  'custom_field_settings.parent.name',
                  'custom_field_settings.parent.resource_subtype',
                  'custom_field_settings.project',
                  'custom_field_settings.project.name',
                  'custom_field_settings.project.resource_subtype',
                  'custom_fields',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_lookup_field',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.representation_type',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'custom_type',
                  'custom_type.asana_created_type_identifier',
                  'custom_type.name',
                  'default_access_level',
                  'default_view',
                  'due_date',
                  'due_on',
                  'followers',
                  'followers.name',
                  'html_notes',
                  'icon',
                  'members',
                  'members.name',
                  'minimum_access_level_for_customization',
                  'minimum_access_level_for_sharing',
                  'modified_at',
                  'name',
                  'notes',
                  'owner',
                  'permalink_url',
                  'privacy_setting',
                  'project_brief',
                  'public',
                  'resource_subtype',
                  'start_on',
                  'team',
                  'team.name',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: ProjectUpdateRequestSchema.exactOptional(),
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
        '<b>Required scope: </b><code>projects:delete</code>\n\nA specific, existing project can be deleted by making a DELETE request on\nthe URL for that project.\n\nReturns an empty data record.',
      successDescription: 'Successfully deleted the specified project.',
    })
    .input(
      z.object({
        project_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  postProjectsProjectGidDuplicate: oc
    .route({
      method: 'POST',
      path: '/projects/{project_gid}/duplicate',
      tags: ['Projects'],
      summary: 'Duplicate a project',
      description:
        '<b>Required scope: </b><code>projects:write</code>\n\nCreates and returns a job that will asynchronously handle the duplication.',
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
              z.array(
                z.enum([
                  'dates_rollup_progress',
                  'dates_rollup_progress.total_tasks',
                  'dates_rollup_progress.updated_tasks',
                  'new_graph_export',
                  'new_graph_export.completed_at',
                  'new_graph_export.created_at',
                  'new_graph_export.download_url',
                  'new_portfolio',
                  'new_portfolio.name',
                  'new_portfolio.resource_subtype',
                  'new_project',
                  'new_project.name',
                  'new_project.resource_subtype',
                  'new_project_template',
                  'new_project_template.name',
                  'new_resource_export',
                  'new_resource_export.completed_at',
                  'new_resource_export.created_at',
                  'new_resource_export.download_url',
                  'new_task',
                  'new_task.created_by',
                  'new_task.name',
                  'new_task.resource_subtype',
                  'resource_subtype',
                  'status',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: ProjectDuplicateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: JobCompactSchema.exactOptional() })),
  getTasksTaskGidProjects: oc
    .route({
      method: 'GET',
      path: '/tasks/{task_gid}/projects',
      tags: ['Projects'],
      summary: 'Get projects a task is in',
      description:
        '<b>Required scope: </b><code>projects:read</code>\n\nReturns a compact representation of all of the projects the task is in.',
      successDescription: 'Successfully retrieved the projects for the given task.',
    })
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        include_inherited_projects: z.stringbool().default(false).exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'archived',
                  'color',
                  'completed',
                  'completed_at',
                  'completed_by',
                  'completed_by.name',
                  'created_at',
                  'created_from_template',
                  'created_from_template.name',
                  'current_status',
                  'current_status.author',
                  'current_status.author.name',
                  'current_status.color',
                  'current_status.created_at',
                  'current_status.created_by',
                  'current_status.created_by.name',
                  'current_status.html_text',
                  'current_status.modified_at',
                  'current_status.text',
                  'current_status.title',
                  'current_status_update',
                  'current_status_update.resource_subtype',
                  'current_status_update.title',
                  'custom_field_settings',
                  'custom_field_settings.custom_field',
                  'custom_field_settings.custom_field.asana_created_field',
                  'custom_field_settings.custom_field.created_by',
                  'custom_field_settings.custom_field.created_by.name',
                  'custom_field_settings.custom_field.currency_code',
                  'custom_field_settings.custom_field.custom_label',
                  'custom_field_settings.custom_field.custom_label_position',
                  'custom_field_settings.custom_field.date_value',
                  'custom_field_settings.custom_field.date_value.date',
                  'custom_field_settings.custom_field.date_value.date_time',
                  'custom_field_settings.custom_field.default_access_level',
                  'custom_field_settings.custom_field.description',
                  'custom_field_settings.custom_field.display_value',
                  'custom_field_settings.custom_field.enabled',
                  'custom_field_settings.custom_field.enum_options',
                  'custom_field_settings.custom_field.enum_options.color',
                  'custom_field_settings.custom_field.enum_options.enabled',
                  'custom_field_settings.custom_field.enum_options.name',
                  'custom_field_settings.custom_field.enum_value',
                  'custom_field_settings.custom_field.enum_value.color',
                  'custom_field_settings.custom_field.enum_value.enabled',
                  'custom_field_settings.custom_field.enum_value.name',
                  'custom_field_settings.custom_field.format',
                  'custom_field_settings.custom_field.has_notifications_enabled',
                  'custom_field_settings.custom_field.html_text_value',
                  'custom_field_settings.custom_field.id_prefix',
                  'custom_field_settings.custom_field.input_restrictions',
                  'custom_field_settings.custom_field.is_formula_field',
                  'custom_field_settings.custom_field.is_global_to_workspace',
                  'custom_field_settings.custom_field.is_lookup_field',
                  'custom_field_settings.custom_field.is_value_read_only',
                  'custom_field_settings.custom_field.multi_enum_values',
                  'custom_field_settings.custom_field.multi_enum_values.color',
                  'custom_field_settings.custom_field.multi_enum_values.enabled',
                  'custom_field_settings.custom_field.multi_enum_values.name',
                  'custom_field_settings.custom_field.name',
                  'custom_field_settings.custom_field.number_value',
                  'custom_field_settings.custom_field.people_value',
                  'custom_field_settings.custom_field.people_value.name',
                  'custom_field_settings.custom_field.precision',
                  'custom_field_settings.custom_field.privacy_setting',
                  'custom_field_settings.custom_field.reference_value',
                  'custom_field_settings.custom_field.reference_value.name',
                  'custom_field_settings.custom_field.representation_type',
                  'custom_field_settings.custom_field.resource_subtype',
                  'custom_field_settings.custom_field.text_value',
                  'custom_field_settings.custom_field.type',
                  'custom_field_settings.is_important',
                  'custom_field_settings.parent',
                  'custom_field_settings.parent.name',
                  'custom_field_settings.parent.resource_subtype',
                  'custom_field_settings.project',
                  'custom_field_settings.project.name',
                  'custom_field_settings.project.resource_subtype',
                  'custom_fields',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_lookup_field',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.representation_type',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'custom_type',
                  'custom_type.asana_created_type_identifier',
                  'custom_type.name',
                  'default_access_level',
                  'default_view',
                  'due_date',
                  'due_on',
                  'followers',
                  'followers.name',
                  'html_notes',
                  'icon',
                  'members',
                  'members.name',
                  'minimum_access_level_for_customization',
                  'minimum_access_level_for_sharing',
                  'modified_at',
                  'name',
                  'notes',
                  'offset',
                  'owner',
                  'path',
                  'permalink_url',
                  'privacy_setting',
                  'project_brief',
                  'public',
                  'resource_subtype',
                  'start_on',
                  'team',
                  'team.name',
                  'uri',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(ProjectCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  getTeamsTeamGidProjects: oc
    .route({
      method: 'GET',
      path: '/teams/{team_gid}/projects',
      tags: ['Projects'],
      summary: "Get a team's projects",
      description:
        '<b>Required scope: </b><code>projects:read</code>\n\nReturns the compact project records for all projects in the team.',
      successDescription: "Successfully retrieved the requested team's projects.",
    })
    .input(
      z.object({
        team_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        archived: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'archived',
                  'color',
                  'completed',
                  'completed_at',
                  'completed_by',
                  'completed_by.name',
                  'created_at',
                  'created_from_template',
                  'created_from_template.name',
                  'current_status',
                  'current_status.author',
                  'current_status.author.name',
                  'current_status.color',
                  'current_status.created_at',
                  'current_status.created_by',
                  'current_status.created_by.name',
                  'current_status.html_text',
                  'current_status.modified_at',
                  'current_status.text',
                  'current_status.title',
                  'current_status_update',
                  'current_status_update.resource_subtype',
                  'current_status_update.title',
                  'custom_field_settings',
                  'custom_field_settings.custom_field',
                  'custom_field_settings.custom_field.asana_created_field',
                  'custom_field_settings.custom_field.created_by',
                  'custom_field_settings.custom_field.created_by.name',
                  'custom_field_settings.custom_field.currency_code',
                  'custom_field_settings.custom_field.custom_label',
                  'custom_field_settings.custom_field.custom_label_position',
                  'custom_field_settings.custom_field.date_value',
                  'custom_field_settings.custom_field.date_value.date',
                  'custom_field_settings.custom_field.date_value.date_time',
                  'custom_field_settings.custom_field.default_access_level',
                  'custom_field_settings.custom_field.description',
                  'custom_field_settings.custom_field.display_value',
                  'custom_field_settings.custom_field.enabled',
                  'custom_field_settings.custom_field.enum_options',
                  'custom_field_settings.custom_field.enum_options.color',
                  'custom_field_settings.custom_field.enum_options.enabled',
                  'custom_field_settings.custom_field.enum_options.name',
                  'custom_field_settings.custom_field.enum_value',
                  'custom_field_settings.custom_field.enum_value.color',
                  'custom_field_settings.custom_field.enum_value.enabled',
                  'custom_field_settings.custom_field.enum_value.name',
                  'custom_field_settings.custom_field.format',
                  'custom_field_settings.custom_field.has_notifications_enabled',
                  'custom_field_settings.custom_field.html_text_value',
                  'custom_field_settings.custom_field.id_prefix',
                  'custom_field_settings.custom_field.input_restrictions',
                  'custom_field_settings.custom_field.is_formula_field',
                  'custom_field_settings.custom_field.is_global_to_workspace',
                  'custom_field_settings.custom_field.is_lookup_field',
                  'custom_field_settings.custom_field.is_value_read_only',
                  'custom_field_settings.custom_field.multi_enum_values',
                  'custom_field_settings.custom_field.multi_enum_values.color',
                  'custom_field_settings.custom_field.multi_enum_values.enabled',
                  'custom_field_settings.custom_field.multi_enum_values.name',
                  'custom_field_settings.custom_field.name',
                  'custom_field_settings.custom_field.number_value',
                  'custom_field_settings.custom_field.people_value',
                  'custom_field_settings.custom_field.people_value.name',
                  'custom_field_settings.custom_field.precision',
                  'custom_field_settings.custom_field.privacy_setting',
                  'custom_field_settings.custom_field.reference_value',
                  'custom_field_settings.custom_field.reference_value.name',
                  'custom_field_settings.custom_field.representation_type',
                  'custom_field_settings.custom_field.resource_subtype',
                  'custom_field_settings.custom_field.text_value',
                  'custom_field_settings.custom_field.type',
                  'custom_field_settings.is_important',
                  'custom_field_settings.parent',
                  'custom_field_settings.parent.name',
                  'custom_field_settings.parent.resource_subtype',
                  'custom_field_settings.project',
                  'custom_field_settings.project.name',
                  'custom_field_settings.project.resource_subtype',
                  'custom_fields',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_lookup_field',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.representation_type',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'custom_type',
                  'custom_type.asana_created_type_identifier',
                  'custom_type.name',
                  'default_access_level',
                  'default_view',
                  'due_date',
                  'due_on',
                  'followers',
                  'followers.name',
                  'html_notes',
                  'icon',
                  'members',
                  'members.name',
                  'minimum_access_level_for_customization',
                  'minimum_access_level_for_sharing',
                  'modified_at',
                  'name',
                  'notes',
                  'offset',
                  'owner',
                  'path',
                  'permalink_url',
                  'privacy_setting',
                  'project_brief',
                  'public',
                  'resource_subtype',
                  'start_on',
                  'team',
                  'team.name',
                  'uri',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(ProjectCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  postTeamsTeamGidProjects: oc
    .route({
      method: 'POST',
      path: '/teams/{team_gid}/projects',
      tags: ['Projects'],
      summary: 'Create a project in a team',
      description:
        '<b>Required scope: </b><code>projects:write</code>\n\nCreates a project shared with the given team.\n\nReturns the full record of the newly created project.',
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
              z.array(
                z.enum([
                  'archived',
                  'color',
                  'completed',
                  'completed_at',
                  'completed_by',
                  'completed_by.name',
                  'created_at',
                  'created_from_template',
                  'created_from_template.name',
                  'current_status',
                  'current_status.author',
                  'current_status.author.name',
                  'current_status.color',
                  'current_status.created_at',
                  'current_status.created_by',
                  'current_status.created_by.name',
                  'current_status.html_text',
                  'current_status.modified_at',
                  'current_status.text',
                  'current_status.title',
                  'current_status_update',
                  'current_status_update.resource_subtype',
                  'current_status_update.title',
                  'custom_field_settings',
                  'custom_field_settings.custom_field',
                  'custom_field_settings.custom_field.asana_created_field',
                  'custom_field_settings.custom_field.created_by',
                  'custom_field_settings.custom_field.created_by.name',
                  'custom_field_settings.custom_field.currency_code',
                  'custom_field_settings.custom_field.custom_label',
                  'custom_field_settings.custom_field.custom_label_position',
                  'custom_field_settings.custom_field.date_value',
                  'custom_field_settings.custom_field.date_value.date',
                  'custom_field_settings.custom_field.date_value.date_time',
                  'custom_field_settings.custom_field.default_access_level',
                  'custom_field_settings.custom_field.description',
                  'custom_field_settings.custom_field.display_value',
                  'custom_field_settings.custom_field.enabled',
                  'custom_field_settings.custom_field.enum_options',
                  'custom_field_settings.custom_field.enum_options.color',
                  'custom_field_settings.custom_field.enum_options.enabled',
                  'custom_field_settings.custom_field.enum_options.name',
                  'custom_field_settings.custom_field.enum_value',
                  'custom_field_settings.custom_field.enum_value.color',
                  'custom_field_settings.custom_field.enum_value.enabled',
                  'custom_field_settings.custom_field.enum_value.name',
                  'custom_field_settings.custom_field.format',
                  'custom_field_settings.custom_field.has_notifications_enabled',
                  'custom_field_settings.custom_field.html_text_value',
                  'custom_field_settings.custom_field.id_prefix',
                  'custom_field_settings.custom_field.input_restrictions',
                  'custom_field_settings.custom_field.is_formula_field',
                  'custom_field_settings.custom_field.is_global_to_workspace',
                  'custom_field_settings.custom_field.is_lookup_field',
                  'custom_field_settings.custom_field.is_value_read_only',
                  'custom_field_settings.custom_field.multi_enum_values',
                  'custom_field_settings.custom_field.multi_enum_values.color',
                  'custom_field_settings.custom_field.multi_enum_values.enabled',
                  'custom_field_settings.custom_field.multi_enum_values.name',
                  'custom_field_settings.custom_field.name',
                  'custom_field_settings.custom_field.number_value',
                  'custom_field_settings.custom_field.people_value',
                  'custom_field_settings.custom_field.people_value.name',
                  'custom_field_settings.custom_field.precision',
                  'custom_field_settings.custom_field.privacy_setting',
                  'custom_field_settings.custom_field.reference_value',
                  'custom_field_settings.custom_field.reference_value.name',
                  'custom_field_settings.custom_field.representation_type',
                  'custom_field_settings.custom_field.resource_subtype',
                  'custom_field_settings.custom_field.text_value',
                  'custom_field_settings.custom_field.type',
                  'custom_field_settings.is_important',
                  'custom_field_settings.parent',
                  'custom_field_settings.parent.name',
                  'custom_field_settings.parent.resource_subtype',
                  'custom_field_settings.project',
                  'custom_field_settings.project.name',
                  'custom_field_settings.project.resource_subtype',
                  'custom_fields',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_lookup_field',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.representation_type',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'custom_type',
                  'custom_type.asana_created_type_identifier',
                  'custom_type.name',
                  'default_access_level',
                  'default_view',
                  'due_date',
                  'due_on',
                  'followers',
                  'followers.name',
                  'html_notes',
                  'icon',
                  'members',
                  'members.name',
                  'minimum_access_level_for_customization',
                  'minimum_access_level_for_sharing',
                  'modified_at',
                  'name',
                  'notes',
                  'owner',
                  'permalink_url',
                  'privacy_setting',
                  'project_brief',
                  'public',
                  'resource_subtype',
                  'start_on',
                  'team',
                  'team.name',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: ProjectRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: ProjectResponseSchema.exactOptional() })),
  getWorkspacesWorkspaceGidProjects: oc
    .route({
      method: 'GET',
      path: '/workspaces/{workspace_gid}/projects',
      tags: ['Projects'],
      summary: 'Get all projects in a workspace',
      description:
        '<b>Required scope: </b><code>projects:read</code>\n\nReturns the compact project records for all projects in the workspace.\n*Note: This endpoint may timeout for large domains. To fetch projects shared with a specific team, use `GET /memberships` with `member` set to the team GID and `resource_subtype` set to `project_membership`.*',
      successDescription: "Successfully retrieved the requested workspace's projects.",
    })
    .input(
      z.object({
        workspace_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        archived: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'archived',
                  'color',
                  'completed',
                  'completed_at',
                  'completed_by',
                  'completed_by.name',
                  'created_at',
                  'created_from_template',
                  'created_from_template.name',
                  'current_status',
                  'current_status.author',
                  'current_status.author.name',
                  'current_status.color',
                  'current_status.created_at',
                  'current_status.created_by',
                  'current_status.created_by.name',
                  'current_status.html_text',
                  'current_status.modified_at',
                  'current_status.text',
                  'current_status.title',
                  'current_status_update',
                  'current_status_update.resource_subtype',
                  'current_status_update.title',
                  'custom_field_settings',
                  'custom_field_settings.custom_field',
                  'custom_field_settings.custom_field.asana_created_field',
                  'custom_field_settings.custom_field.created_by',
                  'custom_field_settings.custom_field.created_by.name',
                  'custom_field_settings.custom_field.currency_code',
                  'custom_field_settings.custom_field.custom_label',
                  'custom_field_settings.custom_field.custom_label_position',
                  'custom_field_settings.custom_field.date_value',
                  'custom_field_settings.custom_field.date_value.date',
                  'custom_field_settings.custom_field.date_value.date_time',
                  'custom_field_settings.custom_field.default_access_level',
                  'custom_field_settings.custom_field.description',
                  'custom_field_settings.custom_field.display_value',
                  'custom_field_settings.custom_field.enabled',
                  'custom_field_settings.custom_field.enum_options',
                  'custom_field_settings.custom_field.enum_options.color',
                  'custom_field_settings.custom_field.enum_options.enabled',
                  'custom_field_settings.custom_field.enum_options.name',
                  'custom_field_settings.custom_field.enum_value',
                  'custom_field_settings.custom_field.enum_value.color',
                  'custom_field_settings.custom_field.enum_value.enabled',
                  'custom_field_settings.custom_field.enum_value.name',
                  'custom_field_settings.custom_field.format',
                  'custom_field_settings.custom_field.has_notifications_enabled',
                  'custom_field_settings.custom_field.html_text_value',
                  'custom_field_settings.custom_field.id_prefix',
                  'custom_field_settings.custom_field.input_restrictions',
                  'custom_field_settings.custom_field.is_formula_field',
                  'custom_field_settings.custom_field.is_global_to_workspace',
                  'custom_field_settings.custom_field.is_lookup_field',
                  'custom_field_settings.custom_field.is_value_read_only',
                  'custom_field_settings.custom_field.multi_enum_values',
                  'custom_field_settings.custom_field.multi_enum_values.color',
                  'custom_field_settings.custom_field.multi_enum_values.enabled',
                  'custom_field_settings.custom_field.multi_enum_values.name',
                  'custom_field_settings.custom_field.name',
                  'custom_field_settings.custom_field.number_value',
                  'custom_field_settings.custom_field.people_value',
                  'custom_field_settings.custom_field.people_value.name',
                  'custom_field_settings.custom_field.precision',
                  'custom_field_settings.custom_field.privacy_setting',
                  'custom_field_settings.custom_field.reference_value',
                  'custom_field_settings.custom_field.reference_value.name',
                  'custom_field_settings.custom_field.representation_type',
                  'custom_field_settings.custom_field.resource_subtype',
                  'custom_field_settings.custom_field.text_value',
                  'custom_field_settings.custom_field.type',
                  'custom_field_settings.is_important',
                  'custom_field_settings.parent',
                  'custom_field_settings.parent.name',
                  'custom_field_settings.parent.resource_subtype',
                  'custom_field_settings.project',
                  'custom_field_settings.project.name',
                  'custom_field_settings.project.resource_subtype',
                  'custom_fields',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_lookup_field',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.representation_type',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'custom_type',
                  'custom_type.asana_created_type_identifier',
                  'custom_type.name',
                  'default_access_level',
                  'default_view',
                  'due_date',
                  'due_on',
                  'followers',
                  'followers.name',
                  'html_notes',
                  'icon',
                  'members',
                  'members.name',
                  'minimum_access_level_for_customization',
                  'minimum_access_level_for_sharing',
                  'modified_at',
                  'name',
                  'notes',
                  'offset',
                  'owner',
                  'path',
                  'permalink_url',
                  'privacy_setting',
                  'project_brief',
                  'public',
                  'resource_subtype',
                  'start_on',
                  'team',
                  'team.name',
                  'uri',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(ProjectCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  postWorkspacesWorkspaceGidProjects: oc
    .route({
      method: 'POST',
      path: '/workspaces/{workspace_gid}/projects',
      tags: ['Projects'],
      summary: 'Create a project in a workspace',
      description:
        '<b>Required scope: </b><code>projects:write</code>\n\nCreates a project in the workspace.\n\nIf the workspace for your project is an organization, you must also\nsupply a team to share the project with.\n\nReturns the full record of the newly created project.',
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
              z.array(
                z.enum([
                  'archived',
                  'color',
                  'completed',
                  'completed_at',
                  'completed_by',
                  'completed_by.name',
                  'created_at',
                  'created_from_template',
                  'created_from_template.name',
                  'current_status',
                  'current_status.author',
                  'current_status.author.name',
                  'current_status.color',
                  'current_status.created_at',
                  'current_status.created_by',
                  'current_status.created_by.name',
                  'current_status.html_text',
                  'current_status.modified_at',
                  'current_status.text',
                  'current_status.title',
                  'current_status_update',
                  'current_status_update.resource_subtype',
                  'current_status_update.title',
                  'custom_field_settings',
                  'custom_field_settings.custom_field',
                  'custom_field_settings.custom_field.asana_created_field',
                  'custom_field_settings.custom_field.created_by',
                  'custom_field_settings.custom_field.created_by.name',
                  'custom_field_settings.custom_field.currency_code',
                  'custom_field_settings.custom_field.custom_label',
                  'custom_field_settings.custom_field.custom_label_position',
                  'custom_field_settings.custom_field.date_value',
                  'custom_field_settings.custom_field.date_value.date',
                  'custom_field_settings.custom_field.date_value.date_time',
                  'custom_field_settings.custom_field.default_access_level',
                  'custom_field_settings.custom_field.description',
                  'custom_field_settings.custom_field.display_value',
                  'custom_field_settings.custom_field.enabled',
                  'custom_field_settings.custom_field.enum_options',
                  'custom_field_settings.custom_field.enum_options.color',
                  'custom_field_settings.custom_field.enum_options.enabled',
                  'custom_field_settings.custom_field.enum_options.name',
                  'custom_field_settings.custom_field.enum_value',
                  'custom_field_settings.custom_field.enum_value.color',
                  'custom_field_settings.custom_field.enum_value.enabled',
                  'custom_field_settings.custom_field.enum_value.name',
                  'custom_field_settings.custom_field.format',
                  'custom_field_settings.custom_field.has_notifications_enabled',
                  'custom_field_settings.custom_field.html_text_value',
                  'custom_field_settings.custom_field.id_prefix',
                  'custom_field_settings.custom_field.input_restrictions',
                  'custom_field_settings.custom_field.is_formula_field',
                  'custom_field_settings.custom_field.is_global_to_workspace',
                  'custom_field_settings.custom_field.is_lookup_field',
                  'custom_field_settings.custom_field.is_value_read_only',
                  'custom_field_settings.custom_field.multi_enum_values',
                  'custom_field_settings.custom_field.multi_enum_values.color',
                  'custom_field_settings.custom_field.multi_enum_values.enabled',
                  'custom_field_settings.custom_field.multi_enum_values.name',
                  'custom_field_settings.custom_field.name',
                  'custom_field_settings.custom_field.number_value',
                  'custom_field_settings.custom_field.people_value',
                  'custom_field_settings.custom_field.people_value.name',
                  'custom_field_settings.custom_field.precision',
                  'custom_field_settings.custom_field.privacy_setting',
                  'custom_field_settings.custom_field.reference_value',
                  'custom_field_settings.custom_field.reference_value.name',
                  'custom_field_settings.custom_field.representation_type',
                  'custom_field_settings.custom_field.resource_subtype',
                  'custom_field_settings.custom_field.text_value',
                  'custom_field_settings.custom_field.type',
                  'custom_field_settings.is_important',
                  'custom_field_settings.parent',
                  'custom_field_settings.parent.name',
                  'custom_field_settings.parent.resource_subtype',
                  'custom_field_settings.project',
                  'custom_field_settings.project.name',
                  'custom_field_settings.project.resource_subtype',
                  'custom_fields',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_lookup_field',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.representation_type',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'custom_type',
                  'custom_type.asana_created_type_identifier',
                  'custom_type.name',
                  'default_access_level',
                  'default_view',
                  'due_date',
                  'due_on',
                  'followers',
                  'followers.name',
                  'html_notes',
                  'icon',
                  'members',
                  'members.name',
                  'minimum_access_level_for_customization',
                  'minimum_access_level_for_sharing',
                  'modified_at',
                  'name',
                  'notes',
                  'owner',
                  'permalink_url',
                  'privacy_setting',
                  'project_brief',
                  'public',
                  'resource_subtype',
                  'start_on',
                  'team',
                  'team.name',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: ProjectRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: ProjectResponseSchema.exactOptional() })),
  getWorkspacesWorkspaceGidProjectsSearch: oc
    .route({
      method: 'GET',
      path: '/workspaces/{workspace_gid}/projects/search',
      tags: ['Projects'],
      summary: 'Search projects in a workspace',
      description:
        "<b>Required scope: </b><code>projects:read</code>\n\nTo mirror the functionality of the Asana web app's advanced search feature, the Asana API has a project search endpoint that allows you to build complex filters to find and retrieve the exact data you need.\n#### Premium access\nLike the Asana web product's advance search feature, this search endpoint will only be available to premium Asana users. A user is premium if any of the following is true:\n\n- The workspace in which the search is being performed is a premium workspace\n- The user is a member of a premium team inside the workspace\n\nEven if a user is only a member of a premium team inside a non-premium workspace, search will allow them to find data anywhere in the workspace, not just inside the premium team. Making a search request using credentials of a non-premium user will result in a `402 Payment Required` error.\n#### Pagination\nSearch results are not stable; repeating the same query multiple times may return the data in a different order, even if the data do not change. Because of this, the traditional [pagination](/docs/pagination) available elsewhere in the Asana API is not available here. However, you can paginate manually by sorting the search results by their creation time and then modifying each subsequent query to exclude data you have already seen. Page sizes are limited to a maximum of 100 items, and can be specified by the `limit` query parameter.\n#### Eventual consistency\nChanges in Asana (regardless of whether they’re made though the web product or the API) are forwarded to our search infrastructure to be indexed. This process can take between 10 and 60 seconds to complete under normal operation, and longer during some production incidents. Making a change to a project that would alter its presence in a particular search query will not be reflected immediately. This is also true of the advanced search feature in the web product.\nBecause of this delay, the search endpoint is not suited for use cases that require immediate consistency after writes. If you need read-your-write behavior or strongly consistent results, we recommend using [Get multiple projects](/reference/getprojects) instead.\n#### Rate limits\nYou may receive a `429 Too Many Requests` response if you hit any of our [rate limits](/docs/rate-limits).\n#### Custom field parameters\n| Parameter name | Custom field type | Accepted type |\n|---|---|---|\n| custom_fields.{gid}.is_set | All | Boolean |\n| custom_fields.{gid}.value | Text | String |\n| custom_fields.{gid}.value | Number | Number |\n| custom_fields.{gid}.value | Enum | Enum option ID |\n| custom_fields.{gid}.starts_with | Text only | String |\n| custom_fields.{gid}.ends_with | Text only | String |\n| custom_fields.{gid}.contains | Text only | String |\n| custom_fields.{gid}.less_than | Number only | Number |\n| custom_fields.{gid}.greater_than | Number only | Number |\n\n\nFor example, if the gid of the custom field is 12345, the query parameter to find projects where it is set would be `custom_fields.12345.is_set=true`. To match an exact value for an enum custom field, use the gid of the desired enum option and not the name of the enum option: `custom_fields.12345.value=67890`.\n\n**Not Supported**: searching for multiple exact matches of a custom field, searching for multi-enum custom field",
      successDescription: 'Successfully retrieved matching projects.',
    })
    .input(
      z.object({
        workspace_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        text: z.string().exactOptional(),
        sort_by: z
          .enum(['due_date', 'created_at', 'completed_at', 'modified_at', 'relevance'])
          .default('modified_at')
          .exactOptional(),
        sort_ascending: z.stringbool().default(false).exactOptional(),
        completed: z.stringbool().exactOptional(),
        'teams.any': z.string().exactOptional(),
        'owner.any': z.string().exactOptional(),
        'members.any': z.string().exactOptional(),
        'members.not': z.string().exactOptional(),
        'portfolios.any': z.string().exactOptional(),
        completed_on: z.iso.date().nullable().exactOptional(),
        'completed_on.before': z.iso.date().exactOptional(),
        'completed_on.after': z.iso.date().exactOptional(),
        'completed_at.before': z.iso.datetime({ offset: true }).exactOptional(),
        'completed_at.after': z.iso.datetime({ offset: true }).exactOptional(),
        created_on: z.iso.date().nullable().exactOptional(),
        'created_on.before': z.iso.date().exactOptional(),
        'created_on.after': z.iso.date().exactOptional(),
        'created_at.before': z.iso.datetime({ offset: true }).exactOptional(),
        'created_at.after': z.iso.datetime({ offset: true }).exactOptional(),
        due_on: z.iso.date().nullable().exactOptional(),
        'due_on.before': z.iso.date().exactOptional(),
        'due_on.after': z.iso.date().exactOptional(),
        'due_at.before': z.iso.datetime({ offset: true }).exactOptional(),
        'due_at.after': z.iso.datetime({ offset: true }).exactOptional(),
        start_on: z.iso.date().nullable().exactOptional(),
        'start_on.before': z.iso.date().exactOptional(),
        'start_on.after': z.iso.date().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'archived',
                  'color',
                  'completed',
                  'completed_at',
                  'completed_by',
                  'completed_by.name',
                  'created_at',
                  'created_from_template',
                  'created_from_template.name',
                  'current_status',
                  'current_status.author',
                  'current_status.author.name',
                  'current_status.color',
                  'current_status.created_at',
                  'current_status.created_by',
                  'current_status.created_by.name',
                  'current_status.html_text',
                  'current_status.modified_at',
                  'current_status.text',
                  'current_status.title',
                  'current_status_update',
                  'current_status_update.resource_subtype',
                  'current_status_update.title',
                  'custom_field_settings',
                  'custom_field_settings.custom_field',
                  'custom_field_settings.custom_field.asana_created_field',
                  'custom_field_settings.custom_field.created_by',
                  'custom_field_settings.custom_field.created_by.name',
                  'custom_field_settings.custom_field.currency_code',
                  'custom_field_settings.custom_field.custom_label',
                  'custom_field_settings.custom_field.custom_label_position',
                  'custom_field_settings.custom_field.date_value',
                  'custom_field_settings.custom_field.date_value.date',
                  'custom_field_settings.custom_field.date_value.date_time',
                  'custom_field_settings.custom_field.default_access_level',
                  'custom_field_settings.custom_field.description',
                  'custom_field_settings.custom_field.display_value',
                  'custom_field_settings.custom_field.enabled',
                  'custom_field_settings.custom_field.enum_options',
                  'custom_field_settings.custom_field.enum_options.color',
                  'custom_field_settings.custom_field.enum_options.enabled',
                  'custom_field_settings.custom_field.enum_options.name',
                  'custom_field_settings.custom_field.enum_value',
                  'custom_field_settings.custom_field.enum_value.color',
                  'custom_field_settings.custom_field.enum_value.enabled',
                  'custom_field_settings.custom_field.enum_value.name',
                  'custom_field_settings.custom_field.format',
                  'custom_field_settings.custom_field.has_notifications_enabled',
                  'custom_field_settings.custom_field.html_text_value',
                  'custom_field_settings.custom_field.id_prefix',
                  'custom_field_settings.custom_field.input_restrictions',
                  'custom_field_settings.custom_field.is_formula_field',
                  'custom_field_settings.custom_field.is_global_to_workspace',
                  'custom_field_settings.custom_field.is_lookup_field',
                  'custom_field_settings.custom_field.is_value_read_only',
                  'custom_field_settings.custom_field.multi_enum_values',
                  'custom_field_settings.custom_field.multi_enum_values.color',
                  'custom_field_settings.custom_field.multi_enum_values.enabled',
                  'custom_field_settings.custom_field.multi_enum_values.name',
                  'custom_field_settings.custom_field.name',
                  'custom_field_settings.custom_field.number_value',
                  'custom_field_settings.custom_field.people_value',
                  'custom_field_settings.custom_field.people_value.name',
                  'custom_field_settings.custom_field.precision',
                  'custom_field_settings.custom_field.privacy_setting',
                  'custom_field_settings.custom_field.reference_value',
                  'custom_field_settings.custom_field.reference_value.name',
                  'custom_field_settings.custom_field.representation_type',
                  'custom_field_settings.custom_field.resource_subtype',
                  'custom_field_settings.custom_field.text_value',
                  'custom_field_settings.custom_field.type',
                  'custom_field_settings.is_important',
                  'custom_field_settings.parent',
                  'custom_field_settings.parent.name',
                  'custom_field_settings.parent.resource_subtype',
                  'custom_field_settings.project',
                  'custom_field_settings.project.name',
                  'custom_field_settings.project.resource_subtype',
                  'custom_fields',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_lookup_field',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.representation_type',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'custom_type',
                  'custom_type.asana_created_type_identifier',
                  'custom_type.name',
                  'default_access_level',
                  'default_view',
                  'due_date',
                  'due_on',
                  'followers',
                  'followers.name',
                  'html_notes',
                  'icon',
                  'members',
                  'members.name',
                  'minimum_access_level_for_customization',
                  'minimum_access_level_for_sharing',
                  'modified_at',
                  'name',
                  'notes',
                  'owner',
                  'permalink_url',
                  'privacy_setting',
                  'project_brief',
                  'public',
                  'resource_subtype',
                  'start_on',
                  'team',
                  'team.name',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(ProjectCompactSchema).exactOptional() })),
  postProjectsProjectGidAddCustomFieldSetting: oc
    .route({
      method: 'POST',
      path: '/projects/{project_gid}/addCustomFieldSetting',
      tags: ['Projects'],
      summary: 'Add a custom field to a project',
      description:
        '<b>Required scope: </b><code>projects:write</code>\n\nCustom fields are associated with projects by way of custom field settings.  This method creates a setting for the project.',
      successDescription: 'Successfully added the custom field to the project.',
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
              z.array(
                z.enum([
                  'custom_field',
                  'custom_field.asana_created_field',
                  'custom_field.created_by',
                  'custom_field.created_by.name',
                  'custom_field.currency_code',
                  'custom_field.custom_label',
                  'custom_field.custom_label_position',
                  'custom_field.date_value',
                  'custom_field.date_value.date',
                  'custom_field.date_value.date_time',
                  'custom_field.default_access_level',
                  'custom_field.description',
                  'custom_field.display_value',
                  'custom_field.enabled',
                  'custom_field.enum_options',
                  'custom_field.enum_options.color',
                  'custom_field.enum_options.enabled',
                  'custom_field.enum_options.name',
                  'custom_field.enum_value',
                  'custom_field.enum_value.color',
                  'custom_field.enum_value.enabled',
                  'custom_field.enum_value.name',
                  'custom_field.format',
                  'custom_field.has_notifications_enabled',
                  'custom_field.html_text_value',
                  'custom_field.id_prefix',
                  'custom_field.input_restrictions',
                  'custom_field.is_formula_field',
                  'custom_field.is_global_to_workspace',
                  'custom_field.is_lookup_field',
                  'custom_field.is_value_read_only',
                  'custom_field.multi_enum_values',
                  'custom_field.multi_enum_values.color',
                  'custom_field.multi_enum_values.enabled',
                  'custom_field.multi_enum_values.name',
                  'custom_field.name',
                  'custom_field.number_value',
                  'custom_field.people_value',
                  'custom_field.people_value.name',
                  'custom_field.precision',
                  'custom_field.privacy_setting',
                  'custom_field.reference_value',
                  'custom_field.reference_value.name',
                  'custom_field.representation_type',
                  'custom_field.resource_subtype',
                  'custom_field.text_value',
                  'custom_field.type',
                  'is_important',
                  'parent',
                  'parent.name',
                  'parent.resource_subtype',
                  'project',
                  'project.name',
                  'project.resource_subtype',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: AddCustomFieldSettingRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: CustomFieldSettingResponseSchema.exactOptional() })),
  postProjectsProjectGidRemoveCustomFieldSetting: oc
    .route({
      method: 'POST',
      path: '/projects/{project_gid}/removeCustomFieldSetting',
      tags: ['Projects'],
      summary: 'Remove a custom field from a project',
      description:
        '<b>Required scope: </b><code>projects:write</code>\n\nRemoves a custom field setting from a project.',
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
  getProjectsProjectGidTaskCounts: oc
    .route({
      method: 'GET',
      path: '/projects/{project_gid}/task_counts',
      tags: ['Projects'],
      summary: 'Get task count of a project',
      description:
        '<b>Required scope: </b><code>projects:read</code>\n\n<table>\n  <tr>\n    <th>Field</th>\n    <th>Required Scope</th>\n  </tr>\n  <tr>\n    <td><code>team</code></td>\n    <td><code>teams:read</code></td>\n  </tr>\n  <tr>\n    <td><code>custom_type</code></td>\n    <td><code>custom_types:read</code></td>\n  </tr>\n</table>\n\nGet an object that holds task count fields. **All fields are excluded by default**. You must [opt in](/docs/inputoutput-options) using `opt_fields` to get any information from this endpoint.\n\nThis endpoint has an additional [rate limit](/docs/rate-limits) and each field counts especially high against our [cost limits](/docs/rate-limits#cost-limits).\n\nMilestones are just tasks, so they are included in the `num_tasks`, `num_incomplete_tasks`, and `num_completed_tasks` counts.',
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
              z.array(
                z.enum([
                  'num_completed_milestones',
                  'num_completed_tasks',
                  'num_incomplete_milestones',
                  'num_incomplete_tasks',
                  'num_milestones',
                  'num_tasks',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: TaskCountResponseSchema.exactOptional() })),
  postProjectsProjectGidAddMembers: oc
    .route({
      method: 'POST',
      path: '/projects/{project_gid}/addMembers',
      tags: ['Projects'],
      summary: 'Add users to a project',
      description:
        'Adds the specified list of users as members of the project. Note that a user being added as a member may also be added as a *follower* as a result of this operation. This is because the user\'s default notification settings (i.e., in the "Notifications" tab of "My Profile Settings") will override this endpoint\'s default behavior of setting "Tasks added" notifications to `false`.\nReturns the updated project record.',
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
              z.array(
                z.enum([
                  'archived',
                  'color',
                  'completed',
                  'completed_at',
                  'completed_by',
                  'completed_by.name',
                  'created_at',
                  'created_from_template',
                  'created_from_template.name',
                  'current_status',
                  'current_status.author',
                  'current_status.author.name',
                  'current_status.color',
                  'current_status.created_at',
                  'current_status.created_by',
                  'current_status.created_by.name',
                  'current_status.html_text',
                  'current_status.modified_at',
                  'current_status.text',
                  'current_status.title',
                  'current_status_update',
                  'current_status_update.resource_subtype',
                  'current_status_update.title',
                  'custom_field_settings',
                  'custom_field_settings.custom_field',
                  'custom_field_settings.custom_field.asana_created_field',
                  'custom_field_settings.custom_field.created_by',
                  'custom_field_settings.custom_field.created_by.name',
                  'custom_field_settings.custom_field.currency_code',
                  'custom_field_settings.custom_field.custom_label',
                  'custom_field_settings.custom_field.custom_label_position',
                  'custom_field_settings.custom_field.date_value',
                  'custom_field_settings.custom_field.date_value.date',
                  'custom_field_settings.custom_field.date_value.date_time',
                  'custom_field_settings.custom_field.default_access_level',
                  'custom_field_settings.custom_field.description',
                  'custom_field_settings.custom_field.display_value',
                  'custom_field_settings.custom_field.enabled',
                  'custom_field_settings.custom_field.enum_options',
                  'custom_field_settings.custom_field.enum_options.color',
                  'custom_field_settings.custom_field.enum_options.enabled',
                  'custom_field_settings.custom_field.enum_options.name',
                  'custom_field_settings.custom_field.enum_value',
                  'custom_field_settings.custom_field.enum_value.color',
                  'custom_field_settings.custom_field.enum_value.enabled',
                  'custom_field_settings.custom_field.enum_value.name',
                  'custom_field_settings.custom_field.format',
                  'custom_field_settings.custom_field.has_notifications_enabled',
                  'custom_field_settings.custom_field.html_text_value',
                  'custom_field_settings.custom_field.id_prefix',
                  'custom_field_settings.custom_field.input_restrictions',
                  'custom_field_settings.custom_field.is_formula_field',
                  'custom_field_settings.custom_field.is_global_to_workspace',
                  'custom_field_settings.custom_field.is_lookup_field',
                  'custom_field_settings.custom_field.is_value_read_only',
                  'custom_field_settings.custom_field.multi_enum_values',
                  'custom_field_settings.custom_field.multi_enum_values.color',
                  'custom_field_settings.custom_field.multi_enum_values.enabled',
                  'custom_field_settings.custom_field.multi_enum_values.name',
                  'custom_field_settings.custom_field.name',
                  'custom_field_settings.custom_field.number_value',
                  'custom_field_settings.custom_field.people_value',
                  'custom_field_settings.custom_field.people_value.name',
                  'custom_field_settings.custom_field.precision',
                  'custom_field_settings.custom_field.privacy_setting',
                  'custom_field_settings.custom_field.reference_value',
                  'custom_field_settings.custom_field.reference_value.name',
                  'custom_field_settings.custom_field.representation_type',
                  'custom_field_settings.custom_field.resource_subtype',
                  'custom_field_settings.custom_field.text_value',
                  'custom_field_settings.custom_field.type',
                  'custom_field_settings.is_important',
                  'custom_field_settings.parent',
                  'custom_field_settings.parent.name',
                  'custom_field_settings.parent.resource_subtype',
                  'custom_field_settings.project',
                  'custom_field_settings.project.name',
                  'custom_field_settings.project.resource_subtype',
                  'custom_fields',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_lookup_field',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.representation_type',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'custom_type',
                  'custom_type.asana_created_type_identifier',
                  'custom_type.name',
                  'default_access_level',
                  'default_view',
                  'due_date',
                  'due_on',
                  'followers',
                  'followers.name',
                  'html_notes',
                  'icon',
                  'members',
                  'members.name',
                  'minimum_access_level_for_customization',
                  'minimum_access_level_for_sharing',
                  'modified_at',
                  'name',
                  'notes',
                  'owner',
                  'permalink_url',
                  'privacy_setting',
                  'project_brief',
                  'public',
                  'resource_subtype',
                  'start_on',
                  'team',
                  'team.name',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: AddMembersRequestSchema.exactOptional(),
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
              z.array(
                z.enum([
                  'archived',
                  'color',
                  'completed',
                  'completed_at',
                  'completed_by',
                  'completed_by.name',
                  'created_at',
                  'created_from_template',
                  'created_from_template.name',
                  'current_status',
                  'current_status.author',
                  'current_status.author.name',
                  'current_status.color',
                  'current_status.created_at',
                  'current_status.created_by',
                  'current_status.created_by.name',
                  'current_status.html_text',
                  'current_status.modified_at',
                  'current_status.text',
                  'current_status.title',
                  'current_status_update',
                  'current_status_update.resource_subtype',
                  'current_status_update.title',
                  'custom_field_settings',
                  'custom_field_settings.custom_field',
                  'custom_field_settings.custom_field.asana_created_field',
                  'custom_field_settings.custom_field.created_by',
                  'custom_field_settings.custom_field.created_by.name',
                  'custom_field_settings.custom_field.currency_code',
                  'custom_field_settings.custom_field.custom_label',
                  'custom_field_settings.custom_field.custom_label_position',
                  'custom_field_settings.custom_field.date_value',
                  'custom_field_settings.custom_field.date_value.date',
                  'custom_field_settings.custom_field.date_value.date_time',
                  'custom_field_settings.custom_field.default_access_level',
                  'custom_field_settings.custom_field.description',
                  'custom_field_settings.custom_field.display_value',
                  'custom_field_settings.custom_field.enabled',
                  'custom_field_settings.custom_field.enum_options',
                  'custom_field_settings.custom_field.enum_options.color',
                  'custom_field_settings.custom_field.enum_options.enabled',
                  'custom_field_settings.custom_field.enum_options.name',
                  'custom_field_settings.custom_field.enum_value',
                  'custom_field_settings.custom_field.enum_value.color',
                  'custom_field_settings.custom_field.enum_value.enabled',
                  'custom_field_settings.custom_field.enum_value.name',
                  'custom_field_settings.custom_field.format',
                  'custom_field_settings.custom_field.has_notifications_enabled',
                  'custom_field_settings.custom_field.html_text_value',
                  'custom_field_settings.custom_field.id_prefix',
                  'custom_field_settings.custom_field.input_restrictions',
                  'custom_field_settings.custom_field.is_formula_field',
                  'custom_field_settings.custom_field.is_global_to_workspace',
                  'custom_field_settings.custom_field.is_lookup_field',
                  'custom_field_settings.custom_field.is_value_read_only',
                  'custom_field_settings.custom_field.multi_enum_values',
                  'custom_field_settings.custom_field.multi_enum_values.color',
                  'custom_field_settings.custom_field.multi_enum_values.enabled',
                  'custom_field_settings.custom_field.multi_enum_values.name',
                  'custom_field_settings.custom_field.name',
                  'custom_field_settings.custom_field.number_value',
                  'custom_field_settings.custom_field.people_value',
                  'custom_field_settings.custom_field.people_value.name',
                  'custom_field_settings.custom_field.precision',
                  'custom_field_settings.custom_field.privacy_setting',
                  'custom_field_settings.custom_field.reference_value',
                  'custom_field_settings.custom_field.reference_value.name',
                  'custom_field_settings.custom_field.representation_type',
                  'custom_field_settings.custom_field.resource_subtype',
                  'custom_field_settings.custom_field.text_value',
                  'custom_field_settings.custom_field.type',
                  'custom_field_settings.is_important',
                  'custom_field_settings.parent',
                  'custom_field_settings.parent.name',
                  'custom_field_settings.parent.resource_subtype',
                  'custom_field_settings.project',
                  'custom_field_settings.project.name',
                  'custom_field_settings.project.resource_subtype',
                  'custom_fields',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_lookup_field',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.representation_type',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'custom_type',
                  'custom_type.asana_created_type_identifier',
                  'custom_type.name',
                  'default_access_level',
                  'default_view',
                  'due_date',
                  'due_on',
                  'followers',
                  'followers.name',
                  'html_notes',
                  'icon',
                  'members',
                  'members.name',
                  'minimum_access_level_for_customization',
                  'minimum_access_level_for_sharing',
                  'modified_at',
                  'name',
                  'notes',
                  'owner',
                  'permalink_url',
                  'privacy_setting',
                  'project_brief',
                  'public',
                  'resource_subtype',
                  'start_on',
                  'team',
                  'team.name',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: RemoveMembersRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: ProjectResponseSchema.exactOptional() })),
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
              z.array(
                z.enum([
                  'archived',
                  'color',
                  'completed',
                  'completed_at',
                  'completed_by',
                  'completed_by.name',
                  'created_at',
                  'created_from_template',
                  'created_from_template.name',
                  'current_status',
                  'current_status.author',
                  'current_status.author.name',
                  'current_status.color',
                  'current_status.created_at',
                  'current_status.created_by',
                  'current_status.created_by.name',
                  'current_status.html_text',
                  'current_status.modified_at',
                  'current_status.text',
                  'current_status.title',
                  'current_status_update',
                  'current_status_update.resource_subtype',
                  'current_status_update.title',
                  'custom_field_settings',
                  'custom_field_settings.custom_field',
                  'custom_field_settings.custom_field.asana_created_field',
                  'custom_field_settings.custom_field.created_by',
                  'custom_field_settings.custom_field.created_by.name',
                  'custom_field_settings.custom_field.currency_code',
                  'custom_field_settings.custom_field.custom_label',
                  'custom_field_settings.custom_field.custom_label_position',
                  'custom_field_settings.custom_field.date_value',
                  'custom_field_settings.custom_field.date_value.date',
                  'custom_field_settings.custom_field.date_value.date_time',
                  'custom_field_settings.custom_field.default_access_level',
                  'custom_field_settings.custom_field.description',
                  'custom_field_settings.custom_field.display_value',
                  'custom_field_settings.custom_field.enabled',
                  'custom_field_settings.custom_field.enum_options',
                  'custom_field_settings.custom_field.enum_options.color',
                  'custom_field_settings.custom_field.enum_options.enabled',
                  'custom_field_settings.custom_field.enum_options.name',
                  'custom_field_settings.custom_field.enum_value',
                  'custom_field_settings.custom_field.enum_value.color',
                  'custom_field_settings.custom_field.enum_value.enabled',
                  'custom_field_settings.custom_field.enum_value.name',
                  'custom_field_settings.custom_field.format',
                  'custom_field_settings.custom_field.has_notifications_enabled',
                  'custom_field_settings.custom_field.html_text_value',
                  'custom_field_settings.custom_field.id_prefix',
                  'custom_field_settings.custom_field.input_restrictions',
                  'custom_field_settings.custom_field.is_formula_field',
                  'custom_field_settings.custom_field.is_global_to_workspace',
                  'custom_field_settings.custom_field.is_lookup_field',
                  'custom_field_settings.custom_field.is_value_read_only',
                  'custom_field_settings.custom_field.multi_enum_values',
                  'custom_field_settings.custom_field.multi_enum_values.color',
                  'custom_field_settings.custom_field.multi_enum_values.enabled',
                  'custom_field_settings.custom_field.multi_enum_values.name',
                  'custom_field_settings.custom_field.name',
                  'custom_field_settings.custom_field.number_value',
                  'custom_field_settings.custom_field.people_value',
                  'custom_field_settings.custom_field.people_value.name',
                  'custom_field_settings.custom_field.precision',
                  'custom_field_settings.custom_field.privacy_setting',
                  'custom_field_settings.custom_field.reference_value',
                  'custom_field_settings.custom_field.reference_value.name',
                  'custom_field_settings.custom_field.representation_type',
                  'custom_field_settings.custom_field.resource_subtype',
                  'custom_field_settings.custom_field.text_value',
                  'custom_field_settings.custom_field.type',
                  'custom_field_settings.is_important',
                  'custom_field_settings.parent',
                  'custom_field_settings.parent.name',
                  'custom_field_settings.parent.resource_subtype',
                  'custom_field_settings.project',
                  'custom_field_settings.project.name',
                  'custom_field_settings.project.resource_subtype',
                  'custom_fields',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_lookup_field',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.representation_type',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'custom_type',
                  'custom_type.asana_created_type_identifier',
                  'custom_type.name',
                  'default_access_level',
                  'default_view',
                  'due_date',
                  'due_on',
                  'followers',
                  'followers.name',
                  'html_notes',
                  'icon',
                  'members',
                  'members.name',
                  'minimum_access_level_for_customization',
                  'minimum_access_level_for_sharing',
                  'modified_at',
                  'name',
                  'notes',
                  'owner',
                  'permalink_url',
                  'privacy_setting',
                  'project_brief',
                  'public',
                  'resource_subtype',
                  'start_on',
                  'team',
                  'team.name',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: AddFollowersRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: ProjectResponseSchema.exactOptional() })),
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
              z.array(
                z.enum([
                  'archived',
                  'color',
                  'completed',
                  'completed_at',
                  'completed_by',
                  'completed_by.name',
                  'created_at',
                  'created_from_template',
                  'created_from_template.name',
                  'current_status',
                  'current_status.author',
                  'current_status.author.name',
                  'current_status.color',
                  'current_status.created_at',
                  'current_status.created_by',
                  'current_status.created_by.name',
                  'current_status.html_text',
                  'current_status.modified_at',
                  'current_status.text',
                  'current_status.title',
                  'current_status_update',
                  'current_status_update.resource_subtype',
                  'current_status_update.title',
                  'custom_field_settings',
                  'custom_field_settings.custom_field',
                  'custom_field_settings.custom_field.asana_created_field',
                  'custom_field_settings.custom_field.created_by',
                  'custom_field_settings.custom_field.created_by.name',
                  'custom_field_settings.custom_field.currency_code',
                  'custom_field_settings.custom_field.custom_label',
                  'custom_field_settings.custom_field.custom_label_position',
                  'custom_field_settings.custom_field.date_value',
                  'custom_field_settings.custom_field.date_value.date',
                  'custom_field_settings.custom_field.date_value.date_time',
                  'custom_field_settings.custom_field.default_access_level',
                  'custom_field_settings.custom_field.description',
                  'custom_field_settings.custom_field.display_value',
                  'custom_field_settings.custom_field.enabled',
                  'custom_field_settings.custom_field.enum_options',
                  'custom_field_settings.custom_field.enum_options.color',
                  'custom_field_settings.custom_field.enum_options.enabled',
                  'custom_field_settings.custom_field.enum_options.name',
                  'custom_field_settings.custom_field.enum_value',
                  'custom_field_settings.custom_field.enum_value.color',
                  'custom_field_settings.custom_field.enum_value.enabled',
                  'custom_field_settings.custom_field.enum_value.name',
                  'custom_field_settings.custom_field.format',
                  'custom_field_settings.custom_field.has_notifications_enabled',
                  'custom_field_settings.custom_field.html_text_value',
                  'custom_field_settings.custom_field.id_prefix',
                  'custom_field_settings.custom_field.input_restrictions',
                  'custom_field_settings.custom_field.is_formula_field',
                  'custom_field_settings.custom_field.is_global_to_workspace',
                  'custom_field_settings.custom_field.is_lookup_field',
                  'custom_field_settings.custom_field.is_value_read_only',
                  'custom_field_settings.custom_field.multi_enum_values',
                  'custom_field_settings.custom_field.multi_enum_values.color',
                  'custom_field_settings.custom_field.multi_enum_values.enabled',
                  'custom_field_settings.custom_field.multi_enum_values.name',
                  'custom_field_settings.custom_field.name',
                  'custom_field_settings.custom_field.number_value',
                  'custom_field_settings.custom_field.people_value',
                  'custom_field_settings.custom_field.people_value.name',
                  'custom_field_settings.custom_field.precision',
                  'custom_field_settings.custom_field.privacy_setting',
                  'custom_field_settings.custom_field.reference_value',
                  'custom_field_settings.custom_field.reference_value.name',
                  'custom_field_settings.custom_field.representation_type',
                  'custom_field_settings.custom_field.resource_subtype',
                  'custom_field_settings.custom_field.text_value',
                  'custom_field_settings.custom_field.type',
                  'custom_field_settings.is_important',
                  'custom_field_settings.parent',
                  'custom_field_settings.parent.name',
                  'custom_field_settings.parent.resource_subtype',
                  'custom_field_settings.project',
                  'custom_field_settings.project.name',
                  'custom_field_settings.project.resource_subtype',
                  'custom_fields',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_lookup_field',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.representation_type',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'custom_type',
                  'custom_type.asana_created_type_identifier',
                  'custom_type.name',
                  'default_access_level',
                  'default_view',
                  'due_date',
                  'due_on',
                  'followers',
                  'followers.name',
                  'html_notes',
                  'icon',
                  'members',
                  'members.name',
                  'minimum_access_level_for_customization',
                  'minimum_access_level_for_sharing',
                  'modified_at',
                  'name',
                  'notes',
                  'owner',
                  'permalink_url',
                  'privacy_setting',
                  'project_brief',
                  'public',
                  'resource_subtype',
                  'start_on',
                  'team',
                  'team.name',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: RemoveFollowersRequestSchema.exactOptional(),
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
        'Creates and returns a job that will asynchronously handle the project template creation.',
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
              z.array(
                z.enum([
                  'dates_rollup_progress',
                  'dates_rollup_progress.total_tasks',
                  'dates_rollup_progress.updated_tasks',
                  'new_graph_export',
                  'new_graph_export.completed_at',
                  'new_graph_export.created_at',
                  'new_graph_export.download_url',
                  'new_portfolio',
                  'new_portfolio.name',
                  'new_portfolio.resource_subtype',
                  'new_project',
                  'new_project.name',
                  'new_project.resource_subtype',
                  'new_project_template',
                  'new_project_template.name',
                  'new_resource_export',
                  'new_resource_export.completed_at',
                  'new_resource_export.created_at',
                  'new_resource_export.download_url',
                  'new_task',
                  'new_task.created_by',
                  'new_task.name',
                  'new_task.resource_subtype',
                  'resource_subtype',
                  'status',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: ProjectSaveAsTemplateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: JobCompactSchema.exactOptional() })),
  postProjectsProjectGidRollup: oc
    .route({
      method: 'POST',
      path: '/projects/{project_gid}/rollup',
      tags: ['Projects'],
      summary: 'Roll up subtask dates for a project',
      description:
        "<b>Required scope: </b><code>projects:write</code>\n\nCreates and returns a job that will asynchronously roll up subtask dates for tasks in the project with the given `project_gid` whose descendant dates fall outside their current date range. Each parent task's start and due dates are reconciled to cover its descendants' date range.",
      successStatus: 201,
      successDescription: "Successfully created a job to roll up the project's subtask dates.",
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
              z.array(
                z.enum([
                  'dates_rollup_progress',
                  'dates_rollup_progress.total_tasks',
                  'dates_rollup_progress.updated_tasks',
                  'new_graph_export',
                  'new_graph_export.completed_at',
                  'new_graph_export.created_at',
                  'new_graph_export.download_url',
                  'new_portfolio',
                  'new_portfolio.name',
                  'new_portfolio.resource_subtype',
                  'new_project',
                  'new_project.name',
                  'new_project.resource_subtype',
                  'new_project_template',
                  'new_project_template.name',
                  'new_resource_export',
                  'new_resource_export.completed_at',
                  'new_resource_export.created_at',
                  'new_resource_export.download_url',
                  'new_task',
                  'new_task.created_by',
                  'new_task.name',
                  'new_task.resource_subtype',
                  'resource_subtype',
                  'status',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: JobCompactSchema.exactOptional() })),
  getRates: oc
    .route({
      method: 'GET',
      path: '/rates',
      tags: ['Rates'],
      summary: 'Get multiple rates',
      description:
        'Returns a list of `rate` records. The possible types for `parent` in this request are `project`. An additional `resource` (`user` GID or `placeholder` GID) can be passed in to filter to a specific rate.\n\nModifying placeholder rates is only available for Enterprise and Enterprise+ users.',
      successDescription: 'Successfully retrieved the requested rates.',
    })
    .input(
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        parent: z.string().exactOptional(),
        resource: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['offset', 'path', 'uri'])),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(RateOrPlaceholderCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  postRates: oc
    .route({
      method: 'POST',
      path: '/rates',
      tags: ['Rates'],
      summary: 'Create a rate',
      description: 'Creates a new rate for a `parent` + `resource` combination.',
      successStatus: 201,
      successDescription: 'Successfully created a new rate.',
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
              z.array(
                z.enum([
                  'created_by',
                  'created_by.name',
                  'currency_code',
                  'parent',
                  'parent.name',
                  'parent.resource_subtype',
                  'rate',
                  'resource',
                  'resource.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: RateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: RateResponseSchema.exactOptional() })),
  getRatesRateGid: oc
    .route({
      method: 'GET',
      path: '/rates/{rate_gid}',
      tags: ['Rates'],
      summary: 'Get a rate',
      description: 'Returns the complete rate record for a single rate.',
      successDescription: 'Successfully retrieved the record for a single rate.',
    })
    .input(
      z.object({
        rate_gid: z.string(),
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
              z.array(
                z.enum([
                  'created_by',
                  'created_by.name',
                  'currency_code',
                  'parent',
                  'parent.name',
                  'parent.resource_subtype',
                  'rate',
                  'resource',
                  'resource.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: RateResponseSchema.exactOptional() })),
  putRatesRateGid: oc
    .route({
      method: 'PUT',
      path: '/rates/{rate_gid}',
      tags: ['Rates'],
      summary: 'Update a rate',
      description:
        'An existing rate can be updated by making a PUT request on the URL for\nthat rate. Only the fields provided in the `data` block will be updated;\nany unspecified fields will remain unchanged. (note that at this time, the only field that can be updated is the `rate` field.)\n\nReturns the complete updated rate record.',
      successDescription: 'Successfully updated the rate.',
    })
    .input(
      z.object({
        rate_gid: z.string(),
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
              z.array(
                z.enum([
                  'created_by',
                  'created_by.name',
                  'currency_code',
                  'parent',
                  'parent.name',
                  'parent.resource_subtype',
                  'rate',
                  'resource',
                  'resource.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: RateUpdateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: RateResponseSchema.exactOptional() })),
  deleteRatesRateGid: oc
    .route({
      method: 'DELETE',
      path: '/rates/{rate_gid}',
      tags: ['Rates'],
      summary: 'Delete a rate',
      description: 'Deletes a rate.',
      successDescription: 'Successfully deleted the rate.',
    })
    .input(
      z.object({
        rate_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  getReactions: oc
    .route({
      method: 'GET',
      path: '/reactions',
      tags: ['Reactions'],
      summary: 'Get reactions with an emoji base on an object.',
      description: 'Returns the reactions with a specified emoji base character on the object.',
      successDescription: "Successfully retrieved the specified object's reactions.",
    })
    .input(
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        target: z.string(),
        emoji_base: z.string(),
      }),
    )
    .output(
      z.object({
        data: z.array(ReactionCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  getTablesTableGidRecords: oc
    .route({
      method: 'GET',
      path: '/tables/{table_gid}/records',
      tags: ['Records'],
      summary: 'Get records in a table',
      description:
        '<b>Required scope: </b><code>records:read</code>\n\nReturns the compact records for all records in the given table.',
      successDescription: "Successfully retrieved the requested table's records.",
    })
    .input(
      z.object({
        table_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        modified_since: z.iso.datetime({ offset: true }).exactOptional(),
        sort_by: z.literal('created_at').exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'comment_count',
                  'created_at',
                  'created_by',
                  'created_by.name',
                  'custom_fields',
                  'custom_fields.asana_created_field',
                  'custom_fields.created_by',
                  'custom_fields.created_by.name',
                  'custom_fields.currency_code',
                  'custom_fields.custom_label',
                  'custom_fields.custom_label_position',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.default_access_level',
                  'custom_fields.description',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.format',
                  'custom_fields.has_notifications_enabled',
                  'custom_fields.html_text_value',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_global_to_workspace',
                  'custom_fields.is_lookup_field',
                  'custom_fields.is_value_read_only',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.people_value',
                  'custom_fields.people_value.name',
                  'custom_fields.precision',
                  'custom_fields.privacy_setting',
                  'custom_fields.reference_value',
                  'custom_fields.reference_value.name',
                  'custom_fields.representation_type',
                  'custom_fields.resource_subtype',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'default_access_level',
                  'deleted_at',
                  'is_in_archived_table',
                  'modified_at',
                  'name',
                  'offset',
                  'path',
                  'permalink_url',
                  'table',
                  'table.name',
                  'uri',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(RecordItemCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  getWorkspacesWorkspaceGidRecordsSearch: oc
    .route({
      method: 'GET',
      path: '/workspaces/{workspace_gid}/records/search',
      tags: ['Records'],
      summary: 'Search records in a workspace',
      description:
        "<b>Required scope: </b><code>records:read</code>\n\nTo mirror the functionality of the Asana web app's advanced search feature, this endpoint allows you to build complex filters to find and retrieve records across all of a workspace's tables.\nCustom field filters are also supported, using the same `custom_fields.{gid}.*` query parameters documented for [task search](/reference/searchtasksforworkspace).\n#### Premium access\nLike task search, this endpoint is only available to premium Asana users. Making a search request using credentials of a non-premium user will result in a `402 Payment Required` error.\n#### Pagination\nSearch results are not stable; repeating the same query multiple times may return the data in a different order, even if the data do not change. Page sizes are limited to a maximum of 100 items, and can be specified by the `limit` query parameter.\n#### Eventual consistency\nChanges in Asana are forwarded to our search infrastructure to be indexed, which can take between 10 and 60 seconds to complete under normal operation. If you need read-your-write behavior, use [Get records in a table](/reference/getrecordsfortable) instead.",
      successDescription: 'Successfully retrieved the matching records.',
    })
    .input(
      z.object({
        workspace_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        text: z.string().exactOptional(),
        'teams.any': z.string().exactOptional(),
        'followers.any': z.string().exactOptional(),
        'followers.not': z.string().exactOptional(),
        'tables.any': z.string().exactOptional(),
        'tables.not': z.string().exactOptional(),
        'tables.all': z.string().exactOptional(),
        'created_on.before': z.iso.date().exactOptional(),
        'created_on.after': z.iso.date().exactOptional(),
        created_on: z.iso.date().nullable().exactOptional(),
        'created_at.before': z.iso.datetime({ offset: true }).exactOptional(),
        'created_at.after': z.iso.datetime({ offset: true }).exactOptional(),
        sort_by: z.enum(['created_at', 'modified_at']).default('modified_at').exactOptional(),
        sort_ascending: z.stringbool().default(false).exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'comment_count',
                  'created_at',
                  'created_by',
                  'created_by.name',
                  'custom_fields',
                  'custom_fields.asana_created_field',
                  'custom_fields.created_by',
                  'custom_fields.created_by.name',
                  'custom_fields.currency_code',
                  'custom_fields.custom_label',
                  'custom_fields.custom_label_position',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.default_access_level',
                  'custom_fields.description',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.format',
                  'custom_fields.has_notifications_enabled',
                  'custom_fields.html_text_value',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_global_to_workspace',
                  'custom_fields.is_lookup_field',
                  'custom_fields.is_value_read_only',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.people_value',
                  'custom_fields.people_value.name',
                  'custom_fields.precision',
                  'custom_fields.privacy_setting',
                  'custom_fields.reference_value',
                  'custom_fields.reference_value.name',
                  'custom_fields.representation_type',
                  'custom_fields.resource_subtype',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'default_access_level',
                  'deleted_at',
                  'is_in_archived_table',
                  'modified_at',
                  'name',
                  'permalink_url',
                  'table',
                  'table.name',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(RecordItemCompactSchema).exactOptional() })),
  postRecords: oc
    .route({
      method: 'POST',
      path: '/records',
      tags: ['Records'],
      summary: 'Create a record',
      description:
        '<b>Required scope: </b><code>records:write</code>\n\nCreates a new record in a table.\n\nReturns the full record of the newly created record.',
      successStatus: 201,
      successDescription: 'Successfully created the record.',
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
              z.array(
                z.enum([
                  'comment_count',
                  'created_at',
                  'created_by',
                  'created_by.name',
                  'custom_fields',
                  'custom_fields.asana_created_field',
                  'custom_fields.created_by',
                  'custom_fields.created_by.name',
                  'custom_fields.currency_code',
                  'custom_fields.custom_label',
                  'custom_fields.custom_label_position',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.default_access_level',
                  'custom_fields.description',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.format',
                  'custom_fields.has_notifications_enabled',
                  'custom_fields.html_text_value',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_global_to_workspace',
                  'custom_fields.is_lookup_field',
                  'custom_fields.is_value_read_only',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.people_value',
                  'custom_fields.people_value.name',
                  'custom_fields.precision',
                  'custom_fields.privacy_setting',
                  'custom_fields.reference_value',
                  'custom_fields.reference_value.name',
                  'custom_fields.representation_type',
                  'custom_fields.resource_subtype',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'default_access_level',
                  'deleted_at',
                  'is_in_archived_table',
                  'modified_at',
                  'name',
                  'permalink_url',
                  'table',
                  'table.name',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: RecordItemRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: RecordItemResponseSchema.exactOptional() })),
  getRecordsRecordGid: oc
    .route({
      method: 'GET',
      path: '/records/{record_gid}',
      tags: ['Records'],
      summary: 'Get a record',
      description:
        '<b>Required scope: </b><code>records:read</code>\n\nReturns the complete record for a single record.',
      successDescription: 'Successfully retrieved the requested record.',
    })
    .input(
      z.object({
        record_gid: z.string(),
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
              z.array(
                z.enum([
                  'comment_count',
                  'created_at',
                  'created_by',
                  'created_by.name',
                  'custom_fields',
                  'custom_fields.asana_created_field',
                  'custom_fields.created_by',
                  'custom_fields.created_by.name',
                  'custom_fields.currency_code',
                  'custom_fields.custom_label',
                  'custom_fields.custom_label_position',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.default_access_level',
                  'custom_fields.description',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.format',
                  'custom_fields.has_notifications_enabled',
                  'custom_fields.html_text_value',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_global_to_workspace',
                  'custom_fields.is_lookup_field',
                  'custom_fields.is_value_read_only',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.people_value',
                  'custom_fields.people_value.name',
                  'custom_fields.precision',
                  'custom_fields.privacy_setting',
                  'custom_fields.reference_value',
                  'custom_fields.reference_value.name',
                  'custom_fields.representation_type',
                  'custom_fields.resource_subtype',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'default_access_level',
                  'deleted_at',
                  'is_in_archived_table',
                  'modified_at',
                  'name',
                  'permalink_url',
                  'table',
                  'table.name',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: RecordItemResponseSchema.exactOptional() })),
  putRecordsRecordGid: oc
    .route({
      method: 'PUT',
      path: '/records/{record_gid}',
      tags: ['Records'],
      summary: 'Update a record',
      description:
        '<b>Required scope: </b><code>records:write</code>\n\nA specific, existing record can be updated by making a PUT request on\nthe URL for that record. Only the fields provided in the `data` block\nwill be updated; any unspecified fields will remain unchanged.\n\nReturns the complete updated record.',
      successDescription: 'Successfully updated the record.',
    })
    .input(
      z.object({
        record_gid: z.string(),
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
              z.array(
                z.enum([
                  'comment_count',
                  'created_at',
                  'created_by',
                  'created_by.name',
                  'custom_fields',
                  'custom_fields.asana_created_field',
                  'custom_fields.created_by',
                  'custom_fields.created_by.name',
                  'custom_fields.currency_code',
                  'custom_fields.custom_label',
                  'custom_fields.custom_label_position',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.default_access_level',
                  'custom_fields.description',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.format',
                  'custom_fields.has_notifications_enabled',
                  'custom_fields.html_text_value',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_global_to_workspace',
                  'custom_fields.is_lookup_field',
                  'custom_fields.is_value_read_only',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.people_value',
                  'custom_fields.people_value.name',
                  'custom_fields.precision',
                  'custom_fields.privacy_setting',
                  'custom_fields.reference_value',
                  'custom_fields.reference_value.name',
                  'custom_fields.representation_type',
                  'custom_fields.resource_subtype',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'default_access_level',
                  'deleted_at',
                  'is_in_archived_table',
                  'modified_at',
                  'name',
                  'permalink_url',
                  'table',
                  'table.name',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: RecordItemUpdateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: RecordItemResponseSchema.exactOptional() })),
  deleteRecordsRecordGid: oc
    .route({
      method: 'DELETE',
      path: '/records/{record_gid}',
      tags: ['Records'],
      summary: 'Delete a record',
      description:
        '<b>Required scope: </b><code>records:delete</code>\n\nA specific, existing record can be deleted by making a DELETE request\non the URL for that record.\n\nReturns an empty data record.',
      successDescription: 'Successfully deleted the specified record.',
    })
    .input(
      z.object({
        record_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  getRoles: oc
    .route({
      method: 'GET',
      path: '/roles',
      tags: ['Roles'],
      summary: 'Get multiple roles',
      description:
        '<b>Required scope: </b><code>roles:read</code>\n\nReturns all RBAC roles for a workspace.',
      successDescription: 'Successfully retrieved roles.',
    })
    .input(
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        workspace: z.string(),
        archived: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'base_role_type',
                  'creation_time',
                  'description',
                  'is_standard_role',
                  'modified_at',
                  'name',
                  'offset',
                  'path',
                  'permissions',
                  'permissions.allowed_guest_invites',
                  'permissions.assign_roles',
                  'permissions.create_and_edit_ai_automations',
                  'permissions.create_and_edit_ai_teammates',
                  'permissions.create_app_authorization',
                  'permissions.create_global_custom_fields',
                  'permissions.create_goal',
                  'permissions.create_pat_authorization',
                  'permissions.create_portfolio',
                  'permissions.create_project',
                  'permissions.create_read_only_link',
                  'permissions.create_team',
                  'permissions.download_mobile_attachments',
                  'permissions.export_project_data',
                  'permissions.import_data',
                  'permissions.manage_roles',
                  'permissions.proactive_ai',
                  'permissions.share_goal_with_domain',
                  'permissions.share_portfolios_with_org',
                  'permissions.share_teams_with_org',
                  'permissions.standard_ai',
                  'permissions.task_deletion_policy',
                  'permissions.upload_attachments',
                  'permissions.view_public_teams',
                  'permissions.view_shared_with_org_portfolios',
                  'permissions.view_shared_with_org_projects',
                  'permissions.view_shared_with_org_tasks',
                  'uri',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(RbacRoleCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  postRoles: oc
    .route({
      method: 'POST',
      path: '/roles',
      tags: ['Roles'],
      summary: 'Create a role',
      description:
        '<b>Required scope: </b><code>roles:write</code>\n\nCreates a new RBAC role in the workspace.',
      successStatus: 201,
      successDescription: 'Successfully created a new role.',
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
              z.array(
                z.enum([
                  'base_role_type',
                  'creation_time',
                  'description',
                  'is_standard_role',
                  'modified_at',
                  'name',
                  'permissions',
                  'permissions.allowed_guest_invites',
                  'permissions.assign_roles',
                  'permissions.create_and_edit_ai_automations',
                  'permissions.create_and_edit_ai_teammates',
                  'permissions.create_app_authorization',
                  'permissions.create_global_custom_fields',
                  'permissions.create_goal',
                  'permissions.create_pat_authorization',
                  'permissions.create_portfolio',
                  'permissions.create_project',
                  'permissions.create_read_only_link',
                  'permissions.create_team',
                  'permissions.download_mobile_attachments',
                  'permissions.export_project_data',
                  'permissions.import_data',
                  'permissions.manage_roles',
                  'permissions.proactive_ai',
                  'permissions.share_goal_with_domain',
                  'permissions.share_portfolios_with_org',
                  'permissions.share_teams_with_org',
                  'permissions.standard_ai',
                  'permissions.task_deletion_policy',
                  'permissions.upload_attachments',
                  'permissions.view_public_teams',
                  'permissions.view_shared_with_org_portfolios',
                  'permissions.view_shared_with_org_projects',
                  'permissions.view_shared_with_org_tasks',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: RbacRoleRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: RbacRoleResponseSchema.exactOptional() })),
  getRolesRoleGid: oc
    .route({
      method: 'GET',
      path: '/roles/{role_gid}',
      tags: ['Roles'],
      summary: 'Get a role',
      description:
        '<b>Required scope: </b><code>roles:read</code>\n\nReturns the complete role record for a single role.',
      successDescription: 'Successfully retrieved the requested role.',
    })
    .input(
      z.object({
        role_gid: z.string(),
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
              z.array(
                z.enum([
                  'base_role_type',
                  'creation_time',
                  'description',
                  'is_standard_role',
                  'modified_at',
                  'name',
                  'permissions',
                  'permissions.allowed_guest_invites',
                  'permissions.assign_roles',
                  'permissions.create_and_edit_ai_automations',
                  'permissions.create_and_edit_ai_teammates',
                  'permissions.create_app_authorization',
                  'permissions.create_global_custom_fields',
                  'permissions.create_goal',
                  'permissions.create_pat_authorization',
                  'permissions.create_portfolio',
                  'permissions.create_project',
                  'permissions.create_read_only_link',
                  'permissions.create_team',
                  'permissions.download_mobile_attachments',
                  'permissions.export_project_data',
                  'permissions.import_data',
                  'permissions.manage_roles',
                  'permissions.proactive_ai',
                  'permissions.share_goal_with_domain',
                  'permissions.share_portfolios_with_org',
                  'permissions.share_teams_with_org',
                  'permissions.standard_ai',
                  'permissions.task_deletion_policy',
                  'permissions.upload_attachments',
                  'permissions.view_public_teams',
                  'permissions.view_shared_with_org_portfolios',
                  'permissions.view_shared_with_org_projects',
                  'permissions.view_shared_with_org_tasks',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: RbacRoleResponseSchema.exactOptional() })),
  putRolesRoleGid: oc
    .route({
      method: 'PUT',
      path: '/roles/{role_gid}',
      tags: ['Roles'],
      summary: 'Update a role',
      description:
        '<b>Required scope: </b><code>roles:write</code>\n\nUpdates a role in a workspace.',
      successDescription: 'Successfully updated the role.',
    })
    .input(
      z.object({
        role_gid: z.string(),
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
              z.array(
                z.enum([
                  'base_role_type',
                  'creation_time',
                  'description',
                  'is_standard_role',
                  'modified_at',
                  'name',
                  'permissions',
                  'permissions.allowed_guest_invites',
                  'permissions.assign_roles',
                  'permissions.create_and_edit_ai_automations',
                  'permissions.create_and_edit_ai_teammates',
                  'permissions.create_app_authorization',
                  'permissions.create_global_custom_fields',
                  'permissions.create_goal',
                  'permissions.create_pat_authorization',
                  'permissions.create_portfolio',
                  'permissions.create_project',
                  'permissions.create_read_only_link',
                  'permissions.create_team',
                  'permissions.download_mobile_attachments',
                  'permissions.export_project_data',
                  'permissions.import_data',
                  'permissions.manage_roles',
                  'permissions.proactive_ai',
                  'permissions.share_goal_with_domain',
                  'permissions.share_portfolios_with_org',
                  'permissions.share_teams_with_org',
                  'permissions.standard_ai',
                  'permissions.task_deletion_policy',
                  'permissions.upload_attachments',
                  'permissions.view_public_teams',
                  'permissions.view_shared_with_org_portfolios',
                  'permissions.view_shared_with_org_projects',
                  'permissions.view_shared_with_org_tasks',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: RbacRoleUpdateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: RbacRoleResponseSchema.exactOptional() })),
  deleteRolesRoleGid: oc
    .route({
      method: 'DELETE',
      path: '/roles/{role_gid}',
      tags: ['Roles'],
      summary: 'Delete a role',
      description:
        '<b>Required scope: </b><code>roles:delete</code>\n\nDeletes a role from a workspace.',
      successDescription: 'Successfully deleted the specified role.',
    })
    .input(
      z.object({
        role_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  postRuleTriggersRuleTriggerGidRun: oc
    .route({
      method: 'POST',
      path: '/rule_triggers/{rule_trigger_gid}/run',
      tags: ['Rules'],
      summary: 'Trigger a rule',
      description:
        'Trigger a rule which uses an ["incoming web request"](/docs/incoming-web-requests) trigger.',
      successDescription: 'Successfully triggered a rule.',
    })
    .input(
      z.object({ rule_trigger_gid: z.string(), data: RuleTriggerRequestSchema.exactOptional() }),
    )
    .output(z.object({ data: RuleTriggerResponseSchema.exactOptional() })),
  getSectionsSectionGid: oc
    .route({
      method: 'GET',
      path: '/sections/{section_gid}',
      tags: ['Sections'],
      summary: 'Get a section',
      description:
        '<b>Required scope: </b><code>projects:read</code>\n\nReturns the complete record for a single section.',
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
              z.array(
                z.enum([
                  'created_at',
                  'name',
                  'project',
                  'project.name',
                  'project.resource_subtype',
                  'projects',
                  'projects.name',
                  'projects.resource_subtype',
                ]),
              ),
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
        '<b>Required scope: </b><code>projects:write</code>\n\nA specific, existing section can be updated by making a PUT request on\nthe URL for that project. Only the fields provided in the `data` block\nwill be updated; any unspecified fields will remain unchanged. (note that\nat this time, the only field that can be updated is the `name` field.)\n\nWhen using this method, it is best to specify only those fields you wish\nto change, or else you may overwrite changes made by another user since\nyou last retrieved the task.\n\nReturns the complete updated section record.',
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
              z.array(
                z.enum([
                  'created_at',
                  'name',
                  'project',
                  'project.name',
                  'project.resource_subtype',
                  'projects',
                  'projects.name',
                  'projects.resource_subtype',
                ]),
              ),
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
        '<b>Required scope: </b><code>projects:write</code>\n\nA specific, existing section can be deleted by making a DELETE request on\nthe URL for that section.\n\nNote that sections must be empty to be deleted.\n\nThe last remaining section cannot be deleted.\n\nReturns an empty data block.',
      successDescription: 'Successfully deleted the specified section.',
    })
    .input(
      z.object({
        section_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  getProjectsProjectGidSections: oc
    .route({
      method: 'GET',
      path: '/projects/{project_gid}/sections',
      tags: ['Sections'],
      summary: 'Get sections in a project',
      description:
        '<b>Required scope: </b><code>projects:read</code>\n\nReturns the compact records for all sections in the specified project.',
      successDescription: 'Successfully retrieved sections in project.',
    })
    .input(
      z.object({
        project_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'created_at',
                  'name',
                  'offset',
                  'path',
                  'project',
                  'project.name',
                  'project.resource_subtype',
                  'projects',
                  'projects.name',
                  'projects.resource_subtype',
                  'uri',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(SectionCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  postProjectsProjectGidSections: oc
    .route({
      method: 'POST',
      path: '/projects/{project_gid}/sections',
      tags: ['Sections'],
      summary: 'Create a section in a project',
      description:
        '<b>Required scope: </b><code>projects:write</code>\n\nCreates a new section in a project.\nReturns the full record of the newly created section.',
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
              z.array(
                z.enum([
                  'created_at',
                  'name',
                  'project',
                  'project.name',
                  'project.resource_subtype',
                  'projects',
                  'projects.name',
                  'projects.resource_subtype',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: SectionRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: SectionResponseSchema.exactOptional() })),
  postSectionsSectionGidAddTask: oc
    .route({
      method: 'POST',
      path: '/sections/{section_gid}/addTask',
      tags: ['Sections'],
      summary: 'Add task to section',
      description:
        '<b>Required scope: </b><code>tasks:write</code>\n\nAdd a task to a specific, existing section. This will remove the task from other sections of the project.\n\nThe task will be inserted at the top of a section unless an insert_before or insert_after parameter is declared.\n\nThis does not work for separators (tasks with the resource_subtype of section).',
      successDescription: 'Successfully added the task.',
    })
    .input(
      z.object({
        section_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        data: SectionTaskInsertRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  postProjectsProjectGidSectionsInsert: oc
    .route({
      method: 'POST',
      path: '/projects/{project_gid}/sections/insert',
      tags: ['Sections'],
      summary: 'Move or Insert sections',
      description:
        '<b>Required scope: </b><code>projects:write</code>\n\nMove sections relative to each other. One of\n`before_section` or `after_section` is required.\n\nSections cannot be moved between projects.\n\nReturns an empty data block.',
      successDescription: 'Successfully moved the specified section.',
    })
    .input(
      z.object({
        project_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        data: ProjectSectionInsertRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  getStatusUpdatesStatusUpdateGid: oc
    .route({
      method: 'GET',
      path: '/status_updates/{status_update_gid}',
      tags: ['Status updates'],
      summary: 'Get a status update',
      description: 'Returns the complete record for a single status update.',
      successDescription: "Successfully retrieved the specified object's status updates.",
    })
    .input(
      z.object({
        status_update_gid: z.string(),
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
              z.array(
                z.enum([
                  'author',
                  'author.name',
                  'created_at',
                  'created_by',
                  'created_by.name',
                  'hearted',
                  'hearts',
                  'hearts.user',
                  'hearts.user.name',
                  'html_text',
                  'liked',
                  'likes',
                  'likes.user',
                  'likes.user.name',
                  'modified_at',
                  'num_hearts',
                  'num_likes',
                  'parent',
                  'parent.name',
                  'parent.resource_subtype',
                  'reaction_summary',
                  'reaction_summary.count',
                  'reaction_summary.emoji_base',
                  'reaction_summary.reacted',
                  'reaction_summary.variant',
                  'resource_subtype',
                  'status_type',
                  'text',
                  'title',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: StatusUpdateResponseSchema.exactOptional() })),
  deleteStatusUpdatesStatusUpdateGid: oc
    .route({
      method: 'DELETE',
      path: '/status_updates/{status_update_gid}',
      tags: ['Status updates'],
      summary: 'Delete a status update',
      description: 'Deletes a specific, existing status update.\n\nReturns an empty data record.',
      successDescription: 'Successfully deleted the specified status.',
    })
    .input(
      z.object({
        status_update_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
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
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        parent: z.string(),
        created_since: z.iso.datetime({ offset: true }).exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'author',
                  'author.name',
                  'created_at',
                  'created_by',
                  'created_by.name',
                  'hearted',
                  'hearts',
                  'hearts.user',
                  'hearts.user.name',
                  'html_text',
                  'liked',
                  'likes',
                  'likes.user',
                  'likes.user.name',
                  'modified_at',
                  'num_hearts',
                  'num_likes',
                  'offset',
                  'parent',
                  'parent.name',
                  'parent.resource_subtype',
                  'path',
                  'reaction_summary',
                  'reaction_summary.count',
                  'reaction_summary.emoji_base',
                  'reaction_summary.reacted',
                  'reaction_summary.variant',
                  'resource_subtype',
                  'status_type',
                  'text',
                  'title',
                  'uri',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(StatusUpdateCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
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
              z.array(
                z.enum([
                  'author',
                  'author.name',
                  'created_at',
                  'created_by',
                  'created_by.name',
                  'hearted',
                  'hearts',
                  'hearts.user',
                  'hearts.user.name',
                  'html_text',
                  'liked',
                  'likes',
                  'likes.user',
                  'likes.user.name',
                  'modified_at',
                  'num_hearts',
                  'num_likes',
                  'parent',
                  'parent.name',
                  'parent.resource_subtype',
                  'reaction_summary',
                  'reaction_summary.count',
                  'reaction_summary.emoji_base',
                  'reaction_summary.reacted',
                  'reaction_summary.variant',
                  'resource_subtype',
                  'status_type',
                  'text',
                  'title',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: StatusUpdateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: StatusUpdateResponseSchema.exactOptional() })),
  getStoriesStoryGid: oc
    .route({
      method: 'GET',
      path: '/stories/{story_gid}',
      tags: ['Stories'],
      summary: 'Get a story',
      description:
        '<b>Required scope: </b><code>stories:read</code>\n\n<table>\n  <tr>\n    <th>Field</th>\n    <th>Required Scope</th>\n  </tr>\n  <tr>\n    <td><code>previews</code></td>\n    <td><code>attachments:read</code></td>\n  </tr>\n  <tr>\n    <td><code>attachments</code></td>\n    <td><code>attachments:read</code></td>\n  </tr>\n</table>\n\nReturns the full record for a single story.',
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
              z.array(
                z.enum([
                  'anchor_gid',
                  'assignee',
                  'assignee.name',
                  'comment_gid',
                  'created_at',
                  'created_by',
                  'created_by.name',
                  'custom_field',
                  'custom_field.date_value',
                  'custom_field.date_value.date',
                  'custom_field.date_value.date_time',
                  'custom_field.display_value',
                  'custom_field.enabled',
                  'custom_field.enum_options',
                  'custom_field.enum_options.color',
                  'custom_field.enum_options.enabled',
                  'custom_field.enum_options.name',
                  'custom_field.enum_value',
                  'custom_field.enum_value.color',
                  'custom_field.enum_value.enabled',
                  'custom_field.enum_value.name',
                  'custom_field.id_prefix',
                  'custom_field.input_restrictions',
                  'custom_field.is_formula_field',
                  'custom_field.is_lookup_field',
                  'custom_field.multi_enum_values',
                  'custom_field.multi_enum_values.color',
                  'custom_field.multi_enum_values.enabled',
                  'custom_field.multi_enum_values.name',
                  'custom_field.name',
                  'custom_field.number_value',
                  'custom_field.representation_type',
                  'custom_field.text_value',
                  'custom_field.type',
                  'dependency',
                  'dependency.created_by',
                  'dependency.name',
                  'dependency.resource_subtype',
                  'duplicate_of',
                  'duplicate_of.created_by',
                  'duplicate_of.name',
                  'duplicate_of.resource_subtype',
                  'duplicated_from',
                  'duplicated_from.created_by',
                  'duplicated_from.name',
                  'duplicated_from.resource_subtype',
                  'follower',
                  'follower.name',
                  'hearted',
                  'hearts',
                  'hearts.user',
                  'hearts.user.name',
                  'html_text',
                  'is_editable',
                  'is_edited',
                  'is_pinned',
                  'liked',
                  'likes',
                  'likes.user',
                  'likes.user.name',
                  'new_approval_status',
                  'new_date_value',
                  'new_dates',
                  'new_dates.due_at',
                  'new_dates.due_on',
                  'new_dates.start_on',
                  'new_enum_value',
                  'new_enum_value.color',
                  'new_enum_value.enabled',
                  'new_enum_value.name',
                  'new_multi_enum_values',
                  'new_multi_enum_values.color',
                  'new_multi_enum_values.enabled',
                  'new_multi_enum_values.name',
                  'new_name',
                  'new_number_value',
                  'new_people_value',
                  'new_people_value.name',
                  'new_resource_subtype',
                  'new_section',
                  'new_section.name',
                  'new_text_value',
                  'num_hearts',
                  'num_likes',
                  'old_approval_status',
                  'old_date_value',
                  'old_dates',
                  'old_dates.due_at',
                  'old_dates.due_on',
                  'old_dates.start_on',
                  'old_enum_value',
                  'old_enum_value.color',
                  'old_enum_value.enabled',
                  'old_enum_value.name',
                  'old_multi_enum_values',
                  'old_multi_enum_values.color',
                  'old_multi_enum_values.enabled',
                  'old_multi_enum_values.name',
                  'old_name',
                  'old_number_value',
                  'old_people_value',
                  'old_people_value.name',
                  'old_resource_subtype',
                  'old_section',
                  'old_section.name',
                  'old_text_value',
                  'previews',
                  'previews.fallback',
                  'previews.footer',
                  'previews.header',
                  'previews.header_link',
                  'previews.html_text',
                  'previews.text',
                  'previews.title',
                  'previews.title_link',
                  'project',
                  'project.name',
                  'project.resource_subtype',
                  'reaction_summary',
                  'reaction_summary.count',
                  'reaction_summary.emoji_base',
                  'reaction_summary.reacted',
                  'reaction_summary.variant',
                  'resource_subtype',
                  'source',
                  'sticker_name',
                  'story',
                  'story.anchor_gid',
                  'story.comment_gid',
                  'story.created_at',
                  'story.created_by',
                  'story.created_by.name',
                  'story.resource_subtype',
                  'story.text',
                  'tag',
                  'tag.name',
                  'target',
                  'target.created_by',
                  'target.name',
                  'target.resource_subtype',
                  'task',
                  'task.created_by',
                  'task.name',
                  'task.resource_subtype',
                  'text',
                  'type',
                ]),
              ),
            ),
          )
          .exactOptional(),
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
        '<b>Required scope: </b><code>stories:write</code>\n\nUpdates the story and returns the full record for the updated story. Only comment stories can have their text updated, and only comment stories and attachment stories can be pinned. Only one of `text` and `html_text` can be specified.',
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
              z.array(
                z.enum([
                  'anchor_gid',
                  'assignee',
                  'assignee.name',
                  'comment_gid',
                  'created_at',
                  'created_by',
                  'created_by.name',
                  'custom_field',
                  'custom_field.date_value',
                  'custom_field.date_value.date',
                  'custom_field.date_value.date_time',
                  'custom_field.display_value',
                  'custom_field.enabled',
                  'custom_field.enum_options',
                  'custom_field.enum_options.color',
                  'custom_field.enum_options.enabled',
                  'custom_field.enum_options.name',
                  'custom_field.enum_value',
                  'custom_field.enum_value.color',
                  'custom_field.enum_value.enabled',
                  'custom_field.enum_value.name',
                  'custom_field.id_prefix',
                  'custom_field.input_restrictions',
                  'custom_field.is_formula_field',
                  'custom_field.is_lookup_field',
                  'custom_field.multi_enum_values',
                  'custom_field.multi_enum_values.color',
                  'custom_field.multi_enum_values.enabled',
                  'custom_field.multi_enum_values.name',
                  'custom_field.name',
                  'custom_field.number_value',
                  'custom_field.representation_type',
                  'custom_field.text_value',
                  'custom_field.type',
                  'dependency',
                  'dependency.created_by',
                  'dependency.name',
                  'dependency.resource_subtype',
                  'duplicate_of',
                  'duplicate_of.created_by',
                  'duplicate_of.name',
                  'duplicate_of.resource_subtype',
                  'duplicated_from',
                  'duplicated_from.created_by',
                  'duplicated_from.name',
                  'duplicated_from.resource_subtype',
                  'follower',
                  'follower.name',
                  'hearted',
                  'hearts',
                  'hearts.user',
                  'hearts.user.name',
                  'html_text',
                  'is_editable',
                  'is_edited',
                  'is_pinned',
                  'liked',
                  'likes',
                  'likes.user',
                  'likes.user.name',
                  'new_approval_status',
                  'new_date_value',
                  'new_dates',
                  'new_dates.due_at',
                  'new_dates.due_on',
                  'new_dates.start_on',
                  'new_enum_value',
                  'new_enum_value.color',
                  'new_enum_value.enabled',
                  'new_enum_value.name',
                  'new_multi_enum_values',
                  'new_multi_enum_values.color',
                  'new_multi_enum_values.enabled',
                  'new_multi_enum_values.name',
                  'new_name',
                  'new_number_value',
                  'new_people_value',
                  'new_people_value.name',
                  'new_resource_subtype',
                  'new_section',
                  'new_section.name',
                  'new_text_value',
                  'num_hearts',
                  'num_likes',
                  'old_approval_status',
                  'old_date_value',
                  'old_dates',
                  'old_dates.due_at',
                  'old_dates.due_on',
                  'old_dates.start_on',
                  'old_enum_value',
                  'old_enum_value.color',
                  'old_enum_value.enabled',
                  'old_enum_value.name',
                  'old_multi_enum_values',
                  'old_multi_enum_values.color',
                  'old_multi_enum_values.enabled',
                  'old_multi_enum_values.name',
                  'old_name',
                  'old_number_value',
                  'old_people_value',
                  'old_people_value.name',
                  'old_resource_subtype',
                  'old_section',
                  'old_section.name',
                  'old_text_value',
                  'previews',
                  'previews.fallback',
                  'previews.footer',
                  'previews.header',
                  'previews.header_link',
                  'previews.html_text',
                  'previews.text',
                  'previews.title',
                  'previews.title_link',
                  'project',
                  'project.name',
                  'project.resource_subtype',
                  'reaction_summary',
                  'reaction_summary.count',
                  'reaction_summary.emoji_base',
                  'reaction_summary.reacted',
                  'reaction_summary.variant',
                  'resource_subtype',
                  'source',
                  'sticker_name',
                  'story',
                  'story.anchor_gid',
                  'story.comment_gid',
                  'story.created_at',
                  'story.created_by',
                  'story.created_by.name',
                  'story.resource_subtype',
                  'story.text',
                  'tag',
                  'tag.name',
                  'target',
                  'target.created_by',
                  'target.name',
                  'target.resource_subtype',
                  'task',
                  'task.created_by',
                  'task.name',
                  'task.resource_subtype',
                  'text',
                  'type',
                ]),
              ),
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
        '<b>Required scope: </b><code>stories:delete</code>\n\nDeletes a story. A user can only delete stories they have created.\n\nReturns an empty data record.',
      successDescription: 'Successfully deleted the specified story.',
    })
    .input(
      z.object({
        story_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  getTasksTaskGidStories: oc
    .route({
      method: 'GET',
      path: '/tasks/{task_gid}/stories',
      tags: ['Stories'],
      summary: 'Get stories from a task',
      description:
        '<b>Required scope: </b><code>stories:read</code>\n\nReturns the compact records for all stories on the task.',
      successDescription: "Successfully retrieved the specified task's stories.",
    })
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        created_after: z.iso.datetime({ offset: true }).exactOptional(),
        resource_subtype: z.literal('comment_added').exactOptional(),
        sort_ascending: z.stringbool().default(true).exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'anchor_gid',
                  'assignee',
                  'assignee.name',
                  'comment_gid',
                  'created_at',
                  'created_by',
                  'created_by.name',
                  'custom_field',
                  'custom_field.date_value',
                  'custom_field.date_value.date',
                  'custom_field.date_value.date_time',
                  'custom_field.display_value',
                  'custom_field.enabled',
                  'custom_field.enum_options',
                  'custom_field.enum_options.color',
                  'custom_field.enum_options.enabled',
                  'custom_field.enum_options.name',
                  'custom_field.enum_value',
                  'custom_field.enum_value.color',
                  'custom_field.enum_value.enabled',
                  'custom_field.enum_value.name',
                  'custom_field.id_prefix',
                  'custom_field.input_restrictions',
                  'custom_field.is_formula_field',
                  'custom_field.is_lookup_field',
                  'custom_field.multi_enum_values',
                  'custom_field.multi_enum_values.color',
                  'custom_field.multi_enum_values.enabled',
                  'custom_field.multi_enum_values.name',
                  'custom_field.name',
                  'custom_field.number_value',
                  'custom_field.representation_type',
                  'custom_field.text_value',
                  'custom_field.type',
                  'dependency',
                  'dependency.created_by',
                  'dependency.name',
                  'dependency.resource_subtype',
                  'duplicate_of',
                  'duplicate_of.created_by',
                  'duplicate_of.name',
                  'duplicate_of.resource_subtype',
                  'duplicated_from',
                  'duplicated_from.created_by',
                  'duplicated_from.name',
                  'duplicated_from.resource_subtype',
                  'follower',
                  'follower.name',
                  'hearted',
                  'hearts',
                  'hearts.user',
                  'hearts.user.name',
                  'html_text',
                  'is_editable',
                  'is_edited',
                  'is_pinned',
                  'liked',
                  'likes',
                  'likes.user',
                  'likes.user.name',
                  'new_approval_status',
                  'new_date_value',
                  'new_dates',
                  'new_dates.due_at',
                  'new_dates.due_on',
                  'new_dates.start_on',
                  'new_enum_value',
                  'new_enum_value.color',
                  'new_enum_value.enabled',
                  'new_enum_value.name',
                  'new_multi_enum_values',
                  'new_multi_enum_values.color',
                  'new_multi_enum_values.enabled',
                  'new_multi_enum_values.name',
                  'new_name',
                  'new_number_value',
                  'new_people_value',
                  'new_people_value.name',
                  'new_resource_subtype',
                  'new_section',
                  'new_section.name',
                  'new_text_value',
                  'num_hearts',
                  'num_likes',
                  'offset',
                  'old_approval_status',
                  'old_date_value',
                  'old_dates',
                  'old_dates.due_at',
                  'old_dates.due_on',
                  'old_dates.start_on',
                  'old_enum_value',
                  'old_enum_value.color',
                  'old_enum_value.enabled',
                  'old_enum_value.name',
                  'old_multi_enum_values',
                  'old_multi_enum_values.color',
                  'old_multi_enum_values.enabled',
                  'old_multi_enum_values.name',
                  'old_name',
                  'old_number_value',
                  'old_people_value',
                  'old_people_value.name',
                  'old_resource_subtype',
                  'old_section',
                  'old_section.name',
                  'old_text_value',
                  'path',
                  'previews',
                  'previews.fallback',
                  'previews.footer',
                  'previews.header',
                  'previews.header_link',
                  'previews.html_text',
                  'previews.text',
                  'previews.title',
                  'previews.title_link',
                  'project',
                  'project.name',
                  'project.resource_subtype',
                  'reaction_summary',
                  'reaction_summary.count',
                  'reaction_summary.emoji_base',
                  'reaction_summary.reacted',
                  'reaction_summary.variant',
                  'resource_subtype',
                  'source',
                  'sticker_name',
                  'story',
                  'story.anchor_gid',
                  'story.comment_gid',
                  'story.created_at',
                  'story.created_by',
                  'story.created_by.name',
                  'story.resource_subtype',
                  'story.text',
                  'tag',
                  'tag.name',
                  'target',
                  'target.created_by',
                  'target.name',
                  'target.resource_subtype',
                  'task',
                  'task.created_by',
                  'task.name',
                  'task.resource_subtype',
                  'text',
                  'type',
                  'uri',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(StoryCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  postTasksTaskGidStories: oc
    .route({
      method: 'POST',
      path: '/tasks/{task_gid}/stories',
      tags: ['Stories'],
      summary: 'Create a story on a task',
      description:
        "<b>Required scope: </b><code>stories:write</code>\n\nAdds a story to a task. This endpoint currently only allows for comment\nstories to be created. The comment will be authored by the currently\nauthenticated user, and timestamped when the server receives the request.\n\nOmit `parent_comment` to create a top-level comment. To create a threaded\nreply, pass the top-level comment's `comment_gid`, not its story `gid`.\nRetrieve it with `GET /stories/{story_gid}?opt_fields=comment_gid` or\n`GET /tasks/{task_gid}/stories?opt_fields=comment_gid,text,anchor_gid`.\nThe parent must belong to this task and must not itself be a reply.\nA top-level comment's `anchor_gid` is the task GID; a reply's `anchor_gid`\nis its parent comment's envelope GID.\n\nReturns the full record for the new story added to the task.",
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
              z.array(
                z.enum([
                  'anchor_gid',
                  'assignee',
                  'assignee.name',
                  'comment_gid',
                  'created_at',
                  'created_by',
                  'created_by.name',
                  'custom_field',
                  'custom_field.date_value',
                  'custom_field.date_value.date',
                  'custom_field.date_value.date_time',
                  'custom_field.display_value',
                  'custom_field.enabled',
                  'custom_field.enum_options',
                  'custom_field.enum_options.color',
                  'custom_field.enum_options.enabled',
                  'custom_field.enum_options.name',
                  'custom_field.enum_value',
                  'custom_field.enum_value.color',
                  'custom_field.enum_value.enabled',
                  'custom_field.enum_value.name',
                  'custom_field.id_prefix',
                  'custom_field.input_restrictions',
                  'custom_field.is_formula_field',
                  'custom_field.is_lookup_field',
                  'custom_field.multi_enum_values',
                  'custom_field.multi_enum_values.color',
                  'custom_field.multi_enum_values.enabled',
                  'custom_field.multi_enum_values.name',
                  'custom_field.name',
                  'custom_field.number_value',
                  'custom_field.representation_type',
                  'custom_field.text_value',
                  'custom_field.type',
                  'dependency',
                  'dependency.created_by',
                  'dependency.name',
                  'dependency.resource_subtype',
                  'duplicate_of',
                  'duplicate_of.created_by',
                  'duplicate_of.name',
                  'duplicate_of.resource_subtype',
                  'duplicated_from',
                  'duplicated_from.created_by',
                  'duplicated_from.name',
                  'duplicated_from.resource_subtype',
                  'follower',
                  'follower.name',
                  'hearted',
                  'hearts',
                  'hearts.user',
                  'hearts.user.name',
                  'html_text',
                  'is_editable',
                  'is_edited',
                  'is_pinned',
                  'liked',
                  'likes',
                  'likes.user',
                  'likes.user.name',
                  'new_approval_status',
                  'new_date_value',
                  'new_dates',
                  'new_dates.due_at',
                  'new_dates.due_on',
                  'new_dates.start_on',
                  'new_enum_value',
                  'new_enum_value.color',
                  'new_enum_value.enabled',
                  'new_enum_value.name',
                  'new_multi_enum_values',
                  'new_multi_enum_values.color',
                  'new_multi_enum_values.enabled',
                  'new_multi_enum_values.name',
                  'new_name',
                  'new_number_value',
                  'new_people_value',
                  'new_people_value.name',
                  'new_resource_subtype',
                  'new_section',
                  'new_section.name',
                  'new_text_value',
                  'num_hearts',
                  'num_likes',
                  'old_approval_status',
                  'old_date_value',
                  'old_dates',
                  'old_dates.due_at',
                  'old_dates.due_on',
                  'old_dates.start_on',
                  'old_enum_value',
                  'old_enum_value.color',
                  'old_enum_value.enabled',
                  'old_enum_value.name',
                  'old_multi_enum_values',
                  'old_multi_enum_values.color',
                  'old_multi_enum_values.enabled',
                  'old_multi_enum_values.name',
                  'old_name',
                  'old_number_value',
                  'old_people_value',
                  'old_people_value.name',
                  'old_resource_subtype',
                  'old_section',
                  'old_section.name',
                  'old_text_value',
                  'previews',
                  'previews.fallback',
                  'previews.footer',
                  'previews.header',
                  'previews.header_link',
                  'previews.html_text',
                  'previews.text',
                  'previews.title',
                  'previews.title_link',
                  'project',
                  'project.name',
                  'project.resource_subtype',
                  'reaction_summary',
                  'reaction_summary.count',
                  'reaction_summary.emoji_base',
                  'reaction_summary.reacted',
                  'reaction_summary.variant',
                  'resource_subtype',
                  'source',
                  'sticker_name',
                  'story',
                  'story.anchor_gid',
                  'story.comment_gid',
                  'story.created_at',
                  'story.created_by',
                  'story.created_by.name',
                  'story.resource_subtype',
                  'story.text',
                  'tag',
                  'tag.name',
                  'target',
                  'target.created_by',
                  'target.name',
                  'target.resource_subtype',
                  'task',
                  'task.created_by',
                  'task.name',
                  'task.resource_subtype',
                  'text',
                  'type',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: TaskStoryCreateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: StoryResponseSchema.exactOptional() })),
  getRecordsRecordGidStories: oc
    .route({
      method: 'GET',
      path: '/records/{record_gid}/stories',
      tags: ['Stories'],
      summary: 'Get stories from a record',
      description:
        '<b>Required scope: </b><code>stories:read</code>\n\nReturns the compact records for all stories on the record.',
      successDescription: "Successfully retrieved the specified record's stories.",
    })
    .input(
      z.object({
        record_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        created_after: z.iso.datetime({ offset: true }).exactOptional(),
        resource_subtype: z.literal('comment_added').exactOptional(),
        sort_ascending: z.stringbool().default(true).exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'anchor_gid',
                  'assignee',
                  'assignee.name',
                  'comment_gid',
                  'created_at',
                  'created_by',
                  'created_by.name',
                  'custom_field',
                  'custom_field.date_value',
                  'custom_field.date_value.date',
                  'custom_field.date_value.date_time',
                  'custom_field.display_value',
                  'custom_field.enabled',
                  'custom_field.enum_options',
                  'custom_field.enum_options.color',
                  'custom_field.enum_options.enabled',
                  'custom_field.enum_options.name',
                  'custom_field.enum_value',
                  'custom_field.enum_value.color',
                  'custom_field.enum_value.enabled',
                  'custom_field.enum_value.name',
                  'custom_field.id_prefix',
                  'custom_field.input_restrictions',
                  'custom_field.is_formula_field',
                  'custom_field.is_lookup_field',
                  'custom_field.multi_enum_values',
                  'custom_field.multi_enum_values.color',
                  'custom_field.multi_enum_values.enabled',
                  'custom_field.multi_enum_values.name',
                  'custom_field.name',
                  'custom_field.number_value',
                  'custom_field.representation_type',
                  'custom_field.text_value',
                  'custom_field.type',
                  'dependency',
                  'dependency.created_by',
                  'dependency.name',
                  'dependency.resource_subtype',
                  'duplicate_of',
                  'duplicate_of.created_by',
                  'duplicate_of.name',
                  'duplicate_of.resource_subtype',
                  'duplicated_from',
                  'duplicated_from.created_by',
                  'duplicated_from.name',
                  'duplicated_from.resource_subtype',
                  'follower',
                  'follower.name',
                  'hearted',
                  'hearts',
                  'hearts.user',
                  'hearts.user.name',
                  'html_text',
                  'is_editable',
                  'is_edited',
                  'is_pinned',
                  'liked',
                  'likes',
                  'likes.user',
                  'likes.user.name',
                  'new_approval_status',
                  'new_date_value',
                  'new_dates',
                  'new_dates.due_at',
                  'new_dates.due_on',
                  'new_dates.start_on',
                  'new_enum_value',
                  'new_enum_value.color',
                  'new_enum_value.enabled',
                  'new_enum_value.name',
                  'new_multi_enum_values',
                  'new_multi_enum_values.color',
                  'new_multi_enum_values.enabled',
                  'new_multi_enum_values.name',
                  'new_name',
                  'new_number_value',
                  'new_people_value',
                  'new_people_value.name',
                  'new_resource_subtype',
                  'new_section',
                  'new_section.name',
                  'new_text_value',
                  'num_hearts',
                  'num_likes',
                  'offset',
                  'old_approval_status',
                  'old_date_value',
                  'old_dates',
                  'old_dates.due_at',
                  'old_dates.due_on',
                  'old_dates.start_on',
                  'old_enum_value',
                  'old_enum_value.color',
                  'old_enum_value.enabled',
                  'old_enum_value.name',
                  'old_multi_enum_values',
                  'old_multi_enum_values.color',
                  'old_multi_enum_values.enabled',
                  'old_multi_enum_values.name',
                  'old_name',
                  'old_number_value',
                  'old_people_value',
                  'old_people_value.name',
                  'old_resource_subtype',
                  'old_section',
                  'old_section.name',
                  'old_text_value',
                  'path',
                  'previews',
                  'previews.fallback',
                  'previews.footer',
                  'previews.header',
                  'previews.header_link',
                  'previews.html_text',
                  'previews.text',
                  'previews.title',
                  'previews.title_link',
                  'project',
                  'project.name',
                  'project.resource_subtype',
                  'reaction_summary',
                  'reaction_summary.count',
                  'reaction_summary.emoji_base',
                  'reaction_summary.reacted',
                  'reaction_summary.variant',
                  'resource_subtype',
                  'source',
                  'sticker_name',
                  'story',
                  'story.anchor_gid',
                  'story.comment_gid',
                  'story.created_at',
                  'story.created_by',
                  'story.created_by.name',
                  'story.resource_subtype',
                  'story.text',
                  'tag',
                  'tag.name',
                  'target',
                  'target.created_by',
                  'target.name',
                  'target.resource_subtype',
                  'task',
                  'task.created_by',
                  'task.name',
                  'task.resource_subtype',
                  'text',
                  'type',
                  'uri',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(StoryCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  postRecordsRecordGidStories: oc
    .route({
      method: 'POST',
      path: '/records/{record_gid}/stories',
      tags: ['Stories'],
      summary: 'Create a story on a record',
      description:
        '<b>Required scope: </b><code>stories:write</code>\n\nAdds a story to a record. This endpoint currently only allows for\ncomment stories to be created. The comment will be authored by the\ncurrently authenticated user, and timestamped when the server receives\nthe request.\n\nReturns the full record for the new story added to the record.',
      successStatus: 201,
      successDescription: 'Successfully created a new story.',
    })
    .input(
      z.object({
        record_gid: z.string(),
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
              z.array(
                z.enum([
                  'anchor_gid',
                  'assignee',
                  'assignee.name',
                  'comment_gid',
                  'created_at',
                  'created_by',
                  'created_by.name',
                  'custom_field',
                  'custom_field.date_value',
                  'custom_field.date_value.date',
                  'custom_field.date_value.date_time',
                  'custom_field.display_value',
                  'custom_field.enabled',
                  'custom_field.enum_options',
                  'custom_field.enum_options.color',
                  'custom_field.enum_options.enabled',
                  'custom_field.enum_options.name',
                  'custom_field.enum_value',
                  'custom_field.enum_value.color',
                  'custom_field.enum_value.enabled',
                  'custom_field.enum_value.name',
                  'custom_field.id_prefix',
                  'custom_field.input_restrictions',
                  'custom_field.is_formula_field',
                  'custom_field.is_lookup_field',
                  'custom_field.multi_enum_values',
                  'custom_field.multi_enum_values.color',
                  'custom_field.multi_enum_values.enabled',
                  'custom_field.multi_enum_values.name',
                  'custom_field.name',
                  'custom_field.number_value',
                  'custom_field.representation_type',
                  'custom_field.text_value',
                  'custom_field.type',
                  'dependency',
                  'dependency.created_by',
                  'dependency.name',
                  'dependency.resource_subtype',
                  'duplicate_of',
                  'duplicate_of.created_by',
                  'duplicate_of.name',
                  'duplicate_of.resource_subtype',
                  'duplicated_from',
                  'duplicated_from.created_by',
                  'duplicated_from.name',
                  'duplicated_from.resource_subtype',
                  'follower',
                  'follower.name',
                  'hearted',
                  'hearts',
                  'hearts.user',
                  'hearts.user.name',
                  'html_text',
                  'is_editable',
                  'is_edited',
                  'is_pinned',
                  'liked',
                  'likes',
                  'likes.user',
                  'likes.user.name',
                  'new_approval_status',
                  'new_date_value',
                  'new_dates',
                  'new_dates.due_at',
                  'new_dates.due_on',
                  'new_dates.start_on',
                  'new_enum_value',
                  'new_enum_value.color',
                  'new_enum_value.enabled',
                  'new_enum_value.name',
                  'new_multi_enum_values',
                  'new_multi_enum_values.color',
                  'new_multi_enum_values.enabled',
                  'new_multi_enum_values.name',
                  'new_name',
                  'new_number_value',
                  'new_people_value',
                  'new_people_value.name',
                  'new_resource_subtype',
                  'new_section',
                  'new_section.name',
                  'new_text_value',
                  'num_hearts',
                  'num_likes',
                  'old_approval_status',
                  'old_date_value',
                  'old_dates',
                  'old_dates.due_at',
                  'old_dates.due_on',
                  'old_dates.start_on',
                  'old_enum_value',
                  'old_enum_value.color',
                  'old_enum_value.enabled',
                  'old_enum_value.name',
                  'old_multi_enum_values',
                  'old_multi_enum_values.color',
                  'old_multi_enum_values.enabled',
                  'old_multi_enum_values.name',
                  'old_name',
                  'old_number_value',
                  'old_people_value',
                  'old_people_value.name',
                  'old_resource_subtype',
                  'old_section',
                  'old_section.name',
                  'old_text_value',
                  'previews',
                  'previews.fallback',
                  'previews.footer',
                  'previews.header',
                  'previews.header_link',
                  'previews.html_text',
                  'previews.text',
                  'previews.title',
                  'previews.title_link',
                  'project',
                  'project.name',
                  'project.resource_subtype',
                  'reaction_summary',
                  'reaction_summary.count',
                  'reaction_summary.emoji_base',
                  'reaction_summary.reacted',
                  'reaction_summary.variant',
                  'resource_subtype',
                  'source',
                  'sticker_name',
                  'story',
                  'story.anchor_gid',
                  'story.comment_gid',
                  'story.created_at',
                  'story.created_by',
                  'story.created_by.name',
                  'story.resource_subtype',
                  'story.text',
                  'tag',
                  'tag.name',
                  'target',
                  'target.created_by',
                  'target.name',
                  'target.resource_subtype',
                  'task',
                  'task.created_by',
                  'task.name',
                  'task.resource_subtype',
                  'text',
                  'type',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: StoryBaseSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: StoryResponseSchema.exactOptional() })),
  getGoalsGoalGidStories: oc
    .route({
      method: 'GET',
      path: '/goals/{goal_gid}/stories',
      tags: ['Stories'],
      summary: 'Get stories from a goal',
      description:
        '<b>Required scope: </b><code>stories:read</code>\n\nReturns the compact records for all stories on the goal.',
      successDescription: "Successfully retrieved the specified goal's stories.",
    })
    .input(
      z.object({
        goal_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        created_after: z.iso.datetime({ offset: true }).exactOptional(),
        resource_subtype: z.literal('comment_added').exactOptional(),
        sort_ascending: z.stringbool().default(true).exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'anchor_gid',
                  'assignee',
                  'assignee.name',
                  'comment_gid',
                  'created_at',
                  'created_by',
                  'created_by.name',
                  'custom_field',
                  'custom_field.date_value',
                  'custom_field.date_value.date',
                  'custom_field.date_value.date_time',
                  'custom_field.display_value',
                  'custom_field.enabled',
                  'custom_field.enum_options',
                  'custom_field.enum_options.color',
                  'custom_field.enum_options.enabled',
                  'custom_field.enum_options.name',
                  'custom_field.enum_value',
                  'custom_field.enum_value.color',
                  'custom_field.enum_value.enabled',
                  'custom_field.enum_value.name',
                  'custom_field.id_prefix',
                  'custom_field.input_restrictions',
                  'custom_field.is_formula_field',
                  'custom_field.is_lookup_field',
                  'custom_field.multi_enum_values',
                  'custom_field.multi_enum_values.color',
                  'custom_field.multi_enum_values.enabled',
                  'custom_field.multi_enum_values.name',
                  'custom_field.name',
                  'custom_field.number_value',
                  'custom_field.representation_type',
                  'custom_field.text_value',
                  'custom_field.type',
                  'dependency',
                  'dependency.created_by',
                  'dependency.name',
                  'dependency.resource_subtype',
                  'duplicate_of',
                  'duplicate_of.created_by',
                  'duplicate_of.name',
                  'duplicate_of.resource_subtype',
                  'duplicated_from',
                  'duplicated_from.created_by',
                  'duplicated_from.name',
                  'duplicated_from.resource_subtype',
                  'follower',
                  'follower.name',
                  'hearted',
                  'hearts',
                  'hearts.user',
                  'hearts.user.name',
                  'html_text',
                  'is_editable',
                  'is_edited',
                  'is_pinned',
                  'liked',
                  'likes',
                  'likes.user',
                  'likes.user.name',
                  'new_approval_status',
                  'new_date_value',
                  'new_dates',
                  'new_dates.due_at',
                  'new_dates.due_on',
                  'new_dates.start_on',
                  'new_enum_value',
                  'new_enum_value.color',
                  'new_enum_value.enabled',
                  'new_enum_value.name',
                  'new_multi_enum_values',
                  'new_multi_enum_values.color',
                  'new_multi_enum_values.enabled',
                  'new_multi_enum_values.name',
                  'new_name',
                  'new_number_value',
                  'new_people_value',
                  'new_people_value.name',
                  'new_resource_subtype',
                  'new_section',
                  'new_section.name',
                  'new_text_value',
                  'num_hearts',
                  'num_likes',
                  'offset',
                  'old_approval_status',
                  'old_date_value',
                  'old_dates',
                  'old_dates.due_at',
                  'old_dates.due_on',
                  'old_dates.start_on',
                  'old_enum_value',
                  'old_enum_value.color',
                  'old_enum_value.enabled',
                  'old_enum_value.name',
                  'old_multi_enum_values',
                  'old_multi_enum_values.color',
                  'old_multi_enum_values.enabled',
                  'old_multi_enum_values.name',
                  'old_name',
                  'old_number_value',
                  'old_people_value',
                  'old_people_value.name',
                  'old_resource_subtype',
                  'old_section',
                  'old_section.name',
                  'old_text_value',
                  'path',
                  'previews',
                  'previews.fallback',
                  'previews.footer',
                  'previews.header',
                  'previews.header_link',
                  'previews.html_text',
                  'previews.text',
                  'previews.title',
                  'previews.title_link',
                  'project',
                  'project.name',
                  'project.resource_subtype',
                  'reaction_summary',
                  'reaction_summary.count',
                  'reaction_summary.emoji_base',
                  'reaction_summary.reacted',
                  'reaction_summary.variant',
                  'resource_subtype',
                  'source',
                  'sticker_name',
                  'story',
                  'story.anchor_gid',
                  'story.comment_gid',
                  'story.created_at',
                  'story.created_by',
                  'story.created_by.name',
                  'story.resource_subtype',
                  'story.text',
                  'tag',
                  'tag.name',
                  'target',
                  'target.created_by',
                  'target.name',
                  'target.resource_subtype',
                  'task',
                  'task.created_by',
                  'task.name',
                  'task.resource_subtype',
                  'text',
                  'type',
                  'uri',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(StoryCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  postGoalsGoalGidStories: oc
    .route({
      method: 'POST',
      path: '/goals/{goal_gid}/stories',
      tags: ['Stories'],
      summary: 'Create a story on a goal',
      description:
        '<b>Required scope: </b><code>stories:write</code>\n\nAdds a story to a goal. This endpoint currently only allows for comment\nstories to be created. The comment will be authored by the currently\nauthenticated user, and timestamped when the server receives the request.\n\nReturns the full record for the new story added to the goal.',
      successStatus: 201,
      successDescription: 'Successfully created a new story.',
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
              z.array(
                z.enum([
                  'anchor_gid',
                  'assignee',
                  'assignee.name',
                  'comment_gid',
                  'created_at',
                  'created_by',
                  'created_by.name',
                  'custom_field',
                  'custom_field.date_value',
                  'custom_field.date_value.date',
                  'custom_field.date_value.date_time',
                  'custom_field.display_value',
                  'custom_field.enabled',
                  'custom_field.enum_options',
                  'custom_field.enum_options.color',
                  'custom_field.enum_options.enabled',
                  'custom_field.enum_options.name',
                  'custom_field.enum_value',
                  'custom_field.enum_value.color',
                  'custom_field.enum_value.enabled',
                  'custom_field.enum_value.name',
                  'custom_field.id_prefix',
                  'custom_field.input_restrictions',
                  'custom_field.is_formula_field',
                  'custom_field.is_lookup_field',
                  'custom_field.multi_enum_values',
                  'custom_field.multi_enum_values.color',
                  'custom_field.multi_enum_values.enabled',
                  'custom_field.multi_enum_values.name',
                  'custom_field.name',
                  'custom_field.number_value',
                  'custom_field.representation_type',
                  'custom_field.text_value',
                  'custom_field.type',
                  'dependency',
                  'dependency.created_by',
                  'dependency.name',
                  'dependency.resource_subtype',
                  'duplicate_of',
                  'duplicate_of.created_by',
                  'duplicate_of.name',
                  'duplicate_of.resource_subtype',
                  'duplicated_from',
                  'duplicated_from.created_by',
                  'duplicated_from.name',
                  'duplicated_from.resource_subtype',
                  'follower',
                  'follower.name',
                  'hearted',
                  'hearts',
                  'hearts.user',
                  'hearts.user.name',
                  'html_text',
                  'is_editable',
                  'is_edited',
                  'is_pinned',
                  'liked',
                  'likes',
                  'likes.user',
                  'likes.user.name',
                  'new_approval_status',
                  'new_date_value',
                  'new_dates',
                  'new_dates.due_at',
                  'new_dates.due_on',
                  'new_dates.start_on',
                  'new_enum_value',
                  'new_enum_value.color',
                  'new_enum_value.enabled',
                  'new_enum_value.name',
                  'new_multi_enum_values',
                  'new_multi_enum_values.color',
                  'new_multi_enum_values.enabled',
                  'new_multi_enum_values.name',
                  'new_name',
                  'new_number_value',
                  'new_people_value',
                  'new_people_value.name',
                  'new_resource_subtype',
                  'new_section',
                  'new_section.name',
                  'new_text_value',
                  'num_hearts',
                  'num_likes',
                  'old_approval_status',
                  'old_date_value',
                  'old_dates',
                  'old_dates.due_at',
                  'old_dates.due_on',
                  'old_dates.start_on',
                  'old_enum_value',
                  'old_enum_value.color',
                  'old_enum_value.enabled',
                  'old_enum_value.name',
                  'old_multi_enum_values',
                  'old_multi_enum_values.color',
                  'old_multi_enum_values.enabled',
                  'old_multi_enum_values.name',
                  'old_name',
                  'old_number_value',
                  'old_people_value',
                  'old_people_value.name',
                  'old_resource_subtype',
                  'old_section',
                  'old_section.name',
                  'old_text_value',
                  'previews',
                  'previews.fallback',
                  'previews.footer',
                  'previews.header',
                  'previews.header_link',
                  'previews.html_text',
                  'previews.text',
                  'previews.title',
                  'previews.title_link',
                  'project',
                  'project.name',
                  'project.resource_subtype',
                  'reaction_summary',
                  'reaction_summary.count',
                  'reaction_summary.emoji_base',
                  'reaction_summary.reacted',
                  'reaction_summary.variant',
                  'resource_subtype',
                  'source',
                  'sticker_name',
                  'story',
                  'story.anchor_gid',
                  'story.comment_gid',
                  'story.created_at',
                  'story.created_by',
                  'story.created_by.name',
                  'story.resource_subtype',
                  'story.text',
                  'tag',
                  'tag.name',
                  'target',
                  'target.created_by',
                  'target.name',
                  'target.resource_subtype',
                  'task',
                  'task.created_by',
                  'task.name',
                  'task.resource_subtype',
                  'text',
                  'type',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: StoryBaseSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: StoryResponseSchema.exactOptional() })),
  getWorkspacesWorkspaceGidTables: oc
    .route({
      method: 'GET',
      path: '/workspaces/{workspace_gid}/tables',
      tags: ['Tables'],
      summary: 'Get tables in a workspace',
      description:
        '<b>Required scope: </b><code>tables:read</code>\n\nReturns the compact table records for all tables in the given workspace.',
      successDescription: "Successfully retrieved the requested workspace's tables.",
    })
    .input(
      z.object({
        workspace_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'created_at',
                  'custom_field_settings',
                  'custom_field_settings.custom_field',
                  'custom_field_settings.custom_field.date_value',
                  'custom_field_settings.custom_field.date_value.date',
                  'custom_field_settings.custom_field.date_value.date_time',
                  'custom_field_settings.custom_field.display_value',
                  'custom_field_settings.custom_field.enabled',
                  'custom_field_settings.custom_field.enum_options',
                  'custom_field_settings.custom_field.enum_options.color',
                  'custom_field_settings.custom_field.enum_options.enabled',
                  'custom_field_settings.custom_field.enum_options.name',
                  'custom_field_settings.custom_field.enum_value',
                  'custom_field_settings.custom_field.enum_value.color',
                  'custom_field_settings.custom_field.enum_value.enabled',
                  'custom_field_settings.custom_field.enum_value.name',
                  'custom_field_settings.custom_field.id_prefix',
                  'custom_field_settings.custom_field.input_restrictions',
                  'custom_field_settings.custom_field.is_formula_field',
                  'custom_field_settings.custom_field.is_lookup_field',
                  'custom_field_settings.custom_field.multi_enum_values',
                  'custom_field_settings.custom_field.multi_enum_values.color',
                  'custom_field_settings.custom_field.multi_enum_values.enabled',
                  'custom_field_settings.custom_field.multi_enum_values.name',
                  'custom_field_settings.custom_field.name',
                  'custom_field_settings.custom_field.number_value',
                  'custom_field_settings.custom_field.representation_type',
                  'custom_field_settings.custom_field.text_value',
                  'custom_field_settings.custom_field.type',
                  'custom_field_settings.is_important',
                  'default_access_level',
                  'modified_at',
                  'name',
                  'offset',
                  'path',
                  'uri',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(TableCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  postTables: oc
    .route({
      method: 'POST',
      path: '/tables',
      tags: ['Tables'],
      summary: 'Create a table',
      description:
        '<b>Required scope: </b><code>tables:write</code>\n\nCreates a new table in a workspace.\n\nReturns the full record of the newly created table.',
      successStatus: 201,
      successDescription: 'Successfully created the table.',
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
              z.array(
                z.enum([
                  'created_at',
                  'custom_field_settings',
                  'custom_field_settings.custom_field',
                  'custom_field_settings.custom_field.date_value',
                  'custom_field_settings.custom_field.date_value.date',
                  'custom_field_settings.custom_field.date_value.date_time',
                  'custom_field_settings.custom_field.display_value',
                  'custom_field_settings.custom_field.enabled',
                  'custom_field_settings.custom_field.enum_options',
                  'custom_field_settings.custom_field.enum_options.color',
                  'custom_field_settings.custom_field.enum_options.enabled',
                  'custom_field_settings.custom_field.enum_options.name',
                  'custom_field_settings.custom_field.enum_value',
                  'custom_field_settings.custom_field.enum_value.color',
                  'custom_field_settings.custom_field.enum_value.enabled',
                  'custom_field_settings.custom_field.enum_value.name',
                  'custom_field_settings.custom_field.id_prefix',
                  'custom_field_settings.custom_field.input_restrictions',
                  'custom_field_settings.custom_field.is_formula_field',
                  'custom_field_settings.custom_field.is_lookup_field',
                  'custom_field_settings.custom_field.multi_enum_values',
                  'custom_field_settings.custom_field.multi_enum_values.color',
                  'custom_field_settings.custom_field.multi_enum_values.enabled',
                  'custom_field_settings.custom_field.multi_enum_values.name',
                  'custom_field_settings.custom_field.name',
                  'custom_field_settings.custom_field.number_value',
                  'custom_field_settings.custom_field.representation_type',
                  'custom_field_settings.custom_field.text_value',
                  'custom_field_settings.custom_field.type',
                  'custom_field_settings.is_important',
                  'default_access_level',
                  'modified_at',
                  'name',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: TableRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: TableResponseSchema.exactOptional() })),
  getTablesTableGid: oc
    .route({
      method: 'GET',
      path: '/tables/{table_gid}',
      tags: ['Tables'],
      summary: 'Get a table',
      description:
        '<b>Required scope: </b><code>tables:read</code>\n\nReturns the complete table record for a single table.',
      successDescription: 'Successfully retrieved the requested table.',
    })
    .input(
      z.object({
        table_gid: z.string(),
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
              z.array(
                z.enum([
                  'created_at',
                  'custom_field_settings',
                  'custom_field_settings.custom_field',
                  'custom_field_settings.custom_field.date_value',
                  'custom_field_settings.custom_field.date_value.date',
                  'custom_field_settings.custom_field.date_value.date_time',
                  'custom_field_settings.custom_field.display_value',
                  'custom_field_settings.custom_field.enabled',
                  'custom_field_settings.custom_field.enum_options',
                  'custom_field_settings.custom_field.enum_options.color',
                  'custom_field_settings.custom_field.enum_options.enabled',
                  'custom_field_settings.custom_field.enum_options.name',
                  'custom_field_settings.custom_field.enum_value',
                  'custom_field_settings.custom_field.enum_value.color',
                  'custom_field_settings.custom_field.enum_value.enabled',
                  'custom_field_settings.custom_field.enum_value.name',
                  'custom_field_settings.custom_field.id_prefix',
                  'custom_field_settings.custom_field.input_restrictions',
                  'custom_field_settings.custom_field.is_formula_field',
                  'custom_field_settings.custom_field.is_lookup_field',
                  'custom_field_settings.custom_field.multi_enum_values',
                  'custom_field_settings.custom_field.multi_enum_values.color',
                  'custom_field_settings.custom_field.multi_enum_values.enabled',
                  'custom_field_settings.custom_field.multi_enum_values.name',
                  'custom_field_settings.custom_field.name',
                  'custom_field_settings.custom_field.number_value',
                  'custom_field_settings.custom_field.representation_type',
                  'custom_field_settings.custom_field.text_value',
                  'custom_field_settings.custom_field.type',
                  'custom_field_settings.is_important',
                  'default_access_level',
                  'modified_at',
                  'name',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: TableResponseSchema.exactOptional() })),
  putTablesTableGid: oc
    .route({
      method: 'PUT',
      path: '/tables/{table_gid}',
      tags: ['Tables'],
      summary: 'Update a table',
      description:
        '<b>Required scope: </b><code>tables:write</code>\n\nA specific, existing table can be updated by making a PUT request on\nthe URL for that table. Only the fields provided in the `data` block\nwill be updated; any unspecified fields will remain unchanged.\n\nReturns the complete updated table record.',
      successDescription: 'Successfully updated the table.',
    })
    .input(
      z.object({
        table_gid: z.string(),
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
              z.array(
                z.enum([
                  'created_at',
                  'custom_field_settings',
                  'custom_field_settings.custom_field',
                  'custom_field_settings.custom_field.date_value',
                  'custom_field_settings.custom_field.date_value.date',
                  'custom_field_settings.custom_field.date_value.date_time',
                  'custom_field_settings.custom_field.display_value',
                  'custom_field_settings.custom_field.enabled',
                  'custom_field_settings.custom_field.enum_options',
                  'custom_field_settings.custom_field.enum_options.color',
                  'custom_field_settings.custom_field.enum_options.enabled',
                  'custom_field_settings.custom_field.enum_options.name',
                  'custom_field_settings.custom_field.enum_value',
                  'custom_field_settings.custom_field.enum_value.color',
                  'custom_field_settings.custom_field.enum_value.enabled',
                  'custom_field_settings.custom_field.enum_value.name',
                  'custom_field_settings.custom_field.id_prefix',
                  'custom_field_settings.custom_field.input_restrictions',
                  'custom_field_settings.custom_field.is_formula_field',
                  'custom_field_settings.custom_field.is_lookup_field',
                  'custom_field_settings.custom_field.multi_enum_values',
                  'custom_field_settings.custom_field.multi_enum_values.color',
                  'custom_field_settings.custom_field.multi_enum_values.enabled',
                  'custom_field_settings.custom_field.multi_enum_values.name',
                  'custom_field_settings.custom_field.name',
                  'custom_field_settings.custom_field.number_value',
                  'custom_field_settings.custom_field.representation_type',
                  'custom_field_settings.custom_field.text_value',
                  'custom_field_settings.custom_field.type',
                  'custom_field_settings.is_important',
                  'default_access_level',
                  'modified_at',
                  'name',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: TableUpdateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: TableResponseSchema.exactOptional() })),
  deleteTablesTableGid: oc
    .route({
      method: 'DELETE',
      path: '/tables/{table_gid}',
      tags: ['Tables'],
      summary: 'Delete a table',
      description:
        '<b>Required scope: </b><code>tables:delete</code>\n\nA specific, existing table can be deleted by making a DELETE request\non the URL for that table.\n\nReturns an empty data record.',
      successDescription: 'Successfully deleted the specified table.',
    })
    .input(
      z.object({
        table_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  postTablesTableGidAddCustomFieldSetting: oc
    .route({
      method: 'POST',
      path: '/tables/{table_gid}/addCustomFieldSetting',
      tags: ['Tables'],
      summary: 'Add a custom field to a table',
      description:
        "<b>Required scope: </b><code>tables:write</code>\n\nCustom fields are associated with tables by way of custom field settings. This method creates a setting for the table.\nUnlike projects and portfolios, tables only support custom fields that are global (published) to the workspace. Reusing a non-global custom field, or creating a new field inline that isn't global, will fail with a `403 Forbidden` error.",
      successDescription: 'Successfully added the custom field to the table.',
    })
    .input(
      z.object({
        table_gid: z.string(),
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
              z.array(
                z.enum([
                  'custom_field',
                  'custom_field.date_value',
                  'custom_field.date_value.date',
                  'custom_field.date_value.date_time',
                  'custom_field.display_value',
                  'custom_field.enabled',
                  'custom_field.enum_options',
                  'custom_field.enum_options.color',
                  'custom_field.enum_options.enabled',
                  'custom_field.enum_options.name',
                  'custom_field.enum_value',
                  'custom_field.enum_value.color',
                  'custom_field.enum_value.enabled',
                  'custom_field.enum_value.name',
                  'custom_field.id_prefix',
                  'custom_field.input_restrictions',
                  'custom_field.is_formula_field',
                  'custom_field.is_lookup_field',
                  'custom_field.multi_enum_values',
                  'custom_field.multi_enum_values.color',
                  'custom_field.multi_enum_values.enabled',
                  'custom_field.multi_enum_values.name',
                  'custom_field.name',
                  'custom_field.number_value',
                  'custom_field.representation_type',
                  'custom_field.text_value',
                  'custom_field.type',
                  'is_important',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: AddCustomFieldSettingRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: CustomFieldTableSettingResponseSchema.exactOptional() })),
  postTablesTableGidRemoveCustomFieldSetting: oc
    .route({
      method: 'POST',
      path: '/tables/{table_gid}/removeCustomFieldSetting',
      tags: ['Tables'],
      summary: 'Remove a custom field from a table',
      description:
        '<b>Required scope: </b><code>tables:write</code>\n\nRemoves a custom field setting from a table.',
      successDescription: 'Successfully removed the custom field from the table.',
    })
    .input(
      z.object({
        table_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        data: RemoveCustomFieldSettingRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  getTablesTableGidGetCustomFieldSettings: oc
    .route({
      method: 'GET',
      path: '/tables/{table_gid}/getCustomFieldSettings',
      tags: ['Tables'],
      summary: "Get a table's custom field settings",
      description:
        "<b>Required scope: </b><code>tables:read</code>\n\nReturns a paginated list of the custom field settings for the given table.\n\nDeprecated in favor of [Get a table's custom field settings](/reference/getcustomfieldsettingsfortable), which is otherwise identical. Kept for existing callers; new integrations should use the other endpoint instead.",
      deprecated: true,
      successDescription: "Successfully retrieved the table's custom field settings.",
    })
    .input(
      z.object({
        table_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'custom_field',
                  'custom_field.date_value',
                  'custom_field.date_value.date',
                  'custom_field.date_value.date_time',
                  'custom_field.display_value',
                  'custom_field.enabled',
                  'custom_field.enum_options',
                  'custom_field.enum_options.color',
                  'custom_field.enum_options.enabled',
                  'custom_field.enum_options.name',
                  'custom_field.enum_value',
                  'custom_field.enum_value.color',
                  'custom_field.enum_value.enabled',
                  'custom_field.enum_value.name',
                  'custom_field.id_prefix',
                  'custom_field.input_restrictions',
                  'custom_field.is_formula_field',
                  'custom_field.is_lookup_field',
                  'custom_field.multi_enum_values',
                  'custom_field.multi_enum_values.color',
                  'custom_field.multi_enum_values.enabled',
                  'custom_field.multi_enum_values.name',
                  'custom_field.name',
                  'custom_field.number_value',
                  'custom_field.representation_type',
                  'custom_field.text_value',
                  'custom_field.type',
                  'is_important',
                  'offset',
                  'path',
                  'uri',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(CustomFieldTableSettingResponseSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  getTablesTableGidCustomFieldSettings: oc
    .route({
      method: 'GET',
      path: '/tables/{table_gid}/custom_field_settings',
      tags: ['Tables'],
      summary: "Get a table's custom field settings",
      description:
        '<b>Required scope: </b><code>tables:read</code>\n\nReturns a paginated list of the custom field settings for the given table.',
      successDescription: "Successfully retrieved the table's custom field settings.",
    })
    .input(
      z.object({
        table_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'custom_field',
                  'custom_field.date_value',
                  'custom_field.date_value.date',
                  'custom_field.date_value.date_time',
                  'custom_field.display_value',
                  'custom_field.enabled',
                  'custom_field.enum_options',
                  'custom_field.enum_options.color',
                  'custom_field.enum_options.enabled',
                  'custom_field.enum_options.name',
                  'custom_field.enum_value',
                  'custom_field.enum_value.color',
                  'custom_field.enum_value.enabled',
                  'custom_field.enum_value.name',
                  'custom_field.id_prefix',
                  'custom_field.input_restrictions',
                  'custom_field.is_formula_field',
                  'custom_field.is_lookup_field',
                  'custom_field.multi_enum_values',
                  'custom_field.multi_enum_values.color',
                  'custom_field.multi_enum_values.enabled',
                  'custom_field.multi_enum_values.name',
                  'custom_field.name',
                  'custom_field.number_value',
                  'custom_field.representation_type',
                  'custom_field.text_value',
                  'custom_field.type',
                  'is_important',
                  'offset',
                  'path',
                  'uri',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(CustomFieldTableSettingResponseSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  getTags: oc
    .route({
      method: 'GET',
      path: '/tags',
      tags: ['Tags'],
      summary: 'Get multiple tags',
      description:
        '<b>Required scope: </b><code>tags:read</code>\n\nReturns the compact tag records for some filtered set of tags. Use one or more of the parameters provided to filter the tags returned.',
      successDescription: 'Successfully retrieved the specified set of tags.',
    })
    .input(
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        workspace: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'color',
                  'created_at',
                  'followers',
                  'followers.name',
                  'name',
                  'notes',
                  'offset',
                  'path',
                  'permalink_url',
                  'uri',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(TagCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  postTags: oc
    .route({
      method: 'POST',
      path: '/tags',
      tags: ['Tags'],
      summary: 'Create a tag',
      description:
        '<b>Required scope: </b><code>tags:write</code>\n\nCreates a new tag in a workspace or organization.\n\nEvery tag is required to be created in a specific workspace or\norganization, and this cannot be changed once set. Note that you can use\nthe workspace parameter regardless of whether or not it is an\norganization.\n\nReturns the full record of the newly created tag.',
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
              z.array(
                z.enum([
                  'color',
                  'created_at',
                  'followers',
                  'followers.name',
                  'name',
                  'notes',
                  'permalink_url',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: TagCreateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: TagResponseSchema.exactOptional() })),
  getTagsTagGid: oc
    .route({
      method: 'GET',
      path: '/tags/{tag_gid}',
      tags: ['Tags'],
      summary: 'Get a tag',
      description:
        '<b>Required scope: </b><code>tags:read</code>\n\nReturns the complete tag record for a single tag.',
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
              z.array(
                z.enum([
                  'color',
                  'created_at',
                  'followers',
                  'followers.name',
                  'name',
                  'notes',
                  'permalink_url',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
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
        '<b>Required scope: </b><code>tags:write</code>\n\nUpdates the properties of a tag. Only the fields provided in the `data`\nblock will be updated; any unspecified fields will remain unchanged.\n\nWhen using this method, it is best to specify only those fields you wish\nto change, or else you may overwrite changes made by another user since\nyou last retrieved the tag.\n\nReturns the complete updated tag record.',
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
              z.array(
                z.enum([
                  'color',
                  'created_at',
                  'followers',
                  'followers.name',
                  'name',
                  'notes',
                  'permalink_url',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: TagBaseSchema.exactOptional(),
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
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  getTasksTaskGidTags: oc
    .route({
      method: 'GET',
      path: '/tasks/{task_gid}/tags',
      tags: ['Tags'],
      summary: "Get a task's tags",
      description:
        '<b>Required scope: </b><code>tags:read</code>\n\nGet a compact representation of all of the tags the task has.',
      successDescription: 'Successfully retrieved the tags for the given task.',
    })
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'color',
                  'created_at',
                  'followers',
                  'followers.name',
                  'name',
                  'notes',
                  'offset',
                  'path',
                  'permalink_url',
                  'uri',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(TagCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  getWorkspacesWorkspaceGidTags: oc
    .route({
      method: 'GET',
      path: '/workspaces/{workspace_gid}/tags',
      tags: ['Tags'],
      summary: 'Get tags in a workspace',
      description:
        '<b>Required scope: </b><code>tags:read</code>\n\nReturns the compact tag records for some filtered set of tags. Use one or more of the parameters provided to filter the tags returned.',
      successDescription: 'Successfully retrieved the specified set of tags.',
    })
    .input(
      z.object({
        workspace_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'color',
                  'created_at',
                  'followers',
                  'followers.name',
                  'name',
                  'notes',
                  'offset',
                  'path',
                  'permalink_url',
                  'uri',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(TagCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  postWorkspacesWorkspaceGidTags: oc
    .route({
      method: 'POST',
      path: '/workspaces/{workspace_gid}/tags',
      tags: ['Tags'],
      summary: 'Create a tag in a workspace',
      description:
        '<b>Required scope: </b><code>tags:write</code>\n\nCreates a new tag in a workspace or organization.\n\nEvery tag is required to be created in a specific workspace or\norganization, and this cannot be changed once set. Note that you can use\nthe workspace parameter regardless of whether or not it is an\norganization.\n\nReturns the full record of the newly created tag.',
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
              z.array(
                z.enum([
                  'color',
                  'created_at',
                  'followers',
                  'followers.name',
                  'name',
                  'notes',
                  'permalink_url',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: TagCreateTagForWorkspaceRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: TagResponseSchema.exactOptional() })),
  getTaskTemplates: oc
    .route({
      method: 'GET',
      path: '/task_templates',
      tags: ['Task templates'],
      summary: 'Get multiple task templates',
      description:
        '<b>Required scope: </b><code>task_templates:read</code>\n\nReturns the compact task template records for some filtered set of task templates. You must specify a `project`',
      successDescription: 'Successfully retrieved requested task templates',
    })
    .input(
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        project: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'created_at',
                  'created_by',
                  'name',
                  'offset',
                  'path',
                  'project',
                  'template',
                  'uri',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(TaskTemplateCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  getTaskTemplatesTaskTemplateGid: oc
    .route({
      method: 'GET',
      path: '/task_templates/{task_template_gid}',
      tags: ['Task templates'],
      summary: 'Get a task template',
      description:
        '<b>Required scope: </b><code>task_templates:read</code>\n\nReturns the complete task template record for a single task template.',
      successDescription: 'Successfully retrieved requested task template',
    })
    .input(
      z.object({
        task_template_gid: z.string(),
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
              z.array(z.enum(['created_at', 'created_by', 'name', 'project', 'template'])),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: TaskTemplateResponseSchema.exactOptional() })),
  deleteTaskTemplatesTaskTemplateGid: oc
    .route({
      method: 'DELETE',
      path: '/task_templates/{task_template_gid}',
      tags: ['Task templates'],
      summary: 'Delete a task template',
      description:
        'A specific, existing task template can be deleted by making a DELETE request on the URL for that task template. Returns an empty data record.',
      successDescription: 'Successfully deleted the specified task template.',
    })
    .input(
      z.object({
        task_template_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  postTaskTemplatesTaskTemplateGidInstantiateTask: oc
    .route({
      method: 'POST',
      path: '/task_templates/{task_template_gid}/instantiateTask',
      tags: ['Task templates'],
      summary: 'Instantiate a task from a task template',
      description:
        'Creates and returns a job that will asynchronously handle the task instantiation.',
      successStatus: 201,
      successDescription: 'Successfully created the job to handle task instantiation.',
    })
    .input(
      z.object({
        task_template_gid: z.string(),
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
              z.array(
                z.enum([
                  'dates_rollup_progress',
                  'dates_rollup_progress.total_tasks',
                  'dates_rollup_progress.updated_tasks',
                  'new_graph_export',
                  'new_graph_export.completed_at',
                  'new_graph_export.created_at',
                  'new_graph_export.download_url',
                  'new_portfolio',
                  'new_portfolio.name',
                  'new_portfolio.resource_subtype',
                  'new_project',
                  'new_project.name',
                  'new_project.resource_subtype',
                  'new_project_template',
                  'new_project_template.name',
                  'new_resource_export',
                  'new_resource_export.completed_at',
                  'new_resource_export.created_at',
                  'new_resource_export.download_url',
                  'new_task',
                  'new_task.created_by',
                  'new_task.name',
                  'new_task.resource_subtype',
                  'resource_subtype',
                  'status',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: TaskTemplateInstantiateTaskRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: JobCompactSchema.exactOptional() })),
  getTasks: oc
    .route({
      method: 'GET',
      path: '/tasks',
      tags: ['Tasks'],
      summary: 'Get multiple tasks',
      description:
        '<b>Required scope: </b><code>tasks:read</code>\n\nReturns the compact task records for some filtered set of tasks. Use one or more of the parameters provided to filter the tasks returned. You must specify a `project` or `tag` if you do not specify `assignee` and `workspace`.\n\nFor more complex task retrieval, use [workspaces/{workspace_gid}/tasks/search](/reference/searchtasksforworkspace).',
      successDescription: 'Successfully retrieved requested tasks.',
    })
    .input(
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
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
        custom_type: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'actual_time_minutes',
                  'approval_status',
                  'assigned_by',
                  'assigned_by.name',
                  'assignee',
                  'assignee.name',
                  'assignee_section',
                  'assignee_section.name',
                  'assignee_status',
                  'completed',
                  'completed_at',
                  'completed_by',
                  'completed_by.name',
                  'created_at',
                  'created_by',
                  'custom_fields',
                  'custom_fields.asana_created_field',
                  'custom_fields.created_by',
                  'custom_fields.created_by.name',
                  'custom_fields.currency_code',
                  'custom_fields.custom_label',
                  'custom_fields.custom_label_position',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.default_access_level',
                  'custom_fields.description',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.format',
                  'custom_fields.has_notifications_enabled',
                  'custom_fields.html_text_value',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_global_to_workspace',
                  'custom_fields.is_lookup_field',
                  'custom_fields.is_value_read_only',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.people_value',
                  'custom_fields.people_value.name',
                  'custom_fields.precision',
                  'custom_fields.privacy_setting',
                  'custom_fields.reference_value',
                  'custom_fields.reference_value.name',
                  'custom_fields.representation_type',
                  'custom_fields.resource_subtype',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'custom_type',
                  'custom_type.asana_created_type_identifier',
                  'custom_type.name',
                  'custom_type_status_option',
                  'custom_type_status_option.name',
                  'dependencies',
                  'dependents',
                  'due_at',
                  'due_on',
                  'effective_memberships',
                  'external',
                  'external.data',
                  'followers',
                  'followers.name',
                  'has_subtasks_date_mismatch',
                  'hearted',
                  'hearts',
                  'hearts.user',
                  'hearts.user.name',
                  'html_notes',
                  'is_rendered_as_separator',
                  'liked',
                  'likes',
                  'likes.user',
                  'likes.user.name',
                  'memberships',
                  'memberships.project',
                  'memberships.project.name',
                  'memberships.project.resource_subtype',
                  'memberships.section',
                  'memberships.section.name',
                  'modified_at',
                  'name',
                  'notes',
                  'num_hearts',
                  'num_likes',
                  'num_subtasks',
                  'offset',
                  'parent',
                  'parent.created_by',
                  'parent.name',
                  'parent.resource_subtype',
                  'path',
                  'permalink_url',
                  'projects',
                  'projects.name',
                  'projects.resource_subtype',
                  'resource_subtype',
                  'start_at',
                  'start_on',
                  'tags',
                  'tags.name',
                  'uri',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(TaskCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  postTasks: oc
    .route({
      method: 'POST',
      path: '/tasks',
      tags: ['Tasks'],
      summary: 'Create a task',
      description:
        '<b>Required scope: </b><code>tasks:write</code>\n\nCreating a new task is as easy as POSTing to the `/tasks` endpoint with a\ndata block containing the fields you’d like to set on the task. Any\nunspecified fields will take on default values.\n\nEvery task is required to be created in a specific workspace, and this\nworkspace cannot be changed once set. The workspace need not be set\nexplicitly if you specify `projects` or a `parent` task instead.',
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
              z.array(
                z.enum([
                  'actual_time_minutes',
                  'approval_status',
                  'assigned_by',
                  'assigned_by.name',
                  'assignee',
                  'assignee.name',
                  'assignee_section',
                  'assignee_section.name',
                  'assignee_status',
                  'completed',
                  'completed_at',
                  'completed_by',
                  'completed_by.name',
                  'created_at',
                  'created_by',
                  'custom_fields',
                  'custom_fields.asana_created_field',
                  'custom_fields.created_by',
                  'custom_fields.created_by.name',
                  'custom_fields.currency_code',
                  'custom_fields.custom_label',
                  'custom_fields.custom_label_position',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.default_access_level',
                  'custom_fields.description',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.format',
                  'custom_fields.has_notifications_enabled',
                  'custom_fields.html_text_value',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_global_to_workspace',
                  'custom_fields.is_lookup_field',
                  'custom_fields.is_value_read_only',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.people_value',
                  'custom_fields.people_value.name',
                  'custom_fields.precision',
                  'custom_fields.privacy_setting',
                  'custom_fields.reference_value',
                  'custom_fields.reference_value.name',
                  'custom_fields.representation_type',
                  'custom_fields.resource_subtype',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'custom_type',
                  'custom_type.asana_created_type_identifier',
                  'custom_type.name',
                  'custom_type_status_option',
                  'custom_type_status_option.name',
                  'dependencies',
                  'dependents',
                  'due_at',
                  'due_on',
                  'effective_memberships',
                  'external',
                  'external.data',
                  'followers',
                  'followers.name',
                  'has_subtasks_date_mismatch',
                  'hearted',
                  'hearts',
                  'hearts.user',
                  'hearts.user.name',
                  'html_notes',
                  'is_rendered_as_separator',
                  'liked',
                  'likes',
                  'likes.user',
                  'likes.user.name',
                  'memberships',
                  'memberships.project',
                  'memberships.project.name',
                  'memberships.project.resource_subtype',
                  'memberships.section',
                  'memberships.section.name',
                  'modified_at',
                  'name',
                  'notes',
                  'num_hearts',
                  'num_likes',
                  'num_subtasks',
                  'parent',
                  'parent.created_by',
                  'parent.name',
                  'parent.resource_subtype',
                  'permalink_url',
                  'projects',
                  'projects.name',
                  'projects.resource_subtype',
                  'resource_subtype',
                  'start_at',
                  'start_on',
                  'tags',
                  'tags.name',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: TaskCreateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: TaskResponseSchema.exactOptional() })),
  getTasksTaskGid: oc
    .route({
      method: 'GET',
      path: '/tasks/{task_gid}',
      tags: ['Tasks'],
      summary: 'Get a task',
      description:
        '<b>Required scope: </b><code>tasks:read</code>\n\n<table>\n  <tr>\n    <th>Field</th>\n    <th>Required Scope</th>\n  </tr>\n  <tr>\n    <td><code>memberships</code></td>\n    <td><code>projects:read</code>, <code>project_sections:read</code></td>\n  </tr>\n  <tr>\n    <td><code>effective_memberships</code></td>\n    <td><code>projects:read</code>, <code>project_sections:read</code></td>\n  </tr>\n  <tr>\n    <td><code>custom_type</code></td>\n    <td><code>custom_types:read</code></td>\n  </tr>\n  <tr>\n    <td><code>custom_type_status_option</code></td>\n    <td><code>custom_types:read</code></td>\n  </tr>\n  <tr>\n    <td><code>actual_time_minutes</code></td>\n    <td><code>time_tracking_entries:read</code></td>\n  </tr>\n</table>\n\nReturns the complete task record for a single task.',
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
              z.array(
                z.enum([
                  'actual_time_minutes',
                  'approval_status',
                  'assigned_by',
                  'assigned_by.name',
                  'assignee',
                  'assignee.name',
                  'assignee_section',
                  'assignee_section.name',
                  'assignee_status',
                  'completed',
                  'completed_at',
                  'completed_by',
                  'completed_by.name',
                  'created_at',
                  'created_by',
                  'custom_fields',
                  'custom_fields.asana_created_field',
                  'custom_fields.created_by',
                  'custom_fields.created_by.name',
                  'custom_fields.currency_code',
                  'custom_fields.custom_label',
                  'custom_fields.custom_label_position',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.default_access_level',
                  'custom_fields.description',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.format',
                  'custom_fields.has_notifications_enabled',
                  'custom_fields.html_text_value',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_global_to_workspace',
                  'custom_fields.is_lookup_field',
                  'custom_fields.is_value_read_only',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.people_value',
                  'custom_fields.people_value.name',
                  'custom_fields.precision',
                  'custom_fields.privacy_setting',
                  'custom_fields.reference_value',
                  'custom_fields.reference_value.name',
                  'custom_fields.representation_type',
                  'custom_fields.resource_subtype',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'custom_type',
                  'custom_type.asana_created_type_identifier',
                  'custom_type.name',
                  'custom_type_status_option',
                  'custom_type_status_option.name',
                  'dependencies',
                  'dependents',
                  'due_at',
                  'due_on',
                  'effective_memberships',
                  'external',
                  'external.data',
                  'followers',
                  'followers.name',
                  'has_subtasks_date_mismatch',
                  'hearted',
                  'hearts',
                  'hearts.user',
                  'hearts.user.name',
                  'html_notes',
                  'is_rendered_as_separator',
                  'liked',
                  'likes',
                  'likes.user',
                  'likes.user.name',
                  'memberships',
                  'memberships.project',
                  'memberships.project.name',
                  'memberships.project.resource_subtype',
                  'memberships.section',
                  'memberships.section.name',
                  'modified_at',
                  'name',
                  'notes',
                  'num_hearts',
                  'num_likes',
                  'num_subtasks',
                  'parent',
                  'parent.created_by',
                  'parent.name',
                  'parent.resource_subtype',
                  'permalink_url',
                  'projects',
                  'projects.name',
                  'projects.resource_subtype',
                  'resource_subtype',
                  'start_at',
                  'start_on',
                  'tags',
                  'tags.name',
                  'workspace',
                  'workspace.name',
                ]),
              ),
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
        '<b>Required scope: </b><code>tasks:write</code>\n\nA specific, existing task can be updated by making a PUT request on the\nURL for that task. Only the fields provided in the `data` block will be\nupdated; any unspecified fields will remain unchanged.\n\nWhen using this method, it is best to specify only those fields you wish\nto change, or else you may overwrite changes made by another user since\nyou last retrieved the task.\n\nReturns the complete updated task record.',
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
              z.array(
                z.enum([
                  'actual_time_minutes',
                  'approval_status',
                  'assigned_by',
                  'assigned_by.name',
                  'assignee',
                  'assignee.name',
                  'assignee_section',
                  'assignee_section.name',
                  'assignee_status',
                  'completed',
                  'completed_at',
                  'completed_by',
                  'completed_by.name',
                  'created_at',
                  'created_by',
                  'custom_fields',
                  'custom_fields.asana_created_field',
                  'custom_fields.created_by',
                  'custom_fields.created_by.name',
                  'custom_fields.currency_code',
                  'custom_fields.custom_label',
                  'custom_fields.custom_label_position',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.default_access_level',
                  'custom_fields.description',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.format',
                  'custom_fields.has_notifications_enabled',
                  'custom_fields.html_text_value',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_global_to_workspace',
                  'custom_fields.is_lookup_field',
                  'custom_fields.is_value_read_only',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.people_value',
                  'custom_fields.people_value.name',
                  'custom_fields.precision',
                  'custom_fields.privacy_setting',
                  'custom_fields.reference_value',
                  'custom_fields.reference_value.name',
                  'custom_fields.representation_type',
                  'custom_fields.resource_subtype',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'custom_type',
                  'custom_type.asana_created_type_identifier',
                  'custom_type.name',
                  'custom_type_status_option',
                  'custom_type_status_option.name',
                  'dependencies',
                  'dependents',
                  'due_at',
                  'due_on',
                  'effective_memberships',
                  'external',
                  'external.data',
                  'followers',
                  'followers.name',
                  'has_subtasks_date_mismatch',
                  'hearted',
                  'hearts',
                  'hearts.user',
                  'hearts.user.name',
                  'html_notes',
                  'is_rendered_as_separator',
                  'liked',
                  'likes',
                  'likes.user',
                  'likes.user.name',
                  'memberships',
                  'memberships.project',
                  'memberships.project.name',
                  'memberships.project.resource_subtype',
                  'memberships.section',
                  'memberships.section.name',
                  'modified_at',
                  'name',
                  'notes',
                  'num_hearts',
                  'num_likes',
                  'num_subtasks',
                  'parent',
                  'parent.created_by',
                  'parent.name',
                  'parent.resource_subtype',
                  'permalink_url',
                  'projects',
                  'projects.name',
                  'projects.resource_subtype',
                  'resource_subtype',
                  'start_at',
                  'start_on',
                  'tags',
                  'tags.name',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: TaskUpdateRequestSchema.exactOptional(),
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
        '<b>Required scope: </b><code>tasks:delete</code>\n\nA specific, existing task can be deleted by making a DELETE request on\nthe URL for that task. Deleted tasks go into the “trash” of the user\nmaking the delete request. Tasks can be recovered from the trash within a\nperiod of 30 days; afterward they are completely removed from the system.\n\nReturns an empty data record.',
      successDescription: 'Successfully deleted the specified task.',
    })
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  postTasksTaskGidDuplicate: oc
    .route({
      method: 'POST',
      path: '/tasks/{task_gid}/duplicate',
      tags: ['Tasks'],
      summary: 'Duplicate a task',
      description:
        '<b>Required scope: </b><code>tasks:write</code>\n\nCreates and returns a job that will asynchronously handle the duplication.',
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
              z.array(
                z.enum([
                  'dates_rollup_progress',
                  'dates_rollup_progress.total_tasks',
                  'dates_rollup_progress.updated_tasks',
                  'new_graph_export',
                  'new_graph_export.completed_at',
                  'new_graph_export.created_at',
                  'new_graph_export.download_url',
                  'new_portfolio',
                  'new_portfolio.name',
                  'new_portfolio.resource_subtype',
                  'new_project',
                  'new_project.name',
                  'new_project.resource_subtype',
                  'new_project_template',
                  'new_project_template.name',
                  'new_resource_export',
                  'new_resource_export.completed_at',
                  'new_resource_export.created_at',
                  'new_resource_export.download_url',
                  'new_task',
                  'new_task.created_by',
                  'new_task.name',
                  'new_task.resource_subtype',
                  'resource_subtype',
                  'status',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: TaskDuplicateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: JobCompactSchema.exactOptional() })),
  getProjectsProjectGidTasks: oc
    .route({
      method: 'GET',
      path: '/projects/{project_gid}/tasks',
      tags: ['Tasks'],
      summary: 'Get tasks from a project',
      description:
        '<b>Required scope: </b><code>tasks:read</code>\n\nReturns the compact task records for all tasks within the given project, ordered by their priority within the project. Tasks can exist in more than one project at a time.',
      successDescription: "Successfully retrieved the requested project's tasks.",
    })
    .input(
      z.object({
        project_gid: z.string(),
        completed_since: z.string().exactOptional(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'actual_time_minutes',
                  'approval_status',
                  'assigned_by',
                  'assigned_by.name',
                  'assignee',
                  'assignee.name',
                  'assignee_section',
                  'assignee_section.name',
                  'assignee_status',
                  'completed',
                  'completed_at',
                  'completed_by',
                  'completed_by.name',
                  'created_at',
                  'created_by',
                  'custom_fields',
                  'custom_fields.asana_created_field',
                  'custom_fields.created_by',
                  'custom_fields.created_by.name',
                  'custom_fields.currency_code',
                  'custom_fields.custom_label',
                  'custom_fields.custom_label_position',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.default_access_level',
                  'custom_fields.description',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.format',
                  'custom_fields.has_notifications_enabled',
                  'custom_fields.html_text_value',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_global_to_workspace',
                  'custom_fields.is_lookup_field',
                  'custom_fields.is_value_read_only',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.people_value',
                  'custom_fields.people_value.name',
                  'custom_fields.precision',
                  'custom_fields.privacy_setting',
                  'custom_fields.reference_value',
                  'custom_fields.reference_value.name',
                  'custom_fields.representation_type',
                  'custom_fields.resource_subtype',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'custom_type',
                  'custom_type.asana_created_type_identifier',
                  'custom_type.name',
                  'custom_type_status_option',
                  'custom_type_status_option.name',
                  'dependencies',
                  'dependents',
                  'due_at',
                  'due_on',
                  'effective_memberships',
                  'external',
                  'external.data',
                  'followers',
                  'followers.name',
                  'has_subtasks_date_mismatch',
                  'hearted',
                  'hearts',
                  'hearts.user',
                  'hearts.user.name',
                  'html_notes',
                  'is_rendered_as_separator',
                  'liked',
                  'likes',
                  'likes.user',
                  'likes.user.name',
                  'memberships',
                  'memberships.project',
                  'memberships.project.name',
                  'memberships.project.resource_subtype',
                  'memberships.section',
                  'memberships.section.name',
                  'modified_at',
                  'name',
                  'notes',
                  'num_hearts',
                  'num_likes',
                  'num_subtasks',
                  'offset',
                  'parent',
                  'parent.created_by',
                  'parent.name',
                  'parent.resource_subtype',
                  'path',
                  'permalink_url',
                  'projects',
                  'projects.name',
                  'projects.resource_subtype',
                  'resource_subtype',
                  'start_at',
                  'start_on',
                  'tags',
                  'tags.name',
                  'uri',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(TaskCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  getSectionsSectionGidTasks: oc
    .route({
      method: 'GET',
      path: '/sections/{section_gid}/tasks',
      tags: ['Tasks'],
      summary: 'Get tasks from a section',
      description:
        '<b>Required scope: </b><code>tasks:read</code>\n\n*Board view only*: Returns the compact section records for all tasks within the given section.',
      successDescription: "Successfully retrieved the section's tasks.",
    })
    .input(
      z.object({
        section_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        completed_since: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'actual_time_minutes',
                  'approval_status',
                  'assigned_by',
                  'assigned_by.name',
                  'assignee',
                  'assignee.name',
                  'assignee_section',
                  'assignee_section.name',
                  'assignee_status',
                  'completed',
                  'completed_at',
                  'completed_by',
                  'completed_by.name',
                  'created_at',
                  'created_by',
                  'custom_fields',
                  'custom_fields.asana_created_field',
                  'custom_fields.created_by',
                  'custom_fields.created_by.name',
                  'custom_fields.currency_code',
                  'custom_fields.custom_label',
                  'custom_fields.custom_label_position',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.default_access_level',
                  'custom_fields.description',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.format',
                  'custom_fields.has_notifications_enabled',
                  'custom_fields.html_text_value',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_global_to_workspace',
                  'custom_fields.is_lookup_field',
                  'custom_fields.is_value_read_only',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.people_value',
                  'custom_fields.people_value.name',
                  'custom_fields.precision',
                  'custom_fields.privacy_setting',
                  'custom_fields.reference_value',
                  'custom_fields.reference_value.name',
                  'custom_fields.representation_type',
                  'custom_fields.resource_subtype',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'custom_type',
                  'custom_type.asana_created_type_identifier',
                  'custom_type.name',
                  'custom_type_status_option',
                  'custom_type_status_option.name',
                  'dependencies',
                  'dependents',
                  'due_at',
                  'due_on',
                  'effective_memberships',
                  'external',
                  'external.data',
                  'followers',
                  'followers.name',
                  'has_subtasks_date_mismatch',
                  'hearted',
                  'hearts',
                  'hearts.user',
                  'hearts.user.name',
                  'html_notes',
                  'is_rendered_as_separator',
                  'liked',
                  'likes',
                  'likes.user',
                  'likes.user.name',
                  'memberships',
                  'memberships.project',
                  'memberships.project.name',
                  'memberships.project.resource_subtype',
                  'memberships.section',
                  'memberships.section.name',
                  'modified_at',
                  'name',
                  'notes',
                  'num_hearts',
                  'num_likes',
                  'num_subtasks',
                  'offset',
                  'parent',
                  'parent.created_by',
                  'parent.name',
                  'parent.resource_subtype',
                  'path',
                  'permalink_url',
                  'projects',
                  'projects.name',
                  'projects.resource_subtype',
                  'resource_subtype',
                  'start_at',
                  'start_on',
                  'tags',
                  'tags.name',
                  'uri',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(TaskCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  getTagsTagGidTasks: oc
    .route({
      method: 'GET',
      path: '/tags/{tag_gid}/tasks',
      tags: ['Tasks'],
      summary: 'Get tasks from a tag',
      description:
        '<b>Required scope: </b><code>tasks:read</code>\n\nReturns the compact task records for all tasks with the given tag. Tasks can have more than one tag at a time.',
      successDescription: 'Successfully retrieved the tasks associated with the specified tag.',
    })
    .input(
      z.object({
        tag_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'actual_time_minutes',
                  'approval_status',
                  'assigned_by',
                  'assigned_by.name',
                  'assignee',
                  'assignee.name',
                  'assignee_section',
                  'assignee_section.name',
                  'assignee_status',
                  'completed',
                  'completed_at',
                  'completed_by',
                  'completed_by.name',
                  'created_at',
                  'created_by',
                  'custom_fields',
                  'custom_fields.asana_created_field',
                  'custom_fields.created_by',
                  'custom_fields.created_by.name',
                  'custom_fields.currency_code',
                  'custom_fields.custom_label',
                  'custom_fields.custom_label_position',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.default_access_level',
                  'custom_fields.description',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.format',
                  'custom_fields.has_notifications_enabled',
                  'custom_fields.html_text_value',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_global_to_workspace',
                  'custom_fields.is_lookup_field',
                  'custom_fields.is_value_read_only',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.people_value',
                  'custom_fields.people_value.name',
                  'custom_fields.precision',
                  'custom_fields.privacy_setting',
                  'custom_fields.reference_value',
                  'custom_fields.reference_value.name',
                  'custom_fields.representation_type',
                  'custom_fields.resource_subtype',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'custom_type',
                  'custom_type.asana_created_type_identifier',
                  'custom_type.name',
                  'custom_type_status_option',
                  'custom_type_status_option.name',
                  'dependencies',
                  'dependents',
                  'due_at',
                  'due_on',
                  'effective_memberships',
                  'external',
                  'external.data',
                  'followers',
                  'followers.name',
                  'has_subtasks_date_mismatch',
                  'hearted',
                  'hearts',
                  'hearts.user',
                  'hearts.user.name',
                  'html_notes',
                  'is_rendered_as_separator',
                  'liked',
                  'likes',
                  'likes.user',
                  'likes.user.name',
                  'memberships',
                  'memberships.project',
                  'memberships.project.name',
                  'memberships.project.resource_subtype',
                  'memberships.section',
                  'memberships.section.name',
                  'modified_at',
                  'name',
                  'notes',
                  'num_hearts',
                  'num_likes',
                  'num_subtasks',
                  'offset',
                  'parent',
                  'parent.created_by',
                  'parent.name',
                  'parent.resource_subtype',
                  'path',
                  'permalink_url',
                  'projects',
                  'projects.name',
                  'projects.resource_subtype',
                  'resource_subtype',
                  'start_at',
                  'start_on',
                  'tags',
                  'tags.name',
                  'uri',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(TaskCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  getUserTaskListsUserTaskListGidTasks: oc
    .route({
      method: 'GET',
      path: '/user_task_lists/{user_task_list_gid}/tasks',
      tags: ['Tasks'],
      summary: 'Get tasks from a user task list',
      description:
        '<b>Required scope: </b><code>tasks:read</code>\n\nReturns the compact list of tasks in a user’s My Tasks list.\n*Note: Access control is enforced for this endpoint as with all Asana API endpoints, meaning a user’s private tasks will be filtered out if the API-authenticated user does not have access to them.*\n*Note: Both complete and incomplete tasks are returned by default unless they are filtered out (for example, setting `completed_since=now` will return only incomplete tasks, which is the default view for “My Tasks” in Asana.)*',
      successDescription: "Successfully retrieved the user task list's tasks.",
    })
    .input(
      z.object({
        user_task_list_gid: z.string(),
        completed_since: z.string().exactOptional(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'actual_time_minutes',
                  'approval_status',
                  'assigned_by',
                  'assigned_by.name',
                  'assignee',
                  'assignee.name',
                  'assignee_section',
                  'assignee_section.name',
                  'assignee_status',
                  'completed',
                  'completed_at',
                  'completed_by',
                  'completed_by.name',
                  'created_at',
                  'created_by',
                  'custom_fields',
                  'custom_fields.asana_created_field',
                  'custom_fields.created_by',
                  'custom_fields.created_by.name',
                  'custom_fields.currency_code',
                  'custom_fields.custom_label',
                  'custom_fields.custom_label_position',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.default_access_level',
                  'custom_fields.description',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.format',
                  'custom_fields.has_notifications_enabled',
                  'custom_fields.html_text_value',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_global_to_workspace',
                  'custom_fields.is_lookup_field',
                  'custom_fields.is_value_read_only',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.people_value',
                  'custom_fields.people_value.name',
                  'custom_fields.precision',
                  'custom_fields.privacy_setting',
                  'custom_fields.reference_value',
                  'custom_fields.reference_value.name',
                  'custom_fields.representation_type',
                  'custom_fields.resource_subtype',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'custom_type',
                  'custom_type.asana_created_type_identifier',
                  'custom_type.name',
                  'custom_type_status_option',
                  'custom_type_status_option.name',
                  'dependencies',
                  'dependents',
                  'due_at',
                  'due_on',
                  'effective_memberships',
                  'external',
                  'external.data',
                  'followers',
                  'followers.name',
                  'has_subtasks_date_mismatch',
                  'hearted',
                  'hearts',
                  'hearts.user',
                  'hearts.user.name',
                  'html_notes',
                  'is_rendered_as_separator',
                  'liked',
                  'likes',
                  'likes.user',
                  'likes.user.name',
                  'memberships',
                  'memberships.project',
                  'memberships.project.name',
                  'memberships.project.resource_subtype',
                  'memberships.section',
                  'memberships.section.name',
                  'modified_at',
                  'name',
                  'notes',
                  'num_hearts',
                  'num_likes',
                  'num_subtasks',
                  'offset',
                  'parent',
                  'parent.created_by',
                  'parent.name',
                  'parent.resource_subtype',
                  'path',
                  'permalink_url',
                  'projects',
                  'projects.name',
                  'projects.resource_subtype',
                  'resource_subtype',
                  'start_at',
                  'start_on',
                  'tags',
                  'tags.name',
                  'uri',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(TaskCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  getTasksTaskGidSubtasks: oc
    .route({
      method: 'GET',
      path: '/tasks/{task_gid}/subtasks',
      tags: ['Tasks'],
      summary: 'Get subtasks from a task',
      description:
        '<b>Required scope: </b><code>tasks:read</code>\n\nReturns a compact representation of all of the subtasks of a task.',
      successDescription: "Successfully retrieved the specified task's subtasks.",
    })
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'actual_time_minutes',
                  'approval_status',
                  'assigned_by',
                  'assigned_by.name',
                  'assignee',
                  'assignee.name',
                  'assignee_section',
                  'assignee_section.name',
                  'assignee_status',
                  'completed',
                  'completed_at',
                  'completed_by',
                  'completed_by.name',
                  'created_at',
                  'created_by',
                  'custom_fields',
                  'custom_fields.asana_created_field',
                  'custom_fields.created_by',
                  'custom_fields.created_by.name',
                  'custom_fields.currency_code',
                  'custom_fields.custom_label',
                  'custom_fields.custom_label_position',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.default_access_level',
                  'custom_fields.description',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.format',
                  'custom_fields.has_notifications_enabled',
                  'custom_fields.html_text_value',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_global_to_workspace',
                  'custom_fields.is_lookup_field',
                  'custom_fields.is_value_read_only',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.people_value',
                  'custom_fields.people_value.name',
                  'custom_fields.precision',
                  'custom_fields.privacy_setting',
                  'custom_fields.reference_value',
                  'custom_fields.reference_value.name',
                  'custom_fields.representation_type',
                  'custom_fields.resource_subtype',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'custom_type',
                  'custom_type.asana_created_type_identifier',
                  'custom_type.name',
                  'custom_type_status_option',
                  'custom_type_status_option.name',
                  'dependencies',
                  'dependents',
                  'due_at',
                  'due_on',
                  'effective_memberships',
                  'external',
                  'external.data',
                  'followers',
                  'followers.name',
                  'has_subtasks_date_mismatch',
                  'hearted',
                  'hearts',
                  'hearts.user',
                  'hearts.user.name',
                  'html_notes',
                  'is_rendered_as_separator',
                  'liked',
                  'likes',
                  'likes.user',
                  'likes.user.name',
                  'memberships',
                  'memberships.project',
                  'memberships.project.name',
                  'memberships.project.resource_subtype',
                  'memberships.section',
                  'memberships.section.name',
                  'modified_at',
                  'name',
                  'notes',
                  'num_hearts',
                  'num_likes',
                  'num_subtasks',
                  'offset',
                  'parent',
                  'parent.created_by',
                  'parent.name',
                  'parent.resource_subtype',
                  'path',
                  'permalink_url',
                  'projects',
                  'projects.name',
                  'projects.resource_subtype',
                  'resource_subtype',
                  'start_at',
                  'start_on',
                  'tags',
                  'tags.name',
                  'uri',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(TaskCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  postTasksTaskGidSubtasks: oc
    .route({
      method: 'POST',
      path: '/tasks/{task_gid}/subtasks',
      tags: ['Tasks'],
      summary: 'Create a subtask',
      description:
        '<b>Required scope: </b><code>tasks:write</code>\n\nCreates a new subtask and adds it to the parent task. Returns the full record for the newly created subtask.',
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
              z.array(
                z.enum([
                  'actual_time_minutes',
                  'approval_status',
                  'assigned_by',
                  'assigned_by.name',
                  'assignee',
                  'assignee.name',
                  'assignee_section',
                  'assignee_section.name',
                  'assignee_status',
                  'completed',
                  'completed_at',
                  'completed_by',
                  'completed_by.name',
                  'created_at',
                  'created_by',
                  'custom_fields',
                  'custom_fields.asana_created_field',
                  'custom_fields.created_by',
                  'custom_fields.created_by.name',
                  'custom_fields.currency_code',
                  'custom_fields.custom_label',
                  'custom_fields.custom_label_position',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.default_access_level',
                  'custom_fields.description',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.format',
                  'custom_fields.has_notifications_enabled',
                  'custom_fields.html_text_value',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_global_to_workspace',
                  'custom_fields.is_lookup_field',
                  'custom_fields.is_value_read_only',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.people_value',
                  'custom_fields.people_value.name',
                  'custom_fields.precision',
                  'custom_fields.privacy_setting',
                  'custom_fields.reference_value',
                  'custom_fields.reference_value.name',
                  'custom_fields.representation_type',
                  'custom_fields.resource_subtype',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'custom_type',
                  'custom_type.asana_created_type_identifier',
                  'custom_type.name',
                  'custom_type_status_option',
                  'custom_type_status_option.name',
                  'dependencies',
                  'dependents',
                  'due_at',
                  'due_on',
                  'effective_memberships',
                  'external',
                  'external.data',
                  'followers',
                  'followers.name',
                  'has_subtasks_date_mismatch',
                  'hearted',
                  'hearts',
                  'hearts.user',
                  'hearts.user.name',
                  'html_notes',
                  'is_rendered_as_separator',
                  'liked',
                  'likes',
                  'likes.user',
                  'likes.user.name',
                  'memberships',
                  'memberships.project',
                  'memberships.project.name',
                  'memberships.project.resource_subtype',
                  'memberships.section',
                  'memberships.section.name',
                  'modified_at',
                  'name',
                  'notes',
                  'num_hearts',
                  'num_likes',
                  'num_subtasks',
                  'parent',
                  'parent.created_by',
                  'parent.name',
                  'parent.resource_subtype',
                  'permalink_url',
                  'projects',
                  'projects.name',
                  'projects.resource_subtype',
                  'resource_subtype',
                  'start_at',
                  'start_on',
                  'tags',
                  'tags.name',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: TaskCreateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: TaskResponseSchema.exactOptional() })),
  postTasksTaskGidSetParent: oc
    .route({
      method: 'POST',
      path: '/tasks/{task_gid}/setParent',
      tags: ['Tasks'],
      summary: 'Set the parent of a task',
      description:
        '<b>Required scope: </b><code>tasks:write</code>\n\nUpdates the parent of a given task. This endpoint can be used to make a task a subtask of another task, or to remove its existing parent.\nWhen using `insert_before` and `insert_after`, at most one of those two options can be specified, and they must already be subtasks of the parent.\nReturns the complete, updated record of the affected [task](/reference/tasks#/task).',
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
              z.array(
                z.enum([
                  'actual_time_minutes',
                  'approval_status',
                  'assigned_by',
                  'assigned_by.name',
                  'assignee',
                  'assignee.name',
                  'assignee_section',
                  'assignee_section.name',
                  'assignee_status',
                  'completed',
                  'completed_at',
                  'completed_by',
                  'completed_by.name',
                  'created_at',
                  'created_by',
                  'custom_fields',
                  'custom_fields.asana_created_field',
                  'custom_fields.created_by',
                  'custom_fields.created_by.name',
                  'custom_fields.currency_code',
                  'custom_fields.custom_label',
                  'custom_fields.custom_label_position',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.default_access_level',
                  'custom_fields.description',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.format',
                  'custom_fields.has_notifications_enabled',
                  'custom_fields.html_text_value',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_global_to_workspace',
                  'custom_fields.is_lookup_field',
                  'custom_fields.is_value_read_only',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.people_value',
                  'custom_fields.people_value.name',
                  'custom_fields.precision',
                  'custom_fields.privacy_setting',
                  'custom_fields.reference_value',
                  'custom_fields.reference_value.name',
                  'custom_fields.representation_type',
                  'custom_fields.resource_subtype',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'custom_type',
                  'custom_type.asana_created_type_identifier',
                  'custom_type.name',
                  'custom_type_status_option',
                  'custom_type_status_option.name',
                  'dependencies',
                  'dependents',
                  'due_at',
                  'due_on',
                  'effective_memberships',
                  'external',
                  'external.data',
                  'followers',
                  'followers.name',
                  'has_subtasks_date_mismatch',
                  'hearted',
                  'hearts',
                  'hearts.user',
                  'hearts.user.name',
                  'html_notes',
                  'is_rendered_as_separator',
                  'liked',
                  'likes',
                  'likes.user',
                  'likes.user.name',
                  'memberships',
                  'memberships.project',
                  'memberships.project.name',
                  'memberships.project.resource_subtype',
                  'memberships.section',
                  'memberships.section.name',
                  'modified_at',
                  'name',
                  'notes',
                  'num_hearts',
                  'num_likes',
                  'num_subtasks',
                  'parent',
                  'parent.created_by',
                  'parent.name',
                  'parent.resource_subtype',
                  'permalink_url',
                  'projects',
                  'projects.name',
                  'projects.resource_subtype',
                  'resource_subtype',
                  'start_at',
                  'start_on',
                  'tags',
                  'tags.name',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: TaskSetParentRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: TaskResponseSchema.exactOptional() })),
  getTasksTaskGidDependencies: oc
    .route({
      method: 'GET',
      path: '/tasks/{task_gid}/dependencies',
      tags: ['Tasks'],
      summary: 'Get dependencies from a task',
      description:
        '<b>Required scope: </b><code>tasks:read</code>\n\nReturns the compact representations of all of the dependencies of a task.',
      successDescription: "Successfully retrieved the specified task's dependencies.",
    })
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'actual_time_minutes',
                  'approval_status',
                  'assigned_by',
                  'assigned_by.name',
                  'assignee',
                  'assignee.name',
                  'assignee_section',
                  'assignee_section.name',
                  'assignee_status',
                  'completed',
                  'completed_at',
                  'completed_by',
                  'completed_by.name',
                  'created_at',
                  'created_by',
                  'custom_fields',
                  'custom_fields.asana_created_field',
                  'custom_fields.created_by',
                  'custom_fields.created_by.name',
                  'custom_fields.currency_code',
                  'custom_fields.custom_label',
                  'custom_fields.custom_label_position',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.default_access_level',
                  'custom_fields.description',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.format',
                  'custom_fields.has_notifications_enabled',
                  'custom_fields.html_text_value',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_global_to_workspace',
                  'custom_fields.is_lookup_field',
                  'custom_fields.is_value_read_only',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.people_value',
                  'custom_fields.people_value.name',
                  'custom_fields.precision',
                  'custom_fields.privacy_setting',
                  'custom_fields.reference_value',
                  'custom_fields.reference_value.name',
                  'custom_fields.representation_type',
                  'custom_fields.resource_subtype',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'custom_type',
                  'custom_type.asana_created_type_identifier',
                  'custom_type.name',
                  'custom_type_status_option',
                  'custom_type_status_option.name',
                  'dependencies',
                  'dependents',
                  'due_at',
                  'due_on',
                  'effective_memberships',
                  'external',
                  'external.data',
                  'followers',
                  'followers.name',
                  'has_subtasks_date_mismatch',
                  'hearted',
                  'hearts',
                  'hearts.user',
                  'hearts.user.name',
                  'html_notes',
                  'is_rendered_as_separator',
                  'liked',
                  'likes',
                  'likes.user',
                  'likes.user.name',
                  'memberships',
                  'memberships.project',
                  'memberships.project.name',
                  'memberships.project.resource_subtype',
                  'memberships.section',
                  'memberships.section.name',
                  'modified_at',
                  'name',
                  'notes',
                  'num_hearts',
                  'num_likes',
                  'num_subtasks',
                  'offset',
                  'parent',
                  'parent.created_by',
                  'parent.name',
                  'parent.resource_subtype',
                  'path',
                  'permalink_url',
                  'projects',
                  'projects.name',
                  'projects.resource_subtype',
                  'resource_subtype',
                  'start_at',
                  'start_on',
                  'tags',
                  'tags.name',
                  'uri',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(TaskCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  postTasksTaskGidAddDependencies: oc
    .route({
      method: 'POST',
      path: '/tasks/{task_gid}/addDependencies',
      tags: ['Tasks'],
      summary: 'Set dependencies for a task',
      description:
        '<b>Required scope: </b><code>tasks:write</code>\n\nMarks a set of tasks as dependencies of this task, if they are not already dependencies. *A task can have at most 30 dependents and dependencies combined*.',
      successDescription: 'Successfully set the specified dependencies on the task.',
    })
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        data: z
          .intersection(ModifyDependenciesRequestSchema, DependencyTypeRequestSchema)
          .exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  postTasksTaskGidRemoveDependencies: oc
    .route({
      method: 'POST',
      path: '/tasks/{task_gid}/removeDependencies',
      tags: ['Tasks'],
      summary: 'Unlink dependencies from a task',
      description:
        '<b>Required scope: </b><code>tasks:write</code>\n\nUnlinks a set of dependencies from this task.',
      successDescription: 'Successfully unlinked the dependencies from the specified task.',
    })
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        data: ModifyDependenciesRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  getTasksTaskGidDependents: oc
    .route({
      method: 'GET',
      path: '/tasks/{task_gid}/dependents',
      tags: ['Tasks'],
      summary: 'Get dependents from a task',
      description:
        '<b>Required scope: </b><code>tasks:read</code>\n\nReturns the compact representations of all of the dependents of a task.',
      successDescription: 'Successfully retrieved the specified dependents of the task.',
    })
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'actual_time_minutes',
                  'approval_status',
                  'assigned_by',
                  'assigned_by.name',
                  'assignee',
                  'assignee.name',
                  'assignee_section',
                  'assignee_section.name',
                  'assignee_status',
                  'completed',
                  'completed_at',
                  'completed_by',
                  'completed_by.name',
                  'created_at',
                  'created_by',
                  'custom_fields',
                  'custom_fields.asana_created_field',
                  'custom_fields.created_by',
                  'custom_fields.created_by.name',
                  'custom_fields.currency_code',
                  'custom_fields.custom_label',
                  'custom_fields.custom_label_position',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.default_access_level',
                  'custom_fields.description',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.format',
                  'custom_fields.has_notifications_enabled',
                  'custom_fields.html_text_value',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_global_to_workspace',
                  'custom_fields.is_lookup_field',
                  'custom_fields.is_value_read_only',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.people_value',
                  'custom_fields.people_value.name',
                  'custom_fields.precision',
                  'custom_fields.privacy_setting',
                  'custom_fields.reference_value',
                  'custom_fields.reference_value.name',
                  'custom_fields.representation_type',
                  'custom_fields.resource_subtype',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'custom_type',
                  'custom_type.asana_created_type_identifier',
                  'custom_type.name',
                  'custom_type_status_option',
                  'custom_type_status_option.name',
                  'dependencies',
                  'dependents',
                  'due_at',
                  'due_on',
                  'effective_memberships',
                  'external',
                  'external.data',
                  'followers',
                  'followers.name',
                  'has_subtasks_date_mismatch',
                  'hearted',
                  'hearts',
                  'hearts.user',
                  'hearts.user.name',
                  'html_notes',
                  'is_rendered_as_separator',
                  'liked',
                  'likes',
                  'likes.user',
                  'likes.user.name',
                  'memberships',
                  'memberships.project',
                  'memberships.project.name',
                  'memberships.project.resource_subtype',
                  'memberships.section',
                  'memberships.section.name',
                  'modified_at',
                  'name',
                  'notes',
                  'num_hearts',
                  'num_likes',
                  'num_subtasks',
                  'offset',
                  'parent',
                  'parent.created_by',
                  'parent.name',
                  'parent.resource_subtype',
                  'path',
                  'permalink_url',
                  'projects',
                  'projects.name',
                  'projects.resource_subtype',
                  'resource_subtype',
                  'start_at',
                  'start_on',
                  'tags',
                  'tags.name',
                  'uri',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(TaskCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  postTasksTaskGidAddDependents: oc
    .route({
      method: 'POST',
      path: '/tasks/{task_gid}/addDependents',
      tags: ['Tasks'],
      summary: 'Set dependents for a task',
      description:
        '<b>Required scope: </b><code>tasks:write</code>\n\nMarks a set of tasks as dependents of this task, if they are not already dependents. *A task can have at most 30 dependents and dependencies combined*.',
      successDescription: 'Successfully set the specified dependents on the given task.',
    })
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        data: z
          .intersection(ModifyDependentsRequestSchema, DependencyTypeRequestSchema)
          .exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  postTasksTaskGidRemoveDependents: oc
    .route({
      method: 'POST',
      path: '/tasks/{task_gid}/removeDependents',
      tags: ['Tasks'],
      summary: 'Unlink dependents from a task',
      description:
        '<b>Required scope: </b><code>tasks:write</code>\n\nUnlinks a set of dependents from this task.',
      successDescription: 'Successfully unlinked the specified tasks as dependents.',
    })
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        data: ModifyDependentsRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  postTasksTaskGidAddProject: oc
    .route({
      method: 'POST',
      path: '/tasks/{task_gid}/addProject',
      tags: ['Tasks'],
      summary: 'Add a project to a task',
      description:
        '<b>Required scope: </b><code>tasks:write</code>\n\nAdds the task to the specified project, in the optional location\nspecified. If no location arguments are given, the task will be added to\nthe end of the project.\n\n`addProject` can also be used to reorder a task within a project or\nsection that already contains it.\n\n**Positioning the task:**\n- Use `insert_before` or `insert_after` with a task ID to position relative to another task\n- Use `section` alone to add the task to the end of a section\n- Use `section` with `insert_after: null` to add to the **beginning** of a section\n- Use `section` with `insert_before: null` to add to the **end** of a section\n- Use `section` with `insert_before` or `insert_after` (non-null) to position relative to a task within that section. The anchor task must be in the specified section.\n\nAt most one of `insert_before` or `insert_after` should be specified (both cannot be used together).\n\nA task can have at most 20 projects multi-homed to it.\n\nReturns an empty data block.',
      successDescription: 'Successfully added the specified project to the task.',
    })
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        data: TaskAddProjectRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  postTasksTaskGidRemoveProject: oc
    .route({
      method: 'POST',
      path: '/tasks/{task_gid}/removeProject',
      tags: ['Tasks'],
      summary: 'Remove a project from a task',
      description:
        '<b>Required scope: </b><code>tasks:write</code>\n\nRemoves the task from the specified project. The task will still exist in\nthe system, but it will not be in the project anymore.\n\nReturns an empty data block.',
      successDescription: 'Successfully removed the specified project from the task.',
    })
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        data: TaskRemoveProjectRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  postTasksTaskGidAddTag: oc
    .route({
      method: 'POST',
      path: '/tasks/{task_gid}/addTag',
      tags: ['Tasks'],
      summary: 'Add a tag to a task',
      description:
        '<b>Required scope: </b><code>tasks:write</code>\n\nAdds a tag to a task. Returns an empty data block.',
      successDescription: 'Successfully added the specified tag to the task.',
    })
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        data: TaskAddTagRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  postTasksTaskGidRemoveTag: oc
    .route({
      method: 'POST',
      path: '/tasks/{task_gid}/removeTag',
      tags: ['Tasks'],
      summary: 'Remove a tag from a task',
      description:
        '<b>Required scope: </b><code>tasks:write</code>\n\nRemoves a tag from a task. Returns an empty data block.',
      successDescription: 'Successfully removed the specified tag from the task.',
    })
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        data: TaskRemoveTagRequestSchema.exactOptional(),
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
        '<b>Required scope: </b><code>tasks:write</code>\n\nAdds followers to a task. Returns an empty data block.\nEach task can be associated with zero or more followers in the system.\nRequests to add/remove followers, if successful, will return the complete updated task record, described above.',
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
              z.array(
                z.enum([
                  'actual_time_minutes',
                  'approval_status',
                  'assigned_by',
                  'assigned_by.name',
                  'assignee',
                  'assignee.name',
                  'assignee_section',
                  'assignee_section.name',
                  'assignee_status',
                  'completed',
                  'completed_at',
                  'completed_by',
                  'completed_by.name',
                  'created_at',
                  'created_by',
                  'custom_fields',
                  'custom_fields.asana_created_field',
                  'custom_fields.created_by',
                  'custom_fields.created_by.name',
                  'custom_fields.currency_code',
                  'custom_fields.custom_label',
                  'custom_fields.custom_label_position',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.default_access_level',
                  'custom_fields.description',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.format',
                  'custom_fields.has_notifications_enabled',
                  'custom_fields.html_text_value',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_global_to_workspace',
                  'custom_fields.is_lookup_field',
                  'custom_fields.is_value_read_only',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.people_value',
                  'custom_fields.people_value.name',
                  'custom_fields.precision',
                  'custom_fields.privacy_setting',
                  'custom_fields.reference_value',
                  'custom_fields.reference_value.name',
                  'custom_fields.representation_type',
                  'custom_fields.resource_subtype',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'custom_type',
                  'custom_type.asana_created_type_identifier',
                  'custom_type.name',
                  'custom_type_status_option',
                  'custom_type_status_option.name',
                  'dependencies',
                  'dependents',
                  'due_at',
                  'due_on',
                  'effective_memberships',
                  'external',
                  'external.data',
                  'followers',
                  'followers.name',
                  'has_subtasks_date_mismatch',
                  'hearted',
                  'hearts',
                  'hearts.user',
                  'hearts.user.name',
                  'html_notes',
                  'is_rendered_as_separator',
                  'liked',
                  'likes',
                  'likes.user',
                  'likes.user.name',
                  'memberships',
                  'memberships.project',
                  'memberships.project.name',
                  'memberships.project.resource_subtype',
                  'memberships.section',
                  'memberships.section.name',
                  'modified_at',
                  'name',
                  'notes',
                  'num_hearts',
                  'num_likes',
                  'num_subtasks',
                  'parent',
                  'parent.created_by',
                  'parent.name',
                  'parent.resource_subtype',
                  'permalink_url',
                  'projects',
                  'projects.name',
                  'projects.resource_subtype',
                  'resource_subtype',
                  'start_at',
                  'start_on',
                  'tags',
                  'tags.name',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: TaskAddFollowersRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: TaskResponseSchema.exactOptional() })),
  postTasksTaskGidRemoveFollowers: oc
    .route({
      method: 'POST',
      path: '/tasks/{task_gid}/removeFollowers',
      tags: ['Tasks'],
      summary: 'Remove followers from a task',
      description:
        '<b>Required scope: </b><code>tasks:write</code>\n\nRemoves each of the specified followers from the task if they are following. Returns the complete, updated record for the affected task.',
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
              z.array(
                z.enum([
                  'actual_time_minutes',
                  'approval_status',
                  'assigned_by',
                  'assigned_by.name',
                  'assignee',
                  'assignee.name',
                  'assignee_section',
                  'assignee_section.name',
                  'assignee_status',
                  'completed',
                  'completed_at',
                  'completed_by',
                  'completed_by.name',
                  'created_at',
                  'created_by',
                  'custom_fields',
                  'custom_fields.asana_created_field',
                  'custom_fields.created_by',
                  'custom_fields.created_by.name',
                  'custom_fields.currency_code',
                  'custom_fields.custom_label',
                  'custom_fields.custom_label_position',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.default_access_level',
                  'custom_fields.description',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.format',
                  'custom_fields.has_notifications_enabled',
                  'custom_fields.html_text_value',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_global_to_workspace',
                  'custom_fields.is_lookup_field',
                  'custom_fields.is_value_read_only',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.people_value',
                  'custom_fields.people_value.name',
                  'custom_fields.precision',
                  'custom_fields.privacy_setting',
                  'custom_fields.reference_value',
                  'custom_fields.reference_value.name',
                  'custom_fields.representation_type',
                  'custom_fields.resource_subtype',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'custom_type',
                  'custom_type.asana_created_type_identifier',
                  'custom_type.name',
                  'custom_type_status_option',
                  'custom_type_status_option.name',
                  'dependencies',
                  'dependents',
                  'due_at',
                  'due_on',
                  'effective_memberships',
                  'external',
                  'external.data',
                  'followers',
                  'followers.name',
                  'has_subtasks_date_mismatch',
                  'hearted',
                  'hearts',
                  'hearts.user',
                  'hearts.user.name',
                  'html_notes',
                  'is_rendered_as_separator',
                  'liked',
                  'likes',
                  'likes.user',
                  'likes.user.name',
                  'memberships',
                  'memberships.project',
                  'memberships.project.name',
                  'memberships.project.resource_subtype',
                  'memberships.section',
                  'memberships.section.name',
                  'modified_at',
                  'name',
                  'notes',
                  'num_hearts',
                  'num_likes',
                  'num_subtasks',
                  'parent',
                  'parent.created_by',
                  'parent.name',
                  'parent.resource_subtype',
                  'permalink_url',
                  'projects',
                  'projects.name',
                  'projects.resource_subtype',
                  'resource_subtype',
                  'start_at',
                  'start_on',
                  'tags',
                  'tags.name',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: TaskRemoveFollowersRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: TaskResponseSchema.exactOptional() })),
  postTasksTaskGidRollup: oc
    .route({
      method: 'POST',
      path: '/tasks/{task_gid}/rollup',
      tags: ['Tasks'],
      summary: 'Roll up subtask dates for a task',
      description:
        "<b>Required scope: </b><code>tasks:write</code>\n\nCreates and returns a job that will asynchronously roll up the subtask dates for the subtask tree rooted at the task with the given `task_gid`. Each parent task's start and due dates are reconciled to cover its descendants' date range.",
      successStatus: 201,
      successDescription: "Successfully created a job to roll up the task's subtask dates.",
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
              z.array(
                z.enum([
                  'dates_rollup_progress',
                  'dates_rollup_progress.total_tasks',
                  'dates_rollup_progress.updated_tasks',
                  'new_graph_export',
                  'new_graph_export.completed_at',
                  'new_graph_export.created_at',
                  'new_graph_export.download_url',
                  'new_portfolio',
                  'new_portfolio.name',
                  'new_portfolio.resource_subtype',
                  'new_project',
                  'new_project.name',
                  'new_project.resource_subtype',
                  'new_project_template',
                  'new_project_template.name',
                  'new_resource_export',
                  'new_resource_export.completed_at',
                  'new_resource_export.created_at',
                  'new_resource_export.download_url',
                  'new_task',
                  'new_task.created_by',
                  'new_task.name',
                  'new_task.resource_subtype',
                  'resource_subtype',
                  'status',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: JobCompactSchema.exactOptional() })),
  getWorkspacesWorkspaceGidTasksCustomIdCustomId: oc
    .route({
      method: 'GET',
      path: '/workspaces/{workspace_gid}/tasks/custom_id/{custom_id}',
      tags: ['Tasks'],
      summary: 'Get a task for a given custom ID',
      description:
        '<b>Required scope: </b><code>tasks:read</code>\n\n<table>\n  <tr>\n    <th>Field</th>\n    <th>Required Scope</th>\n  </tr>\n  <tr>\n    <td><code>memberships</code></td>\n    <td><code>projects:read</code>, <code>project_sections:read</code></td>\n  </tr>\n  <tr>\n    <td><code>effective_memberships</code></td>\n    <td><code>projects:read</code>, <code>project_sections:read</code></td>\n  </tr>\n  <tr>\n    <td><code>custom_type</code></td>\n    <td><code>custom_types:read</code></td>\n  </tr>\n  <tr>\n    <td><code>custom_type_status_option</code></td>\n    <td><code>custom_types:read</code></td>\n  </tr>\n  <tr>\n    <td><code>actual_time_minutes</code></td>\n    <td><code>time_tracking_entries:read</code></td>\n  </tr>\n</table>\n\nReturns a task given a custom ID shortcode.',
      successDescription: 'Successfully retrieved task for given custom ID.',
    })
    .input(z.object({ workspace_gid: z.string(), custom_id: z.string() }))
    .output(z.object({ data: TaskResponseSchema.exactOptional() })),
  getWorkspacesWorkspaceGidTasksSearch: oc
    .route({
      method: 'GET',
      path: '/workspaces/{workspace_gid}/tasks/search',
      tags: ['Tasks'],
      summary: 'Search tasks in a workspace',
      description:
        "<b>Required scope: </b><code>tasks:read</code>\n\nTo mirror the functionality of the Asana web app's advanced search feature, the Asana API has a task search endpoint that allows you to build complex filters to find and retrieve the exact data you need.\n#### Premium access\nLike the Asana web product's advance search feature, this search endpoint will only be available to premium Asana users. A user is premium if any of the following is true:\n\n- The workspace in which the search is being performed is a premium workspace\n- The user is a member of a premium team inside the workspace\n\nEven if a user is only a member of a premium team inside a non-premium workspace, search will allow them to find data anywhere in the workspace, not just inside the premium team. Making a search request using credentials of a non-premium user will result in a `402 Payment Required` error.\n#### Pagination\nSearch results are not stable; repeating the same query multiple times may return the data in a different order, even if the data do not change. Because of this, the traditional [pagination](/docs/pagination) available elsewhere in the Asana API is not available here. However, you can paginate manually by sorting the search results by their creation time and then modifying each subsequent query to exclude data you have already seen. Page sizes are limited to a maximum of 100 items, and can be specified by the `limit` query parameter.\n#### Eventual consistency\nChanges in Asana (regardless of whether they’re made though the web product or the API) are forwarded to our search infrastructure to be indexed. This process can take between 10 and 60 seconds to complete under normal operation, and longer during some production incidents. Making a change to a task that would alter its presence in a particular search query will not be reflected immediately. This is also true of the advanced search feature in the web product.\nBecause of this delay, the search endpoint is not suited for use cases that require immediate consistency after writes. If you need read-your-write behavior or strongly consistent results, we recommend using [Get multiple tasks](/reference/gettasks) instead.\n#### Rate limits\nYou may receive a `429 Too Many Requests` response if you hit any of our [rate limits](/docs/rate-limits).\n#### Custom field parameters\n| Parameter name | Custom field type | Accepted type |\n|---|---|---|\n| custom_fields.{gid}.is_set | All | Boolean |\n| custom_fields.{gid}.value | Text | String |\n| custom_fields.{gid}.value | Number | Number |\n| custom_fields.{gid}.value | Enum | Enum option ID |\n| custom_fields.{gid}.value | Date | ISO 8601 date string (yyyy-mm-dd) |\n| custom_fields.{gid}.starts_with | Text only | String |\n| custom_fields.{gid}.ends_with | Text only | String |\n| custom_fields.{gid}.contains | Text only | String |\n| custom_fields.{gid}.less_than | Number only | Number |\n| custom_fields.{gid}.greater_than | Number only | Number |\n| custom_fields.{gid}.before | Date only | ISO 8601 date string (yyyy-mm-dd) |\n| custom_fields.{gid}.after | Date only | ISO 8601 date string (yyyy-mm-dd) |\n\n\nFor example, if the gid of the custom field is 12345, the query parameter to find tasks where it is set would be `custom_fields.12345.is_set=true`. To match an exact value for an enum custom field, use the gid of the desired enum option and not the name of the enum option: `custom_fields.12345.value=67890`. To find tasks with a date custom field before April 21, 2026, use `custom_fields.12345.before=2026-04-21`.\n\n**Not Supported**: searching for multiple exact matches of a custom field, searching for multi-enum custom field\n\n#### Custom task type parameters\n| Parameter name | Accepted type |\n|---|---|\n| custom_types.{gid}.custom_type_status_option.gid | Enum option GID |\n\nThis parameter filters tasks by their custom task status option. The `{gid}` is the GID of the custom task type, and the value is the GID of a valid status option for that type's status field.\n\n**Requirements**:\n- `resource_subtype=custom` must be set when using this parameter.\n- Only one `custom_types.*` parameter may be specified per request.\n- The provided custom task type GID must reference a valid custom object type.\n- The status option GID must be a valid option for the custom type's status field.\n- Cannot be combined with `custom_fields.{status_field_gid}.value` when `{status_field_gid}` is the status field belonging to the same custom task type.\n\nFor example, to find custom tasks of type `12345` with status option `67890`: `custom_types.12345.custom_type_status_option.gid=67890&resource_subtype=custom`.\n\n*Note: If you specify `projects.any` and `sections.any`, you will receive tasks for the project **and** tasks for the section. If you're looking for only tasks in a section, omit the `projects.any` from the request.*",
      successDescription: "Successfully retrieved the section's tasks.",
    })
    .input(
      z.object({
        workspace_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        text: z.string().exactOptional(),
        resource_subtype: z
          .enum(['default_task', 'milestone', 'approval', 'custom'])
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
        'followers.any': z.string().exactOptional(),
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
          .enum(['due_date', 'created_at', 'completed_at', 'likes', 'modified_at', 'relevance'])
          .default('modified_at')
          .exactOptional(),
        sort_ascending: z.stringbool().default(false).exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'actual_time_minutes',
                  'approval_status',
                  'assigned_by',
                  'assigned_by.name',
                  'assignee',
                  'assignee.name',
                  'assignee_section',
                  'assignee_section.name',
                  'assignee_status',
                  'completed',
                  'completed_at',
                  'completed_by',
                  'completed_by.name',
                  'created_at',
                  'created_by',
                  'custom_fields',
                  'custom_fields.asana_created_field',
                  'custom_fields.created_by',
                  'custom_fields.created_by.name',
                  'custom_fields.currency_code',
                  'custom_fields.custom_label',
                  'custom_fields.custom_label_position',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.default_access_level',
                  'custom_fields.description',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.format',
                  'custom_fields.has_notifications_enabled',
                  'custom_fields.html_text_value',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_global_to_workspace',
                  'custom_fields.is_lookup_field',
                  'custom_fields.is_value_read_only',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.people_value',
                  'custom_fields.people_value.name',
                  'custom_fields.precision',
                  'custom_fields.privacy_setting',
                  'custom_fields.reference_value',
                  'custom_fields.reference_value.name',
                  'custom_fields.representation_type',
                  'custom_fields.resource_subtype',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'custom_type',
                  'custom_type.asana_created_type_identifier',
                  'custom_type.name',
                  'custom_type_status_option',
                  'custom_type_status_option.name',
                  'dependencies',
                  'dependents',
                  'due_at',
                  'due_on',
                  'effective_memberships',
                  'external',
                  'external.data',
                  'followers',
                  'followers.name',
                  'has_subtasks_date_mismatch',
                  'hearted',
                  'hearts',
                  'hearts.user',
                  'hearts.user.name',
                  'html_notes',
                  'is_rendered_as_separator',
                  'liked',
                  'likes',
                  'likes.user',
                  'likes.user.name',
                  'memberships',
                  'memberships.project',
                  'memberships.project.name',
                  'memberships.project.resource_subtype',
                  'memberships.section',
                  'memberships.section.name',
                  'modified_at',
                  'name',
                  'notes',
                  'num_hearts',
                  'num_likes',
                  'num_subtasks',
                  'parent',
                  'parent.created_by',
                  'parent.name',
                  'parent.resource_subtype',
                  'permalink_url',
                  'projects',
                  'projects.name',
                  'projects.resource_subtype',
                  'resource_subtype',
                  'start_at',
                  'start_on',
                  'tags',
                  'tags.name',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(TaskCompactSchema).exactOptional() })),
  getTeamMembershipsTeamMembershipGid: oc
    .route({
      method: 'GET',
      path: '/team_memberships/{team_membership_gid}',
      tags: ['Team memberships'],
      summary: 'Get a team membership',
      description:
        '<b>Required scope: </b><code>team_memberships:read</code>\n\n<table>\n  <tr>\n    <th>Field</th>\n    <th>Required Scope</th>\n  </tr>\n  <tr>\n    <td><code>team</code></td>\n    <td><code>teams:read</code></td>\n  </tr>\n</table>\n\nReturns the complete team membership record for a single team membership.',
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
              z.array(
                z.enum([
                  'is_admin',
                  'is_guest',
                  'is_limited_access',
                  'team',
                  'team.name',
                  'user',
                  'user.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: TeamMembershipCompactSchema.exactOptional() })),
  getTeamMemberships: oc
    .route({
      method: 'GET',
      path: '/team_memberships',
      tags: ['Team memberships'],
      summary: 'Get team memberships',
      description:
        '<b>Required scope: </b><code>team_memberships:read</code>\n\nReturns compact team membership records.',
      successDescription: 'Successfully retrieved the requested team memberships.',
    })
    .input(
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        team: z.string().exactOptional(),
        user: z.string().exactOptional(),
        workspace: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'is_admin',
                  'is_guest',
                  'is_limited_access',
                  'offset',
                  'path',
                  'team',
                  'team.name',
                  'uri',
                  'user',
                  'user.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(TeamMembershipCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  getTeamsTeamGidTeamMemberships: oc
    .route({
      method: 'GET',
      path: '/teams/{team_gid}/team_memberships',
      tags: ['Team memberships'],
      summary: 'Get memberships from a team',
      description:
        '<b>Required scope: </b><code>team_memberships:read</code>\n\nReturns the compact team memberships for the team.',
      successDescription: "Successfully retrieved the requested team's memberships.",
    })
    .input(
      z.object({
        team_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'is_admin',
                  'is_guest',
                  'is_limited_access',
                  'offset',
                  'path',
                  'team',
                  'team.name',
                  'uri',
                  'user',
                  'user.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(TeamMembershipCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  getUsersUserGidTeamMemberships: oc
    .route({
      method: 'GET',
      path: '/users/{user_gid}/team_memberships',
      tags: ['Team memberships'],
      summary: 'Get memberships from a user',
      description:
        '<b>Required scope: </b><code>team_memberships:read</code>\n\nReturns the compact team membership records for the user.',
      successDescription: "Successfully retrieved the requested users's memberships.",
    })
    .input(
      z.object({
        user_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        workspace: z.string(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'is_admin',
                  'is_guest',
                  'is_limited_access',
                  'offset',
                  'path',
                  'team',
                  'team.name',
                  'uri',
                  'user',
                  'user.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(TeamMembershipCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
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
              z.array(
                z.enum([
                  'custom_field_settings',
                  'custom_field_settings.custom_field',
                  'custom_field_settings.custom_field.asana_created_field',
                  'custom_field_settings.custom_field.created_by',
                  'custom_field_settings.custom_field.created_by.name',
                  'custom_field_settings.custom_field.currency_code',
                  'custom_field_settings.custom_field.custom_label',
                  'custom_field_settings.custom_field.custom_label_position',
                  'custom_field_settings.custom_field.date_value',
                  'custom_field_settings.custom_field.date_value.date',
                  'custom_field_settings.custom_field.date_value.date_time',
                  'custom_field_settings.custom_field.default_access_level',
                  'custom_field_settings.custom_field.description',
                  'custom_field_settings.custom_field.display_value',
                  'custom_field_settings.custom_field.enabled',
                  'custom_field_settings.custom_field.enum_options',
                  'custom_field_settings.custom_field.enum_options.color',
                  'custom_field_settings.custom_field.enum_options.enabled',
                  'custom_field_settings.custom_field.enum_options.name',
                  'custom_field_settings.custom_field.enum_value',
                  'custom_field_settings.custom_field.enum_value.color',
                  'custom_field_settings.custom_field.enum_value.enabled',
                  'custom_field_settings.custom_field.enum_value.name',
                  'custom_field_settings.custom_field.format',
                  'custom_field_settings.custom_field.has_notifications_enabled',
                  'custom_field_settings.custom_field.html_text_value',
                  'custom_field_settings.custom_field.id_prefix',
                  'custom_field_settings.custom_field.input_restrictions',
                  'custom_field_settings.custom_field.is_formula_field',
                  'custom_field_settings.custom_field.is_global_to_workspace',
                  'custom_field_settings.custom_field.is_lookup_field',
                  'custom_field_settings.custom_field.is_value_read_only',
                  'custom_field_settings.custom_field.multi_enum_values',
                  'custom_field_settings.custom_field.multi_enum_values.color',
                  'custom_field_settings.custom_field.multi_enum_values.enabled',
                  'custom_field_settings.custom_field.multi_enum_values.name',
                  'custom_field_settings.custom_field.name',
                  'custom_field_settings.custom_field.number_value',
                  'custom_field_settings.custom_field.people_value',
                  'custom_field_settings.custom_field.people_value.name',
                  'custom_field_settings.custom_field.precision',
                  'custom_field_settings.custom_field.privacy_setting',
                  'custom_field_settings.custom_field.reference_value',
                  'custom_field_settings.custom_field.reference_value.name',
                  'custom_field_settings.custom_field.representation_type',
                  'custom_field_settings.custom_field.resource_subtype',
                  'custom_field_settings.custom_field.text_value',
                  'custom_field_settings.custom_field.type',
                  'custom_field_settings.is_important',
                  'custom_field_settings.parent',
                  'custom_field_settings.parent.name',
                  'custom_field_settings.parent.resource_subtype',
                  'custom_field_settings.project',
                  'custom_field_settings.project.name',
                  'custom_field_settings.project.resource_subtype',
                  'description',
                  'edit_team_name_or_description_access_level',
                  'edit_team_visibility_or_trash_team_access_level',
                  'endorsed',
                  'guest_invite_management_access_level',
                  'html_description',
                  'join_request_management_access_level',
                  'member_invite_management_access_level',
                  'name',
                  'organization',
                  'organization.name',
                  'permalink_url',
                  'team_content_management_access_level',
                  'team_member_removal_access_level',
                  'visibility',
                ]),
              ),
            ),
          )
          .exactOptional(),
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
      description:
        '<b>Required scope: </b><code>teams:read</code>\n\nReturns the full record for a single team.',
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
              z.array(
                z.enum([
                  'custom_field_settings',
                  'custom_field_settings.custom_field',
                  'custom_field_settings.custom_field.asana_created_field',
                  'custom_field_settings.custom_field.created_by',
                  'custom_field_settings.custom_field.created_by.name',
                  'custom_field_settings.custom_field.currency_code',
                  'custom_field_settings.custom_field.custom_label',
                  'custom_field_settings.custom_field.custom_label_position',
                  'custom_field_settings.custom_field.date_value',
                  'custom_field_settings.custom_field.date_value.date',
                  'custom_field_settings.custom_field.date_value.date_time',
                  'custom_field_settings.custom_field.default_access_level',
                  'custom_field_settings.custom_field.description',
                  'custom_field_settings.custom_field.display_value',
                  'custom_field_settings.custom_field.enabled',
                  'custom_field_settings.custom_field.enum_options',
                  'custom_field_settings.custom_field.enum_options.color',
                  'custom_field_settings.custom_field.enum_options.enabled',
                  'custom_field_settings.custom_field.enum_options.name',
                  'custom_field_settings.custom_field.enum_value',
                  'custom_field_settings.custom_field.enum_value.color',
                  'custom_field_settings.custom_field.enum_value.enabled',
                  'custom_field_settings.custom_field.enum_value.name',
                  'custom_field_settings.custom_field.format',
                  'custom_field_settings.custom_field.has_notifications_enabled',
                  'custom_field_settings.custom_field.html_text_value',
                  'custom_field_settings.custom_field.id_prefix',
                  'custom_field_settings.custom_field.input_restrictions',
                  'custom_field_settings.custom_field.is_formula_field',
                  'custom_field_settings.custom_field.is_global_to_workspace',
                  'custom_field_settings.custom_field.is_lookup_field',
                  'custom_field_settings.custom_field.is_value_read_only',
                  'custom_field_settings.custom_field.multi_enum_values',
                  'custom_field_settings.custom_field.multi_enum_values.color',
                  'custom_field_settings.custom_field.multi_enum_values.enabled',
                  'custom_field_settings.custom_field.multi_enum_values.name',
                  'custom_field_settings.custom_field.name',
                  'custom_field_settings.custom_field.number_value',
                  'custom_field_settings.custom_field.people_value',
                  'custom_field_settings.custom_field.people_value.name',
                  'custom_field_settings.custom_field.precision',
                  'custom_field_settings.custom_field.privacy_setting',
                  'custom_field_settings.custom_field.reference_value',
                  'custom_field_settings.custom_field.reference_value.name',
                  'custom_field_settings.custom_field.representation_type',
                  'custom_field_settings.custom_field.resource_subtype',
                  'custom_field_settings.custom_field.text_value',
                  'custom_field_settings.custom_field.type',
                  'custom_field_settings.is_important',
                  'custom_field_settings.parent',
                  'custom_field_settings.parent.name',
                  'custom_field_settings.parent.resource_subtype',
                  'custom_field_settings.project',
                  'custom_field_settings.project.name',
                  'custom_field_settings.project.resource_subtype',
                  'description',
                  'edit_team_name_or_description_access_level',
                  'edit_team_visibility_or_trash_team_access_level',
                  'endorsed',
                  'guest_invite_management_access_level',
                  'html_description',
                  'join_request_management_access_level',
                  'member_invite_management_access_level',
                  'name',
                  'organization',
                  'organization.name',
                  'permalink_url',
                  'team_content_management_access_level',
                  'team_member_removal_access_level',
                  'visibility',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: TeamResponseSchema.exactOptional() })),
  putTeamsTeamGid: oc
    .route({
      method: 'PUT',
      path: '/teams/{team_gid}',
      tags: ['Teams'],
      summary: 'Update a team',
      description: 'Updates a team within the current workspace.',
      successDescription: 'Successfully updated the team.',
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
              z.array(
                z.enum([
                  'custom_field_settings',
                  'custom_field_settings.custom_field',
                  'custom_field_settings.custom_field.asana_created_field',
                  'custom_field_settings.custom_field.created_by',
                  'custom_field_settings.custom_field.created_by.name',
                  'custom_field_settings.custom_field.currency_code',
                  'custom_field_settings.custom_field.custom_label',
                  'custom_field_settings.custom_field.custom_label_position',
                  'custom_field_settings.custom_field.date_value',
                  'custom_field_settings.custom_field.date_value.date',
                  'custom_field_settings.custom_field.date_value.date_time',
                  'custom_field_settings.custom_field.default_access_level',
                  'custom_field_settings.custom_field.description',
                  'custom_field_settings.custom_field.display_value',
                  'custom_field_settings.custom_field.enabled',
                  'custom_field_settings.custom_field.enum_options',
                  'custom_field_settings.custom_field.enum_options.color',
                  'custom_field_settings.custom_field.enum_options.enabled',
                  'custom_field_settings.custom_field.enum_options.name',
                  'custom_field_settings.custom_field.enum_value',
                  'custom_field_settings.custom_field.enum_value.color',
                  'custom_field_settings.custom_field.enum_value.enabled',
                  'custom_field_settings.custom_field.enum_value.name',
                  'custom_field_settings.custom_field.format',
                  'custom_field_settings.custom_field.has_notifications_enabled',
                  'custom_field_settings.custom_field.html_text_value',
                  'custom_field_settings.custom_field.id_prefix',
                  'custom_field_settings.custom_field.input_restrictions',
                  'custom_field_settings.custom_field.is_formula_field',
                  'custom_field_settings.custom_field.is_global_to_workspace',
                  'custom_field_settings.custom_field.is_lookup_field',
                  'custom_field_settings.custom_field.is_value_read_only',
                  'custom_field_settings.custom_field.multi_enum_values',
                  'custom_field_settings.custom_field.multi_enum_values.color',
                  'custom_field_settings.custom_field.multi_enum_values.enabled',
                  'custom_field_settings.custom_field.multi_enum_values.name',
                  'custom_field_settings.custom_field.name',
                  'custom_field_settings.custom_field.number_value',
                  'custom_field_settings.custom_field.people_value',
                  'custom_field_settings.custom_field.people_value.name',
                  'custom_field_settings.custom_field.precision',
                  'custom_field_settings.custom_field.privacy_setting',
                  'custom_field_settings.custom_field.reference_value',
                  'custom_field_settings.custom_field.reference_value.name',
                  'custom_field_settings.custom_field.representation_type',
                  'custom_field_settings.custom_field.resource_subtype',
                  'custom_field_settings.custom_field.text_value',
                  'custom_field_settings.custom_field.type',
                  'custom_field_settings.is_important',
                  'custom_field_settings.parent',
                  'custom_field_settings.parent.name',
                  'custom_field_settings.parent.resource_subtype',
                  'custom_field_settings.project',
                  'custom_field_settings.project.name',
                  'custom_field_settings.project.resource_subtype',
                  'description',
                  'edit_team_name_or_description_access_level',
                  'edit_team_visibility_or_trash_team_access_level',
                  'endorsed',
                  'guest_invite_management_access_level',
                  'html_description',
                  'join_request_management_access_level',
                  'member_invite_management_access_level',
                  'name',
                  'organization',
                  'organization.name',
                  'permalink_url',
                  'team_content_management_access_level',
                  'team_member_removal_access_level',
                  'visibility',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: TeamRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: TeamResponseSchema.exactOptional() })),
  getWorkspacesWorkspaceGidTeams: oc
    .route({
      method: 'GET',
      path: '/workspaces/{workspace_gid}/teams',
      tags: ['Teams'],
      summary: 'Get teams in a workspace',
      description:
        '<b>Required scope: </b><code>teams:read</code>\n\nReturns the compact records for all teams in the workspace visible to the authorized user.',
      successDescription:
        'Returns the team records for all teams in the organization or workspace accessible to the authenticated user.',
    })
    .input(
      z.object({
        workspace_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'custom_field_settings',
                  'custom_field_settings.custom_field',
                  'custom_field_settings.custom_field.asana_created_field',
                  'custom_field_settings.custom_field.created_by',
                  'custom_field_settings.custom_field.created_by.name',
                  'custom_field_settings.custom_field.currency_code',
                  'custom_field_settings.custom_field.custom_label',
                  'custom_field_settings.custom_field.custom_label_position',
                  'custom_field_settings.custom_field.date_value',
                  'custom_field_settings.custom_field.date_value.date',
                  'custom_field_settings.custom_field.date_value.date_time',
                  'custom_field_settings.custom_field.default_access_level',
                  'custom_field_settings.custom_field.description',
                  'custom_field_settings.custom_field.display_value',
                  'custom_field_settings.custom_field.enabled',
                  'custom_field_settings.custom_field.enum_options',
                  'custom_field_settings.custom_field.enum_options.color',
                  'custom_field_settings.custom_field.enum_options.enabled',
                  'custom_field_settings.custom_field.enum_options.name',
                  'custom_field_settings.custom_field.enum_value',
                  'custom_field_settings.custom_field.enum_value.color',
                  'custom_field_settings.custom_field.enum_value.enabled',
                  'custom_field_settings.custom_field.enum_value.name',
                  'custom_field_settings.custom_field.format',
                  'custom_field_settings.custom_field.has_notifications_enabled',
                  'custom_field_settings.custom_field.html_text_value',
                  'custom_field_settings.custom_field.id_prefix',
                  'custom_field_settings.custom_field.input_restrictions',
                  'custom_field_settings.custom_field.is_formula_field',
                  'custom_field_settings.custom_field.is_global_to_workspace',
                  'custom_field_settings.custom_field.is_lookup_field',
                  'custom_field_settings.custom_field.is_value_read_only',
                  'custom_field_settings.custom_field.multi_enum_values',
                  'custom_field_settings.custom_field.multi_enum_values.color',
                  'custom_field_settings.custom_field.multi_enum_values.enabled',
                  'custom_field_settings.custom_field.multi_enum_values.name',
                  'custom_field_settings.custom_field.name',
                  'custom_field_settings.custom_field.number_value',
                  'custom_field_settings.custom_field.people_value',
                  'custom_field_settings.custom_field.people_value.name',
                  'custom_field_settings.custom_field.precision',
                  'custom_field_settings.custom_field.privacy_setting',
                  'custom_field_settings.custom_field.reference_value',
                  'custom_field_settings.custom_field.reference_value.name',
                  'custom_field_settings.custom_field.representation_type',
                  'custom_field_settings.custom_field.resource_subtype',
                  'custom_field_settings.custom_field.text_value',
                  'custom_field_settings.custom_field.type',
                  'custom_field_settings.is_important',
                  'custom_field_settings.parent',
                  'custom_field_settings.parent.name',
                  'custom_field_settings.parent.resource_subtype',
                  'custom_field_settings.project',
                  'custom_field_settings.project.name',
                  'custom_field_settings.project.resource_subtype',
                  'description',
                  'edit_team_name_or_description_access_level',
                  'edit_team_visibility_or_trash_team_access_level',
                  'endorsed',
                  'guest_invite_management_access_level',
                  'html_description',
                  'join_request_management_access_level',
                  'member_invite_management_access_level',
                  'name',
                  'offset',
                  'organization',
                  'organization.name',
                  'path',
                  'permalink_url',
                  'team_content_management_access_level',
                  'team_member_removal_access_level',
                  'uri',
                  'visibility',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(TeamCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  getUsersUserGidTeams: oc
    .route({
      method: 'GET',
      path: '/users/{user_gid}/teams',
      tags: ['Teams'],
      summary: 'Get teams for a user',
      description:
        '<b>Required scope: </b><code>teams:read</code>\n\nReturns the compact records for all teams to which the given user is assigned.',
      successDescription:
        'Returns the team records for all teams in the organization or workspace to which the given user is assigned.',
    })
    .input(
      z.object({
        user_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        organization: z.string(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'custom_field_settings',
                  'custom_field_settings.custom_field',
                  'custom_field_settings.custom_field.asana_created_field',
                  'custom_field_settings.custom_field.created_by',
                  'custom_field_settings.custom_field.created_by.name',
                  'custom_field_settings.custom_field.currency_code',
                  'custom_field_settings.custom_field.custom_label',
                  'custom_field_settings.custom_field.custom_label_position',
                  'custom_field_settings.custom_field.date_value',
                  'custom_field_settings.custom_field.date_value.date',
                  'custom_field_settings.custom_field.date_value.date_time',
                  'custom_field_settings.custom_field.default_access_level',
                  'custom_field_settings.custom_field.description',
                  'custom_field_settings.custom_field.display_value',
                  'custom_field_settings.custom_field.enabled',
                  'custom_field_settings.custom_field.enum_options',
                  'custom_field_settings.custom_field.enum_options.color',
                  'custom_field_settings.custom_field.enum_options.enabled',
                  'custom_field_settings.custom_field.enum_options.name',
                  'custom_field_settings.custom_field.enum_value',
                  'custom_field_settings.custom_field.enum_value.color',
                  'custom_field_settings.custom_field.enum_value.enabled',
                  'custom_field_settings.custom_field.enum_value.name',
                  'custom_field_settings.custom_field.format',
                  'custom_field_settings.custom_field.has_notifications_enabled',
                  'custom_field_settings.custom_field.html_text_value',
                  'custom_field_settings.custom_field.id_prefix',
                  'custom_field_settings.custom_field.input_restrictions',
                  'custom_field_settings.custom_field.is_formula_field',
                  'custom_field_settings.custom_field.is_global_to_workspace',
                  'custom_field_settings.custom_field.is_lookup_field',
                  'custom_field_settings.custom_field.is_value_read_only',
                  'custom_field_settings.custom_field.multi_enum_values',
                  'custom_field_settings.custom_field.multi_enum_values.color',
                  'custom_field_settings.custom_field.multi_enum_values.enabled',
                  'custom_field_settings.custom_field.multi_enum_values.name',
                  'custom_field_settings.custom_field.name',
                  'custom_field_settings.custom_field.number_value',
                  'custom_field_settings.custom_field.people_value',
                  'custom_field_settings.custom_field.people_value.name',
                  'custom_field_settings.custom_field.precision',
                  'custom_field_settings.custom_field.privacy_setting',
                  'custom_field_settings.custom_field.reference_value',
                  'custom_field_settings.custom_field.reference_value.name',
                  'custom_field_settings.custom_field.representation_type',
                  'custom_field_settings.custom_field.resource_subtype',
                  'custom_field_settings.custom_field.text_value',
                  'custom_field_settings.custom_field.type',
                  'custom_field_settings.is_important',
                  'custom_field_settings.parent',
                  'custom_field_settings.parent.name',
                  'custom_field_settings.parent.resource_subtype',
                  'custom_field_settings.project',
                  'custom_field_settings.project.name',
                  'custom_field_settings.project.resource_subtype',
                  'description',
                  'edit_team_name_or_description_access_level',
                  'edit_team_visibility_or_trash_team_access_level',
                  'endorsed',
                  'guest_invite_management_access_level',
                  'html_description',
                  'join_request_management_access_level',
                  'member_invite_management_access_level',
                  'name',
                  'offset',
                  'organization',
                  'organization.name',
                  'path',
                  'permalink_url',
                  'team_content_management_access_level',
                  'team_member_removal_access_level',
                  'uri',
                  'visibility',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(TeamCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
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
              z.array(
                z.enum([
                  'is_admin',
                  'is_guest',
                  'is_limited_access',
                  'team',
                  'team.name',
                  'user',
                  'user.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: TeamAddUserRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: TeamMembershipCompactSchema.exactOptional() })),
  postTeamsTeamGidRemoveUser: oc
    .route({
      method: 'POST',
      path: '/teams/{team_gid}/removeUser',
      tags: ['Teams'],
      summary: 'Remove a user from a team',
      description:
        'The user making this call must be a member of the team in order to remove themselves or others.',
      successDescription: 'Returns an empty data record',
    })
    .input(
      z.object({
        team_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        data: TeamRemoveUserRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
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
              z.array(
                z.enum([
                  'display_name',
                  'end_on',
                  'parent',
                  'parent.display_name',
                  'parent.end_on',
                  'parent.period',
                  'parent.start_on',
                  'period',
                  'start_on',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: TimePeriodBaseSchema.exactOptional() })),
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
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        start_on: z.iso.date().exactOptional(),
        end_on: z.iso.date().exactOptional(),
        workspace: z.string(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'display_name',
                  'end_on',
                  'offset',
                  'parent',
                  'parent.display_name',
                  'parent.end_on',
                  'parent.period',
                  'parent.start_on',
                  'path',
                  'period',
                  'start_on',
                  'uri',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(TimePeriodCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  getTimeTrackingCategoriesTimeTrackingCategoryGid: oc
    .route({
      method: 'GET',
      path: '/time_tracking_categories/{time_tracking_category_gid}',
      tags: ['Time tracking categories'],
      summary: 'Get a time tracking category',
      description:
        '<b>Required scope: </b><code>time_tracking_categories:read</code>\n\nReturns the complete time tracking category record for a single time tracking category.',
      successDescription: 'Successfully retrieved the requested time tracking category.',
    })
    .input(
      z.object({
        time_tracking_category_gid: z.string(),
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
              z.array(z.enum(['color', 'is_archived', 'name'])),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: TimeTrackingCategoryResponseSchema.exactOptional() })),
  putTimeTrackingCategoriesTimeTrackingCategoryGid: oc
    .route({
      method: 'PUT',
      path: '/time_tracking_categories/{time_tracking_category_gid}',
      tags: ['Time tracking categories'],
      summary: 'Update a time tracking category',
      description:
        '<b>Required scope: </b><code>time_tracking_categories:write</code>\n\nUpdates the properties of a time tracking category. Only the fields provided in the\n`data` block will be updated; any unspecified fields will remain unchanged.\n\nReturns the complete updated time tracking category record.',
      successDescription: 'Successfully updated the time tracking category.',
    })
    .input(
      z.object({
        time_tracking_category_gid: z.string(),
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
              z.array(z.enum(['color', 'is_archived', 'name'])),
            ),
          )
          .exactOptional(),
        data: TimeTrackingCategoryUpdateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: TimeTrackingCategoryResponseSchema.exactOptional() })),
  deleteTimeTrackingCategoriesTimeTrackingCategoryGid: oc
    .route({
      method: 'DELETE',
      path: '/time_tracking_categories/{time_tracking_category_gid}',
      tags: ['Time tracking categories'],
      summary: 'Delete a time tracking category',
      description:
        '<b>Required scope: </b><code>time_tracking_categories:delete</code>\n\nDeletes a specific, existing time tracking category.\n\nReturns an empty data record.',
      successDescription: 'Successfully deleted the specified time tracking category.',
    })
    .input(
      z.object({
        time_tracking_category_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  getTimeTrackingCategoriesTimeTrackingCategoryGidTimeTrackingEntries: oc
    .route({
      method: 'GET',
      path: '/time_tracking_categories/{time_tracking_category_gid}/time_tracking_entries',
      tags: ['Time tracking categories'],
      summary: 'Get time tracking entries for a time tracking category',
      description:
        '<b>Required scope: </b><code>time_tracking_categories:read</code>\n\nReturns a paginated list of time tracking entries filtered by a given time tracking category.',
      successDescription: 'Successfully retrieved the requested time tracking entries.',
    })
    .input(
      z.object({
        time_tracking_category_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        start_date: z.iso.date().exactOptional(),
        end_date: z.iso.date().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'assignee',
                  'assignee.name',
                  'attributable_to',
                  'attributable_to.name',
                  'attributable_to.resource_subtype',
                  'categories',
                  'categories.color',
                  'categories.name',
                  'created_by',
                  'created_by.name',
                  'duration_minutes',
                  'entered_on',
                  'offset',
                  'path',
                  'uri',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(TimeTrackingEntryCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  getTimeTrackingCategories: oc
    .route({
      method: 'GET',
      path: '/time_tracking_categories',
      tags: ['Time tracking categories'],
      summary: 'Get time tracking categories for a workspace',
      description:
        '<b>Required scope: </b><code>time_tracking_categories:read</code>\n\nReturns a paginated list of time tracking categories for a given workspace.',
      successDescription: 'Successfully retrieved the requested time tracking categories.',
    })
    .input(
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        workspace: z.string(),
        is_archived: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['color', 'is_archived', 'name', 'offset', 'path', 'uri'])),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(TimeTrackingCategoryCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  postTimeTrackingCategories: oc
    .route({
      method: 'POST',
      path: '/time_tracking_categories',
      tags: ['Time tracking categories'],
      summary: 'Create a time tracking category',
      description:
        '<b>Required scope: </b><code>time_tracking_categories:write</code>\n\nCreates a new time tracking category in a given workspace.\n\nReturns the record of the newly created time tracking category.',
      successStatus: 201,
      successDescription: 'Successfully created a time tracking category.',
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
              z.array(z.enum(['color', 'is_archived', 'name'])),
            ),
          )
          .exactOptional(),
        data: TimeTrackingCategoryCreateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: TimeTrackingCategoryResponseSchema.exactOptional() })),
  getTasksTaskGidTimeTrackingEntries: oc
    .route({
      method: 'GET',
      path: '/tasks/{task_gid}/time_tracking_entries',
      tags: ['Time tracking entries'],
      summary: 'Get time tracking entries for a task',
      description:
        '<b>Required scope: </b><code>time_tracking_entries:read</code>\n\nReturns time tracking entries for a given task.',
      successDescription: 'Successfully retrieved the requested time tracking entries.',
    })
    .input(
      z.object({
        task_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'assignee',
                  'assignee.name',
                  'attributable_to',
                  'attributable_to.name',
                  'attributable_to.resource_subtype',
                  'categories',
                  'categories.color',
                  'categories.name',
                  'created_by',
                  'created_by.name',
                  'duration_minutes',
                  'entered_on',
                  'offset',
                  'path',
                  'uri',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(TimeTrackingEntryCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  postTasksTaskGidTimeTrackingEntries: oc
    .route({
      method: 'POST',
      path: '/tasks/{task_gid}/time_tracking_entries',
      tags: ['Time tracking entries'],
      summary: 'Create a time tracking entry',
      description:
        "Creates a time tracking entry on a given task.\n\nReturns the record of the newly created time tracking entry.\n\n#### Access requirements\n\nAccess to this endpoint has two levels:\n\n- **Endpoint access** requires time tracking to be available through the domain's plan\nor add-ons. A request from a domain without time tracking access returns a\n`402 Payment Required` error for every request to this endpoint.\n\n- **Field access** for some request fields requires the Timesheets and Budgets add-on.\nFields with this requirement are noted in the request schema. Including one of these\nfields without the add-on returns a `402 Payment Required` error, even when the rest of\nthe request is valid.\n\nBecause the field-level requirement is separate, the same endpoint may return `201` or\n`402` for the same domain depending on which fields are sent: a request that only uses\nfields available with endpoint access succeeds on any domain that meets the endpoint\nrequirement, while a request that includes a field requiring the add-on also requires\nthe add-on.",
      successStatus: 201,
      successDescription: 'Successfully created a time tracking entry for the task.',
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
              z.array(
                z.enum([
                  'approval_status',
                  'assignee',
                  'assignee.name',
                  'attributable_to',
                  'attributable_to.name',
                  'attributable_to.resource_subtype',
                  'billable_status',
                  'categories',
                  'categories.color',
                  'categories.name',
                  'created_at',
                  'created_by',
                  'created_by.name',
                  'description',
                  'duration_minutes',
                  'entered_on',
                  'task',
                  'task.created_by',
                  'task.name',
                  'task.resource_subtype',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: CreateTimeTrackingEntryRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: TimeTrackingEntryBaseSchema.exactOptional() })),
  getTimeTrackingEntriesTimeTrackingEntryGid: oc
    .route({
      method: 'GET',
      path: '/time_tracking_entries/{time_tracking_entry_gid}',
      tags: ['Time tracking entries'],
      summary: 'Get a time tracking entry',
      description:
        '<b>Required scope: </b><code>time_tracking_entries:read</code>\n\n<table>\n  <tr>\n    <th>Field</th>\n    <th>Required Scope</th>\n  </tr>\n  <tr>\n    <td><code>categories</code></td>\n    <td><code>time_tracking_categories:read</code></td>\n  </tr>\n</table>\n\nReturns the complete time tracking entry record for a single time tracking entry.',
      successDescription: 'Successfully retrieved the requested time tracking entry.',
    })
    .input(
      z.object({
        time_tracking_entry_gid: z.string(),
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
              z.array(
                z.enum([
                  'approval_status',
                  'assignee',
                  'assignee.name',
                  'attributable_to',
                  'attributable_to.name',
                  'attributable_to.resource_subtype',
                  'billable_status',
                  'categories',
                  'categories.color',
                  'categories.name',
                  'created_at',
                  'created_by',
                  'created_by.name',
                  'description',
                  'duration_minutes',
                  'entered_on',
                  'task',
                  'task.created_by',
                  'task.name',
                  'task.resource_subtype',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: TimeTrackingEntryBaseSchema.exactOptional() })),
  putTimeTrackingEntriesTimeTrackingEntryGid: oc
    .route({
      method: 'PUT',
      path: '/time_tracking_entries/{time_tracking_entry_gid}',
      tags: ['Time tracking entries'],
      summary: 'Update a time tracking entry',
      description:
        "A specific, existing time tracking entry can be updated by making a `PUT` request on\nthe URL for that time tracking entry. Only the fields provided in the `data` block\nwill be updated; any unspecified fields will remain unchanged.\n\nWhen using this method, it is best to specify only those fields you wish\nto change, or else you may overwrite changes made by another user since\nyou last retrieved the task.\n\nReturns the complete updated time tracking entry record.\n\n#### Access requirements\n\nAccess to this endpoint has two levels:\n\n- **Endpoint access** requires time tracking to be available through the domain's plan\nor add-ons. A request from a domain without time tracking access returns a\n`402 Payment Required` error for every request to this endpoint.\n\n- **Field access** for some request fields requires the Timesheets and Budgets add-on.\nFields with this requirement are noted in the request schema. Including one of these\nfields without the add-on returns a `402 Payment Required` error, even when the rest of\nthe request is valid.\n\nBecause the field-level requirement is separate, the same endpoint may return `200` or\n`402` for the same domain depending on which fields are sent: a request that only uses\nfields available with endpoint access succeeds on any domain that meets the endpoint\nrequirement, while a request that includes a field requiring the add-on also requires\nthe add-on.",
      successDescription: 'Successfully updated the time tracking entry.',
    })
    .input(
      z.object({
        time_tracking_entry_gid: z.string(),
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
              z.array(
                z.enum([
                  'approval_status',
                  'assignee',
                  'assignee.name',
                  'attributable_to',
                  'attributable_to.name',
                  'attributable_to.resource_subtype',
                  'billable_status',
                  'categories',
                  'categories.color',
                  'categories.name',
                  'created_at',
                  'created_by',
                  'created_by.name',
                  'description',
                  'duration_minutes',
                  'entered_on',
                  'task',
                  'task.created_by',
                  'task.name',
                  'task.resource_subtype',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: UpdateTimeTrackingEntryRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: TimeTrackingEntryBaseSchema.exactOptional() })),
  deleteTimeTrackingEntriesTimeTrackingEntryGid: oc
    .route({
      method: 'DELETE',
      path: '/time_tracking_entries/{time_tracking_entry_gid}',
      tags: ['Time tracking entries'],
      summary: 'Delete a time tracking entry',
      description:
        "A specific, existing time tracking entry can be deleted by making a `DELETE` request on\nthe URL for that time tracking entry.\n\nReturns an empty data record.\n\n#### Access requirements\n\nThis endpoint is available only when time tracking is available through the domain's\nplan or add-ons. A request from a domain without time tracking access returns a\n`402 Payment Required` error.",
      successDescription: 'Successfully deleted the specified time tracking entry.',
    })
    .input(
      z.object({
        time_tracking_entry_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  getTimeTrackingEntries: oc
    .route({
      method: 'GET',
      path: '/time_tracking_entries',
      tags: ['Time tracking entries'],
      summary: 'Get multiple time tracking entries',
      description:
        '<b>Required scope: </b><code>time_tracking_entries:read</code>\n\nReturns a list of time tracking entries filtered to a task, attributed project, portfolio or user.',
      successDescription: 'Successfully retrieved the requested time tracking entries.',
    })
    .input(
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        task: z.string().exactOptional(),
        attributable_to: z.string().exactOptional(),
        portfolio: z.string().exactOptional(),
        user: z.string().exactOptional(),
        assignee: z.string().exactOptional(),
        workspace: z.string().exactOptional(),
        entered_on_start_date: z.iso.date().exactOptional(),
        entered_on_end_date: z.iso.date().exactOptional(),
        timesheet_approval_status: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'assignee',
                  'assignee.name',
                  'attributable_to',
                  'attributable_to.name',
                  'attributable_to.resource_subtype',
                  'categories',
                  'categories.color',
                  'categories.name',
                  'created_by',
                  'created_by.name',
                  'duration_minutes',
                  'entered_on',
                  'offset',
                  'path',
                  'uri',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(TimeTrackingEntryCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  getTimesheetApprovalStatusesTimesheetApprovalStatusGid: oc
    .route({
      method: 'GET',
      path: '/timesheet_approval_statuses/{timesheet_approval_status_gid}',
      tags: ['Timesheet approval statuses'],
      summary: 'Get a timesheet approval status',
      description:
        '<b>Required scope: </b><code>timesheet_approval_statuses:read</code>\n\nReturns the complete timesheet approval status record for a single timesheet approval status.',
      successDescription: 'Successfully retrieved the requested timesheet approval status.',
    })
    .input(
      z.object({
        timesheet_approval_status_gid: z.string(),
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
              z.array(
                z.enum([
                  'approval_status',
                  'created_at',
                  'end_date',
                  'start_date',
                  'user',
                  'user.name',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: TimesheetApprovalStatusResponseSchema.exactOptional() })),
  putTimesheetApprovalStatusesTimesheetApprovalStatusGid: oc
    .route({
      method: 'PUT',
      path: '/timesheet_approval_statuses/{timesheet_approval_status_gid}',
      tags: ['Timesheet approval statuses'],
      summary: 'Update a timesheet approval status',
      description:
        '<b>Required scope: </b><code>timesheet_approval_statuses:write</code>\n\nUpdates the approval status of a timesheet approval status. The update supports state transitions such as submitting, recalling submission, approving, and rejecting. Only the fields provided in the `data` block will be updated; any unspecified fields will remain unchanged. Invalid transitions will result in a 400 error.',
      successDescription: 'Successfully updated the requested timesheet approval status.',
    })
    .input(
      z.object({
        timesheet_approval_status_gid: z.string(),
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
              z.array(
                z.enum([
                  'approval_status',
                  'created_at',
                  'end_date',
                  'start_date',
                  'user',
                  'user.name',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: UpdateTimesheetApprovalStatusRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: TimesheetApprovalStatusResponseSchema.exactOptional() })),
  getTimesheetApprovalStatuses: oc
    .route({
      method: 'GET',
      path: '/timesheet_approval_statuses',
      tags: ['Timesheet approval statuses'],
      summary: 'Get multiple timesheet approval statuses',
      description:
        '<b>Required scope: </b><code>timesheet_approval_statuses:read</code>\n\nReturns a list of timesheet approval statuses filtered by workspace and optionally by user, date range, or approval status.',
      successDescription: 'Successfully retrieved the requested timesheet approval statuses.',
    })
    .input(
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        workspace: z.string(),
        user: z.string().exactOptional(),
        from_date: z.iso.date().exactOptional(),
        to_date: z.iso.date().exactOptional(),
        approval_statuses: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'approval_status',
                  'created_at',
                  'end_date',
                  'offset',
                  'path',
                  'start_date',
                  'uri',
                  'user',
                  'user.name',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(TimesheetApprovalStatusCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  postTimesheetApprovalStatuses: oc
    .route({
      method: 'POST',
      path: '/timesheet_approval_statuses',
      tags: ['Timesheet approval statuses'],
      summary: 'Create a timesheet approval status',
      description:
        "<b>Required scope: </b><code>timesheet_approval_statuses:write</code>\n\nCreates a new timesheet approval status for a user's timesheet week. The start_date must be a Monday or Sunday, and end_date must be the last day of that week (Sunday for a Monday start, Saturday for a Sunday start).\nReturns the created timesheet approval status record.",
      successStatus: 201,
      successDescription: 'Successfully created a timesheet approval status.',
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
              z.array(
                z.enum([
                  'approval_status',
                  'created_at',
                  'end_date',
                  'start_date',
                  'user',
                  'user.name',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: CreateTimesheetApprovalStatusRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: TimesheetApprovalStatusResponseSchema.exactOptional() })),
  getWorkspacesWorkspaceGidTypeahead: oc
    .route({
      method: 'GET',
      path: '/workspaces/{workspace_gid}/typeahead',
      tags: ['Typeahead'],
      summary: 'Get objects via typeahead',
      description:
        "<b>Required scope: </b><code>workspaces.typeahead:read</code>\n\nRetrieves objects in the workspace based via an auto-completion/typeahead\nsearch algorithm. This feature is meant to provide results quickly, so do\nnot rely on this API to provide extremely accurate search results. The\nresult set is limited to a single page of results with a maximum size, so\nyou won’t be able to fetch large numbers of results.\n\nThe typeahead search API provides search for objects from a single\nworkspace. This endpoint should be used to query for objects when\ncreating an auto-completion/typeahead search feature. This API is meant\nto provide results quickly and should not be relied upon for accurate or\nexhaustive search results. The results sets are limited in size and\ncannot be paginated.\n\nQueries return a compact representation of each object which is typically\nthe gid and name fields. Interested in a specific set of fields or all of\nthe fields?! Of course you are. Use field selectors to manipulate what\ndata is included in a response.\n\nResources with type `user` are returned in order of most contacted to\nleast contacted. This is determined by task assignments, adding the user\nto projects, and adding the user as a follower to tasks, messages,\netc.\n\nResources with type `project` are returned in order of recency. This is\ndetermined when the user visits the project, is added to the project, and\ncompletes tasks in the project.\n\nResources with type `task` are returned with priority placed on tasks\nthe user is following, but no guarantee on the order of those tasks.\n\nResources with type `project_template` are returned with priority\nplaced on favorited project templates.\n\nLeaving the `query` string empty or omitted will give you results, still\nfollowing the resource ordering above. This could be used to list users or\nprojects that are relevant for the requesting user's api token.\n\nThe `agent` type returns only agents, currently limited to AI Teammates, which are Asana's first-party agents. The `actor` type returns a combined set of users and agents.",
      successDescription: 'Successfully retrieved objects via a typeahead search algorithm.',
    })
    .input(
      z.object({
        workspace_gid: z.string(),
        resource_type: z
          .enum([
            'actor',
            'agent',
            'custom_field',
            'goal',
            'project',
            'project_template',
            'portfolio',
            'tag',
            'task',
            'team',
            'user',
          ])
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
              z.array(z.literal('name')),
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
  getUserTaskListsUserTaskListGid: oc
    .route({
      method: 'GET',
      path: '/user_task_lists/{user_task_list_gid}',
      tags: ['User task lists'],
      summary: 'Get a user task list',
      description:
        '<b>Required scope: </b><code>tasks:read</code>\n\nReturns the full record for a user task list.',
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
              z.array(z.enum(['name', 'owner', 'workspace'])),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: UserTaskListCompactSchema.exactOptional() })),
  getUsersUserGidUserTaskList: oc
    .route({
      method: 'GET',
      path: '/users/{user_gid}/user_task_list',
      tags: ['User task lists'],
      summary: "Get a user's task list",
      description:
        "<b>Required scope: </b><code>tasks:read</code>\n\nReturns the full record for a user's task list.",
      successDescription: "Successfully retrieved the user's task list.",
    })
    .input(
      z.object({
        user_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        workspace: z.string(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['name', 'owner', 'workspace'])),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: UserTaskListCompactSchema.exactOptional() })),
  getUsers: oc
    .route({
      method: 'GET',
      path: '/users',
      tags: ['Users'],
      summary: 'Get multiple users',
      description:
        '<b>Required scope: </b><code>users:read</code>\n\nReturns the user records for all users in all workspaces and organizations accessible to the authenticated user. Accepts an optional workspace ID parameter.\nResults are sorted by user ID.',
      successDescription: 'Successfully retrieved the requested user records.',
    })
    .input(
      z.object({
        workspace: z.string().exactOptional(),
        team: z.string().exactOptional(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'custom_fields',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_lookup_field',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.representation_type',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'email',
                  'name',
                  'offset',
                  'path',
                  'photo',
                  'photo.image_1024x1024',
                  'photo.image_128x128',
                  'photo.image_21x21',
                  'photo.image_27x27',
                  'photo.image_36x36',
                  'photo.image_60x60',
                  'uri',
                  'workspaces',
                  'workspaces.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(UserCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  getUsersUserGid: oc
    .route({
      method: 'GET',
      path: '/users/{user_gid}',
      tags: ['Users'],
      summary: 'Get a user',
      description:
        '<b>Required scope: </b><code>users:read</code>\n\nReturns the full user record for the single user with the provided ID.',
      successDescription: 'Returns the user specified.',
    })
    .input(
      z.object({
        user_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        workspace: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'custom_fields',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_lookup_field',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.representation_type',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'email',
                  'name',
                  'photo',
                  'photo.image_1024x1024',
                  'photo.image_128x128',
                  'photo.image_21x21',
                  'photo.image_27x27',
                  'photo.image_36x36',
                  'photo.image_60x60',
                  'workspaces',
                  'workspaces.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: UserResponseSchema.exactOptional() })),
  putUsersUserGid: oc
    .route({
      method: 'PUT',
      path: '/users/{user_gid}',
      tags: ['Users'],
      summary: 'Update a user',
      description:
        'A specific, existing user can be updated by making a PUT request on the\nURL for that user. Only the fields provided in the `data` block will be\nupdated; any unspecified fields will remain unchanged.\n\nReturns the complete updated user record.',
      successDescription: 'Successfully updated the specified user.',
    })
    .input(
      z.object({
        user_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        workspace: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'custom_fields',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_lookup_field',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.representation_type',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'email',
                  'name',
                  'photo',
                  'photo.image_1024x1024',
                  'photo.image_128x128',
                  'photo.image_21x21',
                  'photo.image_27x27',
                  'photo.image_36x36',
                  'photo.image_60x60',
                  'workspaces',
                  'workspaces.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: UserUpdateRequestSchema.exactOptional(),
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
        "<b>Required scope: </b><code>users:read</code>\n\nReturns all of a user's favorites within a specified workspace and of a given type. The results are ordered exactly as they appear in the user's Asana sidebar in the web application. Note that this endpoint currently only returns favorites for the current user (i.e., the user associated with the authentication token).",
      successDescription: "Returns the specified user's favorites.",
    })
    .input(
      z.object({
        user_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        resource_type: z
          .enum(['portfolio', 'project', 'tag', 'task', 'user', 'project_template'])
          .default('project'),
        workspace: z.string(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['name', 'offset', 'path', 'uri'])),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(AsanaNamedResourceSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  getTeamsTeamGidUsers: oc
    .route({
      method: 'GET',
      path: '/teams/{team_gid}/users',
      tags: ['Users'],
      summary: 'Get users in a team',
      description:
        '<b>Required scope: </b><code>users:read</code>\n\nReturns the compact records for all users that are members of the team.\nResults are sorted alphabetically and limited to 2000. For more results use the `/users` endpoint.',
      successDescription:
        'Returns the user records for all the members of the team, including guests and limited access users.',
    })
    .input(
      z.object({
        team_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'custom_fields',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_lookup_field',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.representation_type',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'email',
                  'name',
                  'photo',
                  'photo.image_1024x1024',
                  'photo.image_128x128',
                  'photo.image_21x21',
                  'photo.image_27x27',
                  'photo.image_36x36',
                  'photo.image_60x60',
                  'workspaces',
                  'workspaces.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(UserCompactSchema).exactOptional() })),
  getWorkspacesWorkspaceGidUsers: oc
    .route({
      method: 'GET',
      path: '/workspaces/{workspace_gid}/users',
      tags: ['Users'],
      summary: 'Get users in a workspace or organization',
      description:
        '<b>Required scope: </b><code>users:read</code>\n\nReturns the compact records for all users in the specified workspace or organization.\nResults are sorted alphabetically and limited to 2000. For more results use the `/users` endpoint.',
      successDescription: 'Return the users in the specified workspace or org.',
    })
    .input(
      z.object({
        workspace_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'custom_fields',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_lookup_field',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.representation_type',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'email',
                  'name',
                  'photo',
                  'photo.image_1024x1024',
                  'photo.image_128x128',
                  'photo.image_21x21',
                  'photo.image_27x27',
                  'photo.image_36x36',
                  'photo.image_60x60',
                  'workspaces',
                  'workspaces.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(UserCompactSchema).exactOptional() })),
  getWorkspacesWorkspaceGidUsersUserGid: oc
    .route({
      method: 'GET',
      path: '/workspaces/{workspace_gid}/users/{user_gid}',
      tags: ['Users'],
      summary: 'Get a user in a workspace or organization',
      description:
        '<b>Required scope: </b><code>users:read</code>\n\nReturns the full user record for the single user with the provided ID in the specified workspace or organization.',
      successDescription: 'Returns the user specified.',
    })
    .input(
      z.object({
        workspace_gid: z.string(),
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
              z.array(
                z.enum([
                  'custom_fields',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_lookup_field',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.representation_type',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'email',
                  'name',
                  'photo',
                  'photo.image_1024x1024',
                  'photo.image_128x128',
                  'photo.image_21x21',
                  'photo.image_27x27',
                  'photo.image_36x36',
                  'photo.image_60x60',
                  'workspaces',
                  'workspaces.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: UserResponseSchema.exactOptional() })),
  putWorkspacesWorkspaceGidUsersUserGid: oc
    .route({
      method: 'PUT',
      path: '/workspaces/{workspace_gid}/users/{user_gid}',
      tags: ['Users'],
      summary: 'Update a user in a workspace or organization',
      description:
        'An existing user can be updated by making a PUT request on the URL for that user in the specified workspace or organization. Only the fields provided in the `data` block will be updated; any unspecified fields will remain unchanged.',
      successDescription: 'Successfully updated the specified user.',
    })
    .input(
      z.object({
        workspace_gid: z.string(),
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
              z.array(
                z.enum([
                  'custom_fields',
                  'custom_fields.date_value',
                  'custom_fields.date_value.date',
                  'custom_fields.date_value.date_time',
                  'custom_fields.display_value',
                  'custom_fields.enabled',
                  'custom_fields.enum_options',
                  'custom_fields.enum_options.color',
                  'custom_fields.enum_options.enabled',
                  'custom_fields.enum_options.name',
                  'custom_fields.enum_value',
                  'custom_fields.enum_value.color',
                  'custom_fields.enum_value.enabled',
                  'custom_fields.enum_value.name',
                  'custom_fields.id_prefix',
                  'custom_fields.input_restrictions',
                  'custom_fields.is_formula_field',
                  'custom_fields.is_lookup_field',
                  'custom_fields.multi_enum_values',
                  'custom_fields.multi_enum_values.color',
                  'custom_fields.multi_enum_values.enabled',
                  'custom_fields.multi_enum_values.name',
                  'custom_fields.name',
                  'custom_fields.number_value',
                  'custom_fields.representation_type',
                  'custom_fields.text_value',
                  'custom_fields.type',
                  'email',
                  'name',
                  'photo',
                  'photo.image_1024x1024',
                  'photo.image_128x128',
                  'photo.image_21x21',
                  'photo.image_27x27',
                  'photo.image_36x36',
                  'photo.image_60x60',
                  'workspaces',
                  'workspaces.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: UserUpdateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: UserResponseSchema.exactOptional() })),
  getWebhooks: oc
    .route({
      method: 'GET',
      path: '/webhooks',
      tags: ['Webhooks'],
      summary: 'Get multiple webhooks',
      description:
        '<b>Required scope: </b><code>webhooks:read</code>\n\nGet the compact representation of all webhooks your app has registered for the authenticated user in the given workspace.',
      successDescription: 'Successfully retrieved the requested webhooks.',
    })
    .input(
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        workspace: z.string(),
        resource: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'active',
                  'created_at',
                  'delivery_retry_count',
                  'failure_deletion_timestamp',
                  'filters',
                  'filters.action',
                  'filters.fields',
                  'filters.resource_subtype',
                  'last_failure_at',
                  'last_failure_content',
                  'last_success_at',
                  'next_attempt_after',
                  'offset',
                  'path',
                  'resource',
                  'resource.name',
                  'target',
                  'uri',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(WebhookResponseSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  postWebhooks: oc
    .route({
      method: 'POST',
      path: '/webhooks',
      tags: ['Webhooks'],
      summary: 'Establish a webhook',
      description:
        '<b>Required scope: </b><code>webhooks:write</code>\n\nEstablishing a webhook is a two-part process. First, a simple HTTP POST\nrequest initiates the creation similar to creating any other resource.\n\nNext, in the middle of this request comes the confirmation handshake.\nWhen a webhook is created, we will send a test POST to the target with an\n`X-Hook-Secret` header. The target must respond with a `200 OK` or `204\nNo Content` and a matching `X-Hook-Secret` header to confirm that this\nwebhook subscription is indeed expected. We strongly recommend storing\nthis secret to be used to verify future webhook event signatures.\n\nThe POST request to create the webhook will then return with the status\nof the request. If you do not acknowledge the webhook’s confirmation\nhandshake it will fail to setup, and you will receive an error in\nresponse to your attempt to create it. This means you need to be able to\nreceive and complete the webhook *while* the POST request is in-flight\n(in other words, have a server that can handle requests asynchronously).\n\nInvalid hostnames like localhost will receive a 403 Forbidden status code.\n\n```\n# Request\ncurl -H "Authorization: Bearer <personal_access_token>" \\\n-X POST https://app.asana.com/api/1.0/webhooks \\\n-d "resource=8675309" \\\n-d "target=https://example.com/receive-webhook/7654"\n```\n\n```\n# Handshake sent to https://example.com/\nPOST /receive-webhook/7654\nX-Hook-Secret: b537207f20cbfa02357cf448134da559e8bd39d61597dcd5631b8012eae53e81\n```\n\n```\n# Handshake response sent by example.com\nHTTP/1.1 200\nX-Hook-Secret: b537207f20cbfa02357cf448134da559e8bd39d61597dcd5631b8012eae53e81\n```\n\n```\n# Response\nHTTP/1.1 201\n{\n  "data": {\n    "gid": "43214",\n    "resource": {\n      "gid": "8675309",\n      "name": "Bugs"\n    },\n    "target": "https://example.com/receive-webhook/7654",\n    "active": false,\n    "last_success_at": null,\n    "last_failure_at": null,\n    "last_failure_content": null\n  },\n  "X-Hook-Secret": "b537207f20cbfa02357cf448134da559e8bd39d61597dcd5631b8012eae53e81"\n}\n```',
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
              z.array(
                z.enum([
                  'active',
                  'created_at',
                  'delivery_retry_count',
                  'failure_deletion_timestamp',
                  'filters',
                  'filters.action',
                  'filters.fields',
                  'filters.resource_subtype',
                  'last_failure_at',
                  'last_failure_content',
                  'last_success_at',
                  'next_attempt_after',
                  'resource',
                  'resource.name',
                  'target',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: WebhookRequestSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        data: WebhookResponseSchema.exactOptional(),
        'X-Hook-Secret': z
          .string()
          .meta({
            description: 'The secret to be used to verify future webhook event signatures.',
            examples: ['b537207f20cbfa02357cf448134da559e8bd39d61597dcd5631b8012eae53e81'],
          })
          .exactOptional(),
      }),
    ),
  getWebhooksWebhookGid: oc
    .route({
      method: 'GET',
      path: '/webhooks/{webhook_gid}',
      tags: ['Webhooks'],
      summary: 'Get a webhook',
      description:
        '<b>Required scope: </b><code>webhooks:read</code>\n\nReturns the full record for the given webhook.',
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
              z.array(
                z.enum([
                  'active',
                  'created_at',
                  'delivery_retry_count',
                  'failure_deletion_timestamp',
                  'filters',
                  'filters.action',
                  'filters.fields',
                  'filters.resource_subtype',
                  'last_failure_at',
                  'last_failure_content',
                  'last_success_at',
                  'next_attempt_after',
                  'resource',
                  'resource.name',
                  'target',
                ]),
              ),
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
        "<b>Required scope: </b><code>webhooks:write</code>\n\nAn existing webhook's filters can be updated by making a PUT request on the URL for that webhook. Note that the webhook's previous `filters` array will be completely overwritten by the `filters` sent in the PUT request.",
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
              z.array(
                z.enum([
                  'active',
                  'created_at',
                  'delivery_retry_count',
                  'failure_deletion_timestamp',
                  'filters',
                  'filters.action',
                  'filters.fields',
                  'filters.resource_subtype',
                  'last_failure_at',
                  'last_failure_content',
                  'last_success_at',
                  'next_attempt_after',
                  'resource',
                  'resource.name',
                  'target',
                ]),
              ),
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
        '<b>Required scope: </b><code>webhooks:delete</code>\n\nThis method *permanently* removes a webhook. Note that it may be possible to receive a request that was already in flight after deleting the webhook, but no further requests will be issued.',
      successDescription: 'Successfully retrieved the requested webhook.',
    })
    .input(
      z.object({
        webhook_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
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
              z.array(
                z.enum([
                  'created_at',
                  'is_active',
                  'is_admin',
                  'is_guest',
                  'is_view_only',
                  'user',
                  'user.name',
                  'user_task_list',
                  'user_task_list.name',
                  'user_task_list.owner',
                  'user_task_list.workspace',
                  'vacation_dates',
                  'vacation_dates.end_on',
                  'vacation_dates.start_on',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: WorkspaceMembershipResponseSchema.exactOptional() })),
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
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'created_at',
                  'is_active',
                  'is_admin',
                  'is_guest',
                  'is_view_only',
                  'offset',
                  'path',
                  'uri',
                  'user',
                  'user.name',
                  'user_task_list',
                  'user_task_list.name',
                  'user_task_list.owner',
                  'user_task_list.workspace',
                  'vacation_dates',
                  'vacation_dates.end_on',
                  'vacation_dates.start_on',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(WorkspaceMembershipCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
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
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'created_at',
                  'is_active',
                  'is_admin',
                  'is_guest',
                  'is_view_only',
                  'offset',
                  'path',
                  'uri',
                  'user',
                  'user.name',
                  'user_task_list',
                  'user_task_list.name',
                  'user_task_list.owner',
                  'user_task_list.workspace',
                  'vacation_dates',
                  'vacation_dates.end_on',
                  'vacation_dates.start_on',
                  'workspace',
                  'workspace.name',
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(WorkspaceMembershipCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  getWorkspaces: oc
    .route({
      method: 'GET',
      path: '/workspaces',
      tags: ['Workspaces'],
      summary: 'Get multiple workspaces',
      description:
        '<b>Required scope: </b><code>workspaces:read</code>\n\nReturns the compact records for all workspaces visible to the authorized user.',
      successDescription: 'Return all workspaces visible to the authorized user.',
    })
    .input(
      z.object({
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum(['email_domains', 'is_organization', 'name', 'offset', 'path', 'uri']),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(WorkspaceCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    ),
  getWorkspacesWorkspaceGid: oc
    .route({
      method: 'GET',
      path: '/workspaces/{workspace_gid}',
      tags: ['Workspaces'],
      summary: 'Get a workspace',
      description:
        '<b>Required scope: </b><code>workspaces:read</code>\n\nReturns the full workspace record for a single workspace.',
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
              z.array(z.enum(['email_domains', 'is_organization', 'name'])),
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
              z.array(z.enum(['email_domains', 'is_organization', 'name'])),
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
              z.array(
                z.enum([
                  'email',
                  'name',
                  'photo',
                  'photo.image_1024x1024',
                  'photo.image_128x128',
                  'photo.image_21x21',
                  'photo.image_27x27',
                  'photo.image_36x36',
                  'photo.image_60x60',
                ]),
              ),
            ),
          )
          .exactOptional(),
        data: WorkspaceAddUserRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: UserBaseResponseSchema.exactOptional() })),
  postWorkspacesWorkspaceGidRemoveUser: oc
    .route({
      method: 'POST',
      path: '/workspaces/{workspace_gid}/removeUser',
      tags: ['Workspaces'],
      summary: 'Remove a user from a workspace or organization',
      description:
        'Remove a user from a workspace or organization.\n\nThe user making this call must be an admin in the workspace. The user can\nbe referenced by their globally unique user ID or their email address.\n\nWhen invoked using a **Service Account Token (SAT)**, this endpoint follows the same behavior as the\n[SCIM API Delete endpoint](/docs/scim).\nTo learn more about how Asana handles user deprovisioning, refer to our\n[Help Center article on deprovisioning users](https://help.asana.com/s/article/user-deprovisioning).\n\nWhen invoked using a **Personal Access Token (PAT)**, the endpoint behaves similarly, except that\nownership of the user’s resources is transferred to the **PAT owner** instead of the admin\n[specified in the Admin Console](https://help.asana.com/s/article/user-deprovisioning#gl-deprovisioning).\n\n**Note:** If you wish to retain access to a user’s private resources\n(i.e., those visible only to that user), you have to make them public manually\n(or ask the user to do so) before removal.\n\nReturns an empty data record.',
      successDescription: 'The user was removed successfully to the workspace or organization.',
    })
    .input(
      z.object({
        workspace_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        data: WorkspaceRemoveUserRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() })),
  getWorkspacesWorkspaceGidEvents: oc
    .route({
      method: 'GET',
      path: '/workspaces/{workspace_gid}/events',
      tags: ['Workspaces'],
      summary: 'Get workspace events',
      description:
        'Returns the full record for all events that have occurred since the sync token was created.\nThe response is a list of events and the schema of each event is as described [here](/reference/events).\nAsana limits a single sync token to 1000 events. If more than 1000 events exist for a given domain, `has_more: true` will be returned in the response, indicating that there are more events to pull.',
      successDescription: 'Successfully retrieved events.',
    })
    .input(
      z.object({
        workspace_gid: z.string(),
        opt_pretty: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
          .exactOptional(),
        sync: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(EventResponseSchema).exactOptional(),
          sync: z
            .string()
            .meta({
              description: 'A sync token to be used with the next call to the /events endpoint.',
              examples: ['de4774f6915eae04714ca93bb2f5ee81'],
            })
            .exactOptional(),
          has_more: z
            .boolean()
            .meta({
              description: 'Indicates whether there are more events to pull.',
              examples: [true],
            })
            .exactOptional(),
        })
        .meta({
          description:
            'The full record for all events that have occurred since the sync token was created.',
        }),
    ),
}
