import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ActivityWithMemberSchema,
  IdentitySchema,
  MemberSchema,
  PostActivityWithMemberSchema,
} from '../components'

export const getWorkspaceSlugActivities = os
  .route({
    method: 'GET',
    path: '/{workspace_slug}/activities',
    tags: ['Activities'],
    summary: 'List activities for a workspace',
    successDescription: 'success',
  })
  .input(
    type({
      workspace_slug: type('string'),
      'affiliation?': type("'member' | 'teammate'"),
      'member_tags?': type('string'),
      'orbit?': type('string'),
      'activity_type?': type.enumerated(
        'discourse:topic:created',
        'discourse:post:liked',
        'discourse:user:created',
        'discourse:post:created',
        'slack:message:sent',
        'slack:thread:replied',
        'slack:channel:joined',
        'note:created',
        'post:created',
        'issues:opened',
        'discord:message:sent',
        'issue_comment:created',
        'discord:thread:replied',
        'custom:happened',
        'dev:comment',
        'discord:message:replied',
        'discord:server:joined',
        'insided:conversation:started',
        'fork:created',
        'insided:idea:replied',
        'insided:article:created',
        'discussions:discussion_created',
        'insided:question:replied',
        'discussions:comment',
        'discussions:reply',
        'insided:article:replied',
        'insided:question:asked',
        'insided:conversation:replied',
        'insided:idea:submitted',
        'reddit:comment',
        'reddit:post',
        'stackoverflow:answer',
        'linkedin:comment',
        'pull_requests:opened',
        'pull_requests:merged',
        'star:created',
        'stackoverflow:question',
        'tweet:sent',
        'twitter:followed',
        'youtube:comment',
      ),
      'identity?': type(
        "'github' | 'twitter' | 'email' | 'discourse' | 'linkedin' | 'devto' | 'slack' | 'discord'",
      ),
      'company[]?': type('string'),
      'title[]?': type('string'),
      'regions[]?': type('string'),
      'countries[]?': type('string'),
      'cities[]?': type('string'),
      'start_date?': type('string'),
      'end_date?': type('string'),
      'relative?': type('string'),
      'page?': type('string'),
      'direction?': type("'ASC' | 'DESC'"),
      'items?': type("'10' | '50' | '100'"),
      'sort?': type("'occurred_at' | 'member'"),
      'type?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkspaceSlugActivities = os
  .route({
    method: 'POST',
    path: '/{workspace_slug}/activities',
    tags: ['Activities'],
    summary: 'Create a Custom or a Content activity for a new or existing member',
    description:
      'Use this method when you know an identity of the member (github, email, twitter, etc.) but not their Orbit ID. Pass fields in the member object to update the member in addition to creating the activity.',
    successStatus: 201,
    successDescription: 'success',
  })
  .input(
    type({
      workspace_slug: type('string'),
      'activity?': type(ActivityWithMemberSchema).or(PostActivityWithMemberSchema),
      'identity?': IdentitySchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspaceSlugActivitiesId = os
  .route({
    method: 'GET',
    path: '/{workspace_slug}/activities/{id}',
    tags: ['Activities'],
    summary: 'Get an activity in the workspace',
    successDescription: 'success',
  })
  .input(type({ workspace_slug: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspaceSlugActivityTypes = os
  .route({
    method: 'GET',
    path: '/{workspace_slug}/activity_types',
    tags: ['Activity Types'],
    summary: 'List all activity types for a workspace',
    successDescription: 'success',
  })
  .input(type({ workspace_slug: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspaceSlugMembers = os
  .route({
    method: 'GET',
    path: '/{workspace_slug}/members',
    tags: ['Members'],
    summary: 'List members in a workspace',
    successDescription: 'success',
  })
  .input(
    type({
      workspace_slug: type('string'),
      'affiliation?': type("'member' | 'teammate'"),
      'member_tags?': type('string'),
      'orbit?': type('string'),
      'activity_type?': type.enumerated(
        'discourse:topic:created',
        'discourse:post:liked',
        'discourse:user:created',
        'discourse:post:created',
        'slack:message:sent',
        'slack:thread:replied',
        'slack:channel:joined',
        'note:created',
        'post:created',
        'issues:opened',
        'discord:message:sent',
        'issue_comment:created',
        'discord:thread:replied',
        'custom:happened',
        'dev:comment',
        'discord:message:replied',
        'discord:server:joined',
        'insided:conversation:started',
        'fork:created',
        'insided:idea:replied',
        'insided:article:created',
        'discussions:discussion_created',
        'insided:question:replied',
        'discussions:comment',
        'discussions:reply',
        'insided:article:replied',
        'insided:question:asked',
        'insided:conversation:replied',
        'insided:idea:submitted',
        'reddit:comment',
        'reddit:post',
        'stackoverflow:answer',
        'linkedin:comment',
        'pull_requests:opened',
        'pull_requests:merged',
        'star:created',
        'stackoverflow:question',
        'tweet:sent',
        'twitter:followed',
        'youtube:comment',
      ),
      'identity?': type(
        "'github' | 'twitter' | 'email' | 'discourse' | 'linkedin' | 'devto' | 'slack' | 'discord'",
      ),
      'company[]?': type('string'),
      'title[]?': type('string'),
      'regions[]?': type('string'),
      'countries[]?': type('string'),
      'cities[]?': type('string'),
      'start_date?': type('string'),
      'end_date?': type('string'),
      'relative?': type('string'),
      'query?': type('string'),
      'page?': type('string'),
      'direction?': type("'ASC' | 'DESC'"),
      'items?': type("'10' | '50' | '100'"),
      'activities_count_min?': type('string'),
      'activities_count_max?': type('string'),
      'sort?': type(
        "'activities_count' | 'company' | 'created_at' | 'first_activity' | 'github_followers' | 'id' | 'last_activity' | 'location' | 'love' | 'name' | 'orbit' | 'reach' | 'title' | 'twitter_followers' | 'updated_at'",
      ),
      'type?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkspaceSlugMembers = os
  .route({
    method: 'POST',
    path: '/{workspace_slug}/members',
    tags: ['Members'],
    summary: 'Create or update a member',
    description:
      "This method is useful when you know a member's identity in another system and want to create or update the corresponding Orbit member. Identities can be specified in the identity object or member attributes like member.github. If no member exists, a new member will be created and linked to any provided identities.",
    successDescription: 'success',
  })
  .input(
    type({ workspace_slug: type('string'), 'identity?': IdentitySchema, 'member?': MemberSchema }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspaceSlugMembersFind = os
  .route({
    method: 'GET',
    path: '/{workspace_slug}/members/find',
    tags: ['Members'],
    summary: 'Find a member by an identity',
    description:
      'Provide a source and one of username/uid/email params to return a member with that identity, if one exists. Common values for source include github, twitter, and email.',
    successDescription: 'success',
  })
  .input(
    type({
      workspace_slug: type('string'),
      'source?': type('string'),
      'source_host?': type('string'),
      'uid?': type('string'),
      'username?': type('string'),
      'email?': type('string'),
      'github?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspaceSlugMembersMemberSlug = os
  .route({
    method: 'GET',
    path: '/{workspace_slug}/members/{member_slug}',
    tags: ['Members'],
    summary: 'Get a member',
    successDescription: 'success',
  })
  .input(type({ workspace_slug: type('string'), member_slug: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWorkspaceSlugMembersMemberSlug = os
  .route({
    method: 'PUT',
    path: '/{workspace_slug}/members/{member_slug}',
    tags: ['Members'],
    summary: 'Update a member',
    successStatus: 204,
    successDescription: 'member updated',
  })
  .input(
    type({
      workspace_slug: type('string'),
      member_slug: type('string'),
      'bio?': type('string'),
      'birthday?': type('string'),
      'company?': type('string'),
      'devto?': type('string').describe("The member's DEV username"),
      'email?': type('string').describe("The member's email"),
      'github?': type('string').describe("The member's GitHub username"),
      'linkedin?': type('string').describe(
        "The member's LinkedIn username, without the in/ or pub/",
      ),
      'location?': type('string'),
      'name?': type('string'),
      'pronouns?': type('string'),
      'shipping_address?': type('string'),
      'slug?': type('string'),
      'tag_list?': type('string').describe('Deprecated: Please use the tags attribute instead'),
      'tags?': type('string').describe(
        'Replaces all tags for the member; comma-separated string or array',
      ),
      'tags_to_add?': type('string').describe(
        'Adds tags to member; comma-separated string or array',
      ),
      'teammate?': type('boolean'),
      'title?': type('string'),
      'tshirt?': type('string'),
      'twitter?': type('string').describe("The member's Twitter username"),
      'url?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWorkspaceSlugMembersMemberSlug = os
  .route({
    method: 'DELETE',
    path: '/{workspace_slug}/members/{member_slug}',
    tags: ['Members'],
    summary: 'Delete a member',
    successStatus: 204,
    successDescription: 'member deleted',
  })
  .input(type({ workspace_slug: type('string'), member_slug: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspaceSlugMembersMemberSlugActivities = os
  .route({
    method: 'GET',
    path: '/{workspace_slug}/members/{member_slug}/activities',
    tags: ['Activities'],
    summary: 'List activities for a member',
    successDescription: 'success',
  })
  .input(
    type({
      workspace_slug: type('string'),
      member_slug: type('string'),
      'page?': type('string'),
      'direction?': type("'ASC' | 'DESC'"),
      'items?': type("'10' | '50' | '100'"),
      'sort?': type("'occurred_at' | 'member'"),
      'activity_type?': type('string'),
      'type?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkspaceSlugMembersMemberSlugActivities = os
  .route({
    method: 'POST',
    path: '/{workspace_slug}/members/{member_slug}/activities',
    tags: ['Activities'],
    summary: 'Create a Custom or a Content activity for a member',
    successStatus: 201,
    successDescription: 'success',
  })
  .input(type({ workspace_slug: type('string'), member_slug: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWorkspaceSlugMembersMemberSlugActivitiesId = os
  .route({
    method: 'PUT',
    path: '/{workspace_slug}/members/{member_slug}/activities/{id}',
    tags: ['Activities'],
    summary: 'Update a custom activity for a member',
    successStatus: 204,
    successDescription: 'activity updated',
  })
  .input(
    type({
      workspace_slug: type('string'),
      member_slug: type('string'),
      id: type('string'),
      'activity_type?': type('string').describe(
        'The type of activity - what action was done by the member. This is a legacy field, use activity_type_key instead.',
      ),
      'activity_type_key?': type('string').describe(
        'The key for a custom activity type for the workspace. Will create a new activity type if it does not exist.',
      ),
      'description?': type('string').describe(
        'A description of the activity; displayed in the timeline',
      ),
      'key?': type('string').describe(
        'Supply a key that must be unique or leave blank to have one generated.',
      ),
      'link?': type('string').describe('A URL for the activity; displayed in the timeline'),
      'link_text?': type('string').describe('The text for the timeline link'),
      'occurred_at?': type('string').describe(
        'The date and time the activity occurred; defaults to now',
      ),
      'properties?': type({}).describe(
        'Key-value pairs to provide contextual metadata about an activity.',
      ),
      title: type('string').describe('A title for the activity; displayed in the timeline'),
      'weight?': type('string').describe(
        'A custom weight to be used in filters and reports; defaults to 1.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWorkspaceSlugMembersMemberSlugActivitiesId = os
  .route({
    method: 'DELETE',
    path: '/{workspace_slug}/members/{member_slug}/activities/{id}',
    tags: ['Activities'],
    summary: 'Delete a post activity',
    successStatus: 204,
    successDescription: 'activity deleted',
  })
  .input(type({ workspace_slug: type('string'), member_slug: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkspaceSlugMembersMemberSlugIdentities = os
  .route({
    method: 'POST',
    path: '/{workspace_slug}/members/{member_slug}/identities',
    tags: ['Members'],
    summary: 'Add identity to a member',
    successStatus: 201,
    successDescription: 'success',
  })
  .input(
    type({
      workspace_slug: type('string'),
      member_slug: type('string'),
      'email?': type('string').describe('The email of the person in the source system'),
      'name?': type('string').describe('The name of the person in the source system'),
      source: type('string').describe(
        'The type of source: known values include github, twitter, discourse, email, linkedin, devto. Custom values can also be used',
      ),
      'source_host?': type('string').describe(
        'Specifies the location of the source, such as the host of a Discourse instance',
      ),
      'uid?': type('string').describe('The uid of the person in the source system'),
      'url?': type('string').describe(
        'For custom identities, an optional link to the profile on the source system',
      ),
      'username?': type('string').describe('The username of the person in the source system'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWorkspaceSlugMembersMemberSlugIdentities = os
  .route({
    method: 'DELETE',
    path: '/{workspace_slug}/members/{member_slug}/identities',
    tags: ['Members'],
    summary: 'Remove identity from a member',
    successStatus: 204,
    successDescription: 'identity deleted',
  })
  .input(
    type({
      workspace_slug: type('string'),
      member_slug: type('string'),
      'email?': type('string').describe('The email of the person in the source system'),
      'name?': type('string').describe('The name of the person in the source system'),
      source: type('string').describe(
        'The type of source: known values include github, twitter, discourse, email, linkedin, devto. Custom values can also be used',
      ),
      'source_host?': type('string').describe(
        'Specifies the location of the source, such as the host of a Discourse instance',
      ),
      'uid?': type('string').describe('The uid of the person in the source system'),
      'url?': type('string').describe(
        'For custom identities, an optional link to the profile on the source system',
      ),
      'username?': type('string').describe('The username of the person in the source system'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspaceSlugMembersMemberSlugNotes = os
  .route({
    method: 'GET',
    path: '/{workspace_slug}/members/{member_slug}/notes',
    tags: ['Notes'],
    summary: "Get the member's notes",
    successDescription: 'success',
  })
  .input(
    type({ workspace_slug: type('string'), member_slug: type('string'), 'page?': type('string') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkspaceSlugMembersMemberSlugNotes = os
  .route({
    method: 'POST',
    path: '/{workspace_slug}/members/{member_slug}/notes',
    tags: ['Notes'],
    summary: 'Create a note',
    successStatus: 201,
    successDescription: 'note created',
  })
  .input(
    type({ workspace_slug: type('string'), member_slug: type('string'), body: type('string') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWorkspaceSlugMembersMemberSlugNotesId = os
  .route({
    method: 'PUT',
    path: '/{workspace_slug}/members/{member_slug}/notes/{id}',
    tags: ['Notes'],
    summary: 'Update a note',
    successStatus: 204,
    successDescription: 'note updated',
  })
  .input(
    type({
      workspace_slug: type('string'),
      member_slug: type('string'),
      id: type('string'),
      body: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspaceSlugOrganizations = os
  .route({
    method: 'GET',
    path: '/{workspace_slug}/organizations',
    tags: ['Organizations'],
    summary: 'List organizations in a workspace',
    successDescription: 'success',
  })
  .input(
    type({
      workspace_slug: type('string'),
      'query?': type('string'),
      'page?': type('string'),
      'direction?': type("'ASC' | 'DESC'"),
      'items?': type("'10' | '50' | '100'"),
      'sort?': type("'name' | 'website' | 'members_count' | 'employees_count'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspaceSlugOrganizationsOrganizationId = os
  .route({
    method: 'GET',
    path: '/{workspace_slug}/organizations/{organization_id}',
    tags: ['Organizations'],
    summary: 'Get an organization',
    successDescription: 'success',
  })
  .input(type({ workspace_slug: type('string'), organization_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWorkspaceSlugOrganizationsOrganizationId = os
  .route({
    method: 'PUT',
    path: '/{workspace_slug}/organizations/{organization_id}',
    tags: ['Organizations'],
    summary: 'Update an organization',
    successStatus: 204,
    successDescription: 'organization updated',
  })
  .input(
    type({
      workspace_slug: type('string'),
      organization_id: type('string'),
      'crm_uid?': type('string').describe('The unique identifier of the organization in your CRM.'),
      crm_url: type('string').describe('A link to the organization profile in your CRM.'),
      'deal_closed_date?': type('string').describe('The date the organization became a customer.'),
      lifecycle_stage: type('string').describe(
        'The current stage of the organization in the marketing or sales process.',
      ),
      'owner_email?': type('string').describe(
        'The email of the team member who is in charge of the organization.',
      ),
      'owner_name?': type('string').describe(
        'The name of the team member who is in charge of the organization.',
      ),
      'price_plan?': type('string').describe('The pricing plan the organization is on.'),
      source: type('string').describe('The name of the CRM you use for tracking the organization.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspaceSlugOrganizationsOrganizationIdActivities = os
  .route({
    method: 'GET',
    path: '/{workspace_slug}/organizations/{organization_id}/activities',
    tags: ['Activities'],
    summary: 'List member activities in an organization',
    successDescription: 'success',
  })
  .input(
    type({
      workspace_slug: type('string'),
      organization_id: type('string'),
      'page?': type('string'),
      'direction?': type("'ASC' | 'DESC'"),
      'items?': type("'10' | '50' | '100'"),
      'sort?': type("'occurred_at' | 'member'"),
      'activity_type?': type(
        "'content' | 'custom' | 'discord' | 'discourse' | 'github' | 'slack' | 'twitter'",
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspaceSlugOrganizationsOrganizationIdMembers = os
  .route({
    method: 'GET',
    path: '/{workspace_slug}/organizations/{organization_id}/members',
    tags: ['Members'],
    summary: 'List members in an organization',
    successDescription: 'success',
  })
  .input(
    type({
      workspace_slug: type('string'),
      organization_id: type('string'),
      'page?': type('string'),
      'items?': type("'10' | '50' | '100'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspaceSlugReports = os
  .route({
    method: 'GET',
    path: '/{workspace_slug}/reports',
    tags: ['Reports'],
    summary: 'Get a workspace stats',
    successDescription: 'success',
  })
  .input(
    type({
      workspace_slug: type('string'),
      'start_date?': type('string'),
      'end_date?': type('string'),
      'relative?': type('string'),
      'properties?': type('string'),
      'activity_type?': type('string'),
      'type?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspaceSlugWebhooks = os
  .route({
    method: 'GET',
    path: '/{workspace_slug}/webhooks',
    tags: ['Webhooks'],
    summary: 'List webhooks in a workspace',
    successDescription: 'success',
  })
  .input(type({ workspace_slug: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkspaceSlugWebhooks = os
  .route({
    method: 'POST',
    path: '/{workspace_slug}/webhooks',
    tags: ['Webhooks'],
    summary: 'Create a webhook',
    successStatus: 201,
    successDescription: 'webhook created',
  })
  .input(
    type({
      workspace_slug: type('string'),
      'activity_tags?': type('string[]'),
      'activity_types?': type('string[]'),
      event_type: type('string'),
      'member_tags?': type('string[]'),
      name: type('string'),
      'secret?': type('string'),
      url: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspaceSlugWebhooksId = os
  .route({
    method: 'GET',
    path: '/{workspace_slug}/webhooks/{id}',
    tags: ['Webhooks'],
    summary: 'Get a webhook',
    successDescription: 'success',
  })
  .input(type({ workspace_slug: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWorkspaceSlugWebhooksId = os
  .route({
    method: 'PUT',
    path: '/{workspace_slug}/webhooks/{id}',
    tags: ['Webhooks'],
    summary: 'Update a webhook',
    successStatus: 204,
    successDescription: 'webhook updated',
  })
  .input(
    type({
      workspace_slug: type('string'),
      id: type('string'),
      'activity_tags?': type('string[]'),
      'activity_types?': type('string[]'),
      event_type: type('string'),
      'member_tags?': type('string[]'),
      name: type('string'),
      'secret?': type('string'),
      url: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWorkspaceSlugWebhooksId = os
  .route({
    method: 'DELETE',
    path: '/{workspace_slug}/webhooks/{id}',
    tags: ['Webhooks'],
    summary: 'Delete a webhook',
    successStatus: 204,
    successDescription: 'webhook deleted',
  })
  .input(type({ workspace_slug: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
