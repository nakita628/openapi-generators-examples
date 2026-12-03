import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  EventSchema,
  MessageSchema,
  SessionSchema,
  StatusSchema,
  StoryCollaboratorSchema,
  StorySchema,
} from '../components'

export const get = os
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
    v.object({
      include_relationships: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_outline: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.array(StorySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post = os
  .route({
    method: 'POST',
    path: '/',
    tags: ['Story'],
    summary: 'Story: Upload',
    description: 'Upload new story to presalytics api',
    successDescription: 'Success responses with story object',
  })
  .input(
    v.object({
      include_outline: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      outline: v.optional(v.string()),
    }),
  )
  .output(StorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getId = os
  .route({
    method: 'GET',
    path: '/{id}',
    tags: ['Story'],
    summary: 'Story: Get by Id',
    description: 'Returns story metadata, inlcuding json object with story outline',
    successDescription: 'Success responses with story object',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      include_relationships: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_outline: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      full: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      refresh_cache: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(StorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putId = os
  .route({
    method: 'PUT',
    path: '/{id}',
    tags: ['Story'],
    summary: 'Story: Modify',
    description: 'Update story metadata, including story outline',
    successDescription: 'Success responses with story object',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      include_outline: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(StorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteId = os
  .route({
    method: 'DELETE',
    path: '/{id}',
    tags: ['Story'],
    summary: 'Story: Delete by Id',
    description: 'Remove a story and dependant data.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdAnalytics = os
  .route({
    method: 'GET',
    path: '/{id}/analytics',
    tags: ['Story'],
    summary: 'Story: View Analytics',
    description: 'returns an html document containing session and event metrics for the story',
    successDescription: 'An html document containing session analytics for the story',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.pipe(v.string(), v.description('html document with reveal.js presenation of story')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdCollaborators = os
  .route({
    method: 'GET',
    path: '/{id}/collaborators',
    tags: ['Story Collaborators'],
    summary: 'Story Collaborators: List',
    description: 'Gets a list users that can read or edit this story',
    successDescription: 'List of collaborators on the story',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(StoryCollaboratorSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdCollaborators = os
  .route({
    method: 'POST',
    path: '/{id}/collaborators',
    tags: ['Story Collaborators'],
    summary: 'Story Collaborators: Add New User',
    description: 'Add a colloborator to this story',
    successDescription: 'Collaborator data',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      collaborator_type: v.optional(v.string()),
      user_email: v.optional(v.string()),
      user_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    }),
  )
  .output(StoryCollaboratorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdCollaboratorsAuthorizeStoryCollaboratorUseridPermissiontype = os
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      story_collaborator_userid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      permissiontype: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdCollaboratorsInactive = os
  .route({
    method: 'POST',
    path: '/{id}/collaborators/inactive',
    tags: ['Story Collaborators'],
    summary: 'Story Collaborators: Edit Inactive User Permission',
    description: 'Edit story permissions for inactive users.  Requires admin rights.',
    successDescription: 'Collaborator data',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      action: v.optional(v.string()),
      lead_id: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      user_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    }),
  )
  .output(StoryCollaboratorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdCollaboratorsStoryCollaboratorUserid = os
  .route({
    method: 'GET',
    path: '/{id}/collaborators/{story_collaborator_userid}',
    tags: ['Story Collaborators'],
    summary: 'Story Collaborators: Access Permissions',
    description:
      'Data to help you understand the access rights of a particular collaborator on this story',
    successDescription: 'Collaborator data',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      story_collaborator_userid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(StoryCollaboratorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIdCollaboratorsStoryCollaboratorUserid = os
  .route({
    method: 'PUT',
    path: '/{id}/collaborators/{story_collaborator_userid}',
    tags: ['Story Collaborators'],
    summary: 'Story Collaborators: Edit Access Rights',
    description: "Modify a user's access right to this story (e.g., grant edit permissions)",
    successDescription: 'Collaborator data',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      story_collaborator_userid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(StoryCollaboratorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdCollaboratorsStoryCollaboratorUserid = os
  .route({
    method: 'DELETE',
    path: '/{id}/collaborators/{story_collaborator_userid}',
    tags: ['Story Collaborators'],
    summary: 'Story Collaborators: Remove User',
    description: 'Remove a collaborator from this story',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      story_collaborator_userid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdEvents = os
  .route({
    method: 'GET',
    path: '/{id}/events',
    tags: ['Events'],
    summary: 'Events: List Events',
    description: 'Get a list of Events available to users of this story',
    successDescription: 'An Array of events',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(EventSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdEvents = os
  .route({
    method: 'POST',
    path: '/{id}/events',
    tags: ['Events'],
    summary: 'Events: Manage Events',
    description: "Add a message to the Story's conversation",
    successDescription: 'A repsonse to the requested action',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      action: v.optional(v.picklist(['create', 'fire', 'change', 'delete'])),
      action_params: v.optional(v.any()),
      name: v.optional(v.nullable(v.string())),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdFile = os
  .route({
    method: 'POST',
    path: '/{id}/file',
    tags: ['Story'],
    summary: 'Story: Upload a File To Existing Story',
    description: 'Upload a file to an existing story',
    successDescription: 'Success responses with story object',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      replace_existing: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      obsolete_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      include_outline: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(StorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdFileOoxmlAutomationId = os
  .route({
    method: 'GET',
    path: '/{id}/file/{ooxml_automation_id}',
    tags: ['Story'],
    summary: 'Story: Download Updated File',
    description: 'Redtreives updated story as open office xml file (e.g., .pptx, .docx, .xlsx)',
    successDescription: 'The latest versiono of the story, in its orginal file format',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      ooxml_automation_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdFileOoxmlAutomationId = os
  .route({
    method: 'DELETE',
    path: '/{id}/file/{ooxml_automation_id}',
    tags: ['Story'],
    summary: 'Story: Delete Subdocument',
    description: 'Deletes a subdcoument of this story (e.g., .pptx, .docx, .xlsx)',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      ooxml_automation_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdMessages = os
  .route({
    method: 'GET',
    path: '/{id}/messages',
    tags: ['Conversation'],
    summary: 'Conversation: List Conversation Messages',
    description: 'Get a list of messages that have been send in this story',
    successDescription: 'An Array of conversation messages',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(MessageSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdMessages = os
  .route({
    method: 'POST',
    path: '/{id}/messages',
    tags: ['Conversation'],
    summary: 'Conversation: Send a Message',
    description: "Add a message to the Story's conversation",
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdOutline = os
  .route({
    method: 'GET',
    path: '/{id}/outline',
    tags: ['Story'],
    summary: 'Story: Get Story Outline',
    description: "Returns Story's outline",
    successDescription: 'Stringified Story outline',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdOutline = os
  .route({
    method: 'POST',
    path: '/{id}/outline',
    tags: ['Story'],
    summary: 'Story: Post Story Outline',
    description: 'Update a story outline.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdPublic = os
  .route({
    method: 'GET',
    path: '/{id}/public/',
    tags: ['Story'],
    summary: 'Story: Public Link to Story Reveal.js Document',
    description:
      'returns an html document containing a reveal.js epresentation of the story, if the story if set to is_public = True',
    successDescription: 'An html document containing a reveal.js represenation of the story',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.pipe(v.string(), v.description('html document with reveal.js presenation of story')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdReveal = os
  .route({
    method: 'GET',
    path: '/{id}/reveal',
    tags: ['Story'],
    summary: 'Story: Get Story at Reveal.js Document',
    description: 'returns an html document containing a reveal.js epresentation of the story',
    successDescription: 'An html document containing a reveal.js represenation of the story',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.pipe(v.string(), v.description('html document with reveal.js presenation of story')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdSessions = os
  .route({
    method: 'GET',
    path: '/{id}/sessions',
    tags: ['Sessions'],
    summary: 'Sessions: List Story Sessions',
    description: 'Get a list of sessions asscoaited with this story',
    successDescription: 'An array of session objects',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      include_relationships: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.array(SessionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdSessions = os
  .route({
    method: 'POST',
    path: '/{id}/sessions',
    tags: ['Sessions'],
    summary: 'Sessions: Create a Session',
    description: 'Create a new session',
    successDescription: 'A new session object',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      collaboratorUserId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      host: v.optional(v.string()),
    }),
  )
  .output(SessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdStatus = os
  .route({
    method: 'GET',
    path: '/{id}/status',
    tags: ['Story'],
    summary: 'Story: Get Story Status',
    description:
      'Returns code indicating whether story has active running background and is healthy (e.g., the latest outline is valid)',
    successDescription: 'Accepted',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(StatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
