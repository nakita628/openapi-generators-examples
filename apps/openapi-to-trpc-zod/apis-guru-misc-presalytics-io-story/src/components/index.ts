import * as z from 'zod'

export const AddNewCollaboratorRequestSchema = z
  .object({
    collaborator_type: z.string().exactOptional(),
    user_email: z.string().exactOptional(),
    user_id: z.uuid().exactOptional(),
  })
  .meta({ description: 'required subset of collaborator data to get a permission' })

export type AddNewCollaboratorRequestSchema = z.infer<typeof AddNewCollaboratorRequestSchema>

export const BaseModelSchema = z
  .object({
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    created_by: z.uuid().exactOptional(),
    id: z.uuid().exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    updated_by: z.uuid().exactOptional(),
  })
  .meta({ description: 'Base model for all types' })

export type BaseModelSchema = z.infer<typeof BaseModelSchema>

export const CachePostRequestSchema = z.object({
  current_user_id: z.uuid().exactOptional(),
  nonce: z.uuid().exactOptional(),
  subdocument: z.string().exactOptional(),
})

export type CachePostRequestSchema = z.infer<typeof CachePostRequestSchema>

export const CollaboratorBulkUpdateRequestSchema = z
  .object({
    active: z.boolean().exactOptional(),
    lead_id: z.int32().exactOptional(),
    user_id: z.uuid().exactOptional(),
  })
  .meta({
    description:
      'allows for bulk updating of user_ids and active status based on a lead id or user_id',
  })

export type CollaboratorBulkUpdateRequestSchema = z.infer<
  typeof CollaboratorBulkUpdateRequestSchema
>

export const CreateSessionRequestSchema = z
  .object({ collaboratorUserId: z.uuid().exactOptional(), host: z.string().exactOptional() })
  .meta({ description: 'Request body for creating a session' })

export type CreateSessionRequestSchema = z.infer<typeof CreateSessionRequestSchema>

export const EventSchema = z
  .intersection(
    BaseModelSchema,
    z.object({
      attributes: z.string().exactOptional(),
      chat_prompt: z.string().exactOptional(),
      conversation_id: z.string().exactOptional(),
      dom_selectors: z.string().exactOptional(),
      is_chat_hidden: z.boolean().exactOptional(),
      is_notify_enabled: z.boolean().exactOptional(),
      name: z.string().exactOptional(),
    }),
  )
  .meta({ description: 'An Story Event object' })

export type EventSchema = z.infer<typeof EventSchema>

export const FileUploadSchema = z
  .object({
    content_length: z.int().exactOptional(),
    file: z.string().exactOptional(),
    file_name: z.string().exactOptional(),
    mimetype: z.string().exactOptional(),
  })
  .meta({ description: 'A Base64 encoded file object' })

export type FileUploadSchema = z.infer<typeof FileUploadSchema>

export const ManageEventSchema = z.object({
  action: z.enum(['create', 'fire', 'change', 'delete']).exactOptional(),
  action_params: z.any().exactOptional(),
  name: z.string().nullable().exactOptional(),
})

export type ManageEventSchema = z.infer<typeof ManageEventSchema>

export const MessageSchema = z
  .object({
    body: z.string().exactOptional(),
    id: z.string().exactOptional(),
    remote: z.boolean().exactOptional(),
    timestamp: z.iso.datetime({ offset: true }).exactOptional(),
    userId: z.uuid().exactOptional(),
    userName: z.string().exactOptional(),
  })
  .meta({ description: 'A conversation message' })

export type MessageSchema = z.infer<typeof MessageSchema>

export const ModifyInactiveCollaboratorSchema = z
  .object({
    action: z.string().exactOptional(),
    lead_id: z.int32().exactOptional(),
    user_id: z.uuid().exactOptional(),
  })
  .meta({
    description:
      'Action can be either "delete" or "activate".  Either lead_id or user_id is required.  user_id takes precedence.',
  })

export type ModifyInactiveCollaboratorSchema = z.infer<typeof ModifyInactiveCollaboratorSchema>

export const OoxmlDocumentSchema = z
  .intersection(
    BaseModelSchema,
    z.object({
      delete_target_on_story_delete: z.boolean().exactOptional(),
      ooxml_automation_id: z.uuid().exactOptional(),
      story_id: z.uuid().exactOptional(),
    }),
  )
  .meta({
    description:
      'A reference to an Ooxml Automation Document from the Presalytics Ooxml Automation API',
  })

