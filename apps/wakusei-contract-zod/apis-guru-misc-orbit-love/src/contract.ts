import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  ActivityWithMemberSchema,
  IdentitySchema,
  MemberSchema,
  PostActivityWithMemberSchema,
} from './components'

export const contract = {
  getUser: oc.route({
    method: 'GET',
    path: '/user',
    tags: ['Users'],
    summary: 'Get info about the current user',
    successDescription: 'success',
  }),
  getWorkspaces: oc.route({
    method: 'GET',
    path: '/workspaces',
    tags: ['Workspaces'],
    summary: 'Get all workspaces for the current user',
    successDescription: 'success',
  }),
  getWorkspacesWorkspaceSlug: oc
    .route({
      method: 'GET',
      path: '/workspaces/{workspace_slug}',
      tags: ['Workspaces'],
      summary: 'Get a workspace',
      successDescription: 'success',
    })
    .input(
      z.object({
        workspace_slug: z.string(),
        include_orbit_level_counts: z.stringbool().exactOptional(),
      }),
    ),
  getWorkspaceSlugActivities: oc
    .route({
      method: 'GET',
      path: '/{workspace_slug}/activities',
      tags: ['Activities'],
      summary: 'List activities for a workspace',
      successDescription: 'success',
    })
    .input(
      z.object({
        workspace_slug: z.string(),
        affiliation: z.enum(['member', 'teammate']).exactOptional(),
        member_tags: z.string().exactOptional(),
        orbit: z.string().exactOptional(),
        activity_type: z
          .enum([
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
          ])
          .exactOptional(),
        identity: z
          .enum([
            'github',
            'twitter',
            'email',
            'discourse',
            'linkedin',
            'devto',
            'slack',
            'discord',
          ])
          .exactOptional(),
        'company[]': z.string().exactOptional(),
        'title[]': z.string().exactOptional(),
        'regions[]': z.string().exactOptional(),
        'countries[]': z.string().exactOptional(),
        'cities[]': z.string().exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        relative: z.string().exactOptional(),
        page: z.string().exactOptional(),
        direction: z.enum(['ASC', 'DESC']).exactOptional(),
        items: z.enum(['10', '50', '100']).exactOptional(),
        sort: z.enum(['occurred_at', 'member']).exactOptional(),
        type: z.string().exactOptional(),
      }),
    ),
  postWorkspaceSlugActivities: oc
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
      z.object({
        workspace_slug: z.string(),
        activity: z.xor([ActivityWithMemberSchema, PostActivityWithMemberSchema]).exactOptional(),
        identity: IdentitySchema.exactOptional(),
      }),
    ),
  getWorkspaceSlugActivitiesId: oc
    .route({
      method: 'GET',
      path: '/{workspace_slug}/activities/{id}',
      tags: ['Activities'],
      summary: 'Get an activity in the workspace',
      successDescription: 'success',
    })
    .input(z.object({ workspace_slug: z.string(), id: z.string() })),
  getWorkspaceSlugActivityTypes: oc
    .route({
      method: 'GET',
      path: '/{workspace_slug}/activity_types',
      tags: ['Activity Types'],
      summary: 'List all activity types for a workspace',
      successDescription: 'success',
    })
    .input(z.object({ workspace_slug: z.string() })),
  getWorkspaceSlugMembers: oc
    .route({
      method: 'GET',
      path: '/{workspace_slug}/members',
      tags: ['Members'],
      summary: 'List members in a workspace',
      successDescription: 'success',
    })
    .input(
      z.object({
        workspace_slug: z.string(),
        affiliation: z.enum(['member', 'teammate']).exactOptional(),
        member_tags: z.string().exactOptional(),
        orbit: z.string().exactOptional(),
        activity_type: z
          .enum([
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
          ])
          .exactOptional(),
        identity: z
          .enum([
            'github',
            'twitter',
            'email',
            'discourse',
            'linkedin',
            'devto',
            'slack',
            'discord',
          ])
          .exactOptional(),
        'company[]': z.string().exactOptional(),
        'title[]': z.string().exactOptional(),
        'regions[]': z.string().exactOptional(),
        'countries[]': z.string().exactOptional(),
        'cities[]': z.string().exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        relative: z.string().exactOptional(),
        query: z.string().exactOptional(),
        page: z.string().exactOptional(),
        direction: z.enum(['ASC', 'DESC']).exactOptional(),
        items: z.enum(['10', '50', '100']).exactOptional(),
        activities_count_min: z.string().exactOptional(),
        activities_count_max: z.string().exactOptional(),
        sort: z
          .enum([
            'activities_count',
            'company',
            'created_at',
            'first_activity',
            'github_followers',
            'id',
            'last_activity',
            'location',
            'love',
            'name',
            'orbit',
            'reach',
            'title',
            'twitter_followers',
            'updated_at',
          ])
          .exactOptional(),
        type: z.string().exactOptional(),
      }),
    ),
  postWorkspaceSlugMembers: oc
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
      z.object({
        workspace_slug: z.string(),
        identity: IdentitySchema.exactOptional(),
        member: MemberSchema.exactOptional(),
      }),
    ),
  getWorkspaceSlugMembersFind: oc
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
      z.object({
        workspace_slug: z.string(),
        source: z.string().exactOptional(),
        source_host: z.string().exactOptional(),
        uid: z.string().exactOptional(),
        username: z.string().exactOptional(),
        email: z.string().exactOptional(),
        github: z.string().exactOptional(),
      }),
    ),
  getWorkspaceSlugMembersMemberSlug: oc
    .route({
      method: 'GET',
      path: '/{workspace_slug}/members/{member_slug}',
      tags: ['Members'],
      summary: 'Get a member',
      successDescription: 'success',
    })
    .input(z.object({ workspace_slug: z.string(), member_slug: z.string() })),
  putWorkspaceSlugMembersMemberSlug: oc
    .route({
      method: 'PUT',
      path: '/{workspace_slug}/members/{member_slug}',
      tags: ['Members'],
      summary: 'Update a member',
      successStatus: 204,
      successDescription: 'member updated',
    })
    .input(
      z.object({
        workspace_slug: z.string(),
        member_slug: z.string(),
        bio: z.string().exactOptional(),
        birthday: z.string().exactOptional(),
        company: z.string().exactOptional(),
        devto: z.string().meta({ description: "The member's DEV username" }).exactOptional(),
        email: z.string().meta({ description: "The member's email" }).exactOptional(),
        github: z.string().meta({ description: "The member's GitHub username" }).exactOptional(),
        linkedin: z
          .string()
          .meta({ description: "The member's LinkedIn username, without the in/ or pub/" })
          .exactOptional(),
        location: z.string().exactOptional(),
        name: z.string().exactOptional(),
        pronouns: z.string().exactOptional(),
        shipping_address: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        tag_list: z
          .string()
          .meta({ description: 'Deprecated: Please use the tags attribute instead' })
          .exactOptional(),
        tags: z
          .string()
          .meta({
            description: 'Replaces all tags for the member; comma-separated string or array',
          })
          .exactOptional(),
        tags_to_add: z
          .string()
          .meta({ description: 'Adds tags to member; comma-separated string or array' })
          .exactOptional(),
        teammate: z.boolean().exactOptional(),
        title: z.string().exactOptional(),
        tshirt: z.string().exactOptional(),
        twitter: z.string().meta({ description: "The member's Twitter username" }).exactOptional(),
        url: z.string().exactOptional(),
      }),
    ),
  deleteWorkspaceSlugMembersMemberSlug: oc
    .route({
      method: 'DELETE',
      path: '/{workspace_slug}/members/{member_slug}',
      tags: ['Members'],
      summary: 'Delete a member',
      successStatus: 204,
      successDescription: 'member deleted',
    })
    .input(z.object({ workspace_slug: z.string(), member_slug: z.string() })),
  getWorkspaceSlugMembersMemberSlugActivities: oc
    .route({
      method: 'GET',
      path: '/{workspace_slug}/members/{member_slug}/activities',
      tags: ['Activities'],
      summary: 'List activities for a member',
      successDescription: 'success',
    })
    .input(
      z.object({
        workspace_slug: z.string(),
        member_slug: z.string(),
        page: z.string().exactOptional(),
        direction: z.enum(['ASC', 'DESC']).exactOptional(),
        items: z.enum(['10', '50', '100']).exactOptional(),
        sort: z.enum(['occurred_at', 'member']).exactOptional(),
        activity_type: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    ),
  postWorkspaceSlugMembersMemberSlugActivities: oc
    .route({
      method: 'POST',
      path: '/{workspace_slug}/members/{member_slug}/activities',
      tags: ['Activities'],
      summary: 'Create a Custom or a Content activity for a member',
      successStatus: 201,
      successDescription: 'success',
    })
    .input(z.object({ workspace_slug: z.string(), member_slug: z.string() })),
  putWorkspaceSlugMembersMemberSlugActivitiesId: oc
    .route({
      method: 'PUT',
      path: '/{workspace_slug}/members/{member_slug}/activities/{id}',
      tags: ['Activities'],
      summary: 'Update a custom activity for a member',
      successStatus: 204,
      successDescription: 'activity updated',
    })
    .input(
      z.object({
        workspace_slug: z.string(),
        member_slug: z.string(),
        id: z.string(),
        activity_type: z
          .string()
          .meta({
            description:
              'The type of activity - what action was done by the member. This is a legacy field, use activity_type_key instead.',
          })
          .exactOptional(),
        activity_type_key: z
          .string()
          .meta({
            description:
              'The key for a custom activity type for the workspace. Will create a new activity type if it does not exist.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'A description of the activity; displayed in the timeline' })
          .exactOptional(),
        key: z
          .string()
          .meta({
            description: 'Supply a key that must be unique or leave blank to have one generated.',
          })
          .exactOptional(),
        link: z
          .string()
          .meta({ description: 'A URL for the activity; displayed in the timeline' })
          .exactOptional(),
        link_text: z
          .string()
          .meta({ description: 'The text for the timeline link' })
          .exactOptional(),
        occurred_at: z
          .string()
          .meta({ description: 'The date and time the activity occurred; defaults to now' })
          .exactOptional(),
        properties: z
          .object({})
          .meta({
            description: 'Key-value pairs to provide contextual metadata about an activity.',
          })
          .exactOptional(),
        title: z
          .string()
          .meta({ description: 'A title for the activity; displayed in the timeline' }),
        weight: z
          .string()
          .meta({
            description: 'A custom weight to be used in filters and reports; defaults to 1.',
          })
          .exactOptional(),
      }),
    ),
  deleteWorkspaceSlugMembersMemberSlugActivitiesId: oc
    .route({
      method: 'DELETE',
      path: '/{workspace_slug}/members/{member_slug}/activities/{id}',
      tags: ['Activities'],
      summary: 'Delete a post activity',
      successStatus: 204,
      successDescription: 'activity deleted',
    })
    .input(z.object({ workspace_slug: z.string(), member_slug: z.string(), id: z.string() })),
  postWorkspaceSlugMembersMemberSlugIdentities: oc
    .route({
      method: 'POST',
      path: '/{workspace_slug}/members/{member_slug}/identities',
      tags: ['Members'],
      summary: 'Add identity to a member',
      successStatus: 201,
      successDescription: 'success',
    })
    .input(
      z.object({
        workspace_slug: z.string(),
        member_slug: z.string(),
        email: z
          .string()
          .meta({ description: 'The email of the person in the source system' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the person in the source system' })
          .exactOptional(),
        source: z
          .string()
          .meta({
            description:
              'The type of source: known values include github, twitter, discourse, email, linkedin, devto. Custom values can also be used',
          }),
        source_host: z
          .string()
          .meta({
            description:
              'Specifies the location of the source, such as the host of a Discourse instance',
          })
          .exactOptional(),
        uid: z
          .string()
          .meta({ description: 'The uid of the person in the source system' })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description:
              'For custom identities, an optional link to the profile on the source system',
          })
          .exactOptional(),
        username: z
          .string()
          .meta({ description: 'The username of the person in the source system' })
          .exactOptional(),
      }),
    ),
  deleteWorkspaceSlugMembersMemberSlugIdentities: oc
    .route({
      method: 'DELETE',
      path: '/{workspace_slug}/members/{member_slug}/identities',
      tags: ['Members'],
      summary: 'Remove identity from a member',
      successStatus: 204,
      successDescription: 'identity deleted',
    })
    .input(
      z.object({
        workspace_slug: z.string(),
        member_slug: z.string(),
        email: z
          .string()
          .meta({ description: 'The email of the person in the source system' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the person in the source system' })
          .exactOptional(),
        source: z
          .string()
          .meta({
            description:
              'The type of source: known values include github, twitter, discourse, email, linkedin, devto. Custom values can also be used',
          }),
        source_host: z
          .string()
          .meta({
            description:
              'Specifies the location of the source, such as the host of a Discourse instance',
          })
          .exactOptional(),
        uid: z
          .string()
          .meta({ description: 'The uid of the person in the source system' })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description:
              'For custom identities, an optional link to the profile on the source system',
          })
          .exactOptional(),
        username: z
          .string()
          .meta({ description: 'The username of the person in the source system' })
          .exactOptional(),
      }),
    ),
  getWorkspaceSlugMembersMemberSlugNotes: oc
    .route({
      method: 'GET',
      path: '/{workspace_slug}/members/{member_slug}/notes',
      tags: ['Notes'],
      summary: "Get the member's notes",
      successDescription: 'success',
    })
    .input(
      z.object({
        workspace_slug: z.string(),
        member_slug: z.string(),
        page: z.string().exactOptional(),
      }),
    ),
  postWorkspaceSlugMembersMemberSlugNotes: oc
    .route({
      method: 'POST',
      path: '/{workspace_slug}/members/{member_slug}/notes',
      tags: ['Notes'],
      summary: 'Create a note',
      successStatus: 201,
      successDescription: 'note created',
    })
    .input(z.object({ workspace_slug: z.string(), member_slug: z.string(), body: z.string() })),
  putWorkspaceSlugMembersMemberSlugNotesId: oc
    .route({
      method: 'PUT',
      path: '/{workspace_slug}/members/{member_slug}/notes/{id}',
      tags: ['Notes'],
      summary: 'Update a note',
      successStatus: 204,
      successDescription: 'note updated',
    })
    .input(
      z.object({
        workspace_slug: z.string(),
        member_slug: z.string(),
        id: z.string(),
        body: z.string(),
      }),
    ),
  getWorkspaceSlugOrganizations: oc
    .route({
      method: 'GET',
      path: '/{workspace_slug}/organizations',
      tags: ['Organizations'],
      summary: 'List organizations in a workspace',
      successDescription: 'success',
    })
    .input(
      z.object({
        workspace_slug: z.string(),
        query: z.string().exactOptional(),
        page: z.string().exactOptional(),
        direction: z.enum(['ASC', 'DESC']).exactOptional(),
        items: z.enum(['10', '50', '100']).exactOptional(),
        sort: z.enum(['name', 'website', 'members_count', 'employees_count']).exactOptional(),
      }),
    ),
  getWorkspaceSlugOrganizationsOrganizationId: oc
    .route({
      method: 'GET',
      path: '/{workspace_slug}/organizations/{organization_id}',
      tags: ['Organizations'],
      summary: 'Get an organization',
      successDescription: 'success',
    })
    .input(z.object({ workspace_slug: z.string(), organization_id: z.string() })),
  putWorkspaceSlugOrganizationsOrganizationId: oc
    .route({
      method: 'PUT',
      path: '/{workspace_slug}/organizations/{organization_id}',
      tags: ['Organizations'],
      summary: 'Update an organization',
      successStatus: 204,
      successDescription: 'organization updated',
    })
    .input(
      z.object({
        workspace_slug: z.string(),
        organization_id: z.string(),
        crm_uid: z
          .string()
          .meta({ description: 'The unique identifier of the organization in your CRM.' })
          .exactOptional(),
        crm_url: z
          .string()
          .meta({ description: 'A link to the organization profile in your CRM.' }),
        deal_closed_date: z
          .string()
          .meta({ description: 'The date the organization became a customer.' })
          .exactOptional(),
        lifecycle_stage: z
          .string()
          .meta({
            description: 'The current stage of the organization in the marketing or sales process.',
          }),
        owner_email: z
          .string()
          .meta({
            description: 'The email of the team member who is in charge of the organization.',
          })
          .exactOptional(),
        owner_name: z
          .string()
          .meta({
            description: 'The name of the team member who is in charge of the organization.',
          })
          .exactOptional(),
        price_plan: z
          .string()
          .meta({ description: 'The pricing plan the organization is on.' })
          .exactOptional(),
        source: z
          .string()
          .meta({ description: 'The name of the CRM you use for tracking the organization.' }),
      }),
    ),
  getWorkspaceSlugOrganizationsOrganizationIdActivities: oc
    .route({
      method: 'GET',
      path: '/{workspace_slug}/organizations/{organization_id}/activities',
      tags: ['Activities'],
      summary: 'List member activities in an organization',
      successDescription: 'success',
    })
    .input(
      z.object({
        workspace_slug: z.string(),
        organization_id: z.string(),
        page: z.string().exactOptional(),
        direction: z.enum(['ASC', 'DESC']).exactOptional(),
        items: z.enum(['10', '50', '100']).exactOptional(),
        sort: z.enum(['occurred_at', 'member']).exactOptional(),
        activity_type: z
          .enum(['content', 'custom', 'discord', 'discourse', 'github', 'slack', 'twitter'])
          .exactOptional(),
      }),
    ),
  getWorkspaceSlugOrganizationsOrganizationIdMembers: oc
    .route({
      method: 'GET',
      path: '/{workspace_slug}/organizations/{organization_id}/members',
      tags: ['Members'],
      summary: 'List members in an organization',
      successDescription: 'success',
    })
    .input(
      z.object({
        workspace_slug: z.string(),
        organization_id: z.string(),
        page: z.string().exactOptional(),
        items: z.enum(['10', '50', '100']).exactOptional(),
      }),
    ),
  getWorkspaceSlugReports: oc
    .route({
      method: 'GET',
      path: '/{workspace_slug}/reports',
      tags: ['Reports'],
      summary: 'Get a workspace stats',
      successDescription: 'success',
    })
    .input(
      z.object({
        workspace_slug: z.string(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        relative: z.string().exactOptional(),
        properties: z.string().exactOptional(),
        activity_type: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    ),
  getWorkspaceSlugWebhooks: oc
    .route({
      method: 'GET',
      path: '/{workspace_slug}/webhooks',
      tags: ['Webhooks'],
      summary: 'List webhooks in a workspace',
      successDescription: 'success',
    })
    .input(z.object({ workspace_slug: z.string() })),
  postWorkspaceSlugWebhooks: oc
    .route({
      method: 'POST',
      path: '/{workspace_slug}/webhooks',
      tags: ['Webhooks'],
      summary: 'Create a webhook',
      successStatus: 201,
      successDescription: 'webhook created',
    })
    .input(
      z.object({
        workspace_slug: z.string(),
        activity_tags: z.array(z.string()).exactOptional(),
        activity_types: z.array(z.string()).exactOptional(),
        event_type: z.string(),
        member_tags: z.array(z.string()).exactOptional(),
        name: z.string(),
        secret: z.string().exactOptional(),
        url: z.string(),
      }),
    ),
  getWorkspaceSlugWebhooksId: oc
    .route({
      method: 'GET',
      path: '/{workspace_slug}/webhooks/{id}',
      tags: ['Webhooks'],
      summary: 'Get a webhook',
      successDescription: 'success',
    })
    .input(z.object({ workspace_slug: z.string(), id: z.string() })),
  putWorkspaceSlugWebhooksId: oc
    .route({
      method: 'PUT',
      path: '/{workspace_slug}/webhooks/{id}',
      tags: ['Webhooks'],
      summary: 'Update a webhook',
      successStatus: 204,
      successDescription: 'webhook updated',
    })
    .input(
      z.object({
        workspace_slug: z.string(),
        id: z.string(),
        activity_tags: z.array(z.string()).exactOptional(),
        activity_types: z.array(z.string()).exactOptional(),
        event_type: z.string(),
        member_tags: z.array(z.string()).exactOptional(),
        name: z.string(),
        secret: z.string().exactOptional(),
        url: z.string(),
      }),
    ),
  deleteWorkspaceSlugWebhooksId: oc
    .route({
      method: 'DELETE',
      path: '/{workspace_slug}/webhooks/{id}',
      tags: ['Webhooks'],
      summary: 'Delete a webhook',
      successStatus: 204,
      successDescription: 'webhook deleted',
    })
    .input(z.object({ workspace_slug: z.string(), id: z.string() })),
}
