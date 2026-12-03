import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  CachePostRequestSchema,
  CollaboratorBulkUpdateRequestSchema,
  EventSchema,
  MessageSchema,
  PermissionTypeSchema,
  SessionSchema,
  StatusSchema,
  StoryCollaboratorSchema,
  StorySchema,
  ViewSchema,
} from './components'

export const contract = {
  get: oc
    .route({
      method: 'GET',
      path: '/',
      tags: ['Story'],
      summary: 'Story: Get List of User Stories',
      description:
        'Returns a list of stories for this user identifie via the access token presentated to the api',
      successDescription: 'List of stories for this user',
    })
    .input(
      z.object({
        include_relationships: z.stringbool().exactOptional(),
        include_outline: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(StorySchema)),
  post: oc
    .route({
      method: 'POST',
      path: '/',
      tags: ['Story'],
      summary: 'Story: Upload',
      description: 'Upload new story to presalytics api',
      successDescription: 'Success responses with story object',
    })
    .input(
      z.object({
        include_outline: z.stringbool().exactOptional(),
        outline: z.string().exactOptional(),
      }),
    )
    .output(StorySchema),
  postCache: oc
    .route({
      method: 'POST',
      path: '/cache',
      tags: ['Cache'],
      summary: 'Cache: Store Subdocument',
      description:
        'An endpoint for Presalytics Renderers to cache html subdocuments for subsequent retrieval by the browser.  Documents Are retrieved via token expire after 1 minute.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(CachePostRequestSchema),
  getCacheNonce: oc
    .route({
      method: 'GET',
      path: '/cache/{nonce}',
      tags: ['Cache'],
      summary: 'Cache: Get Subdocument',
      description:
        'An endpoint for broswer retreive html documents that were cached durin the rendering process via a nonce (token)',
      successDescription: 'A cached html subdocument (typically loaded via iframe)',
    })
    .input(z.object({ nonce: z.uuid() })),
  postCollaborators: oc
    .route({
      method: 'POST',
      path: '/collaborators',
      tags: ['Restricted'],
      summary: 'Collborators: Bulk Update (Admin Only)',
      description:
        'Allows for bulk updates on collaborator metadata.  Restricted to internal admins',
      successDescription: 'Array of all possible permission types',
    })
    .input(CollaboratorBulkUpdateRequestSchema)
    .output(z.array(PermissionTypeSchema)),
  getEnvironment: oc
    .route({
      method: 'GET',
      path: '/environment/',
      summary: 'Environment: Get',
      description: 'pass rendering metadata to the client-side scripts',
      successDescription: 'Success',
    })
    .output(z.object({})),
  postFile: oc
    .route({
      method: 'POST',
      path: '/file',
      tags: ['Story'],
      summary: 'Story: Upload a File',
      description: 'Upload new story to presalytics api via an Open Office Xml file',
      successDescription: 'Success responses with story object',
    })
    .input(z.object({ include_outline: z.stringbool().exactOptional() }))
    .output(StorySchema),
  postFileJson: oc
    .route({
      method: 'POST',
      path: '/file/json',
      tags: ['Story'],
      summary: 'Story: Upload a File (base64)',
      description: 'Upload new story to presalytics api via an Open Office Xml file',
      successDescription: 'Success responses with story object',
    })
    .input(
      z.object({
        include_outline: z.stringbool().exactOptional(),
        content_length: z.int().exactOptional(),
        file: z.string().exactOptional(),
        file_name: z.string().exactOptional(),
        mimetype: z.string().exactOptional(),
      }),
    )
    .output(StorySchema),
  getNoTagsSpec: oc.route({
    method: 'GET',
    path: '/no_tags_spec',
    summary: 'Specification: No tags',
    description:
      'json-formatted version of this spec with the tags removed to help with codegen processes',
    successDescription: 'Success',
  }),
  getOutlineSchemaSchemaVersionStoryOutlineJson: oc
    .route({
      method: 'GET',
      path: '/outline-schema/{schema_version}/story-outline.json',
      tags: ['Schemas'],
      summary: 'Story Outline Schema',
      description: 'Json Schema for validating Story Outline objects',
      successDescription: 'Success',
    })
    .input(z.object({ schema_version: z.string() })),
  getPermissionTypes: oc
    .route({
      method: 'GET',
      path: '/permission_types',
      tags: ['Permissions'],
      summary: 'Permissions: List Permission Types',
      description: 'Returns a list of possible user permission types',
      successDescription: 'Array of all possible permission types',
    })
    .output(z.array(PermissionTypeSchema)),
  getSessionsSessionId: oc
    .route({
      method: 'GET',
      path: '/sessions/{session_id}',
      tags: ['Sessions'],
      summary: 'Sessions: Get',
      description: 'Get session metadata',
      successDescription: 'A session object',
    })
    .input(
      z.object({ session_id: z.uuid(), include_relationships: z.stringbool().exactOptional() }),
    )
    .output(SessionSchema),
  deleteSessionsSessionId: oc
    .route({
      method: 'DELETE',
      path: '/sessions/{session_id}',
      tags: ['Sessions'],
      summary: 'Sessions: Delete by Id',
      description: 'Remove a session and dependant data.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ session_id: z.uuid() })),
  getSessionsSessionIdViews: oc
    .route({
      method: 'GET',
      path: '/sessions/{session_id}/views',
      tags: ['Views'],
      summary: 'Views: List Session Views',
      description: 'Get data for all views in a session',
      successDescription: 'A List of session views',
    })
    .input(z.object({ session_id: z.uuid() }))
    .output(z.array(ViewSchema)),
  postSessionsSessionIdViews: oc
    .route({
      method: 'POST',
      path: '/sessions/{session_id}/views',
      tags: ['Views'],
      summary: 'Views: Create A Session View',
      description: 'Create a page view object for a viewing session',
      successDescription: 'A new view object',
    })
    .input(
      z.object({
        session_id: z.uuid(),
        activeMSecs: z.int().exactOptional(),
        additional: z.string().exactOptional(),
        endTime: z.iso.datetime({ offset: true }),
        pageNumber: z.int(),
        startTime: z.iso.datetime({ offset: true }),
      }),
    )
    .output(ViewSchema),
  getViewsViewId: oc
    .route({
      method: 'GET',
      path: '/views/{view_id}',
      tags: ['Views'],
      summary: 'Views: Get View',
      description: 'Get view meta data',
      successDescription: 'A List of session views',
    })
    .input(z.object({ view_id: z.uuid() }))
    .output(ViewSchema),
  deleteViewsViewId: oc
    .route({
      method: 'DELETE',
      path: '/views/{view_id}',
      tags: ['Views'],
      summary: 'Views: Delete by Id',
      description: 'Remove a view and dependant data.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ view_id: z.uuid() })),
  getId: oc
    .route({
      method: 'GET',
      path: '/{id}',
      tags: ['Story'],
      summary: 'Story: Get by Id',
      description: 'Returns story metadata, inlcuding json object with story outline',
      successDescription: 'Success responses with story object',
    })
    .input(
      z.object({
        id: z.uuid(),
        include_relationships: z.stringbool().exactOptional(),
        include_outline: z.stringbool().exactOptional(),
        full: z.stringbool().exactOptional(),
        refresh_cache: z.stringbool().exactOptional(),
      }),
    )
    .output(StorySchema),
  putId: oc
    .route({
      method: 'PUT',
      path: '/{id}',
      tags: ['Story'],
      summary: 'Story: Modify',
      description: 'Update story metadata, including story outline',
      successDescription: 'Success responses with story object',
    })
    .input(z.object({ id: z.uuid(), include_outline: z.stringbool().exactOptional() }))
    .output(StorySchema),
  deleteId: oc
    .route({
      method: 'DELETE',
      path: '/{id}',
      tags: ['Story'],
      summary: 'Story: Delete by Id',
      description: 'Remove a story and dependant data.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ id: z.uuid() })),
  getIdAnalytics: oc
    .route({
      method: 'GET',
      path: '/{id}/analytics',
      tags: ['Story'],
      summary: 'Story: View Analytics',
      description: 'returns an html document containing session and event metrics for the story',
      successDescription: 'An html document containing session analytics for the story',
    })
    .input(z.object({ id: z.uuid() }))
    .output(z.string().meta({ description: 'html document with reveal.js presenation of story' })),
  getIdCollaborators: oc
    .route({
      method: 'GET',
      path: '/{id}/collaborators',
      tags: ['Story Collaborators'],
      summary: 'Story Collaborators: List',
      description: 'Gets a list users that can read or edit this story',
      successDescription: 'List of collaborators on the story',
    })
    .input(z.object({ id: z.uuid() }))
    .output(z.array(StoryCollaboratorSchema)),
  postIdCollaborators: oc
    .route({
      method: 'POST',
      path: '/{id}/collaborators',
      tags: ['Story Collaborators'],
      summary: 'Story Collaborators: Add New User',
      description: 'Add a colloborator to this story',
      successDescription: 'Collaborator data',
    })
    .input(
      z.object({
        id: z.uuid(),
        collaborator_type: z.string().exactOptional(),
        user_email: z.string().exactOptional(),
        user_id: z.uuid().exactOptional(),
      }),
    )
    .output(StoryCollaboratorSchema),
  getIdCollaboratorsAuthorizeStoryCollaboratorUseridPermissiontype: oc
    .route({
      method: 'GET',
      path: '/{id}/collaborators/authorize/{story_collaborator_userid}/{permissiontype}',
      tags: ['Permissions'],
      summary: 'Permissions: Story Authorization for a User',
      description:
        'Check whether user have certain types of permissions.  Use http status codes to understand if permission is granted - 204 = Granted, 403 = Forbidden',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({ id: z.uuid(), story_collaborator_userid: z.uuid(), permissiontype: z.string() }),
    ),
  postIdCollaboratorsInactive: oc
    .route({
      method: 'POST',
      path: '/{id}/collaborators/inactive',
      tags: ['Story Collaborators'],
      summary: 'Story Collaborators: Edit Inactive User Permission',
      description: 'Edit story permissions for inactive users.  Requires admin rights.',
      successDescription: 'Collaborator data',
    })
    .input(
      z.object({
        id: z.uuid(),
        action: z.string().exactOptional(),
        lead_id: z.int32().exactOptional(),
        user_id: z.uuid().exactOptional(),
      }),
    )
    .output(StoryCollaboratorSchema),
  getIdCollaboratorsStoryCollaboratorUserid: oc
    .route({
      method: 'GET',
      path: '/{id}/collaborators/{story_collaborator_userid}',
      tags: ['Story Collaborators'],
      summary: 'Story Collaborators: Access Permissions',
      description:
        'Data to help you understand the access rights of a particular collaborator on this story',
      successDescription: 'Collaborator data',
    })
    .input(z.object({ id: z.uuid(), story_collaborator_userid: z.uuid() }))
    .output(StoryCollaboratorSchema),
  putIdCollaboratorsStoryCollaboratorUserid: oc
    .route({
      method: 'PUT',
      path: '/{id}/collaborators/{story_collaborator_userid}',
      tags: ['Story Collaborators'],
      summary: 'Story Collaborators: Edit Access Rights',
      description: "Modify a user's access right to this story (e.g., grant edit permissions)",
      successDescription: 'Collaborator data',
    })
    .input(z.object({ id: z.uuid(), story_collaborator_userid: z.uuid() }))
    .output(StoryCollaboratorSchema),
  deleteIdCollaboratorsStoryCollaboratorUserid: oc
    .route({
      method: 'DELETE',
      path: '/{id}/collaborators/{story_collaborator_userid}',
      tags: ['Story Collaborators'],
      summary: 'Story Collaborators: Remove User',
      description: 'Remove a collaborator from this story',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ id: z.uuid(), story_collaborator_userid: z.uuid() })),
  getIdEvents: oc
    .route({
      method: 'GET',
      path: '/{id}/events',
      tags: ['Events'],
      summary: 'Events: List Events',
      description: 'Get a list of Events available to users of this story',
      successDescription: 'An Array of events',
    })
    .input(z.object({ id: z.uuid() }))
    .output(z.array(EventSchema)),
  postIdEvents: oc
    .route({
      method: 'POST',
      path: '/{id}/events',
      tags: ['Events'],
      summary: 'Events: Manage Events',
      description: "Add a message to the Story's conversation",
      successDescription: 'A repsonse to the requested action',
    })
    .input(
      z.object({
        id: z.uuid(),
        action: z.enum(['create', 'fire', 'change', 'delete']).exactOptional(),
        action_params: z.any().exactOptional(),
        name: z.string().nullable().exactOptional(),
      }),
    )
    .output(z.object({})),
  postIdFile: oc
    .route({
      method: 'POST',
      path: '/{id}/file',
      tags: ['Story'],
      summary: 'Story: Upload a File To Existing Story',
      description: 'Upload a file to an existing story',
      successDescription: 'Success responses with story object',
    })
    .input(
      z.object({
        id: z.uuid(),
        replace_existing: z.stringbool().exactOptional(),
        obsolete_id: z.uuid().exactOptional(),
        include_outline: z.stringbool().exactOptional(),
      }),
    )
    .output(StorySchema),
  getIdFileOoxmlAutomationId: oc
    .route({
      method: 'GET',
      path: '/{id}/file/{ooxml_automation_id}',
      tags: ['Story'],
      summary: 'Story: Download Updated File',
      description: 'Redtreives updated story as open office xml file (e.g., .pptx, .docx, .xlsx)',
      successDescription: 'The latest versiono of the story, in its orginal file format',
    })
    .input(z.object({ id: z.uuid(), ooxml_automation_id: z.uuid() })),
  deleteIdFileOoxmlAutomationId: oc
    .route({
      method: 'DELETE',
      path: '/{id}/file/{ooxml_automation_id}',
      tags: ['Story'],
      summary: 'Story: Delete Subdocument',
      description: 'Deletes a subdcoument of this story (e.g., .pptx, .docx, .xlsx)',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ id: z.uuid(), ooxml_automation_id: z.uuid() })),
  getIdMessages: oc
    .route({
      method: 'GET',
      path: '/{id}/messages',
      tags: ['Conversation'],
      summary: 'Conversation: List Conversation Messages',
      description: 'Get a list of messages that have been send in this story',
      successDescription: 'An Array of conversation messages',
    })
    .input(z.object({ id: z.uuid() }))
    .output(z.array(MessageSchema)),
  postIdMessages: oc
    .route({
      method: 'POST',
      path: '/{id}/messages',
      tags: ['Conversation'],
      summary: 'Conversation: Send a Message',
      description: "Add a message to the Story's conversation",
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ id: z.uuid() })),
  getIdOutline: oc
    .route({
      method: 'GET',
      path: '/{id}/outline',
      tags: ['Story'],
      summary: 'Story: Get Story Outline',
      description: "Returns Story's outline",
      successDescription: 'Stringified Story outline',
    })
    .input(z.object({ id: z.uuid() }))
    .output(z.string()),
  postIdOutline: oc
    .route({
      method: 'POST',
      path: '/{id}/outline',
      tags: ['Story'],
      summary: 'Story: Post Story Outline',
      description: 'Update a story outline.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ id: z.uuid() })),
  getIdPublic: oc
    .route({
      method: 'GET',
      path: '/{id}/public/',
      tags: ['Story'],
      summary: 'Story: Public Link to Story Reveal.js Document',
      description:
        'returns an html document containing a reveal.js epresentation of the story, if the story if set to is_public = True',
      successDescription: 'An html document containing a reveal.js represenation of the story',
    })
    .input(z.object({ id: z.uuid() }))
    .output(z.string().meta({ description: 'html document with reveal.js presenation of story' })),
  getIdReveal: oc
    .route({
      method: 'GET',
      path: '/{id}/reveal',
      tags: ['Story'],
      summary: 'Story: Get Story at Reveal.js Document',
      description: 'returns an html document containing a reveal.js epresentation of the story',
      successDescription: 'An html document containing a reveal.js represenation of the story',
    })
    .input(z.object({ id: z.uuid() }))
    .output(z.string().meta({ description: 'html document with reveal.js presenation of story' })),
  getIdSessions: oc
    .route({
      method: 'GET',
      path: '/{id}/sessions',
      tags: ['Sessions'],
      summary: 'Sessions: List Story Sessions',
      description: 'Get a list of sessions asscoaited with this story',
      successDescription: 'An array of session objects',
    })
    .input(z.object({ id: z.uuid(), include_relationships: z.stringbool().exactOptional() }))
    .output(z.array(SessionSchema)),
  postIdSessions: oc
    .route({
      method: 'POST',
      path: '/{id}/sessions',
      tags: ['Sessions'],
      summary: 'Sessions: Create a Session',
      description: 'Create a new session',
      successDescription: 'A new session object',
    })
    .input(
      z.object({
        id: z.uuid(),
        collaboratorUserId: z.uuid().exactOptional(),
        host: z.string().exactOptional(),
      }),
    )
    .output(SessionSchema),
  getIdStatus: oc
    .route({
      method: 'GET',
      path: '/{id}/status',
      tags: ['Story'],
      summary: 'Story: Get Story Status',
      description:
        'Returns code indicating whether story has active running background and is healthy (e.g., the latest outline is valid)',
      successDescription: 'Accepted',
    })
    .input(z.object({ id: z.uuid() }))
    .output(StatusSchema),
}
