import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'include_relationships?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_outline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(StorySchema).array()),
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
      type({
        'include_outline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'outline?': type('string'),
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
    .input(type({ nonce: type('string.uuid') })),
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
    .output(type(PermissionTypeSchema).array()),
  getEnvironment: oc
    .route({
      method: 'GET',
      path: '/environment/',
      summary: 'Environment: Get',
      description: 'pass rendering metadata to the client-side scripts',
      successDescription: 'Success',
    })
    .output(type({})),
  postFile: oc
    .route({
      method: 'POST',
      path: '/file',
      tags: ['Story'],
      summary: 'Story: Upload a File',
      description: 'Upload new story to presalytics api via an Open Office Xml file',
      successDescription: 'Success responses with story object',
    })
    .input(
      type({
        'include_outline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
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
      type({
        'include_outline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'content_length?': type('number.integer'),
        'file?': type('string'),
        'file_name?': type('string'),
        'mimetype?': type('string'),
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
    .input(type({ schema_version: type('string') })),
  getPermissionTypes: oc
    .route({
      method: 'GET',
      path: '/permission_types',
      tags: ['Permissions'],
      summary: 'Permissions: List Permission Types',
      description: 'Returns a list of possible user permission types',
      successDescription: 'Array of all possible permission types',
    })
    .output(type(PermissionTypeSchema).array()),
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
      type({
        session_id: type('string.uuid'),
        'include_relationships?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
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
    .input(type({ session_id: type('string.uuid') })),
  getSessionsSessionIdViews: oc
    .route({
      method: 'GET',
      path: '/sessions/{session_id}/views',
      tags: ['Views'],
      summary: 'Views: List Session Views',
      description: 'Get data for all views in a session',
      successDescription: 'A List of session views',
    })
    .input(type({ session_id: type('string.uuid') }))
    .output(type(ViewSchema).array()),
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
      type({
        session_id: type('string.uuid'),
        'activeMSecs?': type('number.integer'),
        'additional?': type('string'),
        endTime: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        pageNumber: type('number.integer'),
        startTime: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
    .input(type({ view_id: type('string.uuid') }))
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
    .input(type({ view_id: type('string.uuid') })),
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
      type({
        id: type('string.uuid'),
        'include_relationships?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_outline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'refresh_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    .input(
      type({
        id: type('string.uuid'),
        'include_outline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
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
    .input(type({ id: type('string.uuid') })),
  getIdAnalytics: oc
    .route({
      method: 'GET',
      path: '/{id}/analytics',
      tags: ['Story'],
      summary: 'Story: View Analytics',
      description: 'returns an html document containing session and event metrics for the story',
      successDescription: 'An html document containing session analytics for the story',
    })
    .input(type({ id: type('string.uuid') }))
    .output(type('string').describe('html document with reveal.js presenation of story')),
  getIdCollaborators: oc
    .route({
      method: 'GET',
      path: '/{id}/collaborators',
      tags: ['Story Collaborators'],
      summary: 'Story Collaborators: List',
      description: 'Gets a list users that can read or edit this story',
      successDescription: 'List of collaborators on the story',
    })
    .input(type({ id: type('string.uuid') }))
    .output(type(StoryCollaboratorSchema).array()),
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
      type({
        id: type('string.uuid'),
        'collaborator_type?': type('string'),
        'user_email?': type('string'),
        'user_id?': type('string.uuid'),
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
      type({
        id: type('string.uuid'),
        story_collaborator_userid: type('string.uuid'),
        permissiontype: type('string'),
      }),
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
      type({
        id: type('string.uuid'),
        'action?': type('string'),
        'lead_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'user_id?': type('string.uuid'),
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
    .input(type({ id: type('string.uuid'), story_collaborator_userid: type('string.uuid') }))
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
    .input(type({ id: type('string.uuid'), story_collaborator_userid: type('string.uuid') }))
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
    .input(type({ id: type('string.uuid'), story_collaborator_userid: type('string.uuid') })),
  getIdEvents: oc
    .route({
      method: 'GET',
      path: '/{id}/events',
      tags: ['Events'],
      summary: 'Events: List Events',
      description: 'Get a list of Events available to users of this story',
      successDescription: 'An Array of events',
    })
    .input(type({ id: type('string.uuid') }))
    .output(type(EventSchema).array()),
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
      type({
        id: type('string.uuid'),
        'action?': type("'create' | 'fire' | 'change' | 'delete'"),
        'action_params?': type('unknown'),
        'name?': type('string | null'),
      }),
    )
    .output(type({})),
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
      type({
        id: type('string.uuid'),
        'replace_existing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'obsolete_id?': type('string.uuid'),
        'include_outline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    .input(type({ id: type('string.uuid'), ooxml_automation_id: type('string.uuid') })),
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
    .input(type({ id: type('string.uuid'), ooxml_automation_id: type('string.uuid') })),
  getIdMessages: oc
    .route({
      method: 'GET',
      path: '/{id}/messages',
      tags: ['Conversation'],
      summary: 'Conversation: List Conversation Messages',
      description: 'Get a list of messages that have been send in this story',
      successDescription: 'An Array of conversation messages',
    })
    .input(type({ id: type('string.uuid') }))
    .output(type(MessageSchema).array()),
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
    .input(type({ id: type('string.uuid') })),
  getIdOutline: oc
    .route({
      method: 'GET',
      path: '/{id}/outline',
      tags: ['Story'],
      summary: 'Story: Get Story Outline',
      description: "Returns Story's outline",
      successDescription: 'Stringified Story outline',
    })
    .input(type({ id: type('string.uuid') }))
    .output(type('string')),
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
    .input(type({ id: type('string.uuid') })),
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
    .input(type({ id: type('string.uuid') }))
    .output(type('string').describe('html document with reveal.js presenation of story')),
  getIdReveal: oc
    .route({
      method: 'GET',
      path: '/{id}/reveal',
      tags: ['Story'],
      summary: 'Story: Get Story at Reveal.js Document',
      description: 'returns an html document containing a reveal.js epresentation of the story',
      successDescription: 'An html document containing a reveal.js represenation of the story',
    })
    .input(type({ id: type('string.uuid') }))
    .output(type('string').describe('html document with reveal.js presenation of story')),
  getIdSessions: oc
    .route({
      method: 'GET',
      path: '/{id}/sessions',
      tags: ['Sessions'],
      summary: 'Sessions: List Story Sessions',
      description: 'Get a list of sessions asscoaited with this story',
      successDescription: 'An array of session objects',
    })
    .input(
      type({
        id: type('string.uuid'),
        'include_relationships?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(type(SessionSchema).array()),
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
      type({
        id: type('string.uuid'),
        'collaboratorUserId?': type('string.uuid'),
        'host?': type('string'),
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
    .input(type({ id: type('string.uuid') }))
    .output(StatusSchema),
}
