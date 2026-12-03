import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  ActivityLogEventTypeListSchema,
  ActivityLogListSchema,
  AdminListSchema,
  AdminSchema,
  AdminWithAppSchema,
  AiCallResponseSchema,
  ArticleListSchema,
  ArticleSchema,
  ArticleSearchResponseSchema,
  ArticleTranslatedContentSchema,
  ArticleVersionListSchema,
  ArticleVersionSchema,
  AudienceListSchema,
  AudienceSchema,
  AwayStatusReasonListSchema,
  BannerDismissSchema,
  BannerListSchema,
  BrandListSchema,
  BrandSchema,
  BulkCreateContactsRequestSchema,
  BulkDeleteContactsRequestSchema,
  BulkUpdateContactsRequestSchema,
  CallListSchema,
  CallSchema,
  CallTranscriptTurnSchema,
  CollectionListSchema,
  CollectionSchema,
  CompanyAttachedContactsSchema,
  CompanyAttachedSegmentsSchema,
  CompanyListSchema,
  CompanySchema,
  CompanyScrollSchema,
  CompanySearchRequestSchema,
  CompanySearchResponseSchema,
  CompanyUserListSchema,
  ContactActivityListSchema,
  ContactArchivedSchema,
  ContactAttachedCompaniesSchema,
  ContactBlockedSchema,
  ContactDeletedSchema,
  ContactListSchema,
  ContactSchema,
  ContactSegmentsSchema,
  ContactUnarchivedSchema,
  ContactsBulkJobSchema,
  ContentBulkActionRequestSchema,
  ContentBulkActionResponseSchema,
  ContentImportSourceSchema,
  ContentImportSourcesListSchema,
  ContentSearchResponseSchema,
  ContentSnippetCreateRequestSchema,
  ContentSnippetListSchema,
  ContentSnippetSchema,
  ConversationAttributeListSchema,
  ConversationAttributeSchema,
  ConversationDeletedSchema,
  ConversationListSchema,
  ConversationParticipantsResponseSchema,
  ConversationSchema,
  ConversationStreamTokenSchema,
  ConvertVisitorRequestSchema,
  CreateArticleRequestSchema,
  CreateAudienceRequestSchema,
  CreateCollectionRequestSchema,
  CreateContactRequestSchema,
  CreateContentImportSourceRequestSchema,
  CreateConversationAttributeRequestSchema,
  CreateConversationRequestSchema,
  CreateConversationStreamTokenRequestSchema,
  CreateDataAttributeRequestSchema,
  CreateDataConnectorRequestSchema,
  CreateDataEventRequestSchema,
  CreateDataEventSummariesRequestSchema,
  CreateDataExportsRequestSchema,
  CreateExternalPageRequestSchema,
  CreateInternalArticleRequestSchema,
  CreateMessageRequestSchema,
  CreateOfficeHoursScheduleRequestSchema,
  CreateOrUpdateCompanyRequestSchema,
  CreateOrUpdateTagRequestSchema,
  CreatePhoneSwitchRequestSchema,
  CreateTicketRequestSchema,
  CreateTicketTypeRequestSchema,
  CustomAttributesRequestSchema,
  CustomObjectInstanceDeletedSchema,
  CustomObjectInstanceNotFoundSchema,
  CustomObjectInstanceSchema,
  CustomObjectInstancesPaginatedListSchema,
  CustomerRequestSchema,
  DataAttributeListSchema,
  DataAttributeSchema,
  DataConnectorDetailSchema,
  DataConnectorExecutionResultListSchema,
  DataConnectorExecutionResultSchema,
  DataConnectorListSchema,
  DataConnectorVersionListSchema,
  DataConnectorVersionSchema,
  DataEventListSchema,
  DataEventSummarySchema,
  DataExportSchema,
  DeletedArticleObjectSchema,
  DeletedCollectionObjectSchema,
  DeletedCompanyObjectSchema,
  DeletedContactListSchema,
  DeletedConversationListSchema,
  DeletedDataConnectorObjectSchema,
  DeletedFolderObjectSchema,
  DeletedHelpCenterRedirectObjectSchema,
  DeletedInternalArticleObjectSchema,
  DeletedNoteObjectSchema,
  DeletedObjectSchema,
  DynamicContentCreateRequestSchema,
  DynamicContentListSchema,
  DynamicContentSchema,
  DynamicContentVariationRequestSchema,
  EmailListSchema,
  EmailSettingSchema,
  ExternalPageSchema,
  ExternalPagesListSchema,
  FinAgentAttachmentSchema,
  FinAgentAttributeErrorsSchema,
  FinAgentConversationMetadataSchema,
  FinAgentMessageSchema,
  FinAgentUserSchema,
  FolderSchema,
  GroupTranslatedContentSchema,
  HandlingEventListSchema,
  HelpCenterListSchema,
  HelpCenterRedirectListSchema,
  HelpCenterRedirectSchema,
  HelpCenterSchema,
  HitlEventListSchema,
  InternalArticleListSchema,
  InternalArticleSchema,
  InternalArticleSearchResponseSchema,
  IpAllowlistSchema,
  JobsSchema,
  MacroListSchema,
  MacroSchema,
  MergeHistoryListSchema,
  MergePreviewRequestSchema,
  MergePreviewResponseSchema,
  MessageSchema,
  MultipleFilterSearchRequestSchema,
  NewsItemRequestSchema,
  NewsItemSchema,
  NewsfeedAssignmentSchema,
  NewsfeedSchema,
  NoteListSchema,
  NoteSchema,
  OfficeHoursExceptionListSchema,
  OfficeHoursExceptionSchema,
  OfficeHoursScheduleListSchema,
  OfficeHoursScheduleSchema,
  OfficeHoursTimeIntervalSchema,
  PagesLinkSchema,
  PaginatedResponseSchema,
  PhoneSwitchSchema,
  PredicateSchema,
  RatedConversationSchema,
  RedactConversationRequestSchema,
  RegisterFinVoiceCallRequestSchema,
  SearchRequestSchema,
  SegmentListSchema,
  SegmentSchema,
  SideConversationListSchema,
  SingleFilterSearchRequestSchema,
  StartingAfterPagingSchema,
  SubscriptionTypeListSchema,
  SubscriptionTypeSchema,
  TagBasicSchema,
  TagCompanyRequestSchema,
  TagCreateResponseSchema,
  TagListSchema,
  TagMultipleUsersRequestSchema,
  TagSchema,
  TeamListSchema,
  TeamMetricListSchema,
  TeamSchema,
  TicketDeletedSchema,
  TicketListSchema,
  TicketReplySchema,
  TicketRequestCustomAttributesSchema,
  TicketSchema,
  TicketStateListSchema,
  TicketTypeAttributeSchema,
  TicketTypeListSchema,
  TicketTypeSchema,
  UntagCompanyRequestSchema,
  UpdateVisitorRequestSchema,
  VisitorSchema,
  WhatsappMessageStatusListSchema,
  WhatsappMessageStatusSchema,
  WorkflowExportSchema,
} from './components'

