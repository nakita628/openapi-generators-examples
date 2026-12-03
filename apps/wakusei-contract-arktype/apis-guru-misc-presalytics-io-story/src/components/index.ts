import { type } from 'arktype'

export const AddNewCollaboratorRequestSchema = type({
  'collaborator_type?': 'string',
  'user_email?': 'string',
  'user_id?': 'string.uuid',
}).describe('required subset of collaborator data to get a permission')

export type AddNewCollaboratorRequestSchema = typeof AddNewCollaboratorRequestSchema.infer

export const BaseModelSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string.uuid',
  'id?': 'string.uuid',
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updated_by?': 'string.uuid',
}).describe('Base model for all types')

export type BaseModelSchema = typeof BaseModelSchema.infer

export const CachePostRequestSchema = type({
  'current_user_id?': 'string.uuid',
  'nonce?': 'string.uuid',
  'subdocument?': 'string',
})

export type CachePostRequestSchema = typeof CachePostRequestSchema.infer

export const CollaboratorBulkUpdateRequestSchema = type({
  'active?': 'boolean',
  'lead_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'user_id?': 'string.uuid',
}).describe('allows for bulk updating of user_ids and active status based on a lead id or user_id')

export type CollaboratorBulkUpdateRequestSchema = typeof CollaboratorBulkUpdateRequestSchema.infer

export const CreateSessionRequestSchema = type({
  'collaboratorUserId?': 'string.uuid',
  'host?': 'string',
}).describe('Request body for creating a session')

export type CreateSessionRequestSchema = typeof CreateSessionRequestSchema.infer

export const EventSchema = type(BaseModelSchema)
  .and(
    type({
      'attributes?': 'string',
      'chat_prompt?': 'string',
      'conversation_id?': 'string',
      'dom_selectors?': 'string',
      'is_chat_hidden?': 'boolean',
      'is_notify_enabled?': 'boolean',
      'name?': 'string',
    }),
  )
  .describe('An Story Event object')

export type EventSchema = typeof EventSchema.infer

export const FileUploadSchema = type({
  'content_length?': 'number.integer',
  'file?': 'string',
  'file_name?': 'string',
  'mimetype?': 'string',
}).describe('A Base64 encoded file object')

export type FileUploadSchema = typeof FileUploadSchema.infer

export const ManageEventSchema = type({
  'action?': "'create' | 'fire' | 'change' | 'delete'",
  'action_params?': 'unknown',
  'name?': 'string | null',
})

export type ManageEventSchema = typeof ManageEventSchema.infer

export const MessageSchema = type({
  'body?': 'string',
  'id?': 'string',
  'remote?': 'boolean',
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'userId?': 'string.uuid',
  'userName?': 'string',
}).describe('A conversation message')

export type MessageSchema = typeof MessageSchema.infer

export const ModifyInactiveCollaboratorSchema = type({
  'action?': 'string',
  'lead_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'user_id?': 'string.uuid',
}).describe(
  'Action can be either "delete" or "activate".  Either lead_id or user_id is required.  user_id takes precedence.',
)

export type ModifyInactiveCollaboratorSchema = typeof ModifyInactiveCollaboratorSchema.infer

export const OoxmlDocumentSchema = type(BaseModelSchema)
  .and(
    type({
      'delete_target_on_story_delete?': 'boolean',
      'ooxml_automation_id?': 'string.uuid',
      'story_id?': 'string.uuid',
    }),
  )
  .describe('A reference to an Ooxml Automation Document from the Presalytics Ooxml Automation API')

export type OoxmlDocumentSchema = typeof OoxmlDocumentSchema.infer

export const OutlineSchema = type({ 'outline?': 'string' }).describe('story_outline (json object)')

export type OutlineSchema = typeof OutlineSchema.infer

export const PermissionTypeSchema = type(BaseModelSchema)
  .and(
    type({
      'can_add_collaborators?': 'boolean',
      'can_delete?': 'boolean',
      'can_edit?': 'boolean',
      'can_view?': 'boolean',
      'name?': 'string',
    }),
  )
  .describe('A permission type that can be applied to story collaborator')

export type PermissionTypeSchema = typeof PermissionTypeSchema.infer

export const ProblemDetailSchema = type({
  'detail?': 'string',
  'status?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'title?': 'string',
  'type?': 'string',
}).describe('Error reponse model')

export type ProblemDetailSchema = typeof ProblemDetailSchema.infer

export const StoryCollaboratorSchema = type(BaseModelSchema)
  .and(
    type({
      'active?': 'boolean | null',
      'email?': 'string',
      'lead_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      'name?': 'string',
      'permission_type?': type(PermissionTypeSchema).or('null'),
      'permission_type_id?': 'string.uuid',
      'story_id?': 'string.uuid',
      'user_id?': 'string.uuid',
    }),
  )
  .describe('Description of a user that can collaborate on a story')

export type StoryCollaboratorSchema = typeof StoryCollaboratorSchema.infer

export const ViewSchema = type(BaseModelSchema)
  .and(
    type({
      'active_msecs?': 'number.integer',
      'additional?': 'string',
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'page_number?': 'number.integer',
      'session_id?': 'string.uuid',
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'total_msecs?': 'number.integer',
    }),
  )
  .describe('A Page view within a session-create')

export type ViewSchema = typeof ViewSchema.infer

export const SessionSchema = type(BaseModelSchema)
  .and(
    type({
      'collaborator?': StoryCollaboratorSchema,
      'collaborator_id?': 'string.uuid',
      'host?': 'string',
      'outline_revision?': 'number.integer',
      'views?': type(ViewSchema).array(),
    }),
  )
  .describe('A user session with an open story')

export type SessionSchema = typeof SessionSchema.infer

export const StatusSchema = type({ 'status?': 'string' }).describe(
  'Status response when returning 202s',
)

export type StatusSchema = typeof StatusSchema.infer

export const StoryOutlineHistorySchema = type(BaseModelSchema)
  .and(
    type({
      'collaborator_user_id?': 'string.uuid',
      'outline?': 'string',
      'revision_number?': 'number.integer',
      'story_id?': 'string.uuid',
    }),
  )
  .describe('A revision repository for story outlines')

export type StoryOutlineHistorySchema = typeof StoryOutlineHistorySchema.infer

export const StorySchema = type(BaseModelSchema)
  .and(
    type({
      'collaborators?': type(StoryCollaboratorSchema).array(),
      'is_public?': 'boolean',
      'ooxml_documents?': type(OoxmlDocumentSchema).array(),
      'outline?': 'string | null',
      'outline_history?': type(StoryOutlineHistorySchema).array(),
      'revision?': 'number.integer',
      'title?': 'string',
    }),
  )
  .describe('Model for story objects')

export type StorySchema = typeof StorySchema.infer