export type OoxmlDocumentSchema = z.infer<typeof OoxmlDocumentSchema>

export const OutlineSchema = z
  .object({ outline: z.string().exactOptional() })
  .meta({ description: 'story_outline (json object)' })

export type OutlineSchema = z.infer<typeof OutlineSchema>

export const PermissionTypeSchema = z
  .intersection(
    BaseModelSchema,
    z.object({
      can_add_collaborators: z.boolean().exactOptional(),
      can_delete: z.boolean().exactOptional(),
      can_edit: z.boolean().exactOptional(),
      can_view: z.boolean().exactOptional(),
      name: z.string().exactOptional(),
    }),
  )
  .meta({ description: 'A permission type that can be applied to story collaborator' })

export type PermissionTypeSchema = z.infer<typeof PermissionTypeSchema>

export const ProblemDetailSchema = z
  .object({
    detail: z.string().exactOptional(),
    status: z.int32().exactOptional(),
    title: z.string().exactOptional(),
    type: z.string().exactOptional(),
  })
  .meta({ description: 'Error reponse model' })

export type ProblemDetailSchema = z.infer<typeof ProblemDetailSchema>

export const StoryCollaboratorSchema = z
  .intersection(
    BaseModelSchema,
    z.object({
      active: z.boolean().nullable().exactOptional(),
      email: z.string().exactOptional(),
      lead_id: z.int32().nullable().exactOptional(),
      name: z.string().exactOptional(),
      permission_type: PermissionTypeSchema.nullable().exactOptional(),
      permission_type_id: z.uuid().exactOptional(),
      story_id: z.uuid().exactOptional(),
      user_id: z.uuid().exactOptional(),
    }),
  )
  .meta({ description: 'Description of a user that can collaborate on a story' })

export type StoryCollaboratorSchema = z.infer<typeof StoryCollaboratorSchema>

export const ViewSchema = z
  .intersection(
    BaseModelSchema,
    z.object({
      active_msecs: z.int().exactOptional(),
      additional: z.string().exactOptional(),
      end_time: z.iso.datetime({ offset: true }).exactOptional(),
      page_number: z.int().exactOptional(),
      session_id: z.uuid().exactOptional(),
      start_time: z.iso.datetime({ offset: true }).exactOptional(),
      total_msecs: z.int().exactOptional(),
    }),
  )
  .meta({ description: 'A Page view within a session-create' })

export type ViewSchema = z.infer<typeof ViewSchema>

export const SessionSchema = z
  .intersection(
    BaseModelSchema,
    z.object({
      collaborator: StoryCollaboratorSchema.exactOptional(),
      collaborator_id: z.uuid().exactOptional(),
      host: z.string().exactOptional(),
      outline_revision: z.int().exactOptional(),
      views: z.array(ViewSchema).exactOptional(),
    }),
  )
  .meta({ description: 'A user session with an open story' })

export type SessionSchema = z.infer<typeof SessionSchema>

export const StatusSchema = z
  .object({ status: z.string().exactOptional() })
  .meta({ description: 'Status response when returning 202s' })

export type StatusSchema = z.infer<typeof StatusSchema>

export const StoryOutlineHistorySchema = z
  .intersection(
    BaseModelSchema,
    z.object({
      collaborator_user_id: z.uuid().exactOptional(),
      outline: z.string().exactOptional(),
      revision_number: z.int().exactOptional(),
      story_id: z.uuid().exactOptional(),
    }),
  )
  .meta({ description: 'A revision repository for story outlines' })

export type StoryOutlineHistorySchema = z.infer<typeof StoryOutlineHistorySchema>

export const StorySchema = z
  .intersection(
    BaseModelSchema,
    z.object({
      collaborators: z.array(StoryCollaboratorSchema).exactOptional(),
      is_public: z.boolean().exactOptional(),
      ooxml_documents: z.array(OoxmlDocumentSchema).exactOptional(),
      outline: z.string().nullable().exactOptional(),
      outline_history: z.array(StoryOutlineHistorySchema).exactOptional(),
      revision: z.int().exactOptional(),
      title: z.string().exactOptional(),
    }),
  )
  .meta({ description: 'Model for story objects' })

export type StorySchema = z.infer<typeof StorySchema>