export const contract = {
  getMe: oc
    .route({
      method: 'GET',
      path: '/me',
      tags: ['Admins'],
      summary: 'Identify an admin',
      description:
        'You can view the currently authorised admin along with the embedded app object (a "workspace" in legacy terminology).\n\n> 🚧 Single Sign On\n>\n> If you are building a custom "Log in with Intercom" flow for your site, and you call the `/me` endpoint to identify the logged-in user, you should not accept any sign-ins from users with unverified email addresses as it poses a potential impersonation security risk.\n\nRequires the `read_single_admin` or `read_admins` OAuth scope.\n',
      successDescription: 'Successful response',
    })
    .output(AdminWithAppSchema),
  getMacrosId: oc
    .route({
      method: 'GET',
      path: '/macros/{id}',
      tags: ['Macros'],
      summary: 'Retrieve a macro',
      description:
        'You can fetch a single macro (saved reply) by its ID. The macro will only be returned if it is visible to the authenticated user based on its visibility settings.\n\n**Visibility Rules**\n\nA macro is returned based on its `visible_to` setting:\n- `everyone`: Always visible to all team members\n- `specific_teams`: Only visible if the authenticated user belongs to one of the teams specified in `visible_to_team_ids`\n\nIf a macro exists but is not visible to the authenticated user, a 404 error is returned.\n\n**Placeholder Transformation**\n\nThe API transforms Intercom placeholders to a more standard XML-like format in the `body` field:\n- From: `{{user.name | fallback: \'there\'}}`\n- To: `<attribute key="user.name" default="there"/>`\n\nDefault values in placeholders are HTML-escaped for security.\n',
      successDescription: 'Macro found',
    })
    .input(v.object({ id: v.string() }))
    .output(MacroSchema),
  getMacros: oc
    .route({
      method: 'GET',
      path: '/macros',
      tags: ['Macros'],
      summary: 'List all macros',
      description:
        'You can fetch a list of all macros (saved replies) in your workspace for use in automating responses.\n\nThe macros are returned in descending order by updated_at.\n\n**Pagination**\n\nThis endpoint uses cursor-based pagination via the `starting_after` parameter. The cursor is a Base64-encoded JSON array containing `[updated_at, id]` of the last item from the previous page.\n\n**Placeholder Transformation**\n\nThe API transforms Intercom placeholders to a more standard XML-like format:\n- From: `{{user.name | fallback: \'there\'}}`\n- To: `<attribute key="user.name" default="there"/>`\n',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        per_page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 150 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(150),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        starting_after: v.optional(v.string()),
        updated_since: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(MacroListSchema),
  putAdminsAdminIdAway: oc
    .route({
      method: 'PUT',
      path: '/admins/{admin_id}/away',
      tags: ['Admins'],
      summary: 'Set an admin to away',
      description:
        'You can set an Admin as away for the Inbox.\n\nWhen `away_mode_reassign` is `true`, the request can return a `403` if the teammate does not have Inbox access.\n\nRequires the `update_admins` OAuth scope.\n',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        admin_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        away_mode_enabled: v.pipe(
          v.boolean(),
          v.description(
            'Set to `true` to change the status of the admin to away, or `false` to set them back to active.',
          ),
          v.metadata({ examples: [true] }),
        ),
        away_mode_reassign: v.pipe(
          v.boolean(),
          v.description(
            'Set to "true" to assign any new conversation replies to your default inbox.',
          ),
          v.metadata({ examples: [false] }),
        ),
        away_status_reason_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "The unique identifier of the away status reason. Only allowed when `away_mode_enabled` is `true`, and the reason can't be archived, unless it is already the admin's current reason. Required if your workspace makes away status reasons mandatory.",
            ),
            v.metadata({ examples: [12345] }),
          ),
        ),
      }),
    )
    .output(AdminSchema),
  getAdminsActivityLogs: oc
    .route({
      method: 'GET',
      path: '/admins/activity_logs',
      tags: ['Admins'],
      summary: 'List all activity logs',
      description:
        'You can get a log of activities by all admins in an app.\n\nRequires the `read_admins` OAuth scope.\n',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        created_at_after: v.optional(v.string()),
        created_at_before: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(250),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    )
    .output(ActivityLogListSchema),
  postAdminsActivityLogsSearch: oc
    .route({
      method: 'POST',
      path: '/admins/activity_logs/search',
      tags: ['Admins'],
      summary: 'Search activity logs',
      description:
        'Search and filter admin activity logs using a POST request with event type filter in the request body. You can find more details about the available event types in the List all activity log event types endpoint.\n\nResults are paginated by page number. Use `page` and `per_page` in the request body to choose a page. The `next` link in the response is a URL that keeps the query string of the request URL and sets `page` and `per_page` for the next page. It does not include the filters from your request body. To fetch the next page, send a POST request with the same request body to that URL. Query parameters in the `next` URL take precedence over `page` and `per_page` in the body.\n\nRequires the `read_admins` OAuth scope.\n',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        created_at_after: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The start date that you request data for. It must be formatted as a UNIX timestamp. If you leave it out, it defaults to 30 days before the request.',
            ),
            v.metadata({ examples: [1677253093] }),
          ),
        ),
        created_at_before: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The end date that you request data for. It must be formatted as a UNIX timestamp. If you leave it out, it defaults to the time of the request.',
            ),
            v.metadata({ examples: [1677861493] }),
          ),
        ),
        event_types: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'An optional list of event types to filter activity logs by. Use the list all activity log event types endpoint to retrieve available values.',
            ),
            v.metadata({ examples: [['app_name_change', 'message_state_change']] }),
          ),
        ),
        page: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 1),
          v.description('The page number of results to return.'),
          v.metadata({ examples: [1] }),
        ),
        per_page: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 20),
          v.description('The number of results per page. Must be between 1 and 250.'),
          v.metadata({ examples: [20] }),
        ),
      }),
    )
    .output(ActivityLogListSchema),
  getAdminsActivityLogEventTypes: oc
    .route({
      method: 'GET',
      path: '/admins/activity_log_event_types',
      tags: ['Admins'],
      summary: 'List all activity log event types',
      description:
        'You can get a list of all activity log event types. This is useful for discovering valid values to use with the `event_types` filter on the Search activity logs endpoint.\n\nRequires the `read_admins` OAuth scope.\n',
      successDescription: 'Successful response',
    })
    .output(ActivityLogEventTypeListSchema),
  getAdmins: oc
    .route({
      method: 'GET',
      path: '/admins',
      tags: ['Admins'],
      summary: 'List all admins',
      description:
        'You can fetch a list of admins for a given workspace.\n\nRequires the `read_admins` OAuth scope.\n',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        display_avatar: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(AdminListSchema),
  getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsId: oc
    .route({
      method: 'GET',
      path: '/office_hours_schedules/{office_hours_schedule_id}/office_hours_exceptions/{id}',
      tags: ['Office Hours'],
      summary: 'Retrieve an office hours exception',
      description: 'You can fetch the details of a single office hours exception.',
      successDescription: 'Office hours exception found',
    })
    .input(v.object({ office_hours_schedule_id: v.string(), id: v.string() }))
    .output(OfficeHoursExceptionSchema),
  putOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsId: oc
    .route({
      method: 'PUT',
      path: '/office_hours_schedules/{office_hours_schedule_id}/office_hours_exceptions/{id}',
      tags: ['Office Hours'],
      summary: 'Update an office hours exception',
      description: 'You can update an existing office hours exception.',
      successDescription: 'Office hours exception updated',
    })
    .input(
      v.object({
        office_hours_schedule_id: v.string(),
        id: v.string(),
        exception_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(
              'The date the exception applies to, in `YYYY-MM-DD` format. A schedule can have only one exception for each date.',
            ),
            v.metadata({ examples: ['2026-12-25'] }),
          ),
        ),
        exception_type: v.optional(
          v.pipe(
            v.picklist(['closed', 'custom_hours']),
            v.description('The type of exception.'),
            v.metadata({ examples: ['custom_hours'] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('An optional name for the exception.'),
            v.metadata({ examples: ['Christmas Day (reduced hours)'] }),
          ),
        ),
        time_intervals: v.optional(
          v.pipe(
            v.nullable(v.array(OfficeHoursTimeIntervalSchema)),
            v.description(
              "The open intervals for the exception date. Required for `custom_hours`; omit for `closed`, which returns a 422 error if intervals are sent. `start_minute` and `end_minute` must be on a 15-minute boundary. Don't send `day_of_week`; it is read-only and a request that includes it is rejected with a 400 error.",
            ),
          ),
        ),
        recurring_annually: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the exception repeats every year on the same date.'),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(OfficeHoursExceptionSchema),
  deleteOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptionsId: oc
    .route({
      method: 'DELETE',
      path: '/office_hours_schedules/{office_hours_schedule_id}/office_hours_exceptions/{id}',
      tags: ['Office Hours'],
      summary: 'Delete an office hours exception',
      description: 'You can delete a single office hours exception.',
      successDescription: 'Office hours exception deleted',
    })
    .input(v.object({ office_hours_schedule_id: v.string(), id: v.string() }))
    .output(
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.metadata({ examples: ['456'] })),
          object: v.pipe(v.string(), v.metadata({ examples: ['office_hours_exception'] })),
          deleted: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        }),
      ),
    ),
  getOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptions: oc
    .route({
      method: 'GET',
      path: '/office_hours_schedules/{office_hours_schedule_id}/office_hours_exceptions',
      tags: ['Office Hours'],
      summary: 'List all office hours exceptions',
      description:
        'You can fetch a list of all exceptions for an office hours schedule, ordered by date with the earliest first.\n',
      successDescription: 'Successful response',
    })
    .input(v.object({ office_hours_schedule_id: v.string() }))
    .output(OfficeHoursExceptionListSchema),
  postOfficeHoursSchedulesOfficeHoursScheduleIdOfficeHoursExceptions: oc
    .route({
      method: 'POST',
      path: '/office_hours_schedules/{office_hours_schedule_id}/office_hours_exceptions',
      tags: ['Office Hours'],
      summary: 'Create an office hours exception',
      description:
        'You can create an exception for an office hours schedule. Use `closed` to mark the day closed (omit `time_intervals`) or `custom_hours` to supply replacement intervals.',
      successStatus: 201,
      successDescription: 'Office hours exception created',
    })
    .input(
      v.object({
        office_hours_schedule_id: v.string(),
        exception_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(
            'The date the exception applies to, in `YYYY-MM-DD` format. A schedule can have only one exception for each date; a second one returns a 422 error.',
          ),
          v.metadata({ examples: ['2026-12-25'] }),
        ),
        exception_type: v.pipe(
          v.picklist(['closed', 'custom_hours']),
          v.description('The type of exception.'),
          v.metadata({ examples: ['closed'] }),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('An optional name for the exception.'),
            v.metadata({ examples: ['Christmas Day'] }),
          ),
        ),
        time_intervals: v.optional(
          v.pipe(
            v.nullable(v.array(OfficeHoursTimeIntervalSchema)),
            v.description(
              "The open intervals for the exception date. Required for `custom_hours`; omit for `closed`, which returns a 422 error if intervals are sent. `start_minute` and `end_minute` must be on a 15-minute boundary. Don't send `day_of_week`; it is read-only and a request that includes it is rejected with a 400 error.",
            ),
          ),
        ),
        recurring_annually: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the exception repeats every year on the same date.'),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(OfficeHoursExceptionSchema),
  getOfficeHoursSchedulesId: oc
    .route({
      method: 'GET',
      path: '/office_hours_schedules/{id}',
      tags: ['Office Hours'],
      summary: 'Retrieve an office hours schedule',
      description: 'You can fetch the details of a single office hours schedule.',
      successDescription: 'Office hours schedule found',
    })
    .input(v.object({ id: v.string() }))
    .output(OfficeHoursScheduleSchema),
  putOfficeHoursSchedulesId: oc
    .route({
      method: 'PUT',
      path: '/office_hours_schedules/{id}',
      tags: ['Office Hours'],
      summary: 'Update an office hours schedule',
      description: 'You can update an existing office hours schedule.',
      successDescription: 'Office hours schedule updated',
    })
    .input(
      v.object({
        id: v.string(),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The name of the office hours schedule. It must be unique among the workspace's schedules; a duplicate name returns a 422 error.",
            ),
            v.metadata({ examples: ['Extended Support Hours'] }),
          ),
        ),
        time_zone_name: v.optional(
          v.pipe(
            v.string(),
            v.description("The IANA time zone the schedule's hours are evaluated in."),
            v.metadata({ examples: ['America/New_York'] }),
          ),
        ),
        time_intervals: v.optional(
          v.pipe(
            v.array(OfficeHoursTimeIntervalSchema),
            v.description(
              "The open intervals for the schedule. `start_minute` and `end_minute` must be on a 15-minute boundary, except for the whole-week interval `0` to `10079`. Don't send `day_of_week`; it is read-only and a request that includes it is rejected with a 400 error. When provided, the intervals replace all of the schedule's existing intervals.",
            ),
          ),
        ),
      }),
    )
    .output(OfficeHoursScheduleSchema),
  deleteOfficeHoursSchedulesId: oc
    .route({
      method: 'DELETE',
      path: '/office_hours_schedules/{id}',
      tags: ['Office Hours'],
      summary: 'Delete an office hours schedule',
      description:
        "You can delete a single office hours schedule. The workspace's default schedule can't be deleted.\n",
      successDescription: 'Office hours schedule deleted',
    })
    .input(v.object({ id: v.string() }))
    .output(
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.metadata({ examples: ['123'] })),
          object: v.pipe(v.string(), v.metadata({ examples: ['office_hours_schedule'] })),
          deleted: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        }),
      ),
    ),
  getOfficeHoursSchedules: oc
    .route({
      method: 'GET',
      path: '/office_hours_schedules',
      tags: ['Office Hours'],
      summary: 'List all office hours schedules',
      description: 'You can fetch a list of all office hours schedules for the workspace.',
      successDescription: 'Successful response',
    })
    .output(OfficeHoursScheduleListSchema),
  postOfficeHoursSchedules: oc
    .route({
      method: 'POST',
      path: '/office_hours_schedules',
      tags: ['Office Hours'],
      summary: 'Create an office hours schedule',
      description: 'You can create a new office hours schedule for the workspace.',
      successStatus: 201,
      successDescription: 'Office hours schedule created',
    })
    .input(CreateOfficeHoursScheduleRequestSchema)
    .output(OfficeHoursScheduleSchema),
  getAdminsAdminId: oc
    .route({
      method: 'GET',
      path: '/admins/{admin_id}',
      tags: ['Admins'],
      summary: 'Retrieve an admin',
      description:
        'You can retrieve the details of a single admin.\n\nRequires the `read_single_admin` or `read_admins` OAuth scope.\n',
      successDescription: 'Admin found',
    })
    .input(
      v.object({
        admin_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(AdminSchema),
  deleteAdminsRemove: oc
    .route({
      method: 'DELETE',
      path: '/admins/remove',
      tags: ['Admins'],
      summary: 'Remove an admin',
      description:
        "You can remove a single admin (teammate) from your workspace.\nRequires the `remove_admins` OAuth scope.\n\nThis removes the admin's access to the workspace. In most cases their\nwork is reassigned to the IDs given in the `reassign_*` parameters. In\nworkspaces with more than one seat type, no reassignment happens if the\nadmin has no seat, a Collaborator seat or a Lite seat.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        admin_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        reassign_messages_admin_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        reassign_owner_admin_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        reassign_articles_author_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        reassign_conversations_admin_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        reassign_replies_teams: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  team_id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    v.metadata({ examples: [789] }),
                  ),
                  assignee_id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    v.metadata({ examples: [456] }),
                  ),
                }),
              ),
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.description('The unique identifier of the removed admin.'),
            v.metadata({ examples: ['123'] }),
          ),
          object: v.pipe(v.literal('admin'), v.metadata({ examples: ['admin'] })),
          removed: v.pipe(
            v.literal('true'),
            v.description('Whether the admin was removed. Returned as the string `"true"`.'),
            v.metadata({ examples: ['true'] }),
          ),
        }),
      ),
    ),
  getAiContentImportSources: oc
    .route({
      method: 'GET',
      path: '/ai/content_import_sources',
      tags: ['AI Content'],
      summary: 'List content import sources',
      description:
        'You can retrieve a list of all content import sources for a workspace.\n\n`total_count` and `pages.total_pages` are worked out from every content import source in the workspace, including deleted ones that the list leaves out, so both can be higher than the number of sources you get back across all pages. The last pages can be short or empty.\n\nOAuth tokens must have the `read_write_ai_content` scope.\n',
      successDescription: 'successful',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 150 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(150),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
      }),
    )
    .output(ContentImportSourcesListSchema),
  postAiContentImportSources: oc
    .route({
      method: 'POST',
      path: '/ai/content_import_sources',
      tags: ['AI Content'],
      summary: 'Create a content import source',
      description:
        'You can create a new content import source by sending a POST request to this endpoint.\n\nOAuth tokens must have the `read_write_ai_content` scope.\n',
      successDescription: 'successful',
    })
    .input(CreateContentImportSourceRequestSchema)
    .output(ContentImportSourceSchema),
  getAiContentImportSourcesSourceId: oc
    .route({
      method: 'GET',
      path: '/ai/content_import_sources/{source_id}',
      tags: ['AI Content'],
      summary: 'Retrieve a content import source',
      description:
        'You can retrieve a content import source.\n\nOAuth tokens must have the `read_write_ai_content` scope.\n',
      successDescription: 'successful',
    })
    .input(v.object({ source_id: v.string() }))
    .output(ContentImportSourceSchema),
  putAiContentImportSourcesSourceId: oc
    .route({
      method: 'PUT',
      path: '/ai/content_import_sources/{source_id}',
      tags: ['AI Content'],
      summary: 'Update a content import source',
      description:
        'You can update an existing content import source.\n\nOAuth tokens must have the `read_write_ai_content` scope.\n',
      successDescription: 'successful',
    })
    .input(
      v.object({
        source_id: v.string(),
        sync_behavior: v.pipe(
          v.picklist(['api', 'automatic', 'manual']),
          v.description(
            'If you intend to create or update External Pages via the API, this should be set to `api`. You can not change the value to or from api.',
          ),
          v.metadata({ examples: ['api'] }),
        ),
        status: v.optional(
          v.pipe(
            v.optional(v.picklist(['active', 'deactivated']), 'active'),
            v.description('The status of the content import source.'),
            v.metadata({ examples: ['active'] }),
          ),
        ),
        url: v.pipe(
          v.string(),
          v.description(
            'The URL of the content import source. It must be an http or https URL whose host is a valid public domain name. This may only be different from the existing value if the sync behavior is API.',
          ),
          v.metadata({ examples: ['https://help.example.com'] }),
        ),
        audience_ids: v.optional(
          v.pipe(
            v.nullable(
              v.union([v.pipe(v.number(), v.integer()), v.array(v.pipe(v.number(), v.integer()))]),
            ),
            v.description(
              'The unique identifiers for the audiences to associate with this content import source. Can be a single integer or an array of integers. Set to null or an empty array to remove all audiences.',
            ),
            v.metadata({ examples: [[5678]] }),
          ),
        ),
        apply_audience_to_existing_content: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'When true, the audience will be applied to all existing external pages belonging to this content import source.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    )
    .output(ContentImportSourceSchema),
  deleteAiContentImportSourcesSourceId: oc
    .route({
      method: 'DELETE',
      path: '/ai/content_import_sources/{source_id}',
      tags: ['AI Content'],
      summary: 'Delete a content import source',
      description:
        'You can delete a content import source by making a DELETE request this endpoint. This will also delete all external pages that were imported from this source.\n\nOAuth tokens must have the `read_write_ai_content` scope.\n',
      successStatus: 204,
      successDescription: 'successful',
    })
    .input(v.object({ source_id: v.string() })),
  getAiExternalPages: oc
    .route({
      method: 'GET',
      path: '/ai/external_pages',
      tags: ['AI Content'],
      summary: 'List external pages',
      description:
        'You can retrieve a list of all external pages for a workspace.\n\nOAuth tokens must have the `read_write_ai_content` scope.\n',
      successDescription: 'successful',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 150 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(150),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
      }),
    )
    .output(ExternalPagesListSchema),
  postAiExternalPages: oc
    .route({
      method: 'POST',
      path: '/ai/external_pages',
      tags: ['AI Content'],
      summary: 'Create an external page (or update an external page by external ID)',
      description:
        'You can create a new external page by sending a POST request to this endpoint. If an external page already exists with the specified source_id and external_id, it will be updated instead.\n\nOAuth tokens must have the `read_write_ai_content` scope.\n',
      successDescription: 'successful',
    })
    .input(CreateExternalPageRequestSchema)
    .output(ExternalPageSchema),
  getAiExternalPagesPageId: oc
    .route({
      method: 'GET',
      path: '/ai/external_pages/{page_id}',
      tags: ['AI Content'],
      summary: 'Retrieve an external page',
      description:
        'You can retrieve an external page.\n\nOAuth tokens must have the `read_write_ai_content` scope.\n',
      successDescription: 'successful',
    })
    .input(v.object({ page_id: v.string() }))
    .output(ExternalPageSchema),
  putAiExternalPagesPageId: oc
    .route({
      method: 'PUT',
      path: '/ai/external_pages/{page_id}',
      tags: ['AI Content'],
      summary: 'Update an external page',
      description:
        'You can update an existing external page (if it was created via the API).\n\nOAuth tokens must have the `read_write_ai_content` scope.\n',
      successDescription: 'successful',
    })
    .input(
      v.object({
        page_id: v.string(),
        title: v.pipe(
          v.string(),
          v.description('The title of the external page.'),
          v.metadata({ examples: ['Getting started with...'] }),
        ),
        html: v.pipe(
          v.string(),
          v.description('The body of the external page in HTML.'),
          v.metadata({ examples: ['<p>Hello world!</p>'] }),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The URL of the external page. This will be used by Fin to link end users to the page it based its answer on. If omitted, the page's existing URL is removed.",
            ),
            v.metadata({ examples: ['https://help.example.com/en/articles/1234-getting-started'] }),
          ),
        ),
        ai_agent_availability: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the external page should be used to answer questions by AI Agent.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        ai_copilot_availability: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the external page should be used to answer questions by AI Copilot.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        ai_sales_agent_availability: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the external page should be used to answer questions by AI Sales Agent.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        locale: v.pipe(
          v.string(),
          v.description(
            'The language code of the external page, for example `en` or `fr`. It must be a language supported by the workspace.',
          ),
          v.metadata({ examples: ['en'] }),
        ),
        source_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The unique identifier for the source of the external page which was given by Intercom. Every external page must be associated with a Content Import Source which represents the place it comes from and from which it inherits a default audience (configured in the UI). For a new source, make a POST request to the Content Import Source endpoint and an ID for the source will be returned in the response.',
          ),
          v.metadata({ examples: [1234] }),
        ),
        external_id: v.pipe(
          v.string(),
          v.description(
            'The identifier for the external page which was given by the source. Must be unique for the source.',
          ),
          v.metadata({ examples: ['5678'] }),
        ),
        audience_ids: v.optional(
          v.pipe(
            v.nullable(v.array(v.pipe(v.number(), v.integer()))),
            v.description(
              'The list of audience IDs to target this external page to for Fin AI Agent. Replaces all existing audience memberships. Omitting the field leaves existing audience memberships unchanged. Pass `[]` to clear all audience memberships. Unknown audience IDs return a `404` error.',
            ),
            v.metadata({ examples: [[1, 2]] }),
          ),
        ),
      }),
    )
    .output(ExternalPageSchema),
  deleteAiExternalPagesPageId: oc
    .route({
      method: 'DELETE',
      path: '/ai/external_pages/{page_id}',
      tags: ['AI Content'],
      summary: 'Delete an external page',
      description:
        'Sending a DELETE request for an external page will remove it from the content library UI and from being used for AI answers.\n\nOAuth tokens must have the `read_write_ai_content` scope.\n',
      successDescription: 'successful',
    })
    .input(v.object({ page_id: v.string() }))
    .output(ExternalPageSchema),
  postAiExternalPagesExternalPageIdTags: oc
    .route({
      method: 'POST',
      path: '/ai/external_pages/{external_page_id}/tags',
      tags: ['AI Content', 'Tags'],
      summary: 'Add a tag to an external page',
      description:
        "Apply an existing tag to an external page. Returns the tag that was applied.\n\nThe tag must already exist in the workspace (create tags with the Tags API),\nand the authenticating teammate must have the `manage_knowledge_base_content`\npermission. Pages uploaded as files can't be tagged and return a 404.\n\nOAuth tokens must have the `read_write_ai_content` scope.\n",
      successDescription: 'Tag applied',
    })
    .input(
      v.object({
        external_page_id: v.string(),
        id: v.pipe(
          v.string(),
          v.description('The unique identifier of the tag to apply, as given by Intercom.'),
          v.metadata({ examples: ['7522907'] }),
        ),
        admin_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional id of the teammate to attribute the tagging to. Defaults to the authenticating teammate.',
            ),
            v.metadata({ examples: ['1234'] }),
          ),
        ),
      }),
    )
    .output(TagSchema),
  deleteAiExternalPagesExternalPageIdTagsId: oc
    .route({
      method: 'DELETE',
      path: '/ai/external_pages/{external_page_id}/tags/{id}',
      tags: ['AI Content', 'Tags'],
      summary: 'Remove a tag from an external page',
      description:
        "Remove a tag from an external page. Returns the tag that was removed, with\nnull `applied_at` and `applied_by`.\n\nThe authenticating teammate must have the `manage_knowledge_base_content`\npermission. Pages uploaded as files can't be tagged and return a 404.\n\nOAuth tokens must have the `read_write_ai_content` scope.\n",
      successDescription: 'Tag removed',
    })
    .input(v.object({ external_page_id: v.string(), id: v.string() }))
    .output(TagSchema),
  getArticles: oc
    .route({
      method: 'GET',
      path: '/articles',
      tags: ['Articles'],
      summary: 'List all articles',
      description:
        "You can fetch a list of all articles by making a GET request to `https://api.intercom.io/articles`.\n\n> 📘 How are the articles sorted and ordered?\n>\n> Articles will be returned in descending order on the `updated_at` attribute. This means if you need to iterate through results then we'll show the most recently updated articles first.\n\nRequires the `read_articles_scope` or `create_update_articles` OAuth scope.\n",
      successDescription: 'successful',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(250),
          ),
        ),
      }),
    )
    .output(ArticleListSchema),
  postArticles: oc
    .route({
      method: 'POST',
      path: '/articles',
      tags: ['Articles'],
      summary: 'Create an article',
      description:
        "You can create a new article by making a POST request to `https://api.intercom.io/articles`.\n\n> 📘 Tags are managed separately\n>\n> Tags are returned in article responses but cannot be set in the request body. To add or remove an article's tags, use the `POST /articles/{article_id}/tags` and `DELETE /articles/{article_id}/tags/{id}` endpoints.\n\nRequires the `read_write_articles_scope` or `create_update_articles` OAuth scope.\n",
      successDescription: 'article created',
    })
    .input(CreateArticleRequestSchema)
    .output(ArticleSchema),
  getArticlesArticleId: oc
    .route({
      method: 'GET',
      path: '/articles/{article_id}',
      tags: ['Articles'],
      summary: 'Retrieve an article',
      description:
        'You can fetch the details of a single article by making a GET request to `https://api.intercom.io/articles/<id>`.\n\nRequires the `read_articles_scope` or `create_update_articles` OAuth scope.\n',
      successDescription: 'Article found',
    })
    .input(
      v.object({
        article_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(ArticleSchema),
  putArticlesArticleId: oc
    .route({
      method: 'PUT',
      path: '/articles/{article_id}',
      tags: ['Articles'],
      summary: 'Update an article',
      description:
        "You can update the details of a single article by making a PUT request to `https://api.intercom.io/articles/<id>`.\n\n> 📘 Tags are managed separately\n>\n> Tags are returned in article responses but cannot be set in the request body. To add or remove an article's tags, use the `POST /articles/{article_id}/tags` and `DELETE /articles/{article_id}/tags/{id}` endpoints.\n\nRequires the `read_write_articles_scope` or `create_update_articles` OAuth scope.\n",
      successDescription: 'successful',
    })
    .input(
      v.object({
        article_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The title of the article. For multilingual articles, this will be the title of the default language's content.",
            ),
            v.metadata({ examples: ['Thanks for everything'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The description of the article. For multilingual articles, this will be the description of the default language's content.",
            ),
            v.metadata({ examples: ['Description of the Article'] }),
          ),
        ),
        body: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The content of the article in HTML. For multilingual articles, this will be the body of the default language's content. Mutually exclusive with `body_markdown`.",
            ),
            v.metadata({ examples: ['<p>This is the body in html</p>'] }),
          ),
        ),
        body_markdown: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The content of the article in markdown. For multilingual articles, this will be the body of the default language's content. An alternative to `body` — you can provide content as markdown instead of HTML. Mutually exclusive with `body`.",
            ),
            v.metadata({ examples: ['## Updated heading\n\nNew content.\n'] }),
          ),
        ),
        author_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "The id of the author of the article. For multilingual articles, this will be the id of the author of the default language's content. Must be a teammate on the help center's workspace.",
            ),
            v.metadata({ examples: [1295] }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['published', 'draft']),
            v.description(
              "Whether the article will be `published` or will be a `draft`. Omitting this field leaves the publish state unchanged, so a draft stays a draft and an edit to a published article goes live immediately unless that article already has a pending draft or a scheduled publish time is set in the same request. For multilingual articles, this will be the state of the default language's content.",
            ),
            v.metadata({ examples: ['draft'] }),
          ),
        ),
        parent_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "The id of the collection or section to move the article into. Omitting this field or sending `null` leaves the article's parent unchanged. Send `home` to remove the article from its collection so that it stands alone.",
            ),
            v.metadata({ examples: ['18'] }),
          ),
        ),
        parent_ids: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.description(
              'The ids of the parent collections to place this article in. Send an empty array to remove the article from all collections. When provided, this takes precedence over `parent_id`.',
            ),
            v.metadata({ examples: [[18, 19]] }),
          ),
        ),
        translated_content: v.optional(ArticleTranslatedContentSchema),
        folder_id: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'The ID of the folder to place this article in, or null to remove it from its folder.',
            ),
            v.metadata({ examples: [6] }),
          ),
        ),
        audience_ids: v.optional(
          v.pipe(
            v.nullable(v.array(v.pipe(v.number(), v.integer()))),
            v.description(
              'The list of audience IDs to assign to this article for Fin AI Agent targeting. Sending a top-level `audience_ids` broadcasts the same set to every locale. Sending `audience_ids: []` clears all audience memberships from every locale. For per-locale targeting, use `translated_content.<locale>.audience_ids` instead. Sending both top-level and per-locale in the same request causes top-level to win. Unknown audience IDs return a 404 error. No partial commit occurs.',
            ),
            v.metadata({ examples: [[1, 2]] }),
          ),
        ),
        ai_chatbot_availability: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Whether the article should be available for AI Chatbot (Fin). For multilingual articles, this sets the default language's availability.",
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        ai_copilot_availability: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Whether the article should be available for AI Copilot. For multilingual articles, this sets the default language's availability.",
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        ai_sales_agent_availability: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Whether the article should be available for AI Sales Agent. For multilingual articles, this sets the default language's availability.",
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        scheduled_publish_at: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'ISO 8601 timestamp at which to schedule a future publish of the article. When set together with `state: "published"`, the article is scheduled instead of published immediately. Setting `null` cancels a pending publish schedule. Timestamps in the past or equal to the current time are rejected with 400 `parameter_invalid` — the value must be strictly in the future. Combining with `state: "draft"` returns 400 `parameter_invalid`. Sending in the same request as `scheduled_unpublish_at` returns 400 — only one pending schedule per article. Empty string returns 400 `parameter_invalid`.',
            ),
            v.metadata({ examples: ['2026-12-31T09:00:00Z'] }),
          ),
        ),
        scheduled_unpublish_at: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'ISO 8601 timestamp at which to schedule a future unpublish of the article. The article must already be published; setting `state: "published"` in the same request does not count, and the request returns 400 `parameter_invalid`. Combining with `state: "draft"` also returns 400 `parameter_invalid`. The value must be strictly in the future; timestamps in the past or equal to the current time are rejected with 400 `parameter_invalid`. Setting `null` cancels a pending unpublish schedule. Sending in the same request as `scheduled_publish_at` returns 400 — only one pending schedule per article. Empty string returns 400 `parameter_invalid`.',
            ),
            v.metadata({ examples: ['2026-12-31T17:00:00Z'] }),
          ),
        ),
      }),
    )
    .output(ArticleSchema),
  deleteArticlesArticleId: oc
    .route({
      method: 'DELETE',
      path: '/articles/{article_id}',
      tags: ['Articles'],
      summary: 'Delete an article',
      description:
        'You can delete a single article by making a DELETE request to `https://api.intercom.io/articles/<id>`.\n\nRequires the `read_write_articles_scope` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(
      v.object({
        article_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(DeletedArticleObjectSchema),
  getArticlesIdDraft: oc
    .route({
      method: 'GET',
      path: '/articles/{id}/draft',
      tags: ['Articles'],
      summary: 'Retrieve an article draft',
      description:
        "Fetch the staged draft of a published article by making a GET request to\n`https://api.intercom.io/articles/<id>/draft`. The response is the article\nrendered with its draft content, leaving the live article untouched.\n\nA draft exists only when a published article has unpublished changes staged\non top of it. Returns `404` with an empty response body when the article\nhas no staged draft. An article ID that doesn't exist returns a `404` with\nthe standard error body.\n\nRequires the `read_articles_scope` or `create_update_articles` OAuth scope.\n",
      successDescription: 'Article draft found',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(ArticleSchema),
  putArticlesIdDraft: oc
    .route({
      method: 'PUT',
      path: '/articles/{id}/draft',
      tags: ['Articles'],
      summary: 'Stage an article draft',
      description:
        'Stage changes to a published article as a draft by making a PUT request to\n`https://api.intercom.io/articles/<id>/draft`. The live article remains\nunchanged until the draft is published.\n\nThe article must already be published; staging a draft on an article that\nhas never been published returns `422`. That `422` has the short body\n`{ "errors": [{ "message": "...", "status": 422 }] }`, with no `type`,\n`request_id` or `code`. Other `422` errors use the standard error format.\n\nOnly text content is staged: `title`, `description`, `body` or\n`body_markdown`, and `author_id`, including per-locale values in\n`translated_content`. Any other field in the request body, such as `state`,\n`parent_id`, `folder_id`, `audience_ids`, the AI availability fields or the\nscheduling fields, is still validated but not applied, so the live article is left untouched. The\nscheduling, state and placement notes on the request schema\'s other fields\ndo not apply to this endpoint, because those fields are not applied.\n\nRequires the `read_write_articles_scope` or `create_update_articles` OAuth scope.\n',
      successDescription: 'Draft staged',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The title of the article. For multilingual articles, this will be the title of the default language's content.",
            ),
            v.metadata({ examples: ['Thanks for everything'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The description of the article. For multilingual articles, this will be the description of the default language's content.",
            ),
            v.metadata({ examples: ['Description of the Article'] }),
          ),
        ),
        body: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The content of the article in HTML. For multilingual articles, this will be the body of the default language's content. Mutually exclusive with `body_markdown`.",
            ),
            v.metadata({ examples: ['<p>This is the body in html</p>'] }),
          ),
        ),
        body_markdown: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The content of the article in markdown. For multilingual articles, this will be the body of the default language's content. An alternative to `body` — you can provide content as markdown instead of HTML. Mutually exclusive with `body`.",
            ),
            v.metadata({ examples: ['## Updated heading\n\nNew content.\n'] }),
          ),
        ),
        author_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "The id of the author of the article. For multilingual articles, this will be the id of the author of the default language's content. Must be a teammate on the help center's workspace.",
            ),
            v.metadata({ examples: [1295] }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['published', 'draft']),
            v.description(
              "Whether the article will be `published` or will be a `draft`. Omitting this field leaves the publish state unchanged, so a draft stays a draft and an edit to a published article goes live immediately unless that article already has a pending draft or a scheduled publish time is set in the same request. For multilingual articles, this will be the state of the default language's content.",
            ),
            v.metadata({ examples: ['draft'] }),
          ),
        ),
        parent_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "The id of the collection or section to move the article into. Omitting this field or sending `null` leaves the article's parent unchanged. Send `home` to remove the article from its collection so that it stands alone.",
            ),
            v.metadata({ examples: ['18'] }),
          ),
        ),
        parent_ids: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.description(
              'The ids of the parent collections to place this article in. Send an empty array to remove the article from all collections. When provided, this takes precedence over `parent_id`.',
            ),
            v.metadata({ examples: [[18, 19]] }),
          ),
        ),
        translated_content: v.optional(ArticleTranslatedContentSchema),
        folder_id: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'The ID of the folder to place this article in, or null to remove it from its folder.',
            ),
            v.metadata({ examples: [6] }),
          ),
        ),
        audience_ids: v.optional(
          v.pipe(
            v.nullable(v.array(v.pipe(v.number(), v.integer()))),
            v.description(
              'The list of audience IDs to assign to this article for Fin AI Agent targeting. Sending a top-level `audience_ids` broadcasts the same set to every locale. Sending `audience_ids: []` clears all audience memberships from every locale. For per-locale targeting, use `translated_content.<locale>.audience_ids` instead. Sending both top-level and per-locale in the same request causes top-level to win. Unknown audience IDs return a 404 error. No partial commit occurs.',
            ),
            v.metadata({ examples: [[1, 2]] }),
          ),
        ),
        ai_chatbot_availability: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Whether the article should be available for AI Chatbot (Fin). For multilingual articles, this sets the default language's availability.",
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        ai_copilot_availability: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Whether the article should be available for AI Copilot. For multilingual articles, this sets the default language's availability.",
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        ai_sales_agent_availability: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Whether the article should be available for AI Sales Agent. For multilingual articles, this sets the default language's availability.",
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        scheduled_publish_at: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'ISO 8601 timestamp at which to schedule a future publish of the article. When set together with `state: "published"`, the article is scheduled instead of published immediately. Setting `null` cancels a pending publish schedule. Timestamps in the past or equal to the current time are rejected with 400 `parameter_invalid` — the value must be strictly in the future. Combining with `state: "draft"` returns 400 `parameter_invalid`. Sending in the same request as `scheduled_unpublish_at` returns 400 — only one pending schedule per article. Empty string returns 400 `parameter_invalid`.',
            ),
            v.metadata({ examples: ['2026-12-31T09:00:00Z'] }),
          ),
        ),
        scheduled_unpublish_at: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'ISO 8601 timestamp at which to schedule a future unpublish of the article. The article must already be published; setting `state: "published"` in the same request does not count, and the request returns 400 `parameter_invalid`. Combining with `state: "draft"` also returns 400 `parameter_invalid`. The value must be strictly in the future; timestamps in the past or equal to the current time are rejected with 400 `parameter_invalid`. Setting `null` cancels a pending unpublish schedule. Sending in the same request as `scheduled_publish_at` returns 400 — only one pending schedule per article. Empty string returns 400 `parameter_invalid`.',
            ),
            v.metadata({ examples: ['2026-12-31T17:00:00Z'] }),
          ),
        ),
      }),
    )
    .output(ArticleSchema),
  postArticlesIdDraftPublish: oc
    .route({
      method: 'POST',
      path: '/articles/{id}/draft/publish',
      tags: ['Articles'],
      summary: 'Publish an article draft',
      description:
        'Publish a staged draft by making a POST request to\n`https://api.intercom.io/articles/<id>/draft/publish`, promoting the draft\ncontent to live.\n\nOn a single-language workspace no body is required. On a multilingual\nworkspace you must list which locales to publish via the `locales` array;\nomitting it returns `422`. Returns `422` when there is no staged draft to\npublish, or when a requested locale has no pending changes.\n\nThe `422` for no staged draft has the short body\n`{ "errors": [{ "message": "...", "status": 422 }] }`, with no `type`,\n`request_id` or `code`. The other `422` errors use the standard error format.\n\nRequires the `read_write_articles_scope` or `create_update_articles` OAuth scope.\n',
      successDescription: 'Draft published',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        locales: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The locales whose staged drafts should be published. Required on\nmultilingual workspaces; each locale must have a pending draft.\n',
            ),
            v.metadata({ examples: [['en', 'fr']] }),
          ),
        ),
        author_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The id of the teammate to publish as. This is only used when the access token is not associated with a teammate, and is then required; omitting it returns 400 `parameter_not_found`. Otherwise the authenticating teammate is used. Must be a teammate on the workspace.',
            ),
            v.metadata({ examples: [1295] }),
          ),
        ),
      }),
    )
    .output(ArticleSchema),
  postArticlesArticleIdTags: oc
    .route({
      method: 'POST',
      path: '/articles/{article_id}/tags',
      tags: ['Articles', 'Tags'],
      summary: 'Add a tag to an article',
      description:
        'Apply an existing tag to an article. Returns the tag that was applied.\n\nThe tag must already exist in the workspace (create tags with the Tags API),\nand the authenticating teammate must have the `manage_knowledge_base_content`\npermission.\n\nRequires the `read_write_articles_scope` or `create_update_articles` OAuth scope.\n',
      successDescription: 'Tag applied',
    })
    .input(
      v.object({
        article_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.description('The unique identifier of the tag to apply, as given by Intercom.'),
          v.metadata({ examples: ['7522907'] }),
        ),
        admin_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional id of the teammate to attribute the tagging to. Defaults to the authenticating teammate. Does not affect authorization.',
            ),
            v.metadata({ examples: ['1234'] }),
          ),
        ),
      }),
    )
    .output(TagSchema),
  deleteArticlesArticleIdTagsId: oc
    .route({
      method: 'DELETE',
      path: '/articles/{article_id}/tags/{id}',
      tags: ['Articles', 'Tags'],
      summary: 'Remove a tag from an article',
      description:
        'Remove a tag from an article. Returns the tag that was removed, with null\n`applied_at` and `applied_by`.\n\nThe authenticating teammate must have the `manage_knowledge_base_content`\npermission.\n\nRequires the `read_write_articles_scope` or `create_update_articles` OAuth scope.\n',
      successDescription: 'Tag removed',
    })
    .input(
      v.object({
        article_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.string(),
      }),
    )
    .output(TagSchema),
  getArticlesArticleIdVersions: oc
    .route({
      method: 'GET',
      path: '/articles/{article_id}/versions',
      tags: ['Articles'],
      summary: 'List article versions',
      description:
        "Fetch the version history of an article by making a GET request to\n`https://api.intercom.io/articles/<article_id>/versions`. Versions are\nreturned newest-first as a paginated list of metadata. Use\n`GET /articles/{article_id}/versions/{id}` to retrieve a single version\nwith its full content.\n\nA `404` has an empty response body, whether the article or its content\nisn't found.\n\nRequires the `read_articles_scope` or `create_update_articles` OAuth scope.\n",
      successDescription: 'Versions found',
    })
    .input(
      v.object({
        article_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        locale: v.optional(v.string()),
      }),
    )
    .output(ArticleVersionListSchema),
  getArticlesArticleIdVersionsId: oc
    .route({
      method: 'GET',
      path: '/articles/{article_id}/versions/{id}',
      tags: ['Articles'],
      summary: 'Retrieve an article version',
      description:
        "Fetch a single prior version of an article, including its body content,\nby making a GET request to\n`https://api.intercom.io/articles/<article_id>/versions/<id>`. Returns\nthe version's full content; the live article remains untouched.\n\nA `404` has an empty response body, whether the article, its content or\nthe version isn't found.\n\nRequires the `read_articles_scope` or `create_update_articles` OAuth scope.\n",
      successDescription: 'Version found',
    })
    .input(
      v.object({
        article_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.string(),
        locale: v.optional(v.string()),
      }),
    )
    .output(ArticleVersionSchema),
  getArticlesSearch: oc
    .route({
      method: 'GET',
      path: '/articles/search',
      tags: ['Articles'],
      summary: 'Search for articles',
      description:
        'You can search for articles by making a GET request to `https://api.intercom.io/articles/search`.\n\nIf no articles match the search, `data` is an empty array rather than an object.\n\nRequires the `read_articles_scope` or `create_update_articles` OAuth scope.\n',
      successDescription: 'Search successful',
    })
    .input(
      v.object({
        phrase: v.optional(v.pipe(v.string(), v.maxCodePoints(500))),
        state: v.optional(v.optional(v.picklist(['published', 'draft', 'all']), 'published')),
        help_center_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        highlight: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(ArticleSearchResponseSchema),
  getAwayStatusReasons: oc
    .route({
      method: 'GET',
      path: '/away_status_reasons',
      tags: ['Away Status Reasons'],
      summary: 'List all away status reasons',
      description:
        'Returns a list of all away status reasons configured for the workspace, including deleted ones.',
      successDescription: 'Successful response',
    })
    .output(AwayStatusReasonListSchema),
  getAudiences: oc
    .route({
      method: 'GET',
      path: '/audiences',
      tags: ['Audiences'],
      summary: 'List all audiences',
      description:
        'You can fetch a list of all audiences for the workspace.\n\nRequires the `read_audiences` or `read_write_audiences` OAuth scope.\n',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        ),
      }),
    )
    .output(AudienceListSchema),
  postAudiences: oc
    .route({
      method: 'POST',
      path: '/audiences',
      tags: ['Audiences'],
      summary: 'Create an audience',
      description:
        'You can create a new audience by making a POST request to `https://api.intercom.io/audiences`.\n\nRequires the `read_write_audiences` OAuth scope.\n',
      successStatus: 201,
      successDescription: 'Audience created',
    })
    .input(CreateAudienceRequestSchema)
    .output(AudienceSchema),
  getAudiencesId: oc
    .route({
      method: 'GET',
      path: '/audiences/{id}',
      tags: ['Audiences'],
      summary: 'Retrieve an audience',
      description:
        'You can fetch the details of a single audience by making a GET request to `https://api.intercom.io/audiences/{id}`.\n\nRequires the `read_audiences` or `read_write_audiences` OAuth scope.\n',
      successDescription: 'Audience found',
    })
    .input(v.object({ id: v.string() }))
    .output(AudienceSchema),
  putAudiencesId: oc
    .route({
      method: 'PUT',
      path: '/audiences/{id}',
      tags: ['Audiences'],
      summary: 'Update an audience',
      description:
        'You can update the details of a single audience by making a PUT request to `https://api.intercom.io/audiences/{id}`.\n\nYou can also send this request with `PATCH`; it behaves the same as `PUT`.\n\nRequires the `read_write_audiences` OAuth scope.\n',
      successDescription: 'Audience updated',
    })
    .input(
      v.object({
        id: v.string(),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the audience.'),
            v.metadata({ examples: ['Enterprise Accounts'] }),
          ),
        ),
        predicates: v.optional(
          v.pipe(
            v.array(PredicateSchema),
            v.description('The predicates that define which contacts belong to the audience.'),
            v.metadata({
              examples: [
                [
                  {
                    attribute: 'custom_attributes.plan',
                    type: 'string',
                    comparison: 'eq',
                    value: 'enterprise',
                  },
                ],
              ],
            }),
          ),
        ),
        role_predicates: v.optional(
          v.pipe(
            v.array(PredicateSchema),
            v.description(
              'Role-based predicates that further filter audience membership by contact role.',
            ),
            v.metadata({
              examples: [
                [
                  {
                    attribute: 'role',
                    type: 'role',
                    comparison: 'in',
                    value: ['user_role', 'contact_role', 'visitor_role'],
                  },
                ],
              ],
            }),
          ),
        ),
      }),
    )
    .output(AudienceSchema),
  deleteAudiencesId: oc
    .route({
      method: 'DELETE',
      path: '/audiences/{id}',
      tags: ['Audiences'],
      summary: 'Delete an audience',
      description:
        'You can delete a single audience by making a DELETE request to `https://api.intercom.io/audiences/{id}`.\n\nAn audience that is still used by other objects, such as a workflow, cannot be deleted.\n\nRequires the `read_write_audiences` OAuth scope.\n',
      successStatus: 204,
      successDescription: 'Audience deleted',
    })
    .input(v.object({ id: v.string() })),
  postExportReportingDataEnqueue: oc
    .route({
      method: 'POST',
      path: '/export/reporting_data/enqueue',
      tags: ['Reporting Data Export'],
      summary: 'Enqueue a new reporting data export job',
      description:
        'For the conversation dataset, from API version 2.16 this export returns all conversations, including those that never received a user reply. Earlier versions return only conversations that received at least one user reply. Other datasets are unaffected.\n\nRequires the `export_reporting_data` OAuth scope.\n',
      successDescription: 'Job enqueued successfully',
    })
    .input(
      v.object({
        dataset_id: v.pipe(v.string(), v.metadata({ examples: ['conversation'] })),
        attribute_ids: v.pipe(
          v.array(v.string()),
          v.description(
            'List of attribute identifiers to include in the export. Requires qualified_id format (e.g., "people.Brand", "standard.conversation_id"). Use the qualified_id returned from the get_datasets response.',
          ),
          v.metadata({
            examples: [['standard.conversation_id', 'timestamp.conversation_started_at']],
          }),
        ),
        start_time: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            "Start of the export period, as a Unix timestamp in seconds. Must be within your workspace's reporting data retention period, which is 2 years by default (3 years for workspaces with extended retention).",
          ),
          v.metadata({ examples: [1788220800] }),
        ),
        end_time: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'End of the export period, as a Unix timestamp in seconds. Must not be earlier than start_time and must also be within the retention period.',
          ),
          v.metadata({ examples: [1788307200] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          job_identifier: v.pipe(v.string(), v.metadata({ examples: ['job1'] })),
          status: v.pipe(
            v.string(),
            v.description('The status of the job. A newly enqueued job is `pending`.'),
            v.metadata({ examples: ['pending'] }),
          ),
          download_url: v.pipe(v.string(), v.description('Empty until the job is complete.')),
          download_expires_at: v.pipe(
            v.string(),
            v.description('Empty until the job is complete.'),
          ),
        }),
      ),
    ),
  getExportReportingDataJobIdentifier: oc
    .route({
      method: 'GET',
      path: '/export/reporting_data/{job_identifier}',
      tags: ['Reporting Data Export'],
      summary: 'Get export job status',
      description: 'Requires the `export_reporting_data` OAuth scope.',
      successDescription: 'Job status returned successfully',
    })
    .input(v.object({ job_identifier: v.string() }))
    .output(
      v.partial(
        v.object({
          job_identifier: v.pipe(v.string(), v.description('Unique identifier of the job.')),
          status: v.pipe(
            v.picklist(['pending', 'complete', 'failed']),
            v.description('The status of the job.'),
          ),
          download_url: v.pipe(
            v.string(),
            v.description('The URL to download the export from. Empty until the job is complete.'),
          ),
          download_expires_at: v.pipe(
            v.union([
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.pipe(v.string(), v.maxCodePoints(0)),
            ]),
            v.description(
              'The time after which the export can no longer be downloaded, as a Unix timestamp in seconds. Empty string until the job is complete.',
            ),
          ),
        }),
      ),
    ),
  getExportReportingDataGetDatasets: oc
    .route({
      method: 'GET',
      path: '/export/reporting_data/get_datasets',
      tags: ['Reporting Data Export'],
      summary: 'List available datasets and attributes',
      description: 'Requires the `export_reporting_data` or `read_reporting_datasets` OAuth scope.',
      successDescription: 'List of datasets',
    })
    .output(
      v.partial(
        v.object({
          type: v.pipe(v.string(), v.metadata({ examples: ['list'] })),
          data: v.array(
            v.partial(
              v.object({
                id: v.pipe(v.string(), v.metadata({ examples: ['conversation'] })),
                name: v.pipe(v.string(), v.metadata({ examples: ['Conversation'] })),
                description: v.pipe(
                  v.string(),
                  v.metadata({
                    examples: ['Conversation-level details: status, channel, assignee.'],
                  }),
                ),
                default_time_attribute_id: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['conversation.conversation_created_at'] }),
                ),
                attributes: v.array(
                  v.partial(
                    v.object({
                      id: v.pipe(
                        v.string(),
                        v.description(
                          'The simple attribute identifier. Note that this may be ambiguous if the same name exists across different attribute types. Use qualified_id when calling the enqueue endpoint.',
                        ),
                        v.metadata({ examples: ['conversation_id'] }),
                      ),
                      qualified_id: v.pipe(
                        v.string(),
                        v.description(
                          'A namespaced identifier that uniquely identifies the attribute across all types. Format is "prefix.name" (e.g., "people.Brand", "conversation.Brand"). Required when calling the enqueue endpoint.',
                        ),
                        v.metadata({ examples: ['standard.conversation_id'] }),
                      ),
                      name: v.pipe(v.string(), v.metadata({ examples: ['Conversation ID'] })),
                    }),
                  ),
                ),
              }),
            ),
          ),
        }),
      ),
    ),
  getDownloadReportingDataJobIdentifier: oc
    .route({
      method: 'GET',
      path: '/download/reporting_data/{job_identifier}',
      tags: ['Reporting Data Export'],
      summary: 'Download completed export job data',
      description:
        'Download the data from a completed reporting data export job.\n\n> Octet header required\n>\n> You will have to specify the header Accept: `application/octet-stream` when hitting this endpoint.\n\nRequires the `export_reporting_data` OAuth scope.\n',
      successDescription:
        'Export file downloaded. The CSV data is gzip-compressed and the response has a `Content-Encoding: gzip` header, so most HTTP clients decompress it automatically.',
    })
    .input(v.object({ job_identifier: v.string() })),
  postFinStart: oc
    .route({
      method: 'POST',
      path: '/fin/start',
      tags: ['Fin Agent'],
      summary: 'Start a conversation with Fin',
      description:
        'Initialize Fin by passing it the user\'s message along with conversation history and user details.\n\nThese additional pieces of context will be used by Fin to provide a better and more contextual answer to the user.\n\n{% admonition type="warning" %}\nTo request access to the Fin Agent API, go to **Settings > Integrations > Fin Agent API** in your workspace and tell us about your use case. Once access is granted, **Fin Agent API** appears under **Fin AI Agent > Deploy**.\n{% /admonition %}\n\nOnce Fin is initialized, it progresses through a series of statuses such as *thinking*, *replying*, *awaiting_user_reply*, or *resolved* before ending with a status of *complete*.\n\nDuring this workflow, the client should allow Fin to continue uninterrupted until a final *complete* status is returned via webhook, at which point control of the conversation passes back to the client.\n',
      successDescription: 'Fin conversation started successfully',
    })
    .input(
      v.object({
        conversation_id: v.pipe(
          v.string(),
          v.description('The ID of the conversation that is calling Fin via this API.'),
          v.metadata({ examples: ['ext-123'] }),
        ),
        message: FinAgentMessageSchema,
        user: FinAgentUserSchema,
        attachments: v.optional(
          v.pipe(
            v.pipe(v.array(FinAgentAttachmentSchema), v.maxLength(10)),
            v.description(
              'An array of attachments to include with the message. Maximum of 10 attachments.',
            ),
          ),
        ),
        conversation_metadata: v.optional(FinAgentConversationMetadataSchema),
        environment: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The identifier of the environment to start the conversation in. Only Fin for Platforms workspaces use it; other workspaces ignore it. Use the same value as `messenger_environment` in your Messenger installation. Defaults to the workspace's default environment. On a Fin for Platforms workspace, an identifier that matches no environment returns a 422 error.",
            ),
            v.metadata({ examples: ['a1b2c3d4e5'] }),
          ),
        ),
        response_format: v.pipe(
          v.optional(v.picklist(['html', 'markdown']), 'html'),
          v.description(
            "The format of the `body` in Fin's replies. Defaults to `html`. Requesting `markdown` on a workspace where it is not enabled returns a 403 error.",
          ),
          v.metadata({ examples: ['html'] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          conversation_id: v.pipe(
            v.string(),
            v.description('The ID of the conversation.'),
            v.metadata({ examples: ['ext-123'] }),
          ),
          intercom_conversation_id: v.pipe(
            v.string(),
            v.description(
              'The internal Intercom conversation ID, useful for matching this Agent API session to the conversation in Intercom.',
            ),
            v.metadata({ examples: ['192837465'] }),
          ),
          user_id: v.pipe(
            v.string(),
            v.description('The ID of the user.'),
            v.metadata({ examples: ['user-456'] }),
          ),
          status: v.pipe(
            v.picklist([
              'thinking',
              'replying',
              'awaiting_user_reply',
              'escalated',
              'resolved',
              'complete',
            ]),
            v.description(
              "Fin's status when the request was accepted. Always `thinking`; later statuses arrive as events.\n",
            ),
            v.metadata({ examples: ['thinking'] }),
          ),
          created_at_ms: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The timestamp the response was created at, with millisecond precision.'),
            v.metadata({ examples: ['2025-01-24T10:00:00.123Z'] }),
          ),
          errors: FinAgentAttributeErrorsSchema,
        }),
      ),
    ),
  postFinReply: oc
    .route({
      method: 'POST',
      path: '/fin/reply',
      tags: ['Fin Agent'],
      summary: 'Reply to Fin',
      description:
        'Once Fin has returned a response to a user\'s message, its status will be `awaiting_user_reply`.\n\nIf a user replies, use this endpoint to send this response to Fin.\n\n{% admonition type="warning" %}\nTo request access to the Fin Agent API, go to **Settings > Integrations > Fin Agent API** in your workspace and tell us about your use case. Once access is granted, **Fin Agent API** appears under **Fin AI Agent > Deploy**.\n{% /admonition %}\n',
      successDescription: 'Reply sent successfully',
    })
    .input(
      v.object({
        conversation_id: v.pipe(
          v.string(),
          v.description('The ID of the conversation.'),
          v.metadata({ examples: ['123456'] }),
        ),
        message: FinAgentMessageSchema,
        user: FinAgentUserSchema,
        attachments: v.optional(
          v.pipe(
            v.pipe(v.array(FinAgentAttachmentSchema), v.maxLength(10)),
            v.description(
              'An array of attachments to include with the message. Maximum of 10 attachments.',
            ),
          ),
        ),
        response_format: v.pipe(
          v.optional(v.picklist(['html', 'markdown']), 'html'),
          v.description(
            "The format of the `body` in Fin's replies. Defaults to `html`. Requesting `markdown` on a workspace where it is not enabled returns a 403 error.",
          ),
          v.metadata({ examples: ['html'] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          conversation_id: v.pipe(
            v.string(),
            v.description('The ID of the conversation.'),
            v.metadata({ examples: ['ext-123'] }),
          ),
          intercom_conversation_id: v.pipe(
            v.string(),
            v.description(
              'The internal Intercom conversation ID, useful for matching this Agent API session to the conversation in Intercom.',
            ),
            v.metadata({ examples: ['192837465'] }),
          ),
          user_id: v.pipe(
            v.string(),
            v.description('The ID of the user.'),
            v.metadata({ examples: ['user-456'] }),
          ),
          status: v.pipe(
            v.picklist([
              'thinking',
              'replying',
              'awaiting_user_reply',
              'escalated',
              'resolved',
              'complete',
            ]),
            v.description(
              "Fin's status when the request was accepted. Always `thinking`; later statuses arrive as events.\n",
            ),
            v.metadata({ examples: ['thinking'] }),
          ),
          created_at_ms: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The timestamp the response was created at, with millisecond precision.'),
            v.metadata({ examples: ['2025-01-24T10:00:00.123Z'] }),
          ),
          errors: FinAgentAttributeErrorsSchema,
        }),
      ),
    ),
  postFinCsat: oc
    .route({
      method: 'POST',
      path: '/fin/csat',
      tags: ['Fin Agent'],
      summary: 'Submit a CSAT rating',
      description:
        'Record a customer\'s satisfaction rating for a conversation, with an optional free-text\nremark.\n\nFin decides *when* to ask for a rating — this reuses the CSAT settings on your Fin\nworkflow, not this API. When Fin asks, it fires a `csat_requested` event over webhooks\ncarrying the rating options to show the user. Present those options, then submit the\nuser\'s choice here.\n\nSubmitting the same rating again, with no new remark, is a no-op and stays successful,\nso an at-least-once client can safely retry. Submitting a *different* rating updates the\nstored rating while the update window is still open, and a first remark can be added to\nan already-rated survey. Once a remark has been recorded the rating is locked and can no\nlonger be changed.\n\n{% admonition type="warning" %}\nTo request access to the Fin Agent API, go to **Settings > Integrations > Fin Agent API** in your workspace and tell us about your use case. Once access is granted, **Fin Agent API** appears under **Fin AI Agent > Deploy**.\n{% /admonition %}\n',
      successDescription: 'Rating recorded successfully',
    })
    .input(
      v.object({
        conversation_id: v.pipe(
          v.string(),
          v.description(
            'Your external conversation ID — the same ID you started the conversation with, and the one echoed on the `csat_requested` event.',
          ),
          v.metadata({ examples: ['ext-123'] }),
        ),
        rating: v.pipe(
          v.picklist(['terrible', 'bad', 'ok', 'good', 'amazing']),
          v.description(
            "The rating the user selected — one of the `key` values from the `csat_requested` event's options.",
          ),
          v.metadata({ examples: ['amazing'] }),
        ),
        remark: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional free-text comment the user left alongside the rating. Can be added to an already-rated survey, but only once — the rating locks after a remark is recorded.',
            ),
            v.metadata({ examples: ['Fin solved my problem in seconds.'] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          conversation_id: v.pipe(
            v.string(),
            v.description('The external ID of the rated conversation.'),
            v.metadata({ examples: ['ext-123'] }),
          ),
          rating: v.pipe(
            v.picklist(['terrible', 'bad', 'ok', 'good', 'amazing']),
            v.description('The rating now recorded on the conversation.'),
            v.metadata({ examples: ['amazing'] }),
          ),
          status: v.pipe(
            v.literal('rated'),
            v.description('The result of the submission.'),
            v.metadata({ examples: ['rated'] }),
          ),
        }),
      ),
    ),
  postFinCapabilities: oc
    .route({
      method: 'POST',
      path: '/fin/capabilities',
      tags: ['Fin Agent'],
      summary: "Discover Fin's capabilities",
      description:
        'Return a machine-readable, per-user list of what Fin can do for a given end user, so an\norchestrating agent can decide which endpoint to call.\n\nThe response is audience-matched to the supplied user: each live, API-triggerable\nprocedure is checked against that user before being included, alongside the static\n`reply`, `ask`, and `escalate` actions.\n\n{% admonition type="warning" %}\nTo request access to the Fin Agent API, go to **Settings > Integrations > Fin Agent API** in your workspace and tell us about your use case. Once access is granted, **Fin Agent API** appears under **Fin AI Agent > Deploy**.\n{% /admonition %}\n',
      successDescription: 'Capabilities returned successfully',
    })
    .input(
      v.object({
        user: v.intersect([
          FinAgentUserSchema,
          v.pipe(
            v.any(),
            v.description(
              'The user to list capabilities for. If no user exists for the id, one is created from the supplied details; if the user already exists, the supplied email and attributes update it.',
            ),
          ),
        ]),
      }),
    )
    .output(
      v.partial(
        v.object({
          version: v.pipe(
            v.string(),
            v.description('The API version the capabilities document was generated for.'),
            v.metadata({ examples: ['2.17'] }),
          ),
          capabilities: v.pipe(
            v.array(
              v.partial(
                v.object({
                  name: v.pipe(
                    v.string(),
                    v.description(
                      'The capability name. Procedures are named `run_procedure_<title_slug>_<id>`, with the slug cut to 80 characters, or `run_procedure_<id>` when the title gives no usable slug (for example a blank or non-Latin title); the static actions are named `reply`, `ask`, and `escalate`.',
                    ),
                    v.metadata({ examples: ['run_procedure_reset_password_12345'] }),
                  ),
                  description: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'A description of the capability. For a procedure, the text is wrapped in `<untrusted-content>` tags, and is null when the procedure has no description.',
                    ),
                    v.metadata({
                      examples: [
                        "Send a user reply into an existing Fin conversation and get Fin's next turn. Use this to continue any ongoing conversation — including one opened by a procedure run — whenever its status is `awaiting_user_reply`.",
                      ],
                    }),
                  ),
                  inputSchema: v.pipe(
                    v.any(),
                    v.description(
                      "A JSON Schema describing the request body to send to the capability's endpoint.",
                    ),
                  ),
                  endpoint: v.pipe(
                    v.string(),
                    v.description('The endpoint path to call to use this capability.'),
                    v.metadata({ examples: ['/fin/procedures/12345/run'] }),
                  ),
                  method: v.pipe(
                    v.string(),
                    v.description('The HTTP method to use.'),
                    v.metadata({ examples: ['POST'] }),
                  ),
                }),
              ),
            ),
            v.description('The list of capabilities available to this user, as tool definitions.'),
          ),
          errors: FinAgentAttributeErrorsSchema,
        }),
      ),
    ),
  postFinAsk: oc
    .route({
      method: 'POST',
      path: '/fin/ask',
      tags: ['Fin Agent'],
      summary: 'Ask Fin',
      description:
        'Ask Fin a single, self-contained question and receive one informational answer.\n\nUnlike a conversation, `/fin/ask` is non-conversational: Fin will not ask follow-up\nquestions, will not run procedures, and will not decide to hand over to a human itself.\nEscalation rules can still match, and the conversation can still be routed to a team or\nfinish without resolution. You can also escalate one yourself with `POST /fin/escalate`;\nthe ask conversation is already closed after its one-shot answer, and escalation leaves\nit closed while routing the handoff separately.\n\nFin\'s answer is delivered asynchronously via the `fin_replied` event. The conversation\nends with a `complete` status — there is no `awaiting_user_reply` cycle.\n\n{% admonition type="warning" %}\nTo request access to the Fin Agent API, go to **Settings > Integrations > Fin Agent API** in your workspace and tell us about your use case. Once access is granted, **Fin Agent API** appears under **Fin AI Agent > Deploy**.\n{% /admonition %}\n',
      successDescription: 'Question accepted successfully',
    })
    .input(
      v.object({
        conversation_id: v.pipe(
          v.string(),
          v.description(
            'Your external conversation ID. Fin creates a conversation for this ID. If a conversation already exists for it, use `/fin/reply` instead.',
          ),
          v.metadata({ examples: ['ext-123'] }),
        ),
        message: FinAgentMessageSchema,
        user: FinAgentUserSchema,
        conversation_metadata: v.optional(FinAgentConversationMetadataSchema),
        attachments: v.optional(
          v.pipe(
            v.pipe(v.array(FinAgentAttachmentSchema), v.maxLength(10)),
            v.description(
              'An array of attachments to include with the message. Maximum of 10 attachments.',
            ),
          ),
        ),
        environment: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The identifier of the environment to start the conversation in. Only Fin for Platforms workspaces use it; other workspaces ignore it. Use the same value as `messenger_environment` in your Messenger installation. Defaults to the workspace's default environment. On a Fin for Platforms workspace, an identifier that matches no environment returns a 422 error.",
            ),
            v.metadata({ examples: ['a1b2c3d4e5'] }),
          ),
        ),
        response_format: v.pipe(
          v.optional(v.picklist(['html', 'markdown']), 'html'),
          v.description(
            "The format of the `body` in Fin's replies. Defaults to `html`. Requesting `markdown` on a workspace where it is not enabled returns a 403 error.",
          ),
          v.metadata({ examples: ['html'] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          conversation_id: v.pipe(
            v.string(),
            v.description('The external ID of the conversation.'),
            v.metadata({ examples: ['ext-123'] }),
          ),
          intercom_conversation_id: v.pipe(
            v.string(),
            v.description(
              'The internal Intercom conversation ID, useful for matching this Agent API session to the conversation in Intercom.',
            ),
            v.metadata({ examples: ['192837465'] }),
          ),
          user_id: v.pipe(
            v.string(),
            v.description('The ID of the user.'),
            v.metadata({ examples: ['user-456'] }),
          ),
          status: v.pipe(
            v.picklist(['thinking', 'replying', 'resolved', 'complete']),
            v.description(
              "Fin's status when the request was accepted. Always `thinking`; later statuses arrive as events.\n",
            ),
            v.metadata({ examples: ['thinking'] }),
          ),
          created_at_ms: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The timestamp the response was created at, with millisecond precision.'),
            v.metadata({ examples: ['2025-01-24T10:00:00.123Z'] }),
          ),
          errors: FinAgentAttributeErrorsSchema,
        }),
      ),
    ),
  postFinProceduresProcedureIdRun: oc
    .route({
      method: 'POST',
      path: '/fin/procedures/{procedure_id}/run',
      tags: ['Fin Agent'],
      summary: 'Run a Fin procedure',
      description:
        'Deterministically run a specific procedure on a new conversation. Calling this endpoint\nguarantees that the named procedure runs — there is no non-deterministic routing.\n\nFin\'s progress is delivered asynchronously via events. If the\nprocedure pauses for user input, the conversation status becomes `awaiting_user_reply` —\nsend the user\'s response with [`/fin/reply`](/docs/references/rest-api/api.intercom.io/fin-agent/replytofin).\n\n{% admonition type="warning" %}\nTo request access to the Fin Agent API, go to **Settings > Integrations > Fin Agent API** in your workspace and tell us about your use case. Once access is granted, **Fin Agent API** appears under **Fin AI Agent > Deploy**.\n{% /admonition %}\n',
      successDescription: 'Procedure run started successfully',
    })
    .input(
      v.object({
        procedure_id: v.string(),
        conversation_id: v.pipe(
          v.string(),
          v.description(
            'Your external conversation ID. Fin creates a conversation for this ID. If a conversation already exists for it, use `/fin/reply` instead.',
          ),
          v.metadata({ examples: ['ext-123'] }),
        ),
        user: FinAgentUserSchema,
        message: v.optional(
          v.pipe(
            v.object({
              body: v.pipe(
                v.string(),
                v.description('The body of the message.'),
                v.metadata({ examples: ['Starting your refund request.'] }),
              ),
              author: v.optional(
                v.pipe(
                  v.picklist(['user', 'agent', 'fin']),
                  v.description(
                    'Accepted but has no effect. The trigger message is always posted as an operator message.',
                  ),
                  v.metadata({ examples: ['agent'] }),
                ),
              ),
            }),
            v.description(
              'Optional message posted to the conversation before the procedure runs. Only `body` is required.',
            ),
          ),
        ),
        conversation_metadata: v.optional(
          v.pipe(
            v.partial(
              v.object({
                attributes: v.pipe(
                  v.any(),
                  v.description('A hash of conversation attributes. Limit to 20 attributes.\n'),
                  v.metadata({ examples: [{ order_id: '98765' }] }),
                ),
              }),
            ),
            v.description(
              'Metadata about the conversation. Only attributes are accepted (no history).',
            ),
          ),
        ),
        environment: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The identifier of the environment to start the conversation in. Only Fin for Platforms workspaces use it; other workspaces ignore it. Use the same value as `messenger_environment` in your Messenger installation. Defaults to the workspace's default environment. On a Fin for Platforms workspace, an identifier that matches no environment returns a 422 error.",
            ),
            v.metadata({ examples: ['a1b2c3d4e5'] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          conversation_id: v.pipe(
            v.string(),
            v.description('The ID of the conversation.'),
            v.metadata({ examples: ['ext-123'] }),
          ),
          intercom_conversation_id: v.pipe(
            v.string(),
            v.description(
              'The internal Intercom conversation ID, useful for matching this Agent API session to the conversation in Intercom.',
            ),
            v.metadata({ examples: ['192837465'] }),
          ),
          user_id: v.pipe(
            v.string(),
            v.description('The ID of the user.'),
            v.metadata({ examples: ['user-456'] }),
          ),
          procedure_id: v.pipe(
            v.string(),
            v.description('The ID of the procedure that was run.'),
            v.metadata({ examples: ['12345'] }),
          ),
          status: v.pipe(
            v.picklist([
              'thinking',
              'replying',
              'awaiting_user_reply',
              'escalated',
              'resolved',
              'complete',
            ]),
            v.description(
              "Fin's status when the request was accepted. Always `thinking`; later statuses arrive as events.\n",
            ),
            v.metadata({ examples: ['thinking'] }),
          ),
          created_at_ms: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The timestamp the response was created at, with millisecond precision.'),
            v.metadata({ examples: ['2025-01-24T10:00:00.123Z'] }),
          ),
          errors: FinAgentAttributeErrorsSchema,
        }),
      ),
    ),
  postFinEscalate: oc
    .route({
      method: 'POST',
      path: '/fin/escalate',
      tags: ['Fin Agent'],
      summary: 'Escalate to a human',
      description:
        'Hand a conversation off to a human teammate. If you use the Intercom Helpdesk, the\nhandoff lands in your team inbox.\n\nProvide either `conversation_id` or `user`:\n\n- `conversation_id` — escalate an existing agent conversation, including one started\n  with `/fin/ask`. On the Intercom Helpdesk, Fin by default summarises the conversation\n  and opens a new Helpdesk conversation that carries the summary as an internal note.\n  Configure an escalation Operator Workflow to change this default. Escalation closes the\n  original agent conversation if it is open.\n- `user` — escalate on behalf of a user with no prior agent conversation. Fin creates an\n  agent conversation for the escalation and closes it once the handoff completes. On the\n  Intercom Helpdesk, the teammate works in a separate new Helpdesk conversation. Not\n  supported on Fin for Platforms — see below.\n\nIn both cases, pass the optional `context` to give the receiving teammate background your\norchestrating agent has and Fin does not. On the Intercom Helpdesk, it appears above the\nsummary in the internal note of the new conversation the teammate picks up. It is never\nshown to the end user.\n\nEscalating an existing conversation also sets its AI Agent resolution state to\n`escalated`, readable as `ai_agent.resolution_state` on the Conversations API. This is a\nresolution state, not a billable resolution.\n\nOn Fin for Platforms, `conversation_id` is required — `user` is not supported and is\nrejected, because there is no Intercom Helpdesk in which to create a conversation. There\nis no Intercom inbox either, so an escalation that no workflow handles does not open a\nHelpdesk conversation for a teammate. `context` is not surfaced. The conversation is closed,\nas on the Intercom Helpdesk, and your platform hands the user off to a human.\n\nYou are notified via webhooks with an `escalated` status\nfollowed by `complete`. The `complete` status signals that Fin is done. By then the\noriginal agent conversation has been closed. An escalation Operator Workflow may act\non it afterwards, but it is closed again once the workflow\'s first steps have run, so\nonly steps that run later (for example after a wait) can reopen it. On the Intercom\nHelpdesk, the new human conversation remains open.\n\n{% admonition type="warning" %}\nTo request access to the Fin Agent API, go to **Settings > Integrations > Fin Agent API** in your workspace and tell us about your use case. Once access is granted, **Fin Agent API** appears under **Fin AI Agent > Deploy**.\n{% /admonition %}\n',
      successDescription: 'Conversation escalated successfully',
    })
    .input(v.union([v.any(), v.any()]))
    .output(
      v.partial(
        v.object({
          conversation_id: v.pipe(
            v.string(),
            v.description(
              'The external ID of the conversation. When you escalate an existing conversation by `conversation_id`, this echoes the ID you sent. When you escalate a `user`, Fin creates an agent conversation for the escalation and generates this ID for it.',
            ),
            v.metadata({ examples: ['ext-123'] }),
          ),
          intercom_conversation_id: v.pipe(
            v.string(),
            v.description(
              'The internal Intercom ID of the agent conversation created for the escalation. Returned only when escalating on behalf of a `user`. Fin closes this conversation once the handoff completes; the teammate works in a separate Helpdesk conversation.',
            ),
            v.metadata({ examples: ['987654321'] }),
          ),
          status: v.pipe(
            v.literal('escalated'),
            v.description('The resulting status of the conversation.'),
            v.metadata({ examples: ['escalated'] }),
          ),
        }),
      ),
    ),
  getHelpCenterHelpCentersHelpCenterIdRedirects: oc
    .route({
      method: 'GET',
      path: '/help_center/help_centers/{help_center_id}/redirects',
      tags: ['Help Center'],
      summary: 'List all redirects for a help center',
      description:
        'You can fetch a list of all URL redirects for a help center by making a GET request to `https://api.intercom.io/help_center/help_centers/{help_center_id}/redirects`.\n\nRedirects are returned in ascending alphabetical order of `from_url`.\n\nRequires the `read_help_center_redirects_scope` OAuth scope.\n',
      successDescription: 'Successful',
    })
    .input(
      v.object({
        help_center_id: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(HelpCenterRedirectListSchema),
  postHelpCenterHelpCentersHelpCenterIdRedirects: oc
    .route({
      method: 'POST',
      path: '/help_center/help_centers/{help_center_id}/redirects',
      tags: ['Help Center'],
      summary: 'Create a redirect',
      description:
        'You can create a new URL redirect by making a POST request to `https://api.intercom.io/help_center/help_centers/{help_center_id}/redirects`.\n\nRequires the `read_write_help_center_redirects_scope` OAuth scope.\n',
      successDescription: 'redirect created',
    })
    .input(
      v.object({
        help_center_id: v.string(),
        from_url: v.pipe(
          v.string(),
          v.description(
            "The source URL to redirect. Must be an absolute URL within the help center's URL space.",
          ),
          v.metadata({ examples: ['http://help-center.test/lovelyhelpcenter/old-page'] }),
        ),
        locale: v.pipe(
          v.string(),
          v.description(
            'The locale of the target translation (e.g. `en`, `fr`). For article targets this selects the ArticleContent variant.',
          ),
          v.metadata({ examples: ['en'] }),
        ),
        target_type: v.pipe(
          v.picklist(['article', 'collection']),
          v.description('The type of the redirect target.'),
          v.metadata({ examples: ['article'] }),
        ),
        target_id: v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the target article or collection. The target must be a member of the help center.',
          ),
          v.metadata({ examples: ['11'] }),
        ),
      }),
    )
    .output(HelpCenterRedirectSchema),
  getHelpCenterHelpCentersHelpCenterIdRedirectsId: oc
    .route({
      method: 'GET',
      path: '/help_center/help_centers/{help_center_id}/redirects/{id}',
      tags: ['Help Center'],
      summary: 'Retrieve a redirect',
      description:
        'You can fetch the details of a single redirect by making a GET request to `https://api.intercom.io/help_center/help_centers/{help_center_id}/redirects/{id}`.\n\nRequires the `read_help_center_redirects_scope` OAuth scope.\n',
      successDescription: 'Successful',
    })
    .input(v.object({ help_center_id: v.string(), id: v.string() }))
    .output(HelpCenterRedirectSchema),
  deleteHelpCenterHelpCentersHelpCenterIdRedirectsId: oc
    .route({
      method: 'DELETE',
      path: '/help_center/help_centers/{help_center_id}/redirects/{id}',
      tags: ['Help Center'],
      summary: 'Delete a redirect',
      description:
        'You can delete a single redirect by making a DELETE request to `https://api.intercom.io/help_center/help_centers/{help_center_id}/redirects/{id}`.\n\nRequires the `read_write_help_center_redirects_scope` OAuth scope.\n',
      successDescription: 'redirect deleted',
    })
    .input(v.object({ help_center_id: v.string(), id: v.string() }))
    .output(DeletedHelpCenterRedirectObjectSchema),
  getHelpCenterCollections: oc
    .route({
      method: 'GET',
      path: '/help_center/collections',
      tags: ['Help Center'],
      summary: 'List all collections',
      description:
        'You can fetch a list of all collections by making a GET request to `https://api.intercom.io/help_center/collections`.\n\nRequires the `read_articles_scope` or `create_update_articles` OAuth scope.\n',
      successDescription: 'Successful',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(250),
          ),
        ),
        help_center_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(CollectionListSchema),
  postHelpCenterCollections: oc
    .route({
      method: 'POST',
      path: '/help_center/collections',
      tags: ['Help Center'],
      summary: 'Create a collection',
      description:
        'You can create a new collection by making a POST request to `https://api.intercom.io/help_center/collections`.\n\nRequires the `read_write_articles_scope` or `create_update_articles` OAuth scope.\n',
      successDescription: 'collection created',
    })
    .input(CreateCollectionRequestSchema)
    .output(CollectionSchema),
  getHelpCenterCollectionsCollectionId: oc
    .route({
      method: 'GET',
      path: '/help_center/collections/{collection_id}',
      tags: ['Help Center'],
      summary: 'Retrieve a collection',
      description:
        'You can fetch the details of a single collection by making a GET request to `https://api.intercom.io/help_center/collections/<id>`.\n\nRequires the `read_articles_scope` or `create_update_articles` OAuth scope.\n',
      successDescription: 'Collection found',
    })
    .input(
      v.object({
        collection_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(CollectionSchema),
  putHelpCenterCollectionsCollectionId: oc
    .route({
      method: 'PUT',
      path: '/help_center/collections/{collection_id}',
      tags: ['Help Center'],
      summary: 'Update a collection',
      description:
        "You can update the details of a single collection by making a PUT request to `https://api.intercom.io/help_center/collections/<id>`.\n\n`help_center_id` is checked but never applied. It must match the help center of the collection's articles and sub-collections, or the request returns a `400`. A collection with no content rejects any `help_center_id`, so leave it out. Moving a collection to another help center isn't supported.\n\nRequires the `read_write_articles_scope` or `create_update_articles` OAuth scope.\n",
      successDescription: 'successful',
    })
    .input(
      v.object({
        collection_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The name of the collection. For multilingual collections, this will be the name of the default language's content.",
            ),
            v.metadata({ examples: ['collection 51'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The description of the collection. For multilingual collections, this will be the description of the default language's content.",
            ),
            v.metadata({ examples: ['English description'] }),
          ),
        ),
        icon: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The icon of the collection, for example `book-bookmark`. If you leave out `icon`, or send it empty, the collection's icon is reset to `folder`.",
            ),
            v.metadata({ examples: ['book-bookmark'] }),
          ),
        ),
        translated_content: v.optional(GroupTranslatedContentSchema),
        parent_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The id of the parent collection to move the collection into. Omitting this field or sending `null` leaves the collection where it is. Send `home` to move it to the first level.',
            ),
            v.metadata({ examples: ['6871118'] }),
          ),
        ),
        help_center_id: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              "Checked against the collection's Help Center but not applied, so it can't move the collection to another Help Center.",
            ),
            v.metadata({ examples: [123] }),
          ),
        ),
      }),
    )
    .output(CollectionSchema),
  deleteHelpCenterCollectionsCollectionId: oc
    .route({
      method: 'DELETE',
      path: '/help_center/collections/{collection_id}',
      tags: ['Help Center'],
      summary: 'Delete a collection',
      description:
        'You can delete a single collection by making a DELETE request to `https://api.intercom.io/help_center/collections/<id>`.\n\nRequires the `read_write_articles_scope` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(
      v.object({
        collection_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(DeletedCollectionObjectSchema),
  getHelpCenterHelpCentersHelpCenterId: oc
    .route({
      method: 'GET',
      path: '/help_center/help_centers/{help_center_id}',
      tags: ['Help Center'],
      summary: 'Retrieve a Help Center',
      description:
        'You can fetch the details of a single Help Center by making a GET request to `https://api.intercom.io/help_center/help_centers/<id>`.\n\nRequires the `read_articles_scope` or `create_update_articles` OAuth scope.\n',
      successDescription: 'Help Center found',
    })
    .input(
      v.object({
        help_center_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(HelpCenterSchema),
  getHelpCenterHelpCenters: oc
    .route({
      method: 'GET',
      path: '/help_center/help_centers',
      tags: ['Help Center'],
      summary: 'List all Help Centers',
      description:
        'You can list all Help Centers by making a GET request to `https://api.intercom.io/help_center/help_centers`.\n\nRequires the `read_articles_scope` or `create_update_articles` OAuth scope.\n',
      successDescription: 'Help Centers found',
    })
    .output(HelpCenterListSchema),
  getInternalArticles: oc
    .route({
      method: 'GET',
      path: '/internal_articles',
      tags: ['Internal Articles'],
      summary: 'List all articles',
      description:
        'You can fetch a list of all internal articles by making a GET request to `https://api.intercom.io/internal_articles`.\n\nRequires the `read_articles_scope` or `read_write_articles_scope` OAuth scope.\n',
      successDescription:
        'successful. `pages.page` and `pages.per_page` are returned as strings when you send `page` and `per_page` in the request, and as integers otherwise.',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [50] }),
          ),
        ),
      }),
    )
    .output(InternalArticleListSchema),
  postInternalArticles: oc
    .route({
      method: 'POST',
      path: '/internal_articles',
      tags: ['Internal Articles'],
      summary: 'Create an internal article',
      description:
        'You can create a new internal article by making a POST request to `https://api.intercom.io/internal_articles`.\n\nRequires the `read_write_articles_scope` OAuth scope.\n',
      successDescription: 'internal article created',
    })
    .input(CreateInternalArticleRequestSchema)
    .output(InternalArticleSchema),
  getInternalArticlesInternalArticleId: oc
    .route({
      method: 'GET',
      path: '/internal_articles/{internal_article_id}',
      tags: ['Internal Articles'],
      summary: 'Retrieve an internal article',
      description:
        'You can fetch the details of a single internal article by making a GET request to `https://api.intercom.io/internal_articles/<id>`.\n\nRequires the `read_articles_scope` or `read_write_articles_scope` OAuth scope.\n',
      successDescription: 'Internal article found',
    })
    .input(
      v.object({
        internal_article_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(InternalArticleSchema),
  putInternalArticlesInternalArticleId: oc
    .route({
      method: 'PUT',
      path: '/internal_articles/{internal_article_id}',
      tags: ['Internal Articles'],
      summary: 'Update an internal article',
      description:
        'You can update the details of a single internal article by making a PUT request to `https://api.intercom.io/internal_articles/<id>`.\n\nFields you leave out keep their current values.\n\nRequires the `read_write_articles_scope` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(
      v.object({
        internal_article_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description('The title of the article.'),
            v.metadata({ examples: ['Thanks for everything'] }),
          ),
        ),
        body: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The content of the article in HTML. Mutually exclusive with `body_markdown`.',
            ),
          ),
        ),
        body_markdown: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The content of the article in markdown. An alternative to `body` — you can provide content as markdown instead of HTML. Mutually exclusive with `body` and `json_blocks`.',
            ),
            v.metadata({ examples: ['## Updated\n\nNew content.\n'] }),
          ),
        ),
        json_blocks: v.optional(
          v.pipe(
            v.array(v.object({})),
            v.description(
              'The content of the article as a list of content blocks. Used only when `body` is not provided. Cannot be combined with `body_markdown`. If none of `body`, `body_markdown` and `json_blocks` is provided, the existing content is kept.',
            ),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.description('The locale of the article. If omitted, the existing locale is kept.'),
            v.metadata({ examples: ['en'] }),
          ),
        ),
        author_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the author of the article.'),
            v.metadata({ examples: [1295] }),
          ),
        ),
        owner_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the author of the article.'),
            v.metadata({ examples: [1295] }),
          ),
        ),
        folder_id: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'The ID of the folder to place this article in. Pass `null` to remove it from its folder. If omitted, the folder is unchanged.',
            ),
            v.metadata({ examples: [6] }),
          ),
        ),
        audience_ids: v.optional(
          v.pipe(
            v.nullable(v.array(v.pipe(v.number(), v.integer()))),
            v.description(
              'The list of audience IDs to target this internal article to for Fin AI Agent. Omitting the field leaves existing audience memberships unchanged (PATCH semantics). Pass `[]` to clear all audience memberships. Unknown audience IDs return a `404` error with no partial commit.',
            ),
            v.metadata({ examples: [[1, 2]] }),
          ),
        ),
        ai_chatbot_availability: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the internal article should be available for AI Chatbot (Fin).'),
            v.metadata({ examples: [true] }),
          ),
        ),
        ai_copilot_availability: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the internal article should be available for AI Copilot.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        ai_sales_agent_availability: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the internal article should be available for AI Sales Agent.'),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(InternalArticleSchema),
  deleteInternalArticlesInternalArticleId: oc
    .route({
      method: 'DELETE',
      path: '/internal_articles/{internal_article_id}',
      tags: ['Internal Articles'],
      summary: 'Delete an internal article',
      description:
        'You can delete a single internal article by making a DELETE request to `https://api.intercom.io/internal_articles/<id>`.\n\nRequires the `read_write_articles_scope` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(
      v.object({
        internal_article_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(DeletedInternalArticleObjectSchema),
  postInternalArticlesInternalArticleIdTags: oc
    .route({
      method: 'POST',
      path: '/internal_articles/{internal_article_id}/tags',
      tags: ['Internal Articles', 'Tags'],
      summary: 'Add a tag to an internal article',
      description:
        'Apply an existing tag to an internal article. Returns the tag that was applied.\n\nThe tag must already exist in the workspace (create tags with the Tags API),\nand the authenticating teammate must have the `manage_knowledge_base_content`\npermission.\n\nRequires the `read_write_articles_scope` OAuth scope.\n',
      successDescription: 'Tag applied',
    })
    .input(
      v.object({
        internal_article_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.description('The unique identifier of the tag to apply, as given by Intercom.'),
          v.metadata({ examples: ['7522907'] }),
        ),
        admin_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional id of the teammate to attribute the tagging to. Defaults to the authenticating teammate. Does not affect authorization.',
            ),
            v.metadata({ examples: ['1234'] }),
          ),
        ),
      }),
    )
    .output(TagSchema),
  deleteInternalArticlesInternalArticleIdTagsId: oc
    .route({
      method: 'DELETE',
      path: '/internal_articles/{internal_article_id}/tags/{id}',
      tags: ['Internal Articles', 'Tags'],
      summary: 'Remove a tag from an internal article',
      description:
        'Remove a tag from an internal article. Returns the tag that was removed, with\nnull `applied_at` and `applied_by`.\n\nThe authenticating teammate must have the `manage_knowledge_base_content`\npermission.\n\nRequires the `read_write_articles_scope` OAuth scope.\n',
      successDescription: 'Tag removed',
    })
    .input(
      v.object({
        internal_article_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.string(),
        admin_id: v.optional(v.string()),
      }),
    )
    .output(TagSchema),
  getInternalArticlesSearch: oc
    .route({
      method: 'GET',
      path: '/internal_articles/search',
      tags: ['Internal Articles'],
      summary: 'Search for internal articles',
      description:
        'You can search for internal articles by making a GET request to `https://api.intercom.io/internal_articles/search`.\n\nRequires the `read_write_articles_scope` OAuth scope.\n',
      successDescription: 'Search successful',
    })
    .input(
      v.object({
        folder_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
      }),
    )
    .output(InternalArticleSearchResponseSchema),
  getFolders: oc
    .route({
      method: 'GET',
      path: '/folders',
      tags: ['Folders'],
      summary: 'List all folders',
      description:
        'You can fetch a list of all folders for organizing content by making a GET request to `https://api.intercom.io/folders`.\n\nRequires the `read_articles_scope` or `read_write_articles_scope` OAuth scope.\n',
      successDescription:
        'successful. `pages.page` and `pages.per_page` are returned as strings when you send `page` and `per_page` in the request, and as integers otherwise.',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [50] }),
          ),
        ),
        parent_folder_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          type: v.pipe(v.literal('list'), v.metadata({ examples: ['list'] })),
          data: v.pipe(
            v.array(FolderSchema),
            v.description(
              'The folders on this page. Unlike when you retrieve a single folder, the keys `description`, `emoji` and `parent_folder_id` are omitted when they are `null`.',
            ),
          ),
          total_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Total number of folders'),
            v.metadata({ examples: [2] }),
          ),
          pages: PagesLinkSchema,
        }),
      ),
    ),
  postFolders: oc
    .route({
      method: 'POST',
      path: '/folders',
      tags: ['Folders'],
      summary: 'Create a folder',
      description:
        'You can create a new folder for organizing content by making a POST request to `https://api.intercom.io/folders`.\n\nRequires the `read_write_articles_scope` OAuth scope.\n',
      successDescription: 'folder created',
    })
    .input(
      v.object({
        folder: v.object({
          name: v.pipe(
            v.string(),
            v.description('The name of the folder'),
            v.metadata({ examples: ['Product Documentation'] }),
          ),
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('The description of the folder'),
              v.metadata({ examples: ['Internal product documentation'] }),
            ),
          ),
          emoji: v.optional(
            v.pipe(
              v.string(),
              v.description('An emoji for the folder'),
              v.metadata({ examples: ['📚'] }),
            ),
          ),
          parent_folder_id: v.optional(
            v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description('The ID of the parent folder'),
              v.metadata({ examples: [null] }),
            ),
          ),
        }),
      }),
    )
    .output(FolderSchema),
  getFoldersId: oc
    .route({
      method: 'GET',
      path: '/folders/{id}',
      tags: ['Folders'],
      summary: 'Retrieve a folder',
      description:
        'You can fetch the details of a single folder by making a GET request to `https://api.intercom.io/folders/<id>`.\n\nRequires the `read_articles_scope` or `read_write_articles_scope` OAuth scope.\n',
      successDescription: 'folder found',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(FolderSchema),
  putFoldersId: oc
    .route({
      method: 'PUT',
      path: '/folders/{id}',
      tags: ['Folders'],
      summary: 'Update a folder',
      description:
        'You can update a folder by making a PUT request to `https://api.intercom.io/folders/<id>`.\n\nFields you leave out keep their current values. Send `parent_folder_id` as `null` to move the folder to the top level. Folder names longer than 191 characters are truncated.\n\nRequires the `read_write_articles_scope` OAuth scope.\n',
      successDescription: 'folder updated',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        folder: v.partial(
          v.object({
            name: v.pipe(
              v.string(),
              v.description('The name of the folder'),
              v.metadata({ examples: ['Updated Product Documentation'] }),
            ),
            description: v.pipe(
              v.string(),
              v.description('The description of the folder'),
              v.metadata({ examples: ['Updated internal product documentation'] }),
            ),
            emoji: v.pipe(
              v.string(),
              v.description('An emoji for the folder'),
              v.metadata({ examples: ['📖'] }),
            ),
            parent_folder_id: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description(
                'The ID of the parent folder. Send `null` to move the folder to the top level. If omitted, the parent folder is unchanged.',
              ),
              v.metadata({ examples: [null] }),
            ),
          }),
        ),
      }),
    )
    .output(FolderSchema),
  deleteFoldersId: oc
    .route({
      method: 'DELETE',
      path: '/folders/{id}',
      tags: ['Folders'],
      summary: 'Delete a folder',
      description:
        'You can delete a folder (if it contains no content) by making a DELETE request to `https://api.intercom.io/folders/<id>`.\n\nRequires the `read_write_articles_scope` OAuth scope.\n',
      successDescription: 'folder deleted',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(DeletedFolderObjectSchema),
  getIpAllowlist: oc
    .route({
      method: 'GET',
      path: '/ip_allowlist',
      tags: ['IP Allowlist'],
      summary: 'Get IP allowlist settings',
      description:
        'Retrieve the current IP allowlist configuration for the workspace.\n\nRequires the `manage_ip_allowlist` OAuth scope.\n',
      successDescription: 'Successful response',
    })
    .output(IpAllowlistSchema),
  putIpAllowlist: oc
    .route({
      method: 'PUT',
      path: '/ip_allowlist',
      tags: ['IP Allowlist'],
      summary: 'Update IP allowlist settings',
      description:
        'Update the IP allowlist configuration for the workspace.\n\nBoth `enabled` and `ip_allowlist` are optional. A field you omit is left unchanged, and a request with neither returns the current settings without changing anything. Sending `null` for a field is the same as omitting it.\n\nEvery non-blank `ip_allowlist` entry must be an IPv4 address or an IPv4 range in CIDR notation. Blank entries are ignored and surrounding whitespace is trimmed. Any other entry, including an IPv6 address, returns a 422 `parameter_invalid` error.\n\nWhen the update leaves the allowlist enabled with at least one entry, the request must come from an IPv4 address that is on the list. A request from an IPv6 address can never match an IPv4 allowlist, so it returns the lockout 422 below.\n\nRequires the `manage_ip_allowlist` OAuth scope.\n\n{% admonition type="warning" name="Lockout Protection" %}\n  The API will reject updates that would lock out the caller\'s IP address. Ensure your current IP is included in the allowlist when enabling the feature.\n{% /admonition %}\n',
      successDescription: 'Successful response',
    })
    .input(IpAllowlistSchema)
    .output(IpAllowlistSchema),
  getCompanies: oc
    .route({
      method: 'GET',
      path: '/companies',
      tags: ['Companies'],
      summary: 'Retrieve companies',
      description:
        'You can fetch a single company by passing in `company_id` or `name`.\n\n  `https://api.intercom.io/companies?name={name}`\n\n  `https://api.intercom.io/companies?company_id={company_id}`\n\nYou can fetch all companies and filter by `segment_id` or `tag_id` as a query parameter.\n\n  `https://api.intercom.io/companies?tag_id={tag_id}`\n\n  `https://api.intercom.io/companies?segment_id={segment_id}`\n\nThe list is paged by page number. There is a limit of 10,000 companies; beyond that the request returns a `400` error and you should use the scroll endpoint instead.\n',
      successDescription: 'Successful',
    })
    .input(
      v.object({
        name: v.optional(v.string()),
        company_id: v.optional(v.string()),
        tag_id: v.optional(v.string()),
        segment_id: v.optional(v.string()),
        type: v.optional(v.picklist(['user', 'users'])),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 60 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(60),
          ),
        ),
      }),
    )
    .output(v.union([CompanySchema, CompanyListSchema, CompanyUserListSchema])),
  postCompanies: oc
    .route({
      method: 'POST',
      path: '/companies',
      tags: ['Companies'],
      summary: 'Create or Update a company',
      description:
        'You can create or update a company.\n\nCompanies will be only visible in Intercom when there is at least one associated user.\n\nCompanies are looked up via `company_id` in a `POST` request, if not found via `company_id`, the new company will be created, if found, that company will be updated.\n\nYou must send either `company_id` or `id`. A request with neither returns a `400` error.\n\nEvery custom attribute you send must already exist in your workspace. Sending one that doesn\'t returns a `400` error.\n\n{% admonition type="warning" name="Using `company_id`" %}\n  You can set a unique `company_id` value when creating a company. However, it is not possible to update `company_id`. Be sure to set a unique value once upon creation of the company.\n{% /admonition %}\n\nRequires the `write_users_companies` OAuth scope.\n',
      successDescription: 'Successful',
    })
    .input(CreateOrUpdateCompanyRequestSchema)
    .output(CompanySchema),
  getCompaniesCompanyId: oc
    .route({
      method: 'GET',
      path: '/companies/{company_id}',
      tags: ['Companies'],
      summary: 'Retrieve a company by ID',
      description: 'You can fetch a single company.',
      successDescription: 'Successful',
    })
    .input(
      v.object({
        company_id: v.string(),
        type: v.optional(v.picklist(['user', 'users'])),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 60 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(60),
          ),
        ),
      }),
    )
    .output(v.union([CompanySchema, CompanyUserListSchema])),
  putCompaniesCompanyId: oc
    .route({
      method: 'PUT',
      path: '/companies/{company_id}',
      tags: ['Companies'],
      summary: 'Update a company',
      description:
        'You can update a single company using the Intercom provisioned `id`.\n\nEvery custom attribute you send must already exist in your workspace. Sending one that doesn\'t returns a `400` error.\n\nYou can also send this request with `PATCH`; it behaves the same as `PUT`.\n\n{% admonition type="warning" name="Using `company_id`" %}\n  When updating a company it is not possible to update `company_id`. This can only be set once upon creation of the company.\n{% /admonition %}\n\nRequires the `write_users_companies` OAuth scope.\n',
      successDescription: 'Successful',
    })
    .input(
      v.object({
        company_id: v.string(),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the Company. Leading and trailing whitespace is removed.'),
            v.metadata({ examples: ['Intercom'] }),
          ),
        ),
        update_last_request_at: v.optional(
          v.pipe(
            v.boolean(),
            v.description("Set to true to update the company's last seen time to now."),
            v.metadata({ examples: [true] }),
          ),
        ),
        plan: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the plan you have associated with the company.'),
            v.metadata({ examples: ['Enterprise'] }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of employees in this company.'),
            v.metadata({ examples: [100] }),
          ),
        ),
        website: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The URL for this company's website. Please note that the value specified here is not validated. Accepts any string.",
            ),
            v.metadata({ examples: ['https://www.example.com'] }),
          ),
        ),
        industry: v.optional(
          v.pipe(
            v.string(),
            v.description('The industry that this company operates in.'),
            v.metadata({ examples: ['Manufacturing'] }),
          ),
        ),
        custom_attributes: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.union([
                v.nullable(v.string()),
                v.pipe(v.number(), v.integer()),
                v.number(),
                v.boolean(),
              ]),
            ),
            v.description(
              "Values for custom attributes that already exist in your workspace. Each value can be a string, integer, number, boolean or null. Arrays and objects aren't accepted.",
            ),
            v.metadata({
              examples: [{ paid_subscriber: true, monthly_spend: 155.5, team_mates: 9 }],
            }),
          ),
        ),
        remote_created_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The time the company was created by you.'),
            v.metadata({ examples: [1394531169] }),
          ),
        ),
        monthly_spend: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'How much revenue the company generates for your business. Floats are truncated to whole integers, so 155.98 is stored as 155. A value above 2147483647 (2**31-1) is stored as 0. 2147483647 itself, or a value of -2147483648 or below, returns a `422` error.',
            ),
            v.metadata({ examples: [1000] }),
          ),
        ),
      }),
    )
    .output(CompanySchema),
  deleteCompaniesCompanyId: oc
    .route({
      method: 'DELETE',
      path: '/companies/{company_id}',
      tags: ['Companies'],
      summary: 'Delete a company',
      description:
        'Delete a single company.\n\nThe company record is kept in your workspace, but all contacts are detached. The contacts themselves are not deleted. Detaching contacts is permanent and can\'t be reversed. These changes may take some time to be reflected in your workspace.\n\nThe response returns `"deleted": true` as soon as the request is accepted; the contacts are detached in the background. A `company.deleted` webhook is sent after that work finishes, so it arrives some time after the response. No webhook is sent for a company that has no contacts attached, because there is nothing to detach.\n\n{% admonition type="warning" %}\nThird-party integrations that sync companies into Intercom (for example, Salesforce or Chargebee) will recreate any company deleted through this endpoint on their next sync. To prevent recreation, remove or filter the company at the source integration before deleting it via the API.\n{% /admonition %}\n\nRequires the `write_users_companies` OAuth scope.\n',
      successDescription: 'Successful',
    })
    .input(v.object({ company_id: v.string() }))
    .output(DeletedCompanyObjectSchema),
  getCompaniesCompanyIdContacts: oc
    .route({
      method: 'GET',
      path: '/companies/{company_id}/contacts',
      tags: ['Companies', 'Contacts'],
      summary: 'List attached contacts',
      description:
        'You can fetch a list of all contacts that belong to a company.\n\nRequires the `read_users_companies` OAuth scope.\n',
      successDescription: 'Successful',
    })
    .input(
      v.object({
        company_id: v.string(),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        starting_after: v.optional(v.string()),
        include_merge_history: v.optional(v.string()),
      }),
    )
    .output(CompanyAttachedContactsSchema),
  getCompaniesCompanyIdSegments: oc
    .route({
      method: 'GET',
      path: '/companies/{company_id}/segments',
      tags: ['Companies'],
      summary: 'List attached segments for companies',
      description:
        'You can fetch a list of all segments that belong to a company.\n\nRequires the `read_users_companies` OAuth scope.\n',
      successDescription: 'Successful',
    })
    .input(v.object({ company_id: v.string() }))
    .output(CompanyAttachedSegmentsSchema),
  getCompaniesCompanyIdNotes: oc
    .route({
      method: 'GET',
      path: '/companies/{company_id}/notes',
      tags: ['Notes', 'Companies'],
      summary: 'List all company notes',
      description:
        'You can fetch a list of notes that are associated to a company.\n\nRequires the `read_users_companies` OAuth scope.\n',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        company_id: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        order: v.optional(v.picklist(['asc', 'desc'])),
      }),
    )
    .output(NoteListSchema),
  postCompaniesCompanyIdNotes: oc
    .route({
      method: 'POST',
      path: '/companies/{company_id}/notes',
      tags: ['Notes', 'Companies'],
      summary: 'Create a company note',
      description:
        'You can add a note to a single company.\n\nRequires the `write_users_companies` OAuth scope.\n',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        company_id: v.string(),
        body: v.pipe(
          v.string(),
          v.description('The text of the note.'),
          v.metadata({ examples: ['New note'] }),
        ),
        admin_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique identifier of the admin creating the note. If not provided, defaults to the admin associated with the access token.',
            ),
            v.metadata({ examples: ['991267583'] }),
          ),
        ),
      }),
    )
    .output(NoteSchema),
  postCompaniesSearch: oc
    .route({
      method: 'POST',
      path: '/companies/search',
      tags: ['Companies'],
      summary: 'Search companies',
      description:
        "You can search for companies by the value of their attributes in order to fetch exactly the companies you want.\n\nTo search for companies, send a `POST` request to `https://api.intercom.io/companies/search`, with a query object in the body defining your filters.\n\nNote that the API does not include companies who have no associated users in search results.\n\n{% admonition type=\"warning\" name=\"Optimizing search queries\" %}\n  Search queries can be complex, so optimizing them can help the performance of your search.\n  Use the `AND` and `OR` operators to combine multiple filters to get the exact results you need and utilize\n  pagination to limit the number of results returned. The default is `15` results per page.\n  See the [pagination section](https://developers.intercom.com/docs/build-an-integration/learn-more/rest-apis/pagination/#example-search-conversations-request) for more details on how to use the `starting_after` param.\n{% /admonition %}\n\n### Nesting & Limitations\n\nYou can nest these filters in order to get even more granular insights that pinpoint exactly what you need. Example: (1 OR 2) AND (3 OR 4).\nThere are some limitations to the amount of multiple's there can be:\n* There's a limit of max 2 nested filters\n* There's a limit of max 15 filters for each AND or OR group\n\n### Accepted Fields\n\nMost keys listed as part of the Companies Model are searchable. The value you search for has to match the accepted type, otherwise the query will fail (ie. as `created_at` accepts a date, the `value` cannot be a string such as `\"foobar\"`).\n\n| Field                              | Type                           |\n| ---------------------------------- | ------------------------------ |\n| company_id                         | String                         |\n| name                               | String                         |\n| created_at                         | Date (UNIX Timestamp)          |\n| updated_at                         | Date (UNIX Timestamp)          |\n| remote_created_at                  | Date (UNIX Timestamp)          |\n| last_request_at                    | Date (UNIX Timestamp)          |\n| monthly_spend                      | Integer                        |\n| session_count                      | Integer                        |\n| user_count                         | Integer                        |\n| tag_id                             | String                         |\n| custom_attributes.{attribute_name} | String                         |\n\nThe `plan.id` and `plan.name` fields are not searchable and return a `400` error with code `invalid_field`.\n\n### Accepted Operators\n\nThe table below shows the operators you can use to define how you want to search for the value. The operator should be put in as a string (`\"=\"`). The operator has to be compatible with the field's type (eg. you cannot search with `>` for a given string value as it's only compatible for integer's and dates). Searching by `tag_id` supports only the `=` and `!=` operators. The `IN` and `NIN` operators are not supported for Date fields.\n\n| Operator | Valid Types                      | Description                                                      |\n| :------- | :------------------------------- | :--------------------------------------------------------------- |\n| =        | All                              | Equals                                                           |\n| !=       | All                              | Doesn't Equal                                                    |\n| IN       | All except Date and tag_id       | In<br>Shortcut for `OR` queries<br>Values must be in Array       |\n| NIN      | All except Date and tag_id       | Not In<br>Shortcut for `OR !` queries<br>Values must be in Array |\n| >        | Integer<br>Date (UNIX Timestamp) | Greater than                                                     |\n| <       | Integer<br>Date (UNIX Timestamp) | Lower than                                                       |\n| ~        | String                           | Contains                                                         |\n| !~       | String                           | Doesn't Contain                                                  |\n| ^        | String                           | Starts With                                                      |\n| $        | String                           | Ends With                                                        |\n\n### Sorting\n\nPass an optional `sort` object with a `field` and an `order` (`ascending` or `descending`; defaults to `descending`) to order the results. An invalid `order` returns a `400` error with code `invalid_sort_order`. `tag_id` can be used as a filter but not as a sort field.\n\n### Pagination\n\nPass an optional `pagination` object with `per_page` and `starting_after`. `per_page` defaults to 15 and must be between 1 and 150; anything else returns a `400` error with code `invalid_per_page`. Take `starting_after` from `pages.next` in the previous response, and send it with the same `sort` you used for that response. A cursor from a sort on a text field such as `name`, sent with a sort on a number or date field (or the other way round), returns a `400` error with code `client_error`. Leaving out `sort` sorts by `last_request_at`, a date. A cursor sent with a different sort of the same kind is accepted, but the page it returns doesn't follow on from the previous one.\n\nRequires the `read_users_companies` OAuth scope.\n",
      successDescription: 'successful',
    })
    .input(CompanySearchRequestSchema)
    .output(CompanySearchResponseSchema),
  postCompaniesList: oc
    .route({
      method: 'POST',
      path: '/companies/list',
      tags: ['Companies'],
      summary: 'List all companies',
      description:
        'You can list companies. The company list is sorted by the `last_request_at` field and by default is ordered descending, most recently requested first.\n\nNote that the API does not include companies who have no associated users in list responses.\n\nWhen using the Companies endpoint and the pages object to iterate through the returned companies, there is a limit of 10,000 Companies that can be returned. If you need to list or iterate on more than 10,000 Companies, please use the [Scroll API](https://developers.intercom.com/reference#iterating-over-all-companies). Going past that limit returns a `400` error with code `bad_request`.\n{% admonition type="warning" name="Pagination" %}\n  This endpoint pages by page number, not by cursor. Use the `page` and `per_page` query parameters, and the `page`, `total_pages` and `next` values in the `pages` object of the response. The default is `15` results per page.\n  See the [pagination section](https://developers.intercom.com/docs/build-an-integration/learn-more/rest-apis/pagination/#pagination-for-list-apis) for more details.\n{% /admonition %}\n\nRequires the `read_users_companies` or `write_users_companies` OAuth scope.\n',
      successDescription: 'Successful',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 60 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(60),
          ),
        ),
        order: v.optional(v.picklist(['asc', 'desc'])),
      }),
    )
    .output(CompanyListSchema),
  getCompaniesScroll: oc
    .route({
      method: 'GET',
      path: '/companies/scroll',
      tags: ['Companies'],
      summary: 'Scroll over all companies',
      description:
        '      The `list all companies` functionality does not work well for huge datasets, and can result in errors and performance problems when paging deeply. The Scroll API provides an efficient mechanism for iterating over all companies in a dataset.\n\n- Each app can only have 1 scroll open at a time. Starting a second one returns a `400` error with code `scroll_exists`.\n- If the scroll isn\'t used for 1 minute, it expires and calls with that scroll param return a `404` error with code `not_found`.\n- If the end of the scroll is reached, `data` will be empty and the scroll parameter will expire.\n\nThe response always has `pages` and `total_count` set to `null`. Use `scroll_param` to fetch the next page.\n\n{% admonition type="info" name="Scroll Parameter" %}\n  You can get the first page of companies by simply sending a GET request to the scroll endpoint.\n  For subsequent requests you will need to use the scroll parameter from the response.\n{% /admonition %}\n{% admonition type="danger" name="Scroll network timeouts" %}\n  Since scroll is often used on large datasets network errors such as timeouts can be encountered. When this occurs you will see a HTTP 500 error with the following message:\n  "Request failed due to an internal network error. Please restart the scroll operation."\n  If this happens, you will need to restart your scroll query: It is not possible to continue from a specific point when using scroll.\n{% /admonition %}\n\nRequires the `read_users_companies` OAuth scope.\n',
      successDescription: 'Successful',
    })
    .input(v.object({ scroll_param: v.optional(v.string()) }))
    .output(CompanyScrollSchema),
  getContactsContactIdCompanies: oc
    .route({
      method: 'GET',
      path: '/contacts/{contact_id}/companies',
      tags: ['Contacts', 'Companies'],
      summary: 'List attached companies for contact',
      description: 'You can fetch a list of companies that are associated to a contact.',
      successDescription: 'successful',
    })
    .input(
      v.object({
        contact_id: v.string(),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ examples: [1], default: 1 }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 60 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(60),
              ),
              '50',
            ),
            v.metadata({ examples: [50], default: 50 }),
          ),
        ),
        order: v.optional(
          v.pipe(
            v.optional(v.picklist(['asc', 'desc']), 'desc'),
            v.metadata({ examples: ['desc'] }),
          ),
        ),
      }),
    )
    .output(ContactAttachedCompaniesSchema),
  postContactsContactIdCompanies: oc
    .route({
      method: 'POST',
      path: '/contacts/{contact_id}/companies',
      tags: ['Companies', 'Contacts'],
      summary: 'Attach a Contact to a Company',
      description:
        'You can attach a company to a single contact.\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
      successDescription: 'Successful',
    })
    .input(
      v.object({
        contact_id: v.string(),
        id: v.pipe(
          v.string(),
          v.description('The unique identifier for the company which is given by Intercom'),
          v.metadata({ examples: ['58a430d35458202d41b1e65b'] }),
        ),
      }),
    )
    .output(CompanySchema),
  deleteContactsContactIdCompaniesCompanyId: oc
    .route({
      method: 'DELETE',
      path: '/contacts/{contact_id}/companies/{company_id}',
      tags: ['Companies', 'Contacts'],
      summary: 'Detach a contact from a company',
      description:
        'You can detach a company from a single contact.\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
      successDescription: 'Successful',
    })
    .input(v.object({ contact_id: v.string(), company_id: v.string() }))
    .output(CompanySchema),
  getContactsContactIdNotes: oc
    .route({
      method: 'GET',
      path: '/contacts/{contact_id}/notes',
      tags: ['Notes', 'Contacts'],
      summary: 'List all notes',
      description:
        'You can fetch a list of notes that are associated to a contact.\n\nRequires the `read_users_companies` or `read_write_users` OAuth scope.\n',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        contact_id: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        order: v.optional(v.picklist(['asc', 'desc'])),
      }),
    )
    .output(NoteListSchema),
  postContactsContactIdNotes: oc
    .route({
      method: 'POST',
      path: '/contacts/{contact_id}/notes',
      tags: ['Notes', 'Contacts'],
      summary: 'Create a note',
      description:
        'You can add a note to a single contact.\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        contact_id: v.string(),
        body: v.pipe(
          v.string(),
          v.description('The text of the note.'),
          v.metadata({ examples: ['New note'] }),
        ),
        admin_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The unique identifier of a given admin.'),
            v.metadata({ examples: ['123'] }),
          ),
        ),
      }),
    )
    .output(NoteSchema),
  getContactsContactIdSegments: oc
    .route({
      method: 'GET',
      path: '/contacts/{contact_id}/segments',
      tags: ['Contacts', 'Segments'],
      summary: 'List attached segments for contact',
      description:
        'You can fetch a list of segments that are associated to a contact.\n\nRequires the `read_users_companies` or `read_write_users` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(v.object({ contact_id: v.string() }))
    .output(ContactSegmentsSchema),
  getContactsContactIdSubscriptions: oc
    .route({
      method: 'GET',
      path: '/contacts/{contact_id}/subscriptions',
      tags: ['Contacts', 'Subscription Types'],
      summary: 'List subscriptions for a contact',
      description:
        "You can fetch a list of subscription types that are attached to a contact. These can be subscriptions that a user has 'opted-in' to or has 'opted-out' from, depending on the subscription type.\nThis will return a list of Subscription Type objects that the contact is associated with.\n\nThe data property will show a combined list of:\n\n  1.Opt-out subscription types that the user has opted-out from.\n  2.Opt-in subscription types that the user has opted-in to receiving.\n\n**Note:** This endpoint only returns subscriptions where the contact has explicitly configured their preference. Subscriptions that are in the default state — where the contact has not made an explicit opt-in or opt-out choice — are not included in the response.\n",
      successDescription: 'Successful',
    })
    .input(v.object({ contact_id: v.string() }))
    .output(SubscriptionTypeListSchema),
  postContactsContactIdSubscriptions: oc
    .route({
      method: 'POST',
      path: '/contacts/{contact_id}/subscriptions',
      tags: ['Subscription Types', 'Contacts'],
      summary: 'Add subscription to a contact',
      description:
        'You can add a specific subscription to a contact. In Intercom, we have two different subscription types based on user consent - opt-out and opt-in:\n\n  1.Attaching a contact to an opt-out subscription type will opt that user out from receiving messages related to that subscription type.\n\n  2.Attaching a contact to an opt-in subscription type will opt that user in to receiving messages related to that subscription type.\n\nThis will return a subscription type model for the subscription type that was added to the contact.\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
      successDescription: 'Successful',
    })
    .input(
      v.object({
        contact_id: v.string(),
        id: v.pipe(
          v.string(),
          v.description('The unique identifier for the subscription which is given by Intercom'),
          v.metadata({ examples: ['37846'] }),
        ),
        consent_type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Ignored. Whether the contact is opted in or out is decided by the subscription type's own `consent_type`, not by this value.",
            ),
            v.metadata({ examples: ['opt_in'] }),
          ),
        ),
      }),
    )
    .output(SubscriptionTypeSchema),
  deleteContactsContactIdSubscriptionsSubscriptionId: oc
    .route({
      method: 'DELETE',
      path: '/contacts/{contact_id}/subscriptions/{subscription_id}',
      tags: ['Subscription Types', 'Contacts'],
      summary: 'Remove subscription from a contact',
      description:
        'You can remove a specific subscription from a contact. This will\nreturn a subscription type model for the subscription type that was removed\nfrom the contact.\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
      successDescription: 'Successful',
    })
    .input(v.object({ contact_id: v.string(), subscription_id: v.string() }))
    .output(SubscriptionTypeSchema),
  getContactsContactIdTags: oc
    .route({
      method: 'GET',
      path: '/contacts/{contact_id}/tags',
      tags: ['Contacts', 'Tags'],
      summary: 'List tags attached to a contact',
      description: 'You can fetch a list of all tags that are attached to a specific contact.',
      successDescription: 'successful',
    })
    .input(v.object({ contact_id: v.string() }))
    .output(TagListSchema),
  postContactsContactIdTags: oc
    .route({
      method: 'POST',
      path: '/contacts/{contact_id}/tags',
      tags: ['Tags', 'Contacts'],
      summary: 'Add tag to a contact',
      description:
        'You can tag a specific contact. This will return a tag object for\nthe tag that was added to the contact.\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(
      v.object({
        contact_id: v.string(),
        id: v.pipe(
          v.string(),
          v.description('The unique identifier for the tag which is given by Intercom'),
          v.metadata({ examples: ['7522907'] }),
        ),
      }),
    )
    .output(TagSchema),
  deleteContactsContactIdTagsTagId: oc
    .route({
      method: 'DELETE',
      path: '/contacts/{contact_id}/tags/{tag_id}',
      tags: ['Tags', 'Contacts'],
      summary: 'Remove tag from a contact',
      description:
        'You can remove tag from a specific contact. This will return a\ntag object for the tag that was removed from the contact.\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(v.object({ contact_id: v.string(), tag_id: v.string() }))
    .output(TagSchema),
  getContactsDeleted: oc
    .route({
      method: 'GET',
      path: '/contacts/deleted',
      tags: ['Contacts'],
      summary: 'List deleted contacts',
      description:
        'Fetch a paginated list of the contacts in your workspace that are no longer active,\nso you can recover ones whose `id`, `email`, or `external_id` you no longer have and\nthen permanently delete them. Each entry carries a `status` describing why the contact\nis inactive: `archived`, `blocked`, `merged`, `pending_deletion`, or `permanently_deleted`.\n`merged_into_id` is present only when `status` is `merged`, and `external_id` and `email`\nare `null` for `permanently_deleted` contacts.\n\nRequires the `read_users_companies` or `read_write_users` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(
      v.object({
        per_page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 150 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(150),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        escape_identity: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
      }),
    )
    .output(DeletedContactListSchema),
  getContactsContactId: oc
    .route({
      method: 'GET',
      path: '/contacts/{contact_id}',
      tags: ['Contacts'],
      summary: 'Get a contact',
      description:
        'You can fetch the details of a single contact.\n\n{% admonition type="info" name="Merged contacts return 410 Gone" %}\n  If a contact has been merged into another contact via the Merge endpoint (`POST /contacts/merge`), requesting it by its original ID will return **HTTP 410 Gone** with a `Link` header pointing to the canonical (merged-into) contact.\n\n  **Response headers:**\n  ```\n  Link: </contacts/{canonical_id}>; rel="canonical"\n  ```\n\n  **Response body:**\n  ```json\n  {\n    "type": "error.list",\n    "errors": [{ "code": "contact_merged", "message": "This contact has been merged. See the \'Link\' header for the canonical contact." }]\n  }\n  ```\n\n  The `Link` header contains the path to the final merge target, resolving multi-hop merge chains (up to 3 hops).\n{% /admonition %}\n\nRequires the `read_single_user`, `read_users_companies` or `read_write_users` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(
      v.object({
        contact_id: v.string(),
        include_merge_history: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        escape_identity: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
      }),
    )
    .output(ContactSchema),
  putContactsContactId: oc
    .route({
      method: 'PUT',
      path: '/contacts/{contact_id}',
      tags: ['Contacts', 'Custom Object Instances'],
      summary: 'Update a contact',
      description:
        'You can update an existing contact (ie. user or lead).\n\n{% admonition type="info" %}\n  This endpoint handles both **contact updates** and **custom object associations**.\n\n  See _`update a contact with an association to a custom object instance`_ in the request/response examples to see the custom object association format.\n{% /admonition %}\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(
      v.object({
        contact_id: v.string(),
        include_merge_history: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(ContactSchema),
  deleteContactsContactId: oc
    .route({
      method: 'DELETE',
      path: '/contacts/{contact_id}',
      tags: ['Contacts'],
      summary: 'Delete a contact',
      description:
        'You can delete a single contact.\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(v.object({ contact_id: v.string() }))
    .output(ContactDeletedSchema),
  postContactsMerge: oc
    .route({
      method: 'POST',
      path: '/contacts/merge',
      tags: ['Contacts'],
      summary: 'Merge a lead and a user',
      description:
        'You can merge a contact with a `role` of `lead` into a contact with a `role` of `user`.\n\n{% admonition type="warning" name="Merged contacts are not retrievable via the API" %}\n  Once a merge is completed, the source contact (`from`) is permanently removed from the active contact list. This means:\n  - **GET /contacts/{id}** — Requesting the source contact by its original ID returns `410 Gone` with a `Link` header pointing to the contact it was merged into. See [Get a contact](/docs/references/rest-api/api.intercom.io/contacts/showcontact).\n  - **POST /contacts/search** — The source contact will not appear in search results, including queries filtered by `updated_at`.\n  - **GET /contacts** — The source contact will not appear in list results.\n\n  Only the target contact (`into`) remains accessible. If your application stores contact IDs, update them to use the target contact\'s ID after a merge.\n{% /admonition %}\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(
      v.object({
        include_merge_history: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        from: v.pipe(
          v.string(),
          v.description(
            'The unique identifier for the contact to merge away from. Must be a lead.',
          ),
          v.metadata({ examples: ['5d70dd30de4efd54f42fd526'] }),
        ),
        into: v.pipe(
          v.string(),
          v.description('The unique identifier for the contact to merge into. Must be a user.'),
          v.metadata({ examples: ['5ba682d23d7cf92bef87bfd4'] }),
        ),
        skip_duplicate_validation: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to `true` to merge two contacts that are not duplicates (they share no matching email or phone).',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(ContactSchema),
  postContactsMergePreview: oc
    .route({
      method: 'POST',
      path: '/contacts/merge/preview',
      tags: ['Contacts'],
      summary: 'Preview a contact merge',
      description:
        "Preview the result of merging one contact into another without applying the merge. This is a read-only dry run: it reports whether the merge is allowed and, if so, exactly what would change, **without modifying any data**.\n\nSend the same `from` and `into` contact IDs you would pass to [Merge two contacts](/docs/references/rest-api/api.intercom.io/contacts/mergecontact). You can merge a contact with a `role` of `lead` into a contact with a `role` of `user`. You can optionally pass `custom_attribute_names` to include specific custom attributes in the previewed attribute changes.\n\n- When `allowed` is `true`, the response contains a `summary`: every attribute change (with the resulting value on the surviving contact) and, for each object type, two counts — `from`, how many are on the source contact and would move to the destination, and `into`, how many the destination already has. Counts are reported for conversations, tickets, phone calls, notes, and tags. `conversations` counts non-ticket conversations only; tickets are reported separately under `tickets`, and `phone_calls` is present only for phone-channel merges.\n- When `allowed` is `false`, the response contains `reasons`. Each reason has a stable `code` you can branch on and a human-readable `message` you can display.\n\n{% admonition type=\"warning\" name=\"Previewing non-duplicate contacts\" %}\nBy default a merge requires the two contacts to share an identifier (email or phone). Set `skip_duplicate_validation` to `true` to preview a merge of contacts that don't, the same rule the merge endpoint enforces.\n{% /admonition %}\n\nWhen `allowed` is `false`, `reasons[].code` is one of:\n\n| code | meaning |\n| --- | --- |\n| `source_same_as_target` | The source contact (`from`) and the destination contact (`into`) are the same contact. A contact can't be merged into itself. |\n| `invalid_merge_role_pair` | The `from`/`into` roles aren't mergeable. `into` must be a user. |\n| `no_shared_identifier` | The contacts share no email or phone. The source's phone also counts as shared when it matches the destination's WhatsApp number. Set `skip_duplicate_validation` to preview anyway. |\n| `facebook_user` | Facebook contacts can't be merged. |\n| `external_lead_channel_not_allowed` | The source is an external-channel lead that isn't eligible for merging. |\n| `mailing_list` | Contacts created from a mailing list can't be merged. |\n| `whatsapp_data_cannot_be_merged` | The WhatsApp number on the source contact can't be reassigned to the destination. |\n| `telegram_data_cannot_be_merged` | The Telegram sender on the source contact can't be reassigned to the destination. |\n| `ms_teams_data_cannot_be_merged` | The destination contact already has a Microsoft Teams sender for the same team as the source contact, so the source's sender can't be reassigned to it. |\n| `phone_data_cannot_be_merged` | The phone data on the source contact can't be reassigned to the destination. |\n\nRequires the `read_write_users` OAuth scope.\n",
      successDescription: 'successful',
    })
    .input(MergePreviewRequestSchema)
    .output(MergePreviewResponseSchema),
  postContactsSearch: oc
    .route({
      method: 'POST',
      path: '/contacts/search',
      tags: ['Contacts'],
      summary: 'Search contacts',
      description:
        'You can search for multiple contacts by the value of their attributes in order to fetch exactly who you want.\n\nTo search for contacts, you need to send a `POST` request to `https://api.intercom.io/contacts/search`.\n\nThis will accept a query object in the body which will define your filters in order to search for contacts.\n\n{% admonition type="warning" name="Optimizing search queries" %}\n  Search queries can be complex, so optimizing them can help the performance of your search.\n  Use the `AND` and `OR` operators to combine multiple filters to get the exact results you need and utilize\n  pagination to limit the number of results returned. The default is `50` results per page.\n  See the [pagination section](https://developers.intercom.com/docs/build-an-integration/learn-more/rest-apis/pagination/#example-search-conversations-request) for more details on how to use the `starting_after` param.\n{% /admonition %}\n### Merged Contacts\n\nContacts that have been merged (via POST /contacts/merge) are excluded from search results. If a contact was recently merged into another, it will no longer appear in queries filtered by `updated_at` or any other field. Only the target contact from the merge remains searchable.\n\n### Contact Creation Delay\n\nIf a contact has recently been created, there is a possibility that it will not yet be available when searching. This means that it may not appear in the response. This delay can take a few minutes. If you need to be instantly notified it is recommended to use webhooks and iterate to see if they match your search filters.\n\n### Nesting & Limitations\n\nYou can nest these filters in order to get even more granular insights that pinpoint exactly what you need. Example: (1 OR 2) AND (3 OR 4).\nThere are some limitations to the amount of multiple\'s there can be:\n* There\'s a limit of max 2 nested filters\n* There\'s a limit of max 15 filters for each AND or OR group\n* There\'s a limit of max 15 values in an `IN` or `NIN` array\n* `pagination.per_page` must be between 1 and 150\n\n### Searching for Timestamp Fields\n\nStandard timestamp fields and Date custom attributes behave differently.\n\n**Standard timestamp fields** (`created_at`, `updated_at`, `last_seen_at` etc.) are filtered on the exact second, in UTC. `=` matches only Contacts whose value is that exact second, and `>`, `<`, `>=` and `<=` compare against the exact instant you pass - the value is not rounded or truncated. These fields report a type of `datetime` on the Data Attributes endpoint. Note that `!=` also matches Contacts with no value set for the field.\n\n**Date custom attributes** are matched by calendar day, and the day boundary is always UTC regardless of your workspace\'s timezone. `=` matches the whole UTC day, `>` matches from the start of the *next* UTC day, and `<` matches everything before the start of that day. The `!=`, `>=`, `<=`, `IN` and `NIN` operators are not supported on these fields and return an error.\n\n**Example.** Searching for `created_at` greater than `1577869200` (January 1st, 2020 9:00 AM UTC) returns Contacts created after that exact instant. Passing the same value for a Date custom attribute truncates it to `1577836800` (January 1st, 2020 12:00 AM UTC), so those results begin from January 2nd, 2020 12:00 AM UTC.\n\nOnly search queries behave this way. Responses always carry the full UNIX timestamp, and sorting uses the full value.\n\n### Accepted Fields\n\nMost key listed as part of the Contacts Model are searchable, whether writeable or not. The value you search for has to match the accepted type, otherwise the query will fail (ie. as `created_at` accepts a date, the `value` cannot be a string such as `"foorbar"`).\n\n| Field                              | Type                           |\n| ---------------------------------- | ------------------------------ |\n| id                                 | String                         |\n| role                               | String<br>Accepts user or lead; contact is treated as lead |\n| name                               | String                         |\n| avatar                             | String                         |\n| owner_id                           | Integer                        |\n| email                              | String                         |\n| email_domain                       | String                         |\n| phone                              | String                         |\n| external_id                        | String                         |\n| created_at                         | Datetime (Unix timestamp in seconds) |\n| signed_up_at                       | Datetime (Unix timestamp in seconds) |\n| updated_at                         | Datetime (Unix timestamp in seconds) |\n| last_seen_at                       | Datetime (Unix timestamp in seconds) |\n| last_contacted_at                  | Datetime (Unix timestamp in seconds) |\n| last_replied_at                    | Datetime (Unix timestamp in seconds) |\n| last_email_opened_at               | Datetime (Unix timestamp in seconds) |\n| last_email_clicked_at              | Datetime (Unix timestamp in seconds) |\n| language_override                  | String                         |\n| browser                            | String                         |\n| browser_version                    | String                         |\n| browser_language                   | String                         |\n| os                                 | String                         |\n| location.country                   | String                         |\n| location.region                    | String                         |\n| location.city                      | String                         |\n| unsubscribed_from_emails           | Boolean                        |\n| marked_email_as_spam               | Boolean                        |\n| has_hard_bounced                   | Boolean                        |\n| phone_country                      | String                         |\n| slack_email                        | String                         |\n| fin_qualification_status           | String                         |\n| whatsapp_number                    | String<br>Only on workspaces with the WhatsApp integration |\n| ios_last_seen_at                   | Datetime (Unix timestamp in seconds) |\n| ios_app_version                    | String                         |\n| ios_device                         | String                         |\n| ios_os_version                     | String                         |\n| ios_app_name                       | String                         |\n| ios_sdk_version                    | String                         |\n| android_last_seen_at               | Datetime (Unix timestamp in seconds) |\n| android_app_version                | String                         |\n| android_device                     | String                         |\n| android_os_version                 | String                         |\n| android_app_name                   | String                         |\n| android_sdk_version                | String                         |\n| enabled_push_messaging             | Boolean                        |\n| segment_id                         | String                         |\n| tag_id                             | String                         |\n| custom_attributes.{attribute_name} | Matches the attribute\'s own type<br>(String, Integer, Float, Boolean or Date) |\n\nThe `ios_*` fields other than `ios_app_name` are searchable only once your workspace has been set up for the Intercom iOS SDK or has received a request from it, and the `android_*` fields other than `android_app_name` only once the same is true for the Android SDK. `enabled_push_messaging` needs either. Until then, they return an `invalid_field` error.\n\n### Accepted Operators\n\n{% admonition type="warning" name="Operators not supported on Date custom attributes" %}\n  Date custom attributes do not support the `!=`, `>=`, or `<=` operators. Using them returns a `422` error. Standard timestamp fields (`created_at`, `updated_at` etc.) do support these operators, and are filtered on the exact second.\n{% /admonition %}\n\nThe table below shows the operators you can use to define how you want to search for the value. The operator should be put in as a string (`"="`). Which operators are valid depends on the field\'s type - see the "Valid Types" column below. Searching by `tag_id` or `segment_id` supports only the `=` and `!=` operators, with a single ID string as the value.\n\nA `null` value is accepted only with `=` (matches Contacts with no value set) and `!=` (matches Contacts with any value set). An array value is accepted only with `IN` and `NIN`. String values must be shorter than 256 characters.\n\n| Operator | Valid Types                        | Description                                                            |\n| :------- | :---------------------------------- | :----------------------------------------------------------------------|\n| =        | All                                  | Equals                                                                  |\n| !=       | All except Date                      | Doesn\'t Equal<br>Also matches Contacts with no value set                |\n| IN       | All except Date, Datetime, tag_id and segment_id | In<br>Shortcut for `OR` queries<br>Values must be in Array              |\n| NIN      | All except Date, Datetime, tag_id and segment_id | Not In<br>Shortcut for `OR !` queries<br>Values must be in Array        |\n| >        | Integer<br>Float<br>Datetime<br>Date | Greater than<br>On Date custom attributes, matches from the start of the next day |\n| <        | Integer<br>Float<br>Datetime<br>Date | Lower than<br>On Date custom attributes, matches before the start of the day |\n| >=       | Integer<br>Float<br>Datetime         | Greater than or equal to<br>Not supported on Date custom attributes    |\n| <=       | Integer<br>Float<br>Datetime         | Lower than or equal to<br>Not supported on Date custom attributes      |\n| ~        | String                               | Contains                                                                |\n| !~       | String                               | Doesn\'t Contain                                                         |\n| ^        | String                               | Starts With                                                             |\n| $        | String                               | Ends With                                                               |\n\nRequires the `read_users_companies` or `read_write_users` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(
      v.object({
        include_merge_history: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        escape_identity: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        query: v.union([SingleFilterSearchRequestSchema, MultipleFilterSearchRequestSchema]),
        pagination: v.optional(StartingAfterPagingSchema),
        sort: v.optional(
          v.pipe(
            v.object({
              field: v.optional(
                v.pipe(
                  v.string(),
                  v.description('The field to sort the results on.'),
                  v.metadata({ examples: ['created_at'] }),
                ),
              ),
              order: v.pipe(
                v.optional(v.picklist(['ascending', 'descending']), 'descending'),
                v.description(
                  'The order to sort the results in. Defaults to `descending` when omitted. Values other than `ascending` or `descending` return a `400` error with code `invalid_sort_order`.',
                ),
                v.metadata({ examples: ['descending'] }),
              ),
            }),
            v.description('An optional object to sort the results by.'),
          ),
        ),
      }),
    )
    .output(ContactListSchema),
  getContactsActivities: oc
    .route({
      method: 'GET',
      path: '/contacts/activities',
      tags: ['Contacts'],
      summary: 'List all contact activities',
      description:
        'You can fetch a list of contact activity events for your workspace, such as when contacts are created, role updated, merged, or deleted. Events are returned oldest first.\n\nIf the activity store can\'t be read, this endpoint returns `200` with an empty `data` array and no `pages.next`, the same response as when there are no new events.\n\n{% admonition type="warning" name="Pagination" %}\n  You can use pagination to limit the number of results returned. The default is `50` results per page, with a maximum of `150`.\n  See the [pagination section](https://developers.intercom.com/docs/build-an-integration/learn-more/rest-apis/pagination/#pagination-for-list-apis) for more details on how to use the `starting_after` param.\n{% /admonition %}\n\nRequires the `read_users_companies` or `read_write_users` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(
      v.object({
        per_page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 150 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(150),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        starting_after: v.optional(v.string()),
      }),
    )
    .output(ContactActivityListSchema),
  getContacts: oc
    .route({
      method: 'GET',
      path: '/contacts',
      tags: ['Contacts'],
      summary: 'List all contacts',
      description:
        'You can fetch a list of all contacts (ie. users or leads) in your workspace.\n{% admonition type="info" name="Merged contacts" %}\n  Contacts that have been merged (via POST /contacts/merge) will not appear in list results. Only the target contact from the merge remains accessible.\n{% /admonition %}\n{% admonition type="warning" name="Pagination" %}\n  You can use pagination to limit the number of results returned. The default is `10` results per page, with a maximum of `150`.\n  See the [pagination section](https://developers.intercom.com/docs/build-an-integration/learn-more/rest-apis/pagination/#pagination-for-list-apis) for more details on how to use the `starting_after` param.\n{% /admonition %}\n\nRequires the `read_users_companies` or `read_write_users` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(
      v.object({
        include_merge_history: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        escape_identity: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 150 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(150),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        starting_after: v.optional(v.string()),
      }),
    )
    .output(ContactListSchema),
  postContacts: oc
    .route({
      method: 'POST',
      path: '/contacts',
      tags: ['Contacts'],
      summary: 'Create contact',
      description:
        'You can create a new contact (ie. user or lead).\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(CreateContactRequestSchema)
    .output(ContactSchema),
  getContactsFindByExternalIdExternalId: oc
    .route({
      method: 'GET',
      path: '/contacts/find_by_external_id/{external_id}',
      tags: ['Contacts'],
      summary: 'Get a contact by External ID',
      description:
        'You can fetch the details of a single contact by external ID. Note that this endpoint only supports users and not leads.\n\n{% admonition type="info" name="Merged contacts return 410 Gone" %}\n  If the contact with this external ID has been merged into another contact, the API returns **HTTP 410 Gone** with a `Link` header pointing to the canonical (merged-into) contact. See `GET /contacts/{id}` for details on the response format.\n{% /admonition %}\n\nRequires the `read_single_user`, `read_users_companies` or `read_write_users` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(
      v.object({
        external_id: v.string(),
        include_merge_history: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        escape_identity: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
      }),
    )
    .output(ContactSchema),
  postContactsContactIdArchive: oc
    .route({
      method: 'POST',
      path: '/contacts/{contact_id}/archive',
      tags: ['Contacts'],
      summary: 'Archive contact',
      description:
        'You can archive a single contact.\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(v.object({ contact_id: v.string() }))
    .output(ContactArchivedSchema),
  postContactsContactIdUnarchive: oc
    .route({
      method: 'POST',
      path: '/contacts/{contact_id}/unarchive',
      tags: ['Contacts'],
      summary: 'Unarchive contact',
      description:
        'You can unarchive a single contact.\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(v.object({ contact_id: v.string() }))
    .output(ContactUnarchivedSchema),
  getContactsIdBanners: oc
    .route({
      method: 'GET',
      path: '/contacts/{id}/banners',
      tags: ['Banners', 'Contacts'],
      summary: 'List banners for a contact',
      description:
        'Returns the banners a contact currently matches, so you can display them on\nsurfaces outside the Messenger (native mobile apps, kiosks, embedded tools).\n\nEach banner in the response includes a `view_id`. Use it to record a dismissal\nwith the dismiss endpoint. A returned banner is treated as shown: requesting\nthis endpoint records an impression for each banner returned, so call it at the\npoint you are about to display the banners, not speculatively.\n\nRequires the `read_write_users` OAuth scope.\n',
      successDescription: 'Successful response',
    })
    .input(v.object({ id: v.string() }))
    .output(BannerListSchema),
  postContactsIdBannersViewIdDismiss: oc
    .route({
      method: 'POST',
      path: '/contacts/{id}/banners/{view_id}/dismiss',
      tags: ['Banners', 'Contacts'],
      summary: 'Dismiss a banner for a contact',
      description:
        'Records that a contact has dismissed a banner. Dismissals are shared across\nsurfaces, so a banner dismissed through this endpoint will also stop appearing\nin the web Messenger for that contact, and vice versa.\n\nThe request is idempotent: dismissing an already-dismissed banner succeeds and\nreturns the same response.\n\nRequires the `read_write_users` OAuth scope.\n',
      successDescription: 'Successful response',
    })
    .input(v.object({ id: v.string(), view_id: v.string() }))
    .output(BannerDismissSchema),
  postContactsContactIdBlock: oc
    .route({
      method: 'POST',
      path: '/contacts/{contact_id}/block',
      tags: ['Contacts'],
      summary: 'Block contact',
      description:
        'Block a single contact.<br>**Note:** conversations of the contact will also be archived during the process.<br>More details in [FAQ How do I block Inbox spam?](https://www.intercom.com/help/en/articles/8838656-inbox-faqs)\n\nRequires the `read_write_users` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(v.object({ contact_id: v.string() }))
    .output(ContactBlockedSchema),
  getContactsIdMergeHistories: oc
    .route({
      method: 'GET',
      path: '/contacts/{id}/merge_histories',
      tags: ['Contacts'],
      summary: 'Get contact merge history',
      description:
        'Retrieve the paginated list of contacts that have been merged into a given contact.\n\nOnly available for contacts with a `user` role. Returns a `404` if the contact is not found or has a `lead` role.\n\nRequires the `read_users_companies` or `read_write_users` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(
      v.object({
        id: v.string(),
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 150 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(150),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        order: v.optional(v.picklist(['asc', 'desc'])),
      }),
    )
    .output(MergeHistoryListSchema),
  postContactsBulk: oc
    .route({
      method: 'POST',
      path: '/contacts/bulk',
      tags: ['Contacts'],
      summary: 'Bulk create contacts',
      description:
        'You can bulk create contacts by submitting an array of contact objects. This is a **strict create** and never updates an existing contact.\n\nThe endpoint creates an async job that processes the items in the background. Use the returned job ID with `GET /contacts/bulk/{id}` to check the job status.\n\nOnly the fields listed in the request schema below can be set. Any other fields in a contact object are ignored.\n\n{% admonition type="info" name="Handling existing contacts" %}\n  If a contact already exists with the given `external_id` or `email` (including an archived contact), that item is rejected and the job\'s `state` ends as `completed_with_errors`. New contacts in the same request are still created. The job `state` from `GET /contacts/bulk/{id}` is the signal that one or more items were rejected.\n\n  Created contacts aren\'t returned with IDs in the response. Look them up afterwards with [Get a contact by External ID](/docs/references/rest-api/api.intercom.io/contacts/showcontactbyexternalid) or [Search contacts](/docs/references/rest-api/api.intercom.io/contacts/searchcontacts).\n{% /admonition %}\n\n{% admonition type="info" name="Limits" %}\n  - Maximum of 100 contacts per request.\n  - You can append tasks to an existing job by including `job.id` in the request body.\n  - Tag application is best-effort and processed asynchronously: unknown tag IDs are skipped, and per-tag results are not returned in the job status.\n{% /admonition %}\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(BulkCreateContactsRequestSchema)
    .output(ContactsBulkJobSchema),
  putContactsBulk: oc
    .route({
      method: 'PUT',
      path: '/contacts/bulk',
      tags: ['Contacts'],
      summary: 'Bulk update contacts',
      description:
        'You can bulk update contacts by submitting an array of contact objects with the fields to update. Each contact must include an `id` field identifying the contact to update. You can also add or remove tags on each contact by including a `tags` object.\n\nOnly the fields listed in the request schema below can be set. Any other fields in a contact object are ignored.\n\nThe endpoint creates an async job that processes the updates in the background. Use the returned job ID with `GET /contacts/bulk/{id}` to check the job status.\n\n{% admonition type="info" name="Limits" %}\n  - Maximum of 100 contacts per request.\n  - You can append tasks to an existing job by including `job.id` in the request body.\n  - Tag application is best-effort and processed asynchronously: unknown tag IDs are skipped, and per-tag results are not returned in the job status.\n{% /admonition %}\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(BulkUpdateContactsRequestSchema)
    .output(ContactsBulkJobSchema),
  postContactsBulkDelete: oc
    .route({
      method: 'POST',
      path: '/contacts/bulk/delete',
      tags: ['Contacts'],
      summary: 'Bulk delete contacts',
      description:
        'You can delete contacts in bulk by submitting an array of contact `id`s.\n\nThe endpoint creates an async job that processes the deletes in the background. Use the returned job ID with `GET /contacts/bulk/{id}` to check the job status.\n\n{% admonition type="warning" name="Permanent deletion" %}\n  A contact that doesn\'t exist, or can\'t be deleted, fails that item and the job\'s `state` ends as `completed_with_errors` (visible via `GET /contacts/bulk/{id}`) without failing the rest of the batch.\n{% /admonition %}\n\n{% admonition type="info" name="Limits" %}\n  - Maximum of 1,000 contacts per request.\n  - You can append tasks to an existing job by including `job.id` in the request body.\n{% /admonition %}\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(BulkDeleteContactsRequestSchema)
    .output(ContactsBulkJobSchema),
  getContactsBulkId: oc
    .route({
      method: 'GET',
      path: '/contacts/bulk/{id}',
      tags: ['Contacts'],
      summary: 'Get a bulk update job',
      description:
        'You can check the status of a bulk contact update job. The `state` field indicates the overall job progress: `running`, `completed`, or `completed_with_errors`.\n\nRequires the `read_users_companies` or `read_write_users` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(v.object({ id: v.string() }))
    .output(ContactsBulkJobSchema),
  postContentBulkActions: oc
    .route({
      method: 'POST',
      path: '/content/bulk_actions',
      tags: ['Content'],
      summary: 'Run a bulk action on Knowledge Hub content',
      description:
        "Asynchronously run a bulk action over up to 1,000 Knowledge Hub content items.\n\nSix actions are supported:\n  * `publish` and `unpublish` — apply to `article_content` only.\n  * `delete` — permanently delete content (excludes synced sources and `external_content`).\n  * `set_availability` — toggle Fin AI Agent, Copilot, and Sales Agent availability flags.\n  * `set_audience` — manage segment membership on content.\n  * `update_tags` — apply and/or remove existing tags on content. Unlike the other\n    actions, `update_tags` addresses articles by the parent `article` id, not\n    `article_content`. Tags must already exist and not be archived; supply at least one of\n    `add_tag_ids` / `remove_tag_ids`.\n\nThe endpoint validates the request, enqueues background work, and returns 202 with a\nplaceholder envelope. Items whose `type` is not in the action's allowlist are silently\ndropped before processing. Articles imported from synced sources (Confluence, Notion,\nZendesk, Salesforce Knowledge, etc.) are silently skipped on `delete` — they can only be\nremoved by disconnecting the underlying import source.\n\nRequires the `write_content` OAuth scope.\n",
      successStatus: 202,
      successDescription: 'Accepted — work has been enqueued',
    })
    .input(ContentBulkActionRequestSchema)
    .output(ContentBulkActionResponseSchema),
  getContentSearch: oc
    .route({
      method: 'GET',
      path: '/content/search',
      tags: ['Content'],
      summary: 'Search knowledge base contents',
      description:
        'Search the knowledge base contents — articles, snippets, external pages, uploaded files, and internal articles — using a keyword query.\n\nEach result row has a `type` discriminator. Most types (`content_snippet`, `external_content`, `file_source_content`, `internal_article`) return a flat `{ type, id, title }` shape. Help center articles return a nested shape with a `contents[]` array, one entry per locale.\n\nRequires the `read_content` OAuth scope.\n',
      successDescription: 'Search successful',
    })
    .input(
      v.object({
        query: v.optional(v.pipe(v.string(), v.maxCodePoints(500))),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(50),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        states: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['published', 'draft'])),
          ),
        ),
        locales: v.optional(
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
        tag_ids: v.optional(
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
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        tag_operator: v.optional(v.picklist(['IN', 'NIN'])),
        any_tag_ids: v.optional(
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
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        folder_ids: v.optional(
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
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        folder_entity_type: v.optional(v.literal('folder')),
        content_types: v.optional(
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
                'snippet',
                'external_content',
                'file_source_content',
                'internal_article',
                'article',
              ]),
            ),
          ),
        ),
        copilot_state: v.optional(v.picklist(['on', 'off'])),
        fin_service_state: v.optional(v.picklist(['on', 'off'])),
        fin_sales_state: v.optional(v.picklist(['on', 'off'])),
        created_by_ids: v.optional(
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
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        last_updated_by_ids: v.optional(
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
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        created_at_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        created_at_before: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        updated_at_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        updated_at_before: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(ContentSearchResponseSchema),
  getContentSnippets: oc
    .route({
      method: 'GET',
      path: '/content_snippets',
      tags: ['Content Snippets'],
      summary: 'List all content snippets',
      description:
        'You can fetch a list of all content snippets for a workspace.\n\nRequires the `read_content_snippets` or `read_write_content_snippets` OAuth scope.\n',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
      }),
    )
    .output(ContentSnippetListSchema),
  postContentSnippets: oc
    .route({
      method: 'POST',
      path: '/content_snippets',
      tags: ['Content Snippets'],
      summary: 'Create a content snippet',
      description:
        'You can create a new content snippet.\n\n`title` is listed as required, but a missing, `null` or empty `title` is accepted and the snippet is created with a blank title. When `json_blocks` is omitted or `null` and `body_markdown` is omitted or blank, the snippet is created with a single empty paragraph.\n\nRequires the `read_write_content_snippets` OAuth scope.\n',
      successStatus: 201,
      successDescription: 'Content snippet created',
    })
    .input(ContentSnippetCreateRequestSchema)
    .output(ContentSnippetSchema),
  getContentSnippetsId: oc
    .route({
      method: 'GET',
      path: '/content_snippets/{id}',
      tags: ['Content Snippets'],
      summary: 'Retrieve a content snippet',
      description:
        'You can fetch a single content snippet by its id.\n\nRequires the `read_content_snippets` or `read_write_content_snippets` OAuth scope.\n',
      successDescription: 'Successful response',
    })
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['123'] })) }))
    .output(ContentSnippetSchema),
  putContentSnippetsId: oc
    .route({
      method: 'PUT',
      path: '/content_snippets/{id}',
      tags: ['Content Snippets'],
      summary: 'Update a content snippet',
      description:
        'You can update an existing content snippet.\n\nRequires the `read_write_content_snippets` OAuth scope.\n',
      successDescription: 'Content snippet updated',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['123'] })),
        title: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The title of the content snippet.'),
            v.metadata({ examples: ['How to reset your password'] }),
          ),
        ),
        json_blocks: v.optional(
          v.pipe(
            v.array(v.object({})),
            v.description(
              'The content blocks that make up the body of the snippet. Mutually exclusive with `body_markdown`.',
            ),
            v.metadata({
              examples: [
                [{ type: 'paragraph', text: 'Navigate to Settings > Security > Reset password.' }],
              ],
            }),
          ),
        ),
        body_markdown: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The content of the snippet in markdown. An alternative to `json_blocks` — you can provide content as markdown instead of structured blocks. Mutually exclusive with `json_blocks`.',
            ),
            v.metadata({ examples: ['## Updated heading\n\nNew content.\n'] }),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.description('The locale of the content snippet.'),
            v.metadata({ examples: ['en'] }),
          ),
        ),
        audience_ids: v.optional(
          v.pipe(
            v.nullable(v.array(v.pipe(v.number(), v.integer()))),
            v.description(
              'The list of audience IDs to target this content snippet to for Fin AI Agent. Omitting the field leaves existing audience memberships unchanged (PATCH semantics). Pass `[]` to clear all audience memberships. Unknown audience IDs return a `404` error with no partial commit.',
            ),
            v.metadata({ examples: [[1, 2]] }),
          ),
        ),
        ai_chatbot_availability: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the content snippet should be available for AI Chatbot (Fin).'),
            v.metadata({ examples: [true] }),
          ),
        ),
        ai_copilot_availability: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the content snippet should be available for AI Copilot.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        ai_sales_agent_availability: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the content snippet should be available for AI Sales Agent.'),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(ContentSnippetSchema),
  deleteContentSnippetsId: oc
    .route({
      method: 'DELETE',
      path: '/content_snippets/{id}',
      tags: ['Content Snippets'],
      summary: 'Delete a content snippet',
      description:
        'You can delete a single content snippet by its id.\n\nRequires the `read_write_content_snippets` OAuth scope.\n',
      successStatus: 204,
      successDescription: 'Content snippet deleted',
    })
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['123'] })) })),
  postContentSnippetsContentSnippetIdTags: oc
    .route({
      method: 'POST',
      path: '/content_snippets/{content_snippet_id}/tags',
      tags: ['Content Snippets', 'Tags'],
      summary: 'Add a tag to a content snippet',
      description:
        'Apply an existing tag to a content snippet. Returns the tag that was applied.\n\nThe tag must already exist in the workspace (create tags with the Tags API),\nand the authenticating teammate must have the `manage_knowledge_base_content`\npermission.\n\nRequires the `read_write_content_snippets` OAuth scope.\n',
      successDescription: 'Tag applied',
    })
    .input(
      v.object({
        content_snippet_id: v.string(),
        id: v.pipe(
          v.string(),
          v.description('The unique identifier of the tag to apply, as given by Intercom.'),
          v.metadata({ examples: ['7522907'] }),
        ),
        admin_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional id of the teammate to attribute the tagging to. Defaults to the authenticating teammate. Does not affect authorization.',
            ),
            v.metadata({ examples: ['1234'] }),
          ),
        ),
      }),
    )
    .output(TagSchema),
  deleteContentSnippetsContentSnippetIdTagsId: oc
    .route({
      method: 'DELETE',
      path: '/content_snippets/{content_snippet_id}/tags/{id}',
      tags: ['Content Snippets', 'Tags'],
      summary: 'Remove a tag from a content snippet',
      description:
        'Remove a tag from a content snippet. Returns the tag that was removed, with\nnull `applied_at` and `applied_by`.\n\nThe authenticating teammate must have the `manage_knowledge_base_content`\npermission.\n\nRequires the `read_write_content_snippets` OAuth scope.\n',
      successDescription: 'Tag removed',
    })
    .input(
      v.object({
        content_snippet_id: v.string(),
        id: v.string(),
        admin_id: v.optional(v.string()),
      }),
    )
    .output(TagSchema),
  getDynamicContents: oc
    .route({
      method: 'GET',
      path: '/dynamic_contents',
      tags: ['Dynamic Content'],
      summary: 'List all dynamic content',
      description:
        'You can fetch a list of all dynamic content for a workspace, most recently updated first.\n\nRequires the `read_dynamic_content` or `read_write_dynamic_content` OAuth scope.\n',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 50 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(50),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
      }),
    )
    .output(DynamicContentListSchema),
  postDynamicContents: oc
    .route({
      method: 'POST',
      path: '/dynamic_contents',
      tags: ['Dynamic Content'],
      summary: 'Create dynamic content',
      description:
        'You can create dynamic content.\n\nRequires the `read_write_dynamic_content` OAuth scope.\n',
      successStatus: 201,
      successDescription: 'Dynamic content created',
    })
    .input(DynamicContentCreateRequestSchema)
    .output(DynamicContentSchema),
  getDynamicContentsId: oc
    .route({
      method: 'GET',
      path: '/dynamic_contents/{id}',
      tags: ['Dynamic Content'],
      summary: 'Retrieve dynamic content',
      description:
        'You can fetch a single dynamic content by its id.\n\nRequires the `read_dynamic_content` or `read_write_dynamic_content` OAuth scope.\n',
      successDescription: 'Successful response',
    })
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['123'] })) }))
    .output(DynamicContentSchema),
  putDynamicContentsId: oc
    .route({
      method: 'PUT',
      path: '/dynamic_contents/{id}',
      tags: ['Dynamic Content'],
      summary: 'Update dynamic content',
      description:
        'You can update existing dynamic content. Only the fields you provide are changed.\n\nYou can also send this request with `PATCH`; it behaves the same as `PUT`.\n\nRequires the `read_write_dynamic_content` OAuth scope.\n',
      successDescription: 'Dynamic content updated',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['123'] })),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description(
              "The name of the dynamic content. Must be unique in the workspace. Renaming doesn't change the `key`.",
            ),
            v.metadata({ examples: ['Support phone number'] }),
          ),
        ),
        default_locale: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The locale whose variation is used when there's no variation for the requested locale. The dynamic content must have a variation for this locale that applies to all brands.",
            ),
            v.metadata({ examples: ['en'] }),
          ),
        ),
        variations: v.optional(
          v.pipe(
            v.pipe(v.array(DynamicContentVariationRequestSchema), v.minLength(1)),
            v.description(
              "The full set of variations. Existing variations that aren't included are deleted.",
            ),
          ),
        ),
      }),
    )
    .output(DynamicContentSchema),
  deleteDynamicContentsId: oc
    .route({
      method: 'DELETE',
      path: '/dynamic_contents/{id}',
      tags: ['Dynamic Content'],
      summary: 'Delete dynamic content',
      description:
        "You can delete a single dynamic content by its id. Dynamic content that is still used in an article can't be deleted.\n\nRequires the `read_write_dynamic_content` OAuth scope.\n",
      successStatus: 204,
      successDescription: 'Dynamic content deleted',
    })
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['123'] })) })),
  postConversationsConversationIdTags: oc
    .route({
      method: 'POST',
      path: '/conversations/{conversation_id}/tags',
      tags: ['Tags', 'Conversations'],
      summary: 'Add tag to a conversation',
      description:
        'You can tag a specific conversation. This will return a tag object for the tag that was added to the conversation.',
      successDescription: 'successful',
    })
    .input(
      v.object({
        conversation_id: v.string(),
        id: v.pipe(
          v.string(),
          v.description('The unique identifier for the tag which is given by Intercom'),
          v.metadata({ examples: ['7522907'] }),
        ),
        admin_id: v.pipe(
          v.string(),
          v.description('The unique identifier for the admin which is given by Intercom.'),
          v.metadata({ examples: ['780'] }),
        ),
      }),
    )
    .output(TagSchema),
  deleteConversationsConversationIdTagsTagId: oc
    .route({
      method: 'DELETE',
      path: '/conversations/{conversation_id}/tags/{tag_id}',
      tags: ['Tags', 'Conversations'],
      summary: 'Remove tag from a conversation',
      description:
        'You can remove tag from a specific conversation. This will return a tag object for the tag that was removed from the conversation.',
      successDescription: 'successful',
    })
    .input(
      v.object({
        conversation_id: v.string(),
        tag_id: v.string(),
        admin_id: v.pipe(
          v.string(),
          v.description('The unique identifier for the admin which is given by Intercom.'),
          v.metadata({ examples: ['123'] }),
        ),
      }),
    )
    .output(TagSchema),
  getConversations: oc
    .route({
      method: 'GET',
      path: '/conversations',
      tags: ['Conversations'],
      summary: 'List all conversations',
      description:
        'You can fetch a list of all conversations.\n\nYou can optionally request the result page size and the cursor to start after to fetch the result.\n{% admonition type="warning" name="Pagination" %}\n  You can use pagination to limit the number of results returned. The default is `20` results per page.\n  See the [pagination section](https://developers.intercom.com/docs/build-an-integration/learn-more/rest-apis/pagination/#pagination-for-list-apis) for more details on how to use the `starting_after` param.\n{% /admonition %}\n',
      successDescription: 'successful',
    })
    .input(
      v.object({
        per_page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 150 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(150),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        starting_after: v.optional(v.string()),
        include_monitors: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        include_scorecards: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(ConversationListSchema),
  postConversations: oc
    .route({
      method: 'POST',
      path: '/conversations',
      tags: ['Conversations'],
      summary: 'Creates a conversation',
      description:
        'You can create a conversation that has been initiated by a contact (ie. user or lead).\nThe conversation can be an in-app message only.\n\n{% admonition type="info" name="Sending for visitors" %}\nYou can also send a message from a visitor by specifying their `id` value in the `from` field, along with a `type` field value of `lead`.\nThis visitor will be automatically converted to a contact with a lead role once the conversation is created.\n{% /admonition %}\n\nThis will return the Message model that has been created.\n\n',
      successDescription: 'conversation created',
    })
    .input(CreateConversationRequestSchema)
    .output(MessageSchema),
  getConversationsConversationId: oc
    .route({
      method: 'GET',
      path: '/conversations/{conversation_id}',
      tags: ['Conversations'],
      summary: 'Retrieve a conversation',
      description:
        '\nYou can fetch the details of a single conversation.\n\nThis will return a single Conversation model with all its conversation parts.\n\n{% admonition type="warning" name="Hard limit of 500 parts" %}\nThe maximum number of conversation parts that can be returned via the API is 500. If you have more than that we will return the 500 most recent conversation parts.\n{% /admonition %}\n\nFor AI agent conversation metadata, please note that you need to have the agent enabled in your workspace, which is a [paid feature](https://www.intercom.com/help/en/articles/8205718-fin-resolutions#h_97f8c2e671).\n',
      successDescription: 'conversation found',
    })
    .input(
      v.object({
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        display_as: v.optional(v.string()),
        include_translations: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        include_email_history: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        parts_created_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        parts_created_before: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        include_monitors: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        include_scorecards: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(ConversationSchema),
  putConversationsConversationId: oc
    .route({
      method: 'PUT',
      path: '/conversations/{conversation_id}',
      tags: ['Conversations', 'Custom Object Instances'],
      summary: 'Update a conversation',
      description:
        '\nYou can update an existing conversation.\n\n{% admonition type="info" name="Replying and other actions" %}\nIf you want to reply to a coveration or take an action such as assign, unassign, open, close or snooze, take a look at the reply and manage endpoints.\n{% /admonition %}\n\n{% admonition type="info" %}\n  This endpoint handles both **conversation updates** and **custom object associations**.\n\n  See _`update a conversation with an association to a custom object instance`_ in the request/response examples to see the custom object association format.\n{% /admonition %}\n\n{% admonition type="danger" name="Breaking change: duplicate custom attribute names" %}\nThe `PUT /conversations/{id}` endpoint now returns a `400 INVALID_PARAMETER` error when the request includes `custom_attributes` and your workspace contains multiple non-archived conversation custom attributes with the same name. Previously, the update would silently apply to a non-deterministic attribute. To resolve, rename or archive the duplicate attribute in your workspace settings, then retry the request.\n{% /admonition %}\n\n',
      successDescription: 'update a conversation with an association to a custom object instance',
    })
    .input(
      v.object({
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        display_as: v.optional(v.string()),
        read: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Mark a conversation as read within Intercom.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description('The title given to the conversation'),
            v.metadata({ examples: ['Conversation Title'] }),
          ),
        ),
        custom_attributes: v.optional(CustomAttributesRequestSchema),
        company_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the company that the conversation is associated with. The unique identifier for the company which is given by Intercom. Set to nil to remove company.',
            ),
            v.metadata({ examples: ['5f4d3c1c-7b1b-4d7d-a97e-6095715c6632'] }),
          ),
        ),
      }),
    )
    .output(ConversationSchema),
  deleteConversationsConversationId: oc
    .route({
      method: 'DELETE',
      path: '/conversations/{conversation_id}',
      tags: ['Conversations'],
      summary: 'Delete a conversation',
      description:
        '{% admonition type="warning" name="Irreversible after the recovery window" %}\nWith `retain_metrics=false`, deleting a conversation is permanent and cannot be reversed. With the default `retain_metrics=true`, the conversation\'s data is retained for 7 days before being permanently deleted, and recovering it during that window isn\'t available through the API.\n{% /admonition %}\n\nYou can delete a single conversation. The behavior depends on the `retain_metrics` parameter:\n\n- **With `retain_metrics=true` (default)**: Deletes the conversation while retaining reporting data. The conversation will still appear in reporting, though some data may be incomplete due to the deletion.\n\n- **With `retain_metrics=false`**: Deletes the conversation and all associated reporting data. The conversation will be completely removed from both the inbox and all reporting.\n\n{% admonition type="info" name="Required scope for retain_metrics=false" %}\nUsing `retain_metrics=false` requires the `delete_conversations_and_metrics` OAuth scope.\n{% /admonition %}\n\nFor more info, see [this help center article](https://www.intercom.com/help/en/articles/13885146-deleting-a-conversation).\n',
      successDescription: 'successful',
    })
    .input(
      v.object({
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        retain_metrics: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(ConversationDeletedSchema),
  postConversationsSearch: oc
    .route({
      method: 'POST',
      path: '/conversations/search',
      tags: ['Conversations'],
      summary: 'Search conversations',
      description:
        'You can search for multiple conversations by the value of their attributes in order to fetch exactly which ones you want.\n\nTo search for conversations, you need to send a `POST` request to `https://api.intercom.io/conversations/search`.\n\nThis will accept a query object in the body which will define your filters in order to search for conversations.\n{% admonition type="warning" name="Optimizing search queries" %}\n  Search queries can be complex, so optimizing them can help the performance of your search.\n  Use the `AND` and `OR` operators to combine multiple filters to get the exact results you need and utilize\n  pagination to limit the number of results returned. The default is `20` results per page and maximum is `150`.\n  See the [pagination section](https://developers.intercom.com/docs/build-an-integration/learn-more/rest-apis/pagination/#example-search-conversations-request) for more details on how to use the `starting_after` param.\n{% /admonition %}\n\n### Nesting & Limitations\n\nYou can nest these filters in order to get even more granular insights that pinpoint exactly what you need. Example: (1 OR 2) AND (3 OR 4).\nThere are some limitations to the amount of multiple\'s there can be:\n- There\'s a limit of max 2 nested filters\n- There\'s a limit of max 15 filters for each AND or OR group\n\n### Accepted Fields\n\nMost keys listed in the conversation model are searchable, whether writeable or not. The value you search for has to match the accepted type, otherwise the query will fail (ie. as `created_at` accepts a date, the `value` cannot be a string such as `"foorbar"`).\nThe `source.body` field is unique as the search will not be performed against the entire value, but instead against every element of the value separately. For example, when searching for a conversation with a `"I need support"` body - the query should contain a `=` operator with the value `"support"` for such conversation to be returned. A query with a `=` operator and a `"need support"` value will not yield a result.\n\n| Field                                     | Type                                                                                                                                                   |\n| :---------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------- |\n| id                                        | Integer                                                                                                                                                |\n| type                                      | String                                                                                                                                                 |\n| created_at                                | Date (UNIX timestamp)                                                                                                                                  |\n| updated_at                                | Date (UNIX timestamp)                                                                                                                                  |\n| source.type                               | String<br>Accepted fields are `conversation`, `email`, `facebook`, `instagram`, `phone_call`, `phone_switch`, `push`, `sms`, `twitter` and `whatsapp`. |\n| source.id                                 | Integer                                                                                                                                                |\n| source.delivered_as                       | String                                                                                                                                                 |\n| source.subject                            | String                                                                                                                                                 |\n| source.body                               | String                                                                                                                                                 |\n| source.author.id                          | String                                                                                                                                                 |\n| source.author.type                        | String                                                                                                                                                 |\n| source.author.name                        | String                                                                                                                                                 |\n| source.author.email                       | String                                                                                                                                                 |\n| source.url                                | String                                                                                                                                                 |\n| contact_ids                               | String                                                                                                                                                 |\n| teammate_ids                              | String                                                                                                                                                 |\n| admin_assignee_id                         | Integer                                                                                                                                                |\n| team_assignee_id                          | Integer                                                                                                                                                |\n| channel_initiated                         | String                                                                                                                                                 |\n| open                                      | Boolean                                                                                                                                                |\n| read                                      | Boolean                                                                                                                                                |\n| state                                     | String                                                                                                                                                 |\n| waiting_since                             | Date (UNIX timestamp)                                                                                                                                  |\n| snoozed_until                             | Date (UNIX timestamp)                                                                                                                                  |\n| tag_ids                                   | String                                                                                                                                                 |\n| priority                                  | String                                                                                                                                                 |\n| statistics.time_to_assignment             | Integer                                                                                                                                                |\n| statistics.time_to_admin_reply            | Integer                                                                                                                                                |\n| statistics.time_to_first_close            | Integer                                                                                                                                                |\n| statistics.time_to_last_close             | Integer                                                                                                                                                |\n| statistics.median_time_to_reply           | Integer                                                                                                                                                |\n| statistics.first_contact_reply_at         | Date (UNIX timestamp)                                                                                                                                  |\n| statistics.first_assignment_at            | Date (UNIX timestamp)                                                                                                                                  |\n| statistics.first_admin_reply_at           | Date (UNIX timestamp)                                                                                                                                  |\n| statistics.first_close_at                 | Date (UNIX timestamp)                                                                                                                                  |\n| statistics.last_assignment_at             | Date (UNIX timestamp)                                                                                                                                  |\n| statistics.last_assignment_admin_reply_at | Date (UNIX timestamp)                                                                                                                                  |\n| statistics.last_contact_reply_at          | Date (UNIX timestamp)                                                                                                                                  |\n| statistics.last_admin_reply_at            | Date (UNIX timestamp)                                                                                                                                  |\n| statistics.last_close_at                  | Date (UNIX timestamp)                                                                                                                                  |\n| statistics.last_closed_by_id              | Integer                                                                                                                                                |\n| statistics.count_reopens                  | Integer                                                                                                                                                |\n| statistics.count_assignments              | Integer                                                                                                                                                |\n| statistics.count_conversation_parts       | Integer                                                                                                                                                |\n| conversation_rating.requested_at          | Date (UNIX timestamp)                                                                                                                                  |\n| conversation_rating.replied_at            | Date (UNIX timestamp)                                                                                                                                  |\n| conversation_rating.score                 | Integer                                                                                                                                                |\n| conversation_rating.remark                | String                                                                                                                                                 |\n| conversation_rating.contact_id            | String                                                                                                                                                 |\n| conversation_rating.admin_id              | String                                                                                                                                                 |\n| ai_agent_participated                     | Boolean                                                                                                                                                |\n| ai_agent.resolution_state                 | String                                                                                                                                                 |\n| ai_agent.last_answer_type                 | String                                                                                                                                                 |\n| ai_agent.rating                           | Integer                                                                                                                                                |\n| ai_agent.rating_remark                    | String                                                                                                                                                 |\n| ai_agent.source_type                      | String                                                                                                                                                 |\n| ai_agent.source_title                     | String                                                                                                                                                 |\n\n### Accepted Operators\n\nThe table below shows the operators you can use to define how you want to search for the value.  The operator should be put in as a string (`"="`). The operator has to be compatible with the field\'s type  (eg. you cannot search with `>` for a given string value as it\'s only compatible for integer\'s and dates).\n\n| Operator | Valid Types                    | Description                                                  |\n| :------- | :----------------------------- | :----------------------------------------------------------- |\n| =        | All                            | Equals                                                       |\n| !=       | All                            | Doesn\'t Equal                                                |\n| IN       | All                            | In  Shortcut for `OR` queries  Values most be in Array       |\n| NIN      | All                            | Not In  Shortcut for `OR !` queries  Values must be in Array |\n| >       | Integer  Date (UNIX Timestamp) | Greater than                                                 |\n| >=      | Integer  Date (UNIX Timestamp) | Greater than or equal to                                     |\n| <       | Integer  Date (UNIX Timestamp) | Lower than                                                   |\n| <=      | Integer  Date (UNIX Timestamp) | Lower than or equal to                                       |\n| ~        | String                         | Contains                                                     |\n| !~       | String                         | Doesn\'t Contain                                              |\n| ^        | String                         | Starts With                                                  |\n| $        | String                         | Ends With                                                    |\n### Sorting\n\nResults are sorted by `updated_at`, newest first. To sort differently, add a `sort` object to the request body with a `field` and an `order` of `ascending` or `descending`. `field` is required whenever `sort` is sent, and must be one of the fields in the table above, other than `type`, `state`, `source.subject`, `source.body`, `source.author.id`, `source.author.type`, `source.author.name`, `source.author.email`, `conversation_rating.remark`, `ai_agent.rating_remark` and `ai_agent.source_title`, which can\'t be sorted. A missing `field`, or one that isn\'t searchable, returns a `400` error with the code `invalid_field`.\n',
      successDescription: 'successful',
    })
    .input(
      v.object({
        include_monitors: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        include_scorecards: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        query: v.union([SingleFilterSearchRequestSchema, MultipleFilterSearchRequestSchema]),
        pagination: v.optional(StartingAfterPagingSchema),
        sort: v.optional(
          v.pipe(
            v.object({
              field: v.pipe(
                v.string(),
                v.description(
                  "The field to sort by, one of the searchable fields listed for the endpoint. Some fields can't be sorted; the endpoint's Sorting section says which. A missing `field`, or one that isn't searchable, returns a `400` error with the code `invalid_field`.",
                ),
                v.metadata({ examples: ['updated_at'] }),
              ),
              order: v.pipe(
                v.optional(v.picklist(['ascending', 'descending']), 'descending'),
                v.description('The sort order.'),
                v.metadata({ examples: ['descending'] }),
              ),
            }),
            v.description(
              "How to sort the results. Without it, the endpoint's default order is used.",
            ),
          ),
        ),
      }),
    )
    .output(ConversationListSchema),
  postConversationsConversationIdReply: oc
    .route({
      method: 'POST',
      path: '/conversations/{conversation_id}/reply',
      tags: ['Conversations'],
      summary: 'Reply to a conversation',
      description:
        'You can reply to a conversation with a message from an admin or on behalf of a contact, or with a note for admins.\n\n{% admonition type="warning" name="Bot replies to inbound email" %}\nBy default, bot or Operator replies to an inbound email conversation aren\'t sent to your customer. The reply is stored as an unnotifiable bot comment, and no `seen` receipt is generated until an email is actually delivered.\n\nTo send these replies as outbound emails, reach out to your accounts team to enable the email-reply feature flag for your workspace.\n{% /admonition %}\n\n{% admonition type="info" name="Managing a conversation" %}\nTo close, open, snooze or assign a conversation, use [Manage a conversation](/docs/references/rest-api/api.intercom.io/conversations/manageconversation).\n{% /admonition %}',
      successDescription: 'User last conversation reply',
    })
    .input(v.object({ conversation_id: v.string() }))
    .output(ConversationSchema),
  postConversationsConversationIdParts: oc
    .route({
      method: 'POST',
      path: '/conversations/{conversation_id}/parts',
      tags: ['Conversations'],
      summary: 'Manage a conversation',
      description:
        'For managing conversations you can:\n- Close a conversation\n- Snooze a conversation to reopen on a future date\n- Open a conversation which is `snoozed` or `closed`\n- Assign a conversation to an admin and/or team.\n\n{% admonition type="info" name="Sending messages" %}\nTo send a comment, note or quick reply, use [Reply to a conversation](/docs/references/rest-api/api.intercom.io/conversations/replyconversation).\n{% /admonition %}\n',
      successDescription: 'Assign a conversation',
    })
    .input(v.object({ conversation_id: v.string() }))
    .output(ConversationSchema),
  postConversationsConversationIdCustomers: oc
    .route({
      method: 'POST',
      path: '/conversations/{conversation_id}/customers',
      tags: ['Conversations'],
      summary: 'Attach a contact to a conversation',
      description:
        'You can add participants who are contacts to a conversation, on behalf of either another contact or an admin.\n\n{% admonition type="warning" name="Contacts without an email" %}\nIf you add a contact via the email parameter and there is no user/lead found on that workspace with he given email, then we will create a new contact with `role` set to `lead`.\n{% /admonition %}\n\n',
      successDescription: 'Attach a contact to a conversation',
    })
    .input(
      v.object({
        conversation_id: v.string(),
        admin_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The `id` of the admin who is adding the new participant. Send this to act as an admin.',
            ),
            v.metadata({ examples: ['12345'] }),
          ),
        ),
        intercom_user_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The identifier, as given by Intercom, of the contact who is adding the new participant. Send this, `user_id` or `email` to act as a contact.',
            ),
            v.metadata({ examples: ['6329bd9ffe4e2e91dac76188'] }),
          ),
        ),
        user_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The `external_id` you have defined for the contact who is adding the new participant.',
            ),
            v.metadata({ examples: ['2e91dac761886329bd9ffe4e'] }),
          ),
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description('The email of the contact who is adding the new participant.'),
            v.metadata({ examples: ['winstonsmith@truth.org'] }),
          ),
        ),
        customer: CustomerRequestSchema,
      }),
    )
    .output(ConversationParticipantsResponseSchema),
  deleteConversationsConversationIdCustomersContactId: oc
    .route({
      method: 'DELETE',
      path: '/conversations/{conversation_id}/customers/{contact_id}',
      tags: ['Conversations'],
      summary: 'Detach a contact from a group conversation',
      description:
        'You can remove participants who are contacts from a group conversation, on behalf of an admin.\n\n{% admonition type="warning" name="Removing the last participant" %}\nYou cannot remove the last remaining contact from a conversation.\n{% /admonition %}\n\n',
      successDescription: 'Detach a contact from a group conversation',
    })
    .input(
      v.object({
        conversation_id: v.string(),
        contact_id: v.string(),
        admin_id: v.pipe(
          v.string(),
          v.description('The `id` of the admin who is performing the action.'),
          v.metadata({ examples: ['5017690'] }),
        ),
      }),
    )
    .output(ConversationParticipantsResponseSchema),
  getConversationsIdHandlingEvents: oc
    .route({
      method: 'GET',
      path: '/conversations/{id}/handling_events',
      tags: ['Conversations'],
      summary: 'List handling events',
      description:
        'List all pause/resume events for a conversation. These events track when teammates paused or resumed handling a conversation.\n\nRequires the `read_conversations` OAuth scope.\n',
      successDescription: 'Successful response',
    })
    .input(v.object({ id: v.string() }))
    .output(HandlingEventListSchema),
  getConversationsIdHitlEvents: oc
    .route({
      method: 'GET',
      path: '/conversations/{id}/hitl_events',
      tags: ['Conversations'],
      summary: 'List HITL events',
      description:
        'List the human-in-the-loop (HITL) events for a conversation. When Fin is unsure of an answer it can consult a teammate before replying, proposing a draft that the teammate approves, steers with free-text feedback, or takes over. Each consultation is returned as a series of events, oldest first, across every consultation on the conversation.\n\nRequires the `read_conversations` OAuth scope, and the caller must be able to access the conversation.\n\nEvents are only recorded once a consultation has ended, so a consultation still awaiting a teammate does not appear.\n\nWhich fields appear in `data` depends on `event_type`:\n\n| `event_type` | `data` fields |\n|---|---|\n| `fin_consultation_started` | `channel`, `rule_threshold_percent`, `confidence_percent`, `sharp_ask`, `ask_rationale`, `issue_summary`, `customer_question` |\n| `fin_draft_proposed` | `draft` |\n| `fin_teammate_input_received` | `round_index`, `teammate_input`, `reviewer_admin_id`, `regeneration_outcome` |\n| `fin_draft_revised` | `round_index`, `revised_draft`, `regeneration_outcome` |\n| `fin_consultation_finished` | `outcome`, `approved_draft_type`, `final_draft`, `sent_text`, `reviewer_admin_id`, `duration_seconds`, `rounds_count`, `payload_truncated` |\n\nA consultation always produces a `fin_consultation_started` and a `fin_consultation_finished` event. `fin_draft_proposed` appears when Fin proposed a draft. `fin_teammate_input_received` appears once per round of teammate feedback, and `fin_draft_revised` once per round where Fin produced a revised draft in response.\n\nNotes on interpreting the response:\n\n- `hitl_cycle_id` identifies the consultation, so it is the same on every event of one consultation. It is not unique per event. A conversation can hold several consultations — a consultation that replaces an outstanding one finishes with an `outcome` of `superseded`.\n- `conversation_part_id` links an event to a conversation part where one exists. It is `null` in ordinary cases: teammate feedback given through the inbox creates no conversation part, a revised draft has no part of its own, and a consultation that escalated or was superseded sent no reply.\n- `created_at` on `fin_draft_proposed` is approximate. It reports when the consultation started, which is when the draft was proposed.\n- `rule_id`, `rule_name` and `rule_threshold_percent` are recorded when the consultation begins and are not updated afterwards, so a rule that has since been renamed or retuned will not match its current settings. They are `null` for consultations not triggered by a rule.\n- `reviewer_admin_id` identifies the teammate involved in that event: on `fin_teammate_input_received` the teammate who gave the feedback, and on `fin_consultation_finished` the teammate who approved the draft or took over. On a consultation with several rounds these can be different teammates.\n- `rounds_count` counts every round of teammate feedback the consultation had. Only the ten most recent rounds are retained, so a heavily steered consultation returns fewer `fin_teammate_input_received` events than `rounds_count`.\n- Redacting a conversation removes this data. Depending on how it was redacted, the conversation either returns no events or returns events whose text fields are all `null`.\n',
      successDescription: 'Successful response',
    })
    .input(v.object({ id: v.string() }))
    .output(HitlEventListSchema),
  getConversationsIdSideConversations: oc
    .route({
      method: 'GET',
      path: '/conversations/{id}/side_conversations',
      tags: ['Conversations'],
      summary: 'List side conversations',
      description:
        'List side conversations for a given conversation. Side conversations are internal threads created by teammates from within a conversation.\n\nEach side conversation includes its conversation parts (messages). Results are paginated.\n\nRequires the `read_conversations` OAuth scope.\n',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        id: v.string(),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 50 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(50),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(SideConversationListSchema),
  postConversationsConversationIdRating: oc
    .route({
      method: 'POST',
      path: '/conversations/{conversation_id}/rating',
      tags: ['Conversations'],
      summary: 'Rate a conversation',
      description:
        "Record a contact's CSAT rating, and an optional remark, on the latest rating request Intercom sent for a conversation. The rating counts in your CSAT reports for the teammate, Fin or workflow that was rated.\n\nOnly the contact the request was sent to can answer. Pass their Intercom ID as `intercom_user_id`.\n\nSending the same rating and remark again returns the current rating without changing it, so it is safe to retry. A different `rating` replaces the earlier one while the rating request still accepts answers. A `remark` can be added to a rating that has none. Once a remark is set, the rating and the remark can no longer be changed.\n\nRequires the `write_conversations` permission.\n",
      successDescription: 'Rating recorded',
    })
    .input(
      v.object({
        conversation_id: v.string(),
        intercom_user_id: v.pipe(
          v.string(),
          v.description('The unique identifier for the contact the rating request was sent to.'),
          v.metadata({ examples: ['6541f0a2c3d4e5f607182930'] }),
        ),
        rating: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5)),
          v.description('The rating, from 1 to 5.'),
          v.metadata({ examples: [4] }),
        ),
        remark: v.optional(
          v.pipe(
            v.string(),
            v.description('Free text from the contact to go with the rating.'),
            v.metadata({ examples: ['Fast and friendly'] }),
          ),
        ),
      }),
    )
    .output(RatedConversationSchema),
  postConversationsRedact: oc
    .route({
      method: 'POST',
      path: '/conversations/redact',
      tags: ['Conversations'],
      summary: 'Redact a conversation part',
      description:
        'You can redact a conversation part or the source message of a conversation (as seen in the source object).\n\n{% admonition type="info" name="Redacting parts and messages" %}\nIf you are redacting a conversation part, it must have a `body`. If you are redacting a source message, it must have been created by a contact. We will return a `conversation_part_not_redactable` error if these criteria are not met.\n{% /admonition %}\n\n',
      successDescription: 'Redact a conversation part',
    })
    .input(RedactConversationRequestSchema)
    .output(ConversationSchema),
  postConversationsIdMerge: oc
    .route({
      method: 'POST',
      path: '/conversations/{id}/merge',
      tags: ['Conversations'],
      summary: 'Merge a conversation',
      description:
        'Merge a secondary (source) conversation into a primary (target) conversation.\nThe secondary conversation is closed and linked to the primary, which\nbecomes the surviving thread. Returns the primary conversation on success.\n\nRequires `write_conversations` OAuth scope.\n',
      successDescription: 'Conversation merged',
    })
    .input(
      v.object({
        id: v.string(),
        merge_into_conversation_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The ID of the primary (target) conversation to merge into.'),
          v.metadata({ examples: [456] }),
        ),
      }),
    )
    .output(ConversationSchema),
  postConversationsConversationIdConvert: oc
    .route({
      method: 'POST',
      path: '/conversations/{conversation_id}/convert',
      tags: ['Conversations'],
      summary: 'Convert a conversation to a ticket',
      description: 'You can convert a conversation to a ticket.',
      successDescription: 'successful',
    })
    .input(
      v.object({
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        ticket_type_id: v.pipe(
          v.string(),
          v.description('The ID of the type of ticket you want to convert the conversation to'),
          v.metadata({ examples: ['1234'] }),
        ),
        ticket_state_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID of the ticket state associated with the ticket type.'),
          ),
        ),
        attributes: v.optional(TicketRequestCustomAttributesSchema),
      }),
    )
    .output(TicketSchema),
  getConversationsDeleted: oc
    .route({
      method: 'GET',
      path: '/conversations/deleted',
      tags: ['Conversations'],
      summary: 'List all deleted conversation IDs',
      description:
        'List all deleted conversation IDs.\n\n{% admonition type="warning" name="Pagination" %}\n  You can use pagination to limit the number of results returned. The default is `20` results per page. You can navigate to next pages using the `page` param.\n{% /admonition %}\n',
      successDescription: 'View all deleted conversation IDs',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 60 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(60),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        order: v.optional(v.string()),
      }),
    )
    .output(DeletedConversationListSchema),
  postConversationsStreamToken: oc
    .route({
      method: 'POST',
      path: '/conversations/stream/token',
      tags: ['Conversations'],
      summary: 'Create a conversation stream token',
      description:
        "Realtime streaming of conversation events uses Server-Sent Events (SSE). It is an opt-in feature, enabled per workspace. Contact Intercom to turn it on.\n\nIssue a token that a contact's client uses to subscribe to a realtime stream of that contact's conversation events.\n\nTokens are short-lived, so call this endpoint again before `expires_at` to get a fresh one. Use the `revoke` link in the response to end every active token for the contact.\n\nRequires the `read_conversations` permission.\n",
      successDescription: 'Token issued',
    })
    .input(CreateConversationStreamTokenRequestSchema)
    .output(ConversationStreamTokenSchema),
  deleteConversationsStreamToken: oc
    .route({
      method: 'DELETE',
      path: '/conversations/stream/token',
      tags: ['Conversations'],
      summary: 'Revoke conversation stream tokens',
      description:
        'Realtime streaming of conversation events uses Server-Sent Events (SSE). It is an opt-in feature, enabled per workspace. Contact Intercom to turn it on.\n\nRevoke every active conversation stream token for a contact. Call this when the contact signs out or you suspect a token has been exposed.\n\nRequires the `read_conversations` permission.\n',
      successStatus: 204,
      successDescription: 'Tokens revoked',
    })
    .input(v.object({ external_id: v.string() })),
  getConversationsAttributes: oc
    .route({
      method: 'GET',
      path: '/conversations/attributes',
      tags: ['Conversations Attributes'],
      summary: 'List all conversation attributes',
      description: 'You can fetch a list of all conversation attributes for your workspace.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        include_archived: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(ConversationAttributeListSchema),
  postConversationsAttributes: oc
    .route({
      method: 'POST',
      path: '/conversations/attributes',
      tags: ['Conversations Attributes'],
      summary: 'Create a conversation attribute',
      description: 'Create a new conversation attribute.',
      successDescription: 'Successful response',
    })
    .input(CreateConversationAttributeRequestSchema)
    .output(ConversationAttributeSchema),
  getConversationsAttributesId: oc
    .route({
      method: 'GET',
      path: '/conversations/attributes/{id}',
      tags: ['Conversations Attributes'],
      summary: 'Get a conversation attribute',
      description: 'Retrieve a single conversation attribute by ID.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(ConversationAttributeSchema),
  putConversationsAttributesId: oc
    .route({
      method: 'PUT',
      path: '/conversations/attributes/{id}',
      tags: ['Conversations Attributes'],
      summary: 'Update a conversation attribute',
      description: 'Update an existing conversation attribute.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Name of the attribute.'),
            v.metadata({ examples: ['api_test_renamed'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Readable description of the attribute.'),
            v.metadata({ examples: ['Updated via API'] }),
          ),
        ),
        multiline: v.optional(
          v.pipe(
            v.boolean(),
            v.description('(String data type only) Whether this string attribute is multiline.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        required: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether this attribute is required.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        visible_to_team_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Team IDs that can see this attribute. Empty array means all teams.'),
            v.metadata({ examples: [[]] }),
          ),
        ),
        reference: v.optional(
          v.pipe(
            v.object({
              type: v.pipe(
                v.picklist(['one', 'many']),
                v.description('The cardinality of the relationship: `one` or `many`.'),
              ),
              object_type_id: v.optional(
                v.pipe(v.string(), v.description('The ID of the related custom object type.')),
              ),
            }),
            v.description(
              '(Relationship data type only) Reference configuration for related objects.',
            ),
          ),
        ),
      }),
    )
    .output(ConversationAttributeSchema),
  deleteConversationsAttributesId: oc
    .route({
      method: 'DELETE',
      path: '/conversations/attributes/{id}',
      tags: ['Conversations Attributes'],
      summary: 'Delete (archive) a conversation attribute',
      description:
        'Archive a conversation attribute (soft delete). The attribute is marked as archived but not permanently deleted.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(ConversationAttributeSchema),
  postConversationsAttributesIdOptions: oc
    .route({
      method: 'POST',
      path: '/conversations/attributes/{id}/options',
      tags: ['Conversations Attributes'],
      summary: 'Add an option to a list conversation attribute',
      description:
        'Add a new option to a list-type conversation attribute. Returns the full attribute with the updated options array.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        label: v.pipe(
          v.string(),
          v.description('The label for the new option.'),
          v.metadata({ examples: ['High'] }),
        ),
      }),
    )
    .output(ConversationAttributeSchema),
  putConversationsAttributesIdOptionsOptionId: oc
    .route({
      method: 'PUT',
      path: '/conversations/attributes/{id}/options/{option_id}',
      tags: ['Conversations Attributes'],
      summary: 'Update an option on a list conversation attribute',
      description:
        'Update the label of a single option on a list-type conversation attribute. Returns the full attribute with the updated options array.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        option_id: v.string(),
        label: v.pipe(
          v.string(),
          v.description('The updated label for the option.'),
          v.metadata({ examples: ['Renamed'] }),
        ),
      }),
    )
    .output(ConversationAttributeSchema),
  deleteConversationsAttributesIdOptionsOptionId: oc
    .route({
      method: 'DELETE',
      path: '/conversations/attributes/{id}/options/{option_id}',
      tags: ['Conversations Attributes'],
      summary: 'Archive an option on a list conversation attribute',
      description:
        'Archive a single option on a list-type conversation attribute (soft delete). The option remains in the response with `archived: true`. Returns the full attribute with the updated options array.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        option_id: v.string(),
      }),
    )
    .output(ConversationAttributeSchema),
  getCustomObjectInstancesCustomObjectTypeIdentifier: oc
    .route({
      method: 'GET',
      path: '/custom_object_instances/{custom_object_type_identifier}',
      tags: ['Custom Object Instances'],
      summary: 'List Custom Object Instances',
      description:
        'List instances of a custom object type. Three modes are supported:\n- **No filter** — returns all instances for the type.\n- **`references_contact_id`** — returns instances associated with the given contact.\n- **`references_conversation_id`** — returns instances associated with the given conversation.\n\nWhen **`external_id`** is provided, returns a single matching instance (not a list). If no instance matches, the response is still `200`, with the same body the single-instance endpoint returns for a miss.\n\nRequires the `read_conversations`, `read_users_companies`, `read_write_custom_object_instances` or `read_write_users` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(
      v.object({
        custom_object_type_identifier: v.string(),
        references_contact_id: v.optional(v.string()),
        references_conversation_id: v.optional(v.string()),
        external_id: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 150 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(150),
          ),
        ),
      }),
    )
    .output(
      v.union([
        CustomObjectInstancesPaginatedListSchema,
        CustomObjectInstanceSchema,
        CustomObjectInstanceNotFoundSchema,
      ]),
    ),
  postCustomObjectInstancesCustomObjectTypeIdentifier: oc
    .route({
      method: 'POST',
      path: '/custom_object_instances/{custom_object_type_identifier}',
      tags: ['Custom Object Instances'],
      summary: 'Create or Update a Custom Object Instance',
      description:
        'Create or update a custom object instance\n\nRequires the `read_write_custom_object_instances` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(
      v.object({
        custom_object_type_identifier: v.string(),
        external_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A unique identifier for the Custom Object instance in the external system it originated from. The value `reference_not_found` is reserved and is rejected with a `400`. Omitting this field creates a new instance on every request instead of updating an existing one.',
            ),
          ),
        ),
        external_created_at: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'The time when the Custom Object instance was created in the external system it originated from. A value that cannot be read as a time is stored as `null` rather than rejected.',
            ),
            v.metadata({ examples: [1571672154] }),
          ),
        ),
        external_updated_at: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'The time when the Custom Object instance was last updated in the external system it originated from. A value that cannot be read as a time is stored as `null` rather than rejected.',
            ),
            v.metadata({ examples: [1571672154] }),
          ),
        ),
        custom_attributes: v.optional(
          v.pipe(
            v.nullable(
              v.record(
                v.string(),
                v.union([
                  v.nullable(v.string()),
                  v.pipe(v.number(), v.integer()),
                  v.number(),
                  v.boolean(),
                  v.array(v.string()),
                ]),
              ),
            ),
            v.description(
              'The custom attributes which are set for the Custom Object instance.\n\nEach value must match the type of the attribute it is set on: a string, integer, number or boolean, a Unix timestamp or date string for a datetime attribute, or `null` to clear the attribute. A list attribute takes the label or id of one of its options; a value that matches no option clears the attribute rather than being rejected. A reference attribute takes the Intercom id of the record it points at, or an array of ids for a reference to several records; an id that matches no record is skipped.',
            ),
            v.metadata({ examples: [{ order_number: 'ORDER-12345', total_amount: 99.99 }] }),
          ),
        ),
      }),
    )
    .output(CustomObjectInstanceSchema),
  deleteCustomObjectInstancesCustomObjectTypeIdentifier: oc
    .route({
      method: 'DELETE',
      path: '/custom_object_instances/{custom_object_type_identifier}',
      tags: ['Custom Object Instances'],
      summary: 'Delete a Custom Object Instance by External ID',
      description:
        'Delete a single Custom Object instance by external_id.\n\nRequires the `read_write_custom_object_instances` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(
      v.object({
        custom_object_type_identifier: v.string(),
        external_id: v.pipe(
          v.object({ external_id: v.string() }),
          v.description(
            'The unique identifier for the instance in the external system it originated from.',
          ),
        ),
      }),
    )
    .output(CustomObjectInstanceDeletedSchema),
  getCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceId: oc
    .route({
      method: 'GET',
      path: '/custom_object_instances/{custom_object_type_identifier}/{custom_object_instance_id}',
      tags: ['Custom Object Instances'],
      summary: 'Get Custom Object Instance by ID',
      description:
        'Fetch a Custom Object Instance by id.\n\nRequires the `read_conversations`, `read_users_companies`, `read_write_custom_object_instances` or `read_write_users` OAuth scope.\n',
      successDescription:
        'successful. If the custom object type exists but no instance matches, the response is still `200` with `found: false`.',
    })
    .input(
      v.object({
        custom_object_type_identifier: v.string(),
        custom_object_instance_id: v.string(),
      }),
    )
    .output(v.union([CustomObjectInstanceSchema, CustomObjectInstanceNotFoundSchema])),
  deleteCustomObjectInstancesCustomObjectTypeIdentifierCustomObjectInstanceId: oc
    .route({
      method: 'DELETE',
      path: '/custom_object_instances/{custom_object_type_identifier}/{custom_object_instance_id}',
      tags: ['Custom Object Instances'],
      summary: 'Delete a Custom Object Instance by ID',
      description:
        'Delete a single Custom Object instance using the Intercom defined id.\n\nRequires the `read_write_custom_object_instances` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(
      v.object({
        custom_object_type_identifier: v.string(),
        custom_object_instance_id: v.string(),
      }),
    )
    .output(CustomObjectInstanceDeletedSchema),
  getDataAttributes: oc
    .route({
      method: 'GET',
      path: '/data_attributes',
      tags: ['Data Attributes'],
      summary: 'List all data attributes',
      description:
        'You can fetch a list of all data attributes belonging to a workspace for contacts or companies.\n\n{% admonition type="warning" %}\nConversation attributes are no longer returned by this endpoint. Calling without a `model` parameter no longer includes them, and `model=conversation` returns a `422` error. Use `GET /conversations/attributes` instead.\n{% /admonition %}\n\nRequires the `read_users_companies` or `read_write_users` OAuth scope.\n',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        model: v.optional(v.picklist(['contact', 'company'])),
        include_archived: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(DataAttributeListSchema),
  postDataAttributes: oc
    .route({
      method: 'POST',
      path: '/data_attributes',
      tags: ['Data Attributes'],
      summary: 'Create a data attribute',
      description:
        'You can create a data attributes for a `contact` or a `company`.\n\nRequires the `write_attributes` OAuth scope.\n',
      successDescription: 'Successful',
    })
    .input(CreateDataAttributeRequestSchema)
    .output(DataAttributeSchema),
  putDataAttributesDataAttributeId: oc
    .route({
      method: 'PUT',
      path: '/data_attributes/{data_attribute_id}',
      tags: ['Data Attributes'],
      summary: 'Update a data attribute',
      description:
        "\nYou can update a data attribute.\n\n> 🚧 Updating the data type is not possible\n>\n> It is currently a dangerous action to execute changing a data attribute's type via the API. You will need to update the type via the UI instead.\n\nYou can also send this request with `PATCH`; it behaves the same as `PUT`.\n\nRequires the `write_attributes` OAuth scope.\n",
      successDescription: 'Successful',
    })
    .input(
      v.object({
        data_attribute_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        archived: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the attribute is to be archived or not.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The readable description you see in the UI for the attribute.'),
            v.metadata({ examples: ['My Data Attribute Description'] }),
          ),
        ),
        messenger_writable: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Can this attribute be updated by the Messenger'),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    )
    .output(DataAttributeSchema),
  getDataConnectors: oc
    .route({
      method: 'GET',
      path: '/data_connectors',
      tags: ['Data Connectors'],
      summary: 'List all data connectors',
      description:
        'Returns a paginated list of all data connectors for the workspace, ordered by most recently updated first. Data connectors allow workflows and AI agents to make HTTP requests to external APIs.\n\nOAuth tokens must have the `read_workflow_connector_execution_result` or `read_write_data_connectors` scope.\n',
      successDescription: 'successful',
    })
    .input(
      v.object({
        per_page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(50),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        starting_after: v.optional(v.string()),
      }),
    )
    .output(DataConnectorListSchema),
  postDataConnectors: oc
    .route({
      method: 'POST',
      path: '/data_connectors',
      tags: ['Data Connectors'],
      summary: 'Create a data connector',
      description:
        'Create a new data connector. The connector is created in `draft` state. Configure its URL, headers, data inputs, and other settings, then set it to `live` when ready.\n\nOAuth tokens must have the `read_write_data_connectors` scope.\n',
      successStatus: 201,
      successDescription: 'Data connector created',
    })
    .input(CreateDataConnectorRequestSchema)
    .output(DataConnectorDetailSchema),
  getDataConnectorsId: oc
    .route({
      method: 'GET',
      path: '/data_connectors/{id}',
      tags: ['Data Connectors'],
      summary: 'Retrieve a data connector',
      description:
        'You can retrieve the full detail of a single data connector by its ID.\n\nThe response includes configuration, data inputs, response fields, and object mappings.\n\nOAuth tokens must have the `read_workflow_connector_execution_result` or `read_write_data_connectors` scope.\n',
      successDescription: 'Data connector found',
    })
    .input(
      v.object({
        id: v.string(),
        state_version: v.optional(v.optional(v.picklist(['draft', 'live']), 'live')),
      }),
    )
    .output(DataConnectorDetailSchema),
  deleteDataConnectorsId: oc
    .route({
      method: 'DELETE',
      path: '/data_connectors/{id}',
      tags: ['Data Connectors'],
      summary: 'Delete a data connector',
      description:
        'Delete an existing data connector. The connector must be in `draft` state and must not be in use by any workflows or AI agents.\n\nOAuth tokens must have the `read_write_data_connectors` scope.\n',
      successDescription: 'Data connector deleted',
    })
    .input(v.object({ id: v.string() }))
    .output(DeletedDataConnectorObjectSchema),
  patchDataConnectorsId: oc
    .route({
      method: 'PATCH',
      path: '/data_connectors/{id}',
      tags: ['Data Connectors'],
      summary: 'Update a data connector',
      description:
        "Update an existing data connector. Only provided fields are changed. Set `state` to `live` or `draft` to change the connector's state.\n\nOAuth tokens must have the `read_write_data_connectors` scope.\n",
      successDescription: 'Data connector updated',
    })
    .input(
      v.object({
        id: v.string(),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the data connector.'),
            v.metadata({ examples: ['Updated Connector Name'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('A description of what this data connector does.'),
            v.metadata({ examples: ['Updated description'] }),
          ),
        ),
        internal_description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The internal description of the data connector. If omitted, it keeps its current value, unless the connector has no internal description yet, in which case it is set to the connector's `description`.",
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['draft', 'live']),
            v.description('The desired state of the connector.'),
          ),
        ),
        http_method: v.optional(
          v.pipe(
            v.picklist(['get', 'post', 'put', 'delete', 'patch']),
            v.description('The HTTP method used by the data connector.'),
            v.metadata({ examples: ['post'] }),
          ),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URL of the external API endpoint. Supports template variables like `{{order_id}}`.',
            ),
            v.metadata({ examples: ['https://api.example.com/orders/{{order_id}}/status'] }),
          ),
        ),
        body: v.optional(
          v.pipe(
            v.string(),
            v.description('The request body template. Supports template variables.'),
          ),
        ),
        direct_fin_usage: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether this connector is used directly by Fin.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        audiences: v.optional(
          v.pipe(
            v.array(v.picklist(['leads', 'users', 'visitors'])),
            v.description('The audience types this connector targets.'),
            v.metadata({ examples: [['leads', 'users']] }),
          ),
        ),
        headers: v.optional(
          v.pipe(
            v.array(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('The header name.'),
                  v.metadata({ examples: ['Content-Type'] }),
                ),
                value: v.pipe(
                  v.string(),
                  v.description('The header value. Supports template variables.'),
                  v.metadata({ examples: ['application/json'] }),
                ),
              }),
            ),
            v.description(
              "HTTP headers to include in the request. Don't put credentials such as API keys here: header values are recorded unmasked in the connector's execution logs, except `Authorization`, which is always masked. Attach an authentication token with `token_ids` instead; its value is masked in execution logs.\n",
            ),
          ),
        ),
        data_inputs: v.optional(
          v.pipe(
            v.array(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('The name of the input parameter.'),
                  v.metadata({ examples: ['order_id'] }),
                ),
                type: v.pipe(
                  v.picklist(['string', 'integer', 'decimal', 'boolean']),
                  v.description('The data type of the input.'),
                  v.metadata({ examples: ['string'] }),
                ),
                description: v.pipe(
                  v.string(),
                  v.description('A description of the input parameter. Required for each input.'),
                  v.metadata({ examples: ['The order ID to look up'] }),
                ),
                required: v.pipe(
                  v.boolean(),
                  v.description('Whether this input is required.'),
                  v.metadata({ examples: [true] }),
                ),
                default_value: v.optional(
                  v.pipe(v.string(), v.description('The default value for this input, if any.')),
                ),
              }),
            ),
            v.description(
              'The input parameters accepted by this data connector. Replaces all existing inputs.',
            ),
          ),
        ),
        customer_authentication: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether OTP authentication is enabled for this connector.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        bypass_authentication: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether authentication is bypassed for this connector.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        enforce_auth: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether authentication is enforced. On workspaces where this is supported, it takes precedence over `customer_authentication` and `bypass_authentication` when sent together, and setting it to false disables OTP.',
            ),
          ),
        ),
        validate_missing_attributes: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether to validate missing attributes before execution.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        mock_response: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'A sample JSON response from the external API. Auto-generates `response_fields` and sets `configuration_response_type` to `mock_response_type`.',
            ),
            v.metadata({ examples: [{ order: { id: 12345, status: 'shipped' } }] }),
          ),
        ),
        token_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'IDs of authentication tokens to attach to this data connector. An empty array removes all tokens.',
            ),
            v.metadata({ examples: [['1234', '5678']] }),
          ),
        ),
      }),
    )
    .output(DataConnectorDetailSchema),
  getDataConnectorsDataConnectorIdExecutionResults: oc
    .route({
      method: 'GET',
      path: '/data_connectors/{data_connector_id}/execution_results',
      tags: ['Data Connectors'],
      summary: 'List execution results for a data connector',
      description:
        'Retrieve paginated execution logs for a specific data connector.\nResults from the last hour are returned by default. Use `start_ts` and `end_ts` to customize the time range.\n\nRequest/response bodies are excluded by default. Use `include_bodies=true` to include them. Apps owned by another workspace never receive them.\n\nOAuth tokens must have the `read_workflow_connector_execution_result` or `read_write_data_connectors` scope.\n',
      successDescription: 'successful',
    })
    .input(
      v.object({
        data_connector_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
        per_page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 30 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(30),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        starting_after: v.optional(v.string()),
        success: v.optional(v.picklist(['true', 'false'])),
        error_type: v.optional(
          v.picklist([
            'request_configuration_error',
            'faraday_error',
            '3rd_party_error',
            'response_mapping_error',
            'token_refresh_error',
            'fin_action_response_formatting_error',
            'fin_action_identity_verification_error',
            'email_verification_error',
            'non_fin_standalone_action_identity_verification_error',
            'request_validation_error',
            'client_side_action_error',
            'code_block_transformation_error',
            'otp_preview_not_supported_error',
          ]),
        ),
        start_ts: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        end_ts: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        include_bodies: v.optional(v.picklist(['true', 'false'])),
      }),
    )
    .output(DataConnectorExecutionResultListSchema),
  getDataConnectorsDataConnectorIdExecutionResultsId: oc
    .route({
      method: 'GET',
      path: '/data_connectors/{data_connector_id}/execution_results/{id}',
      tags: ['Data Connectors'],
      summary: 'Retrieve an execution result',
      description:
        'Retrieve details for a specific data connector execution result.\nIncludes the sanitised request URL, and the request/response bodies when they are available. Bodies are omitted when the request comes from a third-party app (an app owned by another workspace).\n\nOAuth tokens must have the `read_workflow_connector_execution_result` or `read_write_data_connectors` scope.\n',
      successDescription: 'successful',
    })
    .input(
      v.object({
        data_connector_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
        id: v.pipe(v.string(), v.metadata({ examples: ['99001'] })),
      }),
    )
    .output(DataConnectorExecutionResultSchema),
  getDataConnectorsIdVersions: oc
    .route({
      method: 'GET',
      path: '/data_connectors/{id}/versions',
      tags: ['Data Connectors'],
      summary: 'List versions of a data connector',
      description:
        "Retrieve the version history of a data connector, newest first. Each entry is a point-in-time snapshot of the connector's configuration, with the status it has today and an optional note.\n\nResults are paginated. `pages.next` is omitted on the last page. A data connector that has never been published returns an empty `data` list.\n\nRequires the `read_data_connector_versions` or `read_write_data_connector_versions` OAuth scope.\n",
      successDescription: 'successful',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
        per_page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(50),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        starting_after: v.optional(v.string()),
      }),
    )
    .output(DataConnectorVersionListSchema),
  getDataConnectorsIdVersionsVersionId: oc
    .route({
      method: 'GET',
      path: '/data_connectors/{id}/versions/{version_id}',
      tags: ['Data Connectors'],
      summary: 'Retrieve a version of a data connector',
      description:
        'Retrieve a single version of a data connector, including the connector configuration as it was at that version.\n\nRequires the `read_data_connector_versions` or `read_write_data_connector_versions` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
        version_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [9821] }),
        ),
      }),
    )
    .output(DataConnectorVersionSchema),
  patchDataConnectorsIdVersionsVersionId: oc
    .route({
      method: 'PATCH',
      path: '/data_connectors/{id}/versions/{version_id}',
      tags: ['Data Connectors'],
      summary: 'Update the note on a data connector version',
      description:
        'Update the note on a data connector version. The note is the only field that can be changed. This does not publish the version or roll the connector back to it.\n\nSend an empty string to clear the note.\n\nRequires the `read_write_data_connector_versions` OAuth scope.\n',
      successDescription: 'Version updated',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
        version_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [9821] }),
        ),
        note: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The new note for the version. Sending `null`, an empty string, or a whitespace-only string clears the note.',
          ),
          v.metadata({ examples: ['Switched to the v2 orders endpoint'] }),
        ),
      }),
    )
    .output(DataConnectorVersionSchema),
  getEvents: oc
    .route({
      method: 'GET',
      path: '/events',
      tags: ['Data Events'],
      summary: 'List all data events',
      description:
        "\n> 🚧\n>\n> Please note that you can only 'list' events that are less than 90 days old. Event counts and summaries will still include your events older than 90 days but you cannot 'list' these events individually if they are older than 90 days\n\nThe events belonging to a customer can be listed by sending a GET request to `https://api.intercom.io/events` with a user or lead identifier along with a `type` parameter. The identifier parameter can be one of `user_id`, `email`, `intercom_user_id` or `anonymous_id`. The `type` parameter value must be `user` or `lead`.\n\n- `https://api.intercom.io/events?type=user&user_id={user_id}`\n- `https://api.intercom.io/events?type=user&email={email}`\n- `https://api.intercom.io/events?type=user&intercom_user_id={id}` (this call can be used to list leads)\n\nWhen `type` is `lead`, a `user_id` you send is matched against the lead's anonymous id instead.\n\nThe `email` parameter value should be [url encoded](http://en.wikipedia.org/wiki/Percent-encoding) when sending.\n\nYou can optionally define the result page size as well with the `per_page` parameter.\n\nRequires the `read_events` or `write_events` OAuth scope.\n",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        filter: v.union([
          v.strictObject({ user_id: v.string() }),
          v.strictObject({ intercom_user_id: v.string() }),
          v.strictObject({ email: v.string() }),
          v.strictObject({ anonymous_id: v.string() }),
        ]),
        type: v.picklist(['user', 'lead']),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        before: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        summary: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.union([DataEventListSchema, DataEventSummarySchema])),
  postEvents: oc
    .route({
      method: 'POST',
      path: '/events',
      tags: ['Data Events'],
      summary: 'Submit a data event',
      description:
        '\nYou will need an Access Token that has write permissions to send Events. Once you have a key you can submit events via POST to the Events resource, which is located at https://api.intercom.io/events, or you can send events using one of the client libraries. When working with the HTTP API directly a client should send the event with a `Content-Type` of `application/json`.\n\nWhen using the JavaScript API, [adding the code to your app](http://docs.intercom.io/configuring-Intercom/tracking-user-events-in-your-app) makes the Events API available. Once added, you can submit an event using the `trackEvent` method. This will associate the event with the Lead or currently logged-in user or logged-out visitor/lead and send it to Intercom. The final parameter is a map that can be used to send optional metadata about the event.\n\nWith the Ruby client you pass a hash describing the event to `Intercom::Event.create`, or call the `track_user` method directly on the current user object (e.g. `user.track_event`).\n\n**NB: For the JSON object types, please note that we do not currently support nested JSON structure.**\n\n| Type            | Description                                                                                                                                                                                                     | Example                                                                           |\n| :-------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------- |\n| String          | The value is a JSON String                                                                                                                                                                                      | `"source":"desktop"`                                                              |\n| Number          | The value is a JSON Number                                                                                                                                                                                      | `"load": 3.67`                                                                    |\n| Date            | The key ends with the String `_date` and the value is a [Unix timestamp](http://en.wikipedia.org/wiki/Unix_time), assumed to be in the [UTC](http://en.wikipedia.org/wiki/Coordinated_Universal_Time) timezone. | `"contact_date": 1392036272`                                                      |\n| Link            | The value is a HTTP or HTTPS URI.                                                                                                                                                                               | `"article": "https://example.org/ab1de.html"`                                     |\n| Rich Link       | The value is a JSON object that contains `url` and `value` keys.                                                                                                                                                | `"article": {"url": "https://example.org/ab1de.html", "value":"the dude abides"}` |\n| Monetary Amount | The value is a JSON object that contains `amount` and `currency` keys. The `amount` key is a positive integer representing the amount in cents. The price in the example to the right denotes €349.99.          | `"price": {"amount": 34999, "currency": "eur"}`                                   |\n\n**Lead Events**\n\nWhen submitting events for Leads, you will need to specify the Lead\'s `id`.\n\n**Metadata behaviour**\n\n- We currently limit the number of tracked metadata keys to 20 per event name. The limit counts every key ever recorded for that event name, not the keys in a single request, so it is reached cumulatively as you send more events with the same name. Once the quota is reached, we ignore any further keys we receive. The keys that count towards the quota are determined by the order in which they are sent in with the event.\n- It is not possible to change the metadata keys once the event has been sent. A new event will need to be created with the new keys and you can archive the old one.\n- There might be up to 24 hrs delay when you send a new metadata for an existing event.\n\n**Event de-duplication**\n\nThe API may detect and ignore duplicate events. Each event is uniquely identified as a combination of the following data - the Workspace identifier, the Contact external identifier, the Data Event name and the Data Event created time. As a result, it is **strongly recommended** to send a second granularity Unix timestamp in the `created_at` field.\n\nDuplicated events are responded to using the normal `202 Accepted` code - an error is not thrown, however repeat requests will be counted against any rate limit that is in place.\n\n### HTTP API Responses\n\n- Successful responses to submitted events return `202 Accepted` with an empty body.\n- Unauthorised access will be rejected with a `401 Unauthorized` or `403 Forbidden` response code.\n- Events sent about users that cannot be found will return a `404 Not Found`.\n- Event lists containing duplicate events will have those duplicates ignored.\n- Server errors will return a `500` response code and may contain an error message in the body.\n\nRequires the `write_events` OAuth scope.\n\n',
      successStatus: 202,
      successDescription: 'successful',
    })
    .input(CreateDataEventRequestSchema),
  postEventsSummaries: oc
    .route({
      method: 'POST',
      path: '/events/summaries',
      tags: ['Data Events'],
      summary: 'Create event summaries',
      description:
        'Create event summaries for a user. Event summaries are used to track the number of times an event has occurred, the first time it occurred and the last time it occurred.\n\nIdentify the user with one of `id`, `user_id` or `email`. If more than one is sent, `id` is used first, then `user_id`, then `email`.\n\nRequires the `write_events` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(CreateDataEventSummariesRequestSchema),
  postExportContentData: oc
    .route({
      method: 'POST',
      path: '/export/content/data',
      tags: ['Data Export'],
      summary: 'Create content data export',
      description:
        'To create your export job, you need to send a `POST` request to the export endpoint `https://api.intercom.io/export/content/data`.\n\nThis endpoint exports **message delivery and engagement data** for outbound content (Emails, Posts, Custom Bots, Surveys, Tours, Series, and more). The exported data includes who received each message, when they received it, and how they engaged with it (opens, clicks, replies, completions, dismissals, unsubscribes, and bounces). It does not export raw message or conversation content.\n\nThe only parameters you need to provide are the range of dates that you want exported. The range cannot be longer than 90 days.\n\n>🚧 Limit of two active jobs\n>\n> You can only have two active jobs per workspace. You will receive a HTTP status code of 429 with the message Exceeded rate limit of 2 pending content data export jobs if you attempt to create a third concurrent job.\n\n>❗️ Updated_at not included\n>\n> It should be noted that the timeframe only includes messages sent during the time period and not messages that were only updated during this period. For example, if a message was updated yesterday but sent two days ago, you would need to set the created_at_after date before the message was sent to include that in your retrieval job.\n\n>📘 Date ranges are inclusive\n>\n> Requesting data for 2018-06-01 until 2018-06-30 will get all data for those days including those specified - e.g. 2018-06-01 00:00:00 until 2018-06-30 23:59:99.\n\nRequires the `export_content_data` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(CreateDataExportsRequestSchema)
    .output(DataExportSchema),
  getExportContentDataJobIdentifier: oc
    .route({
      method: 'GET',
      path: '/export/content/data/{job_identifier}',
      tags: ['Data Export'],
      summary: 'Show content data export',
      description:
        'You can view the status of your job by sending a `GET` request to the URL\n`https://api.intercom.io/export/content/data/{job_identifier}` - the `{job_identifier}` is the value returned in the response when you first created the export job. More on it can be seen in the Export Job Model.\n\n> 🚧 Jobs expire after one week\n> All jobs that have completed processing (and are thus available to download from the provided URL) will have an expiry limit of one week from when the export job was created. After this, the data will no longer be available.\n\nA job that failed is returned with a `504` status code and a `status` of `failed`. A job left in progress for more than a day is marked failed when you poll it.\n\nRequires the `export_content_data` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(v.object({ job_identifier: v.string() }))
    .output(DataExportSchema),
  postExportCancelJobIdentifier: oc
    .route({
      method: 'POST',
      path: '/export/cancel/{job_identifier}',
      tags: ['Data Export'],
      summary: 'Cancel content data export',
      description:
        'You can cancel your job. A job that has already reached a terminal state is returned unchanged.\n\nRequires the `export_content_data` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(v.object({ job_identifier: v.string() }))
    .output(DataExportSchema),
  getDownloadContentDataJobIdentifier: oc
    .route({
      method: 'GET',
      path: '/download/content/data/{job_identifier}',
      tags: ['Data Export'],
      summary: 'Download content data export',
      description:
        'When a job has a status of complete, and thus a filled download_url, you can download your data by hitting that provided URL, formatted like so: https://api.intercom.io/download/content/data/xyz1234.\n\nYour exported message data is returned as a ZIP archive containing one CSV file per data group. The response is sent with the header `Content-Encoding: zip`.\n\n> 📘 Octet header required\n>\n> You will have to specify the header Accept: `application/octet-stream` when hitting this endpoint.\n\nRequires the `export_content_data` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(v.object({ job_identifier: v.string() })),
  getJobsStatusJobId: oc
    .route({
      method: 'GET',
      path: '/jobs/status/{job_id}',
      tags: ['Jobs'],
      summary: 'Retrieve job status',
      description:
        'Retrieve the status of job execution.\n\n`resource_id` and `resource_url` are returned only once `status` is `success`. While the job is `pending` or `failed` both keys are left out of the response rather than returned as `null`.\n\nRequires the `read_jobs` OAuth scope.\n',
      successDescription: 'Job execution status',
    })
    .input(v.object({ job_id: v.string() }))
    .output(JobsSchema),
  postMessages: oc
    .route({
      method: 'POST',
      path: '/messages',
      tags: ['Messages'],
      summary: 'Create a message',
      description:
        'You can create a message that has been initiated by an admin. The conversation can be either an in-app message, an email or whatsapp.\n\n> 🚧 Sending for visitors\n>\n> There can be a short delay between when a contact is created and when a contact becomes available to be messaged through the API. A 404 Not Found error will be returned in this case.\n\nThis will return the Message model that has been created.\n\n> 🚧 Retrieving Associated Conversations\n>\n> For in-app and email messages, there will be no conversation present until the contact responds. Once they do, you will have to search for a contact\'s conversations with the id of the message.\n>\n> For `whatsapp` messages, the conversation is created when the message is sent, and its id is returned as `conversation_id`.\n\n{% admonition type="warning" name="Messages from contacts" %}\n`from` should be an admin. A request with a user or lead as `from` is not rejected: it creates a conversation initiated by that contact, as the Create a conversation endpoint (`POST /conversations`) does, and the `to`, `cc` and `bcc` fields are ignored. To create a conversation initiated by a contact, use `POST /conversations`.\n{% /admonition %}\n',
      successDescription: 'admin message created',
    })
    .input(CreateMessageRequestSchema)
    .output(MessageSchema),
  getMessagesWhatsappStatus: oc
    .route({
      method: 'GET',
      path: '/messages/whatsapp/status',
      tags: ['Messages', 'WhatsApp'],
      summary: 'Retrieve WhatsApp message delivery status',
      description:
        'Retrieves the delivery status of a specific WhatsApp message by its message ID.\n\n\nReturns the current status, conversation details, and any error information if the message failed to deliver.\n',
      successDescription: 'Successful response',
    })
    .input(v.object({ message_id: v.string() }))
    .output(WhatsappMessageStatusSchema),
  getMessagesStatus: oc
    .route({
      method: 'GET',
      path: '/messages/status',
      tags: ['Messages', 'WhatsApp'],
      summary: 'Get statuses of all messages sent based on the specified ruleset_id',
      description:
        'Retrieves statuses of messages sent from the Outbound module. Currently, this API only supports WhatsApp messages.\n\n\nThis endpoint returns paginated status events for WhatsApp messages sent via the Outbound module, providing\ninformation about delivery state and related message details.\n',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        ruleset_id: v.string(),
        per_page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(100),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        starting_after: v.optional(v.string()),
      }),
    )
    .output(WhatsappMessageStatusListSchema),
  getNewsNewsItems: oc
    .route({
      method: 'GET',
      path: '/news/news_items',
      tags: ['News'],
      summary: 'List all news items',
      description:
        'You can fetch a list of all news items\n\nNews items are returned newest first, by creation date.\n\nRequires the `read_news_scope` or `read_write_news_scope` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ examples: [1], default: 1 }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 20 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(20),
              ),
              '10',
            ),
            v.metadata({ examples: [10], default: 10 }),
          ),
        ),
      }),
    )
    .output(PaginatedResponseSchema),
  postNewsNewsItems: oc
    .route({
      method: 'POST',
      path: '/news/news_items',
      tags: ['News'],
      summary: 'Create a news item',
      description:
        'You can create a news item\n\nRequires the `read_write_news_scope` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(NewsItemRequestSchema)
    .output(NewsItemSchema),
  getNewsNewsItemsNewsItemId: oc
    .route({
      method: 'GET',
      path: '/news/news_items/{news_item_id}',
      tags: ['News'],
      summary: 'Retrieve a news item',
      description:
        'You can fetch the details of a single news item.\n\nRequires the `read_news_scope` or `read_write_news_scope` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(
      v.object({
        news_item_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(NewsItemSchema),
  putNewsNewsItemsNewsItemId: oc
    .route({
      method: 'PUT',
      path: '/news/news_items/{news_item_id}',
      tags: ['News'],
      summary: 'Update a news item',
      description:
        'You can update a news item.\n\nYou can also send this request with `PATCH`; it behaves the same as `PUT`.\n\n`title`, `body`, `state`, `deliver_silently` and `cover_image_url` keep their current values when you leave them out. `labels` and `newsfeed_assignments` do not: leaving either out clears it, so send the full list on every update. Leaving `reactions` out disables reactions, although the list in the response does not change.\n\nRequires the `read_write_news_scope` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(
      v.object({
        news_item_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description('The title of the news item.'),
            v.metadata({ examples: ['Halloween is here!'] }),
          ),
        ),
        body: v.optional(
          v.pipe(
            v.string(),
            v.description('The news item body, which may contain HTML.'),
            v.metadata({ examples: ['<p>New costumes in store for this spooky season</p>'] }),
          ),
        ),
        sender_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The id of the sender of the news item. Must be a teammate on the workspace.',
          ),
          v.metadata({ examples: [123] }),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['draft', 'live']),
            v.description(
              'News items will not be visible to your users in the assigned newsfeeds until they are set live.',
            ),
            v.metadata({ examples: ['live'] }),
          ),
        ),
        deliver_silently: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When set to `true`, the news item will appear in the messenger newsfeed without showing a notification badge.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Label names displayed to users to categorize the news item. Send the full list; the labels you leave out are removed.',
            ),
            v.metadata({ examples: [['Product', 'Update', 'New']] }),
          ),
        ),
        cover_image_url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'URL of the image to use as the cover. Must contain `.png` or `.jpg` in lower case, so `.jpeg` and `.PNG` are rejected. Intercom copies the image and serves it from its own signed URL.',
            ),
            v.metadata({ examples: ['https://example.com/cover.jpg'] }),
          ),
        ),
        reactions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Ordered list of emoji reactions to the news item. Send an empty list to disable reactions. Send at most five, each a single Unicode code point, so an emoji with a skin tone, a joiner sequence or a variation selector (such as ❤️) is rejected.',
            ),
            v.metadata({ examples: [['😆', '😅']] }),
          ),
        ),
        newsfeed_assignments: v.optional(
          v.pipe(
            v.array(NewsfeedAssignmentSchema),
            v.description(
              'A list of newsfeed_assignments to assign to the specified newsfeed. Send the full list; the assignments you leave out are removed.',
            ),
          ),
        ),
      }),
    )
    .output(NewsItemSchema),
  deleteNewsNewsItemsNewsItemId: oc
    .route({
      method: 'DELETE',
      path: '/news/news_items/{news_item_id}',
      tags: ['News'],
      summary: 'Delete a news item',
      description:
        'You can delete a single news item.\n\nRequires the `read_write_news_scope` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(
      v.object({
        news_item_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(DeletedObjectSchema),
  getNewsNewsfeedsNewsfeedIdItems: oc
    .route({
      method: 'GET',
      path: '/news/newsfeeds/{newsfeed_id}/items',
      tags: ['News'],
      summary: 'List all live newsfeed items',
      description:
        'You can fetch a list of all news items that are live on a given newsfeed\n\nNews items are returned most recently published first.\n\nRequires the `read_news_scope` or `read_write_news_scope` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(
      v.object({
        newsfeed_id: v.string(),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ examples: [1], default: 1 }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 20 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(20),
              ),
              '20',
            ),
            v.metadata({ examples: [20], default: 20 }),
          ),
        ),
      }),
    )
    .output(PaginatedResponseSchema),
  getNewsNewsfeeds: oc
    .route({
      method: 'GET',
      path: '/news/newsfeeds',
      tags: ['News'],
      summary: 'List all newsfeeds',
      description:
        'You can fetch a list of all newsfeeds\n\nNewsfeeds are returned newest first, by creation date.\n\nRequires the `read_news_scope` or `read_write_news_scope` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ examples: [1], default: 1 }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 20 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(20),
              ),
              '10',
            ),
            v.metadata({ examples: [10], default: 10 }),
          ),
        ),
      }),
    )
    .output(PaginatedResponseSchema),
  getNewsNewsfeedsNewsfeedId: oc
    .route({
      method: 'GET',
      path: '/news/newsfeeds/{newsfeed_id}',
      tags: ['News'],
      summary: 'Retrieve a newsfeed',
      description:
        'You can fetch the details of a single newsfeed\n\nRequires the `read_news_scope` or `read_write_news_scope` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(v.object({ newsfeed_id: v.string() }))
    .output(NewsfeedSchema),
  getNotesNoteId: oc
    .route({
      method: 'GET',
      path: '/notes/{note_id}',
      tags: ['Notes'],
      summary: 'Retrieve a note',
      description: 'You can fetch the details of a single note.',
      successDescription: 'Note found',
    })
    .input(v.object({ note_id: v.string() }))
    .output(NoteSchema),
  deleteNotesNoteId: oc
    .route({
      method: 'DELETE',
      path: '/notes/{note_id}',
      tags: ['Notes'],
      summary: 'Delete a note',
      description:
        'You can delete a single contact or company note. Notes of other kinds cannot be deleted through the API.\n\nRequires the `write_users_companies` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(v.object({ note_id: v.string() }))
    .output(DeletedNoteObjectSchema),
  getSegments: oc
    .route({
      method: 'GET',
      path: '/segments',
      tags: ['Segments'],
      summary: 'List all segments',
      description:
        'You can fetch a list of all segments.\n\nSegment names are returned HTML-escaped, for example `&` as `&amp;`.\n\nRequires the `read_users_companies` or `write_users_companies` OAuth scope.\n',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        include_count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        type: v.optional(v.string()),
      }),
    )
    .output(SegmentListSchema),
  getSegmentsSegmentId: oc
    .route({
      method: 'GET',
      path: '/segments/{segment_id}',
      tags: ['Segments'],
      summary: 'Retrieve a segment',
      description:
        'You can fetch the details of a single segment.\n\nThe segment name is returned HTML-escaped, for example `&` as `&amp;`.\n\nRequires the `read_users_companies` or `write_users_companies` OAuth scope.\n',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        segment_id: v.string(),
        include_count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(SegmentSchema),
  getSubscriptionTypes: oc
    .route({
      method: 'GET',
      path: '/subscription_types',
      tags: ['Subscription Types'],
      summary: 'List subscription types',
      description:
        'You can list all subscription types. A list of subscription type objects will be returned.\n\nRequires the `read_users_companies` OAuth scope.\n',
      successDescription: 'Successful',
    })
    .output(SubscriptionTypeListSchema),
  getSubscriptionTypesId: oc
    .route({
      method: 'GET',
      path: '/subscription_types/{id}',
      tags: ['Subscription Types'],
      summary: 'Retrieve a subscription type',
      description:
        'You can fetch the details of a single subscription type by making a GET request to `https://api.intercom.io/subscription_types/<id>`.\n\nRequires the `read_users_companies` OAuth scope.\n',
      successDescription: 'Successful',
    })
    .input(v.object({ id: v.string() }))
    .output(SubscriptionTypeSchema),
  postPhoneCallRedirects: oc
    .route({
      method: 'POST',
      path: '/phone_call_redirects',
      tags: ['Switch'],
      summary: 'Create a phone Switch',
      description:
        "You can use the API to deflect phone calls to the Intercom Messenger.\nCalling this endpoint will send an SMS with a link to the Messenger to the phone number specified.\n\nIf custom attributes are specified, they will be added to the user or lead's custom data attributes.\n",
      successDescription: 'successful',
    })
    .input(CreatePhoneSwitchRequestSchema)
    .output(PhoneSwitchSchema),
  getCalls: oc
    .route({
      method: 'GET',
      path: '/calls',
      tags: ['Calls'],
      summary: 'List all calls',
      description:
        'Retrieve a paginated list of calls.\n\nRequires the `read_conversations` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(25),
          ),
        ),
      }),
    )
    .output(CallListSchema),
  getCallsCallId: oc
    .route({
      method: 'GET',
      path: '/calls/{call_id}',
      tags: ['Calls'],
      summary: 'Get a call',
      description:
        'Retrieve a single call by id.\n\nRequires the `read_conversations` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(v.object({ call_id: v.string() }))
    .output(CallSchema),
  getCallsCallIdRecording: oc
    .route({
      method: 'GET',
      path: '/calls/{call_id}/recording',
      tags: ['Calls'],
      summary: 'Get call recording by call id',
      description:
        "Redirects to a signed URL for the call's recording if it exists.\n\nRequires the `read_conversations` OAuth scope.\n",
    })
    .input(v.object({ call_id: v.string() })),
  getCallsIdTranscript: oc
    .route({
      method: 'GET',
      path: '/calls/{id}/transcript',
      tags: ['Calls'],
      summary: 'Get call transcript by call id',
      description:
        'Returns the transcript for the specified call as a JSON array of turns.\n\nRequires the `read_conversations` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(v.object({ id: v.string() }))
    .output(v.array(CallTranscriptTurnSchema)),
  postCallsSearch: oc
    .route({
      method: 'POST',
      path: '/calls/search',
      tags: ['Calls'],
      summary: 'List calls with transcripts',
      description:
        'Retrieve calls by a list of conversation ids and include transcripts when available.\nA maximum of 20 `conversation_ids` can be provided. If none are provided or more than 20 are provided, a 400 error is returned.\n\nRequires the `read_conversations` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(
      v.object({
        conversation_ids: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(20)),
          v.description('A list of conversation ids to fetch calls for. Maximum 20.'),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          type: v.pipe(v.string(), v.metadata({ examples: ['list'] })),
          data: v.array(
            v.intersect([
              CallSchema,
              v.partial(
                v.object({
                  transcript: v.pipe(
                    v.array(v.any()),
                    v.description('The call transcript if available, otherwise an empty array.'),
                  ),
                  transcript_status: v.pipe(
                    v.nullable(v.string()),
                    v.description('The status of the transcript if available.'),
                  ),
                }),
              ),
            ]),
          ),
        }),
      ),
    ),
  getTags: oc
    .route({
      method: 'GET',
      path: '/tags',
      tags: ['Tags'],
      summary: 'List all tags',
      description:
        'You can fetch a list of all tags for a given workspace.\n\nPassing `id` returns that one tag object instead of a list. Passing `taggable_type` returns a list of the tags applied to a single contact or company.\n\nRequires the `read_tags` or `read_users_companies` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(
      v.object({
        id: v.optional(v.string()),
        taggable_type: v.optional(v.picklist(['user', 'company'])),
        taggable_id: v.optional(v.string()),
        user_id: v.optional(v.string()),
        email: v.optional(v.string()),
        company_id: v.optional(v.string()),
        name: v.optional(v.string()),
      }),
    )
    .output(v.union([TagListSchema, TagBasicSchema])),
  postTags: oc
    .route({
      method: 'POST',
      path: '/tags',
      tags: ['Tags'],
      summary: 'Create or update a tag, Tag or untag companies, Tag contacts',
      description:
        'You can use this endpoint to perform the following operations:\n\n  **1. Create a new tag:** You can create a new tag by passing in the tag name as specified in "Create or Update Tag Request Payload" described below.\n\n  **2. Update an existing tag:** You can update an existing tag by passing the id of the tag as specified in "Create or Update Tag Request Payload" described below.\n\n  **3. Tag Companies:** You can tag single company or a list of companies. You can tag a company by passing in the tag name and the company details as specified in "Tag Company Request Payload" described below. Also, if the tag doesn\'t exist then a new one will be created automatically.\n\n  **4. Untag Companies:** You can untag a single company or a list of companies. You can untag a company by passing in the tag id and the company details as specified in "Untag Company Request Payload" described below.\n\n  **5. Tag Multiple Users:** You can tag a list of users. You can tag the users by passing in the tag name and the user details as specified in "Tag Users Request Payload" described below.\n\nEach operation will return a tag object.\n\nContacts and companies listed in `users` or `companies` that do not exist are skipped: they are left out of the `users` and `companies` arrays in the response and the request still succeeds. With `ids_to_add` it depends on `taggable_type`: a contact id that does not exist returns a 404, while a company id that does not exist is skipped. With `ids_to_add`, the `users` and `companies` arrays in the response are always empty, and a 404 still leaves the tag created or renamed.\n\nRequires the `write_tags` or `write_users_companies` OAuth scope.\n',
      successDescription: 'Action successful',
    })
    .input(
      v.union([
        CreateOrUpdateTagRequestSchema,
        TagCompanyRequestSchema,
        UntagCompanyRequestSchema,
        TagMultipleUsersRequestSchema,
      ]),
    )
    .output(TagCreateResponseSchema),
  getTagsTagId: oc
    .route({
      method: 'GET',
      path: '/tags/{tag_id}',
      tags: ['Tags'],
      summary: 'Find a specific tag',
      description:
        'You can fetch the details of tags that are on the workspace by their id.\nThis will return a tag object.\n\nRequires the `read_tags` or `read_users_companies` OAuth scope.\n',
      successDescription: 'Tag found',
    })
    .input(v.object({ tag_id: v.string() }))
    .output(TagBasicSchema),
  deleteTagsTagId: oc
    .route({
      method: 'DELETE',
      path: '/tags/{tag_id}',
      tags: ['Tags'],
      summary: 'Delete tag',
      description:
        'You can delete the details of tags that are on the workspace by passing in the id.\n\nRequires the `write_tags` or `write_users_companies` OAuth scope.\n',
      successDescription: 'Successful',
    })
    .input(v.object({ tag_id: v.string() })),
  getTeams: oc
    .route({
      method: 'GET',
      path: '/teams',
      tags: ['Teams'],
      summary: 'List all teams',
      description: 'This will return a list of team objects for the App.',
      successDescription: 'successful',
    })
    .output(TeamListSchema),
  getTeamsTeamId: oc
    .route({
      method: 'GET',
      path: '/teams/{team_id}',
      tags: ['Teams'],
      summary: 'Retrieve a team',
      description:
        'You can fetch the details of a single team, containing an array of admins that belong to this team.',
      successDescription: 'successful',
    })
    .input(v.object({ team_id: v.string() }))
    .output(TeamSchema),
  getTeamsTeamIdMetrics: oc
    .route({
      method: 'GET',
      path: '/teams/{team_id}/metrics',
      tags: ['Teams'],
      summary: 'Retrieve team metrics',
      description:
        'Returns real-time activity metrics for admins in the specified team. For each admin, the response includes counts of open, idle, and snoozed conversations.\n\nThis endpoint requires the `realtime_monitoring` feature to be enabled for your workspace.\n',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        team_id: v.string(),
        idle_threshold: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1800',
            ),
            v.metadata({ examples: [1800], default: 1800 }),
          ),
        ),
      }),
    )
    .output(TeamMetricListSchema),
  getTicketStates: oc
    .route({
      method: 'GET',
      path: '/ticket_states',
      tags: ['Ticket States'],
      summary: 'List all ticket states',
      description:
        'You can get a list of all ticket states for a workspace. The list includes archived ticket states; check `archived` on each one.',
      successDescription: 'successful',
    })
    .output(TicketStateListSchema),
  postTicketTypesTicketTypeIdAttributes: oc
    .route({
      method: 'POST',
      path: '/ticket_types/{ticket_type_id}/attributes',
      tags: ['Ticket Type Attributes'],
      summary: 'Create a new attribute for a ticket type',
      description: 'You can create a new attribute for a ticket type.',
      successDescription: 'Ticket Type Attribute created',
    })
    .input(
      v.object({
        ticket_type_id: v.string(),
        name: v.pipe(
          v.string(),
          v.description('The name of the ticket type attribute'),
          v.metadata({ examples: ['Bug Priority'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of the attribute presented to the teammate or contact'),
            v.metadata({ examples: ['Priority level of the bug'] }),
          ),
        ),
        data_type: v.pipe(
          v.picklist(['string', 'list', 'integer', 'decimal', 'boolean', 'datetime', 'files']),
          v.description('The data type of the attribute'),
          v.metadata({ examples: ['string'] }),
        ),
        required_to_create: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Whether the attribute is required to be filled in when teammates are creating the ticket in Inbox.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        required_to_create_for_contacts: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Whether the attribute is required to be filled in when contacts are creating the ticket in Messenger.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        visible_on_create: v.optional(
          v.pipe(
            v.optional(v.boolean(), true),
            v.description(
              'Whether the attribute is visible to teammates when creating a ticket in Inbox.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        visible_to_contacts: v.optional(
          v.pipe(
            v.optional(v.boolean(), true),
            v.description(
              'Whether the attribute is visible to contacts when creating a ticket in Messenger.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        multiline: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the attribute allows multiple lines of text (only applicable to string attributes)',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        list_items: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A comma delimited list of items for the attribute value (only applicable to list attributes)',
            ),
            v.metadata({ examples: ['Low Priority,Medium Priority,High Priority'] }),
          ),
        ),
        allow_multiple_values: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the attribute allows multiple files to be attached to it (only applicable to file attributes)',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    )
    .output(TicketTypeAttributeSchema),
  putTicketTypesTicketTypeIdAttributesAttributeId: oc
    .route({
      method: 'PUT',
      path: '/ticket_types/{ticket_type_id}/attributes/{attribute_id}',
      tags: ['Ticket Type Attributes'],
      summary: 'Update an existing attribute for a ticket type',
      description: 'You can update an existing attribute for a ticket type.',
      successDescription: 'Ticket Type Attribute updated',
    })
    .input(
      v.object({
        ticket_type_id: v.string(),
        attribute_id: v.string(),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the ticket type attribute'),
            v.metadata({ examples: ['Bug Priority'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of the attribute presented to the teammate or contact'),
            v.metadata({ examples: ['Priority level of the bug'] }),
          ),
        ),
        required_to_create: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Whether the attribute is required to be filled in when teammates are creating the ticket in Inbox.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        required_to_create_for_contacts: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Whether the attribute is required to be filled in when contacts are creating the ticket in Messenger.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        visible_on_create: v.optional(
          v.pipe(
            v.optional(v.boolean(), true),
            v.description(
              'Whether the attribute is visible to teammates when creating a ticket in Inbox.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        visible_to_contacts: v.optional(
          v.pipe(
            v.optional(v.boolean(), true),
            v.description(
              'Whether the attribute is visible to contacts when creating a ticket in Messenger.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        multiline: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the attribute allows multiple lines of text (only applicable to string attributes)',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        list_items: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A comma delimited list of items for the attribute value (only applicable to list attributes)',
            ),
            v.metadata({ examples: ['Low Priority,Medium Priority,High Priority'] }),
          ),
        ),
        allow_multiple_values: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the attribute allows multiple files to be attached to it (only applicable to file attributes)',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        archived: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the attribute should be archived and not shown during creation of the ticket (it will still be present on previously created tickets)',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    )
    .output(TicketTypeAttributeSchema),
  getTicketTypes: oc
    .route({
      method: 'GET',
      path: '/ticket_types',
      tags: ['Ticket Types'],
      summary: 'List all ticket types',
      description:
        'You can get a list of all ticket types for a workspace. The list includes archived ticket types and ticket types that Intercom creates itself.',
      successDescription: 'successful',
    })
    .output(TicketTypeListSchema),
  postTicketTypes: oc
    .route({
      method: 'POST',
      path: '/ticket_types',
      tags: ['Ticket Types'],
      summary: 'Create a ticket type',
      description:
        'You can create a new ticket type.\n> 📘 Creating ticket types.\n>\n> Every ticket type will be created with two default attributes: _default_title_ and _default_description_.\n> For the `icon` propery, use an emoji from [Twemoji Cheatsheet](https://twemoji-cheatsheet.vercel.app/)\n',
      successDescription: 'Ticket type created',
    })
    .input(CreateTicketTypeRequestSchema)
    .output(TicketTypeSchema),
  getTicketTypesTicketTypeId: oc
    .route({
      method: 'GET',
      path: '/ticket_types/{ticket_type_id}',
      tags: ['Ticket Types'],
      summary: 'Retrieve a ticket type',
      description:
        'You can fetch the details of a single ticket type. Archived ticket types are returned as well.',
      successDescription: 'Ticket type found',
    })
    .input(v.object({ ticket_type_id: v.string() }))
    .output(TicketTypeSchema),
  putTicketTypesTicketTypeId: oc
    .route({
      method: 'PUT',
      path: '/ticket_types/{ticket_type_id}',
      tags: ['Ticket Types'],
      summary: 'Update a ticket type',
      description:
        '\nYou can update a ticket type.\n\n> 📘 Updating a ticket type.\n>\n> For the `icon` propery, use an emoji from [Twemoji Cheatsheet](https://twemoji-cheatsheet.vercel.app/)\n',
      successDescription: 'Ticket type updated',
    })
    .input(
      v.object({
        ticket_type_id: v.string(),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the ticket type.'),
            v.metadata({ examples: ['Bug'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of the ticket type.'),
            v.metadata({ examples: ['A bug has been occured'] }),
          ),
        ),
        category: v.optional(
          v.pipe(
            v.picklist(['Customer', 'Back-office', 'Tracker']),
            v.description('Category of the Ticket Type.'),
            v.metadata({ examples: ['Customer'] }),
          ),
        ),
        icon: v.optional(
          v.pipe(
            v.optional(v.string(), '🎟️'),
            v.description('The icon of the ticket type.'),
            v.metadata({ examples: ['🐞'] }),
          ),
        ),
        archived: v.optional(
          v.pipe(
            v.boolean(),
            v.description('The archived status of the ticket type.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        is_internal: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Whether the tickets associated with this ticket type are intended for internal use only or will be shared with customers. This is currently a limited attribute.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    )
    .output(TicketTypeSchema),
  postTicketsTicketIdReply: oc
    .route({
      method: 'POST',
      path: '/tickets/{ticket_id}/reply',
      tags: ['Tickets'],
      summary: 'Reply to a ticket',
      description:
        'You can reply to a ticket with a message from an admin or on behalf of a contact, or with a note for admins.',
      successDescription: 'Admin Reply to send Quick Reply Options',
    })
    .input(
      v.object({
        ticket_id: v.pipe(
          v.string(),
          v.description(
            'The id of the ticket to target.\n{% admonition type="info" name="Not the Inbox ticket ID" %}\nThis is the internal `id` field from the API response, not the `ticket_id` displayed in the Intercom Inbox (e.g., #12345). Use the `id` value from the ticket object returned by the API.\n{% /admonition %}\n',
          ),
          v.metadata({ examples: ['123'] }),
        ),
        skip_notifications: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Option to disable notifications when replying to a Ticket.'),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(TicketReplySchema),
  postTicketsTicketIdTags: oc
    .route({
      method: 'POST',
      path: '/tickets/{ticket_id}/tags',
      tags: ['Tags', 'Tickets'],
      summary: 'Add tag to a ticket',
      description:
        'You can tag a specific ticket. This will return a tag object for the tag that was added to the ticket.',
      successDescription: 'successful',
    })
    .input(
      v.object({
        ticket_id: v.string(),
        id: v.pipe(
          v.string(),
          v.description('The unique identifier for the tag which is given by Intercom'),
          v.metadata({ examples: ['7522907'] }),
        ),
        admin_id: v.pipe(
          v.string(),
          v.description('The unique identifier for the admin which is given by Intercom.'),
          v.metadata({ examples: ['780'] }),
        ),
      }),
    )
    .output(TagSchema),
  deleteTicketsTicketIdTagsTagId: oc
    .route({
      method: 'DELETE',
      path: '/tickets/{ticket_id}/tags/{tag_id}',
      tags: ['Tags', 'Tickets'],
      summary: 'Remove tag from a ticket',
      description:
        'You can remove tag from a specific ticket. This will return a tag object for the tag that was removed from the ticket.',
      successDescription: 'successful',
    })
    .input(
      v.object({
        ticket_id: v.string(),
        tag_id: v.string(),
        admin_id: v.pipe(
          v.string(),
          v.description('The unique identifier for the admin which is given by Intercom.'),
          v.metadata({ examples: ['123'] }),
        ),
      }),
    )
    .output(TagSchema),
  postTicketsTicketIdLinkedConversations: oc
    .route({
      method: 'POST',
      path: '/tickets/{ticket_id}/linked_conversations',
      tags: ['Tickets'],
      summary: 'Link a conversation to a ticket',
      description:
        'Link a conversation to an existing tracker ticket. The conversation can be\na regular conversation or one that has been converted into a customer ticket.\n\nUse this when related conversations surface after a tracker ticket has\nalready been created. The ticket in the path must be a tracker ticket, and\n`conversation_id` in the body is the conversation (or customer ticket) to\nlink to it. This returns the linked conversation.\n\nA tracker ticket can have up to 2,500 linked conversations; once that\nlimit is reached, further requests return `linked_conversation_limit_exceeded`.\n\nRequires the `write_tickets` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(
      v.object({
        ticket_id: v.string(),
        conversation_id: v.pipe(
          v.string(),
          v.description(
            'The unique identifier (given by Intercom) for the conversation or customer ticket to link to the tracker ticket.',
          ),
          v.metadata({ examples: ['204'] }),
        ),
      }),
    )
    .output(ConversationSchema),
  deleteTicketsTicketIdLinkedConversationsId: oc
    .route({
      method: 'DELETE',
      path: '/tickets/{ticket_id}/linked_conversations/{id}',
      tags: ['Tickets'],
      summary: 'Unlink a conversation from a ticket',
      description:
        'Unlink a conversation (or converted customer ticket) from a tracker ticket\nit is currently linked to. The ticket in the path must be a tracker ticket.\nThis returns the conversation that was unlinked.\n\nRequires the `write_tickets` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(v.object({ ticket_id: v.string(), id: v.string() }))
    .output(ConversationSchema),
  postTickets: oc
    .route({
      method: 'POST',
      path: '/tickets',
      tags: ['Tickets'],
      summary: 'Create a ticket',
      description: 'You can create a new ticket.',
      successDescription: 'Successful response',
    })
    .input(CreateTicketRequestSchema)
    .output(TicketSchema),
  postTicketsEnqueue: oc
    .route({
      method: 'POST',
      path: '/tickets/enqueue',
      tags: ['Tickets'],
      summary: 'Enqueue create ticket',
      description:
        "Enqueues ticket creation for asynchronous processing, returning if the job was enqueued successfully to be processed. We attempt to perform a best-effort validation on inputs before tasks are enqueued. If the given parameters are incorrect, we won't enqueue the job.",
      successDescription: 'Successful response',
    })
    .input(CreateTicketRequestSchema)
    .output(JobsSchema),
  getTicketsTicketId: oc
    .route({
      method: 'GET',
      path: '/tickets/{ticket_id}',
      tags: ['Tickets'],
      summary: 'Retrieve a ticket',
      description: 'You can fetch the details of a single ticket.',
      successDescription: 'Ticket found',
    })
    .input(v.object({ ticket_id: v.string() }))
    .output(TicketSchema),
  putTicketsTicketId: oc
    .route({
      method: 'PUT',
      path: '/tickets/{ticket_id}',
      tags: ['Tickets'],
      summary: 'Update a ticket',
      description: 'You can update a ticket.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        ticket_id: v.string(),
        skip_notifications: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Option to disable notifications when a Ticket is updated.'),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(TicketSchema),
  deleteTicketsTicketId: oc
    .route({
      method: 'DELETE',
      path: '/tickets/{ticket_id}',
      tags: ['Tickets'],
      summary: 'Delete a ticket',
      description:
        '{% admonition type="warning" name="Irreversible operation" %}\nDeleting a ticket is permanent and cannot be reversed.\n{% /admonition %}\n\nDeleting a ticket permanently removes it from the inbox. All sensitive data is deleted, including admin and user replies, ticket attributes, uploads, and related content. The ticket will still appear in reporting, though some data may be incomplete due to the deletion.\n',
      successDescription: 'successful',
    })
    .input(v.object({ ticket_id: v.string() }))
    .output(TicketDeletedSchema),
  postTicketsTicketIdChangeType: oc
    .route({
      method: 'POST',
      path: '/tickets/{ticket_id}/change_type',
      tags: ['Tickets'],
      summary: 'Change ticket type',
      description:
        'You can change the type of a ticket. The new ticket type must be in the same category as the current type. Attributes matching by name and type are automatically transferred from the old type; values provided in ticket_attributes override transferred values.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        ticket_id: v.string(),
        ticket_type_id: v.pipe(
          v.string(),
          v.description(
            'The ID of the new ticket type. Must be in the same category as the current type.',
          ),
          v.metadata({ examples: ['1234'] }),
        ),
        ticket_state_id: v.pipe(
          v.string(),
          v.description('The ID of the ticket state for the new ticket type.'),
          v.metadata({ examples: ['5678'] }),
        ),
        ticket_attributes: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'The attributes to set on the ticket for the new type. Attributes matching by name and type are transferred automatically from the old type; values provided here override the transferred values.',
            ),
            v.metadata({
              examples: [{ _default_title_: 'example', _default_description_: 'having a problem' }],
            }),
          ),
        ),
      }),
    )
    .output(TicketSchema),
  postTicketsSearch: oc
    .route({
      method: 'POST',
      path: '/tickets/search',
      tags: ['Tickets'],
      summary: 'Search tickets',
      description:
        'You can search for multiple tickets by the value of their attributes in order to fetch exactly which ones you want.\n\nTo search for tickets, you send a `POST` request to `https://api.intercom.io/tickets/search`.\n\nThis will accept a query object in the body which will define your filters.\n{% admonition type="warning" name="Optimizing search queries" %}\n  Search queries can be complex, so optimizing them can help the performance of your search.\n  Use the `AND` and `OR` operators to combine multiple filters to get the exact results you need and utilize\n  pagination to limit the number of results returned. The default is `20` results per page and maximum is `150`.\n  See the [pagination section](https://developers.intercom.com/docs/build-an-integration/learn-more/rest-apis/pagination/#example-search-conversations-request) for more details on how to use the `starting_after` param.\n{% /admonition %}\n\n### Nesting & Limitations\n\nYou can nest these filters in order to get even more granular insights that pinpoint exactly what you need. Example: (1 OR 2) AND (3 OR 4).\nThere are some limitations to the amount of multiples there can be:\n- There\'s a limit of max 2 nested filters\n- There\'s a limit of max 15 filters for each AND or OR group\n\n### Accepted Fields\n\nMost keys listed as part of the Ticket model are searchable, whether writeable or not. The value you search for has to match the accepted type, otherwise the query will fail (ie. as `created_at` accepts a date, the `value` cannot be a string such as `"foobar"`).\nFields not in the table below, such as `source.body`, are rejected with a `400` error.\n\n| Field                                     | Type                                                                                     |\n| :---------------------------------------- | :--------------------------------------------------------------------------------------- |\n| id                                        | Integer                                                                                  |\n| created_at                                | Date (UNIX timestamp)                                                                    |\n| updated_at                                | Date (UNIX timestamp)                                                                    |\n| title                           | String                                                                                   |\n| description                     | String                                                                                   |\n| category                                  | String                                                                                   |\n| ticket_type_id                            | Integer                                                                                  |\n| contact_ids                               | String                                                                                   |\n| admin_assignee_id                         | Integer                                                                                  |\n| team_assignee_id                          | Integer                                                                                  |\n| open                                      | Boolean                                                                                  |\n| state                                     | String                                                                                   |\n| snoozed_until                             | Date (UNIX timestamp)                                                                    |\n| ticket_attribute.{id}                     | String or Boolean or Date (UNIX timestamp) or Float or Integer                           |\n\n{% admonition type="info" name="Searching by Category" %}\nWhen searching for tickets by the **`category`** field, specific terms must be used instead of the category names:\n* For **Customer** category tickets, use the term `request`.\n* For **Back-office** category tickets, use the term `task`.\n* For **Tracker** category tickets, use the term `tracker`.\n{% /admonition %}\n\n### Sorting\n\nYou can sort the results with a `sort` object, for example `{"field": "created_at", "order": "ascending"}`. `field` must be one of the fields in the table above, other than `ticket_attribute.{id}`, `title` and `description`. `order` is `ascending` or `descending`. Without `sort`, results are sorted by `updated_at`, newest first.\n\n### Accepted Operators\n\n{% admonition type="info" name="Searching based on `created_at`" %}\n  You may use the `<=` or `>=` operators to search by `created_at`.\n{% /admonition %}\n\nThe table below shows the operators you can use to define how you want to search for the value.  The operator should be put in as a string (`"="`). The operator has to be compatible with the field\'s type  (eg. you cannot search with `>` for a given string value as it\'s only compatible for integer\'s and dates).\n\n| Operator | Valid Types                    | Description                                                  |\n| :------- | :----------------------------- | :----------------------------------------------------------- |\n| =        | All                            | Equals                                                       |\n| !=       | All                            | Doesn\'t Equal                                                |\n| IN       | All                            | In  Shortcut for `OR` queries  Values most be in Array       |\n| NIN      | All                            | Not In  Shortcut for `OR !` queries  Values must be in Array |\n| >        | Integer  Date (UNIX Timestamp) | Greater (or equal) than                                      |\n| <       | Integer  Date (UNIX Timestamp) | Lower (or equal) than                                        |\n| ~        | String                         | Contains                                                     |\n| !~       | String                         | Doesn\'t Contain                                              |\n| ^        | String                         | Starts With                                                  |\n| $        | String                         | Ends With                                                    |\n',
      successDescription: 'successful',
    })
    .input(SearchRequestSchema)
    .output(TicketListSchema),
  getVisitors: oc
    .route({
      method: 'GET',
      path: '/visitors',
      tags: ['Visitors'],
      summary: 'Retrieve a visitor with User ID',
      description:
        'You can fetch the details of a single visitor.\n\nRequires the `read_single_user`, `read_users_companies` or `read_write_users` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(v.object({ user_id: v.string() }))
    .output(VisitorSchema),
  putVisitors: oc
    .route({
      method: 'PUT',
      path: '/visitors',
      tags: ['Visitors'],
      summary: 'Update a visitor',
      description:
        'Sending a PUT request to `/visitors` will result in an update of an existing Visitor.\n\n**Option 1.** You can update a visitor by passing in the `user_id` of the visitor in the Request body.\n\n**Option 2.** You can update a visitor by passing in the `id` of the visitor in the Request body.\n\nSending an `email` promotes the visitor to a lead. When that happens the response is a contact object with a `role` of `lead`, not a visitor object.\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(UpdateVisitorRequestSchema)
    .output(VisitorSchema),
  postVisitorsConvert: oc
    .route({
      method: 'POST',
      path: '/visitors/convert',
      tags: ['Visitors'],
      summary: 'Convert a visitor',
      description:
        "You can merge a Visitor to a Contact of role type `lead` or `user`.\n\n> 📘 What happens upon a visitor being converted?\n>\n> If the User exists, then the Visitor will be merged into it, the Visitor deleted and the User returned. If the User does not exist, the Visitor will be converted to a User, with the User identifiers replacing it's Visitor identifiers.\n\nIdentify the visitor with `visitor.id` or `visitor.user_id`. The `user` object is required when `type` is `user`, and is not read when `type` is `lead`.\n\nRequires the `read_write_users` or `write_users_companies` OAuth scope.\n",
      successDescription: 'successful',
    })
    .input(ConvertVisitorRequestSchema)
    .output(ContactSchema),
  getBrands: oc
    .route({
      method: 'GET',
      path: '/brands',
      tags: ['Brands'],
      summary: 'List all brands',
      description:
        'Retrieves all brands for the workspace, including the default brand.\nThe default brand id always matches the workspace id.\n\nRequires the `read_brands` OAuth scope.\n',
      successDescription: 'Successful response',
    })
    .output(BrandListSchema),
  getBrandsId: oc
    .route({
      method: 'GET',
      path: '/brands/{id}',
      tags: ['Brands'],
      summary: 'Retrieve a brand',
      description:
        'Fetches a specific brand by its unique identifier\n\nRequires the `read_brands` OAuth scope.\n',
      successDescription: 'Successful response',
    })
    .input(v.object({ id: v.string() }))
    .output(BrandSchema),
  getEmails: oc
    .route({
      method: 'GET',
      path: '/emails',
      tags: ['Emails'],
      summary: 'List all email settings',
      description:
        'Lists all sender email address settings for the workspace\n\nRequires the `read_emails` OAuth scope.\n',
      successDescription: 'Successful response',
    })
    .output(EmailListSchema),
  getEmailsId: oc
    .route({
      method: 'GET',
      path: '/emails/{id}',
      tags: ['Emails'],
      summary: 'Retrieve an email setting',
      description:
        'Fetches a specific email setting by its unique identifier\n\nRequires the `read_emails` OAuth scope.\n',
      successDescription: 'Successful response',
    })
    .input(v.object({ id: v.string() }))
    .output(EmailSettingSchema),
  postFinVoiceRegister: oc
    .route({
      method: 'POST',
      path: '/fin_voice/register',
      tags: ['Calls'],
      summary: 'Register a Fin Voice call',
      description:
        'Register a Fin Voice call with Intercom. This endpoint creates an external reference\nthat links an external call identifier to an Intercom call and conversation.\n\nThe call can be from different sources:\n- AWS Connect (default)\n- Five9\n- Zoom Phone\n- NICE CXone\n- Dialpad\n- Generic\n\nRequires the `read_conversations` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(RegisterFinVoiceCallRequestSchema)
    .output(AiCallResponseSchema),
  getFinVoiceCollectId: oc
    .route({
      method: 'GET',
      path: '/fin_voice/collect/{id}',
      tags: ['Calls'],
      summary: 'Collect Fin Voice call by ID',
      description:
        'Retrieve information about a Fin Voice call using the external reference ID.\n\nRequires the `read_conversations` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(AiCallResponseSchema),
  getFinVoiceExternalIdExternalId: oc
    .route({
      method: 'GET',
      path: '/fin_voice/external_id/{external_id}',
      tags: ['Calls'],
      summary: 'Collect Fin Voice call by external ID',
      description:
        'Retrieve information about a Fin Voice call using the external call identifier.\n\nRequires the `read_conversations` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(v.object({ external_id: v.string() }))
    .output(AiCallResponseSchema),
  getFinVoicePhoneNumberPhoneNumber: oc
    .route({
      method: 'GET',
      path: '/fin_voice/phone_number/{phone_number}',
      tags: ['Calls'],
      summary: 'Collect Fin Voice call by phone number',
      description:
        'Retrieve information about a Fin Voice call using the phone number.\n\nReturns the most recent matched call for the given phone number, ordered by creation date.\n\nRequires the `read_conversations` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(v.object({ phone_number: v.string() }))
    .output(AiCallResponseSchema),
  getFinVoiceConversationConversationId: oc
    .route({
      method: 'GET',
      path: '/fin_voice/conversation/{conversation_id}',
      tags: ['Calls'],
      summary: 'Collect Fin Voice calls by conversation ID',
      description:
        'Retrieve information about Fin Voice calls associated with a conversation.\n\nReturns all matched calls for the given conversation ID. A conversation may have multiple associated calls.\n\nRequires the `read_conversations` OAuth scope.\n',
      successDescription: 'successful',
    })
    .input(v.object({ conversation_id: v.string() }))
    .output(v.array(AiCallResponseSchema)),
  getExportWorkflowsId: oc
    .route({
      method: 'GET',
      path: '/export/workflows/{id}',
      tags: ['Workflows'],
      summary: 'Export a workflow',
      description:
        "Export a workflow configuration by its ID. This endpoint returns the complete workflow definition including its steps, targeting rules, and attributes.\n\nThe `id` in the path is the workflow's ruleset ID, the number at the end of the workflow's URL in Intercom (`https://app.intercom.com/a/apps/<app_id>/automation/workflows/<id>`). The `workflow.id` in the response is a different ID, so don't pass it back as `id`.\n\nThis endpoint is designed for EU Data Act compliance, allowing customers to export their workflow configurations.\n",
      successDescription: 'Workflow exported successfully',
    })
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })) }))
    .output(WorkflowExportSchema),
}
