import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        workspace_slug: v.string(),
        include_orbit_level_counts: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
      v.object({
        workspace_slug: v.string(),
        affiliation: v.optional(v.picklist(['member', 'teammate'])),
        member_tags: v.optional(v.string()),
        orbit: v.optional(v.string()),
        activity_type: v.optional(
          v.picklist([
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
          ]),
        ),
        identity: v.optional(
          v.picklist([
            'github',
            'twitter',
            'email',
            'discourse',
            'linkedin',
            'devto',
            'slack',
            'discord',
          ]),
        ),
        'company[]': v.optional(v.string()),
        'title[]': v.optional(v.string()),
        'regions[]': v.optional(v.string()),
        'countries[]': v.optional(v.string()),
        'cities[]': v.optional(v.string()),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        relative: v.optional(v.string()),
        page: v.optional(v.string()),
        direction: v.optional(v.picklist(['ASC', 'DESC'])),
        items: v.optional(v.picklist(['10', '50', '100'])),
        sort: v.optional(v.picklist(['occurred_at', 'member'])),
        type: v.optional(v.string()),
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
      v.object({
        workspace_slug: v.string(),
        activity: v.optional(v.union([ActivityWithMemberSchema, PostActivityWithMemberSchema])),
        identity: v.optional(IdentitySchema),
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
    .input(v.object({ workspace_slug: v.string(), id: v.string() })),
  getWorkspaceSlugActivityTypes: oc
    .route({
      method: 'GET',
      path: '/{workspace_slug}/activity_types',
      tags: ['Activity Types'],
      summary: 'List all activity types for a workspace',
      successDescription: 'success',
    })
    .input(v.object({ workspace_slug: v.string() })),
  getWorkspaceSlugMembers: oc
    .route({
      method: 'GET',
      path: '/{workspace_slug}/members',
      tags: ['Members'],
      summary: 'List members in a workspace',
      successDescription: 'success',
    })
    .input(
      v.object({
        workspace_slug: v.string(),
        affiliation: v.optional(v.picklist(['member', 'teammate'])),
        member_tags: v.optional(v.string()),
        orbit: v.optional(v.string()),
        activity_type: v.optional(
          v.picklist([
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
          ]),
        ),
        identity: v.optional(
          v.picklist([
            'github',
            'twitter',
            'email',
            'discourse',
            'linkedin',
            'devto',
            'slack',
            'discord',
          ]),
        ),
        'company[]': v.optional(v.string()),
        'title[]': v.optional(v.string()),
        'regions[]': v.optional(v.string()),
        'countries[]': v.optional(v.string()),
        'cities[]': v.optional(v.string()),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        relative: v.optional(v.string()),
        query: v.optional(v.string()),
        page: v.optional(v.string()),
        direction: v.optional(v.picklist(['ASC', 'DESC'])),
        items: v.optional(v.picklist(['10', '50', '100'])),
        activities_count_min: v.optional(v.string()),
        activities_count_max: v.optional(v.string()),
        sort: v.optional(
          v.picklist([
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
          ]),
        ),
        type: v.optional(v.string()),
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
      v.object({
        workspace_slug: v.string(),
        identity: v.optional(IdentitySchema),
        member: v.optional(MemberSchema),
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
      v.object({
        workspace_slug: v.string(),
        source: v.optional(v.string()),
        source_host: v.optional(v.string()),
        uid: v.optional(v.string()),
        username: v.optional(v.string()),
        email: v.optional(v.string()),
        github: v.optional(v.string()),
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
    .input(v.object({ workspace_slug: v.string(), member_slug: v.string() })),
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
      v.object({
        workspace_slug: v.string(),
        member_slug: v.string(),
        bio: v.optional(v.string()),
        birthday: v.optional(v.string()),
        company: v.optional(v.string()),
        devto: v.optional(v.pipe(v.string(), v.description("The member's DEV username"))),
        email: v.optional(v.pipe(v.string(), v.description("The member's email"))),
        github: v.optional(v.pipe(v.string(), v.description("The member's GitHub username"))),
        linkedin: v.optional(
          v.pipe(
            v.string(),
            v.description("The member's LinkedIn username, without the in/ or pub/"),
          ),
        ),
        location: v.optional(v.string()),
        name: v.optional(v.string()),
        pronouns: v.optional(v.string()),
        shipping_address: v.optional(v.string()),
        slug: v.optional(v.string()),
        tag_list: v.optional(
          v.pipe(v.string(), v.description('Deprecated: Please use the tags attribute instead')),
        ),
        tags: v.optional(
          v.pipe(
            v.string(),
            v.description('Replaces all tags for the member; comma-separated string or array'),
          ),
        ),
        tags_to_add: v.optional(
          v.pipe(v.string(), v.description('Adds tags to member; comma-separated string or array')),
        ),
        teammate: v.optional(v.boolean()),
        title: v.optional(v.string()),
        tshirt: v.optional(v.string()),
        twitter: v.optional(v.pipe(v.string(), v.description("The member's Twitter username"))),
        url: v.optional(v.string()),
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
    .input(v.object({ workspace_slug: v.string(), member_slug: v.string() })),
  getWorkspaceSlugMembersMemberSlugActivities: oc
    .route({
      method: 'GET',
      path: '/{workspace_slug}/members/{member_slug}/activities',
      tags: ['Activities'],
      summary: 'List activities for a member',
      successDescription: 'success',
    })
    .input(
      v.object({
        workspace_slug: v.string(),
        member_slug: v.string(),
        page: v.optional(v.string()),
        direction: v.optional(v.picklist(['ASC', 'DESC'])),
        items: v.optional(v.picklist(['10', '50', '100'])),
        sort: v.optional(v.picklist(['occurred_at', 'member'])),
        activity_type: v.optional(v.string()),
        type: v.optional(v.string()),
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
    .input(v.object({ workspace_slug: v.string(), member_slug: v.string() })),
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
      v.object({
        workspace_slug: v.string(),
        member_slug: v.string(),
        id: v.string(),
        activity_type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The type of activity - what action was done by the member. This is a legacy field, use activity_type_key instead.',
            ),
          ),
        ),
        activity_type_key: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The key for a custom activity type for the workspace. Will create a new activity type if it does not exist.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('A description of the activity; displayed in the timeline'),
          ),
        ),
        key: v.optional(
          v.pipe(
            v.string(),
            v.description('Supply a key that must be unique or leave blank to have one generated.'),
          ),
        ),
        link: v.optional(
          v.pipe(v.string(), v.description('A URL for the activity; displayed in the timeline')),
        ),
        link_text: v.optional(v.pipe(v.string(), v.description('The text for the timeline link'))),
        occurred_at: v.optional(
          v.pipe(
            v.string(),
            v.description('The date and time the activity occurred; defaults to now'),
          ),
        ),
        properties: v.optional(
          v.pipe(
            v.object({}),
            v.description('Key-value pairs to provide contextual metadata about an activity.'),
          ),
        ),
        title: v.pipe(
          v.string(),
          v.description('A title for the activity; displayed in the timeline'),
        ),
        weight: v.optional(
          v.pipe(
            v.string(),
            v.description('A custom weight to be used in filters and reports; defaults to 1.'),
          ),
        ),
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
    .input(v.object({ workspace_slug: v.string(), member_slug: v.string(), id: v.string() })),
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
      v.object({
        workspace_slug: v.string(),
        member_slug: v.string(),
        email: v.optional(
          v.pipe(v.string(), v.description('The email of the person in the source system')),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('The name of the person in the source system')),
        ),
        source: v.pipe(
          v.string(),
          v.description(
            'The type of source: known values include github, twitter, discourse, email, linkedin, devto. Custom values can also be used',
          ),
        ),
        source_host: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the location of the source, such as the host of a Discourse instance',
            ),
          ),
        ),
        uid: v.optional(
          v.pipe(v.string(), v.description('The uid of the person in the source system')),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'For custom identities, an optional link to the profile on the source system',
            ),
          ),
        ),
        username: v.optional(
          v.pipe(v.string(), v.description('The username of the person in the source system')),
        ),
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
      v.object({
        workspace_slug: v.string(),
        member_slug: v.string(),
        email: v.optional(
          v.pipe(v.string(), v.description('The email of the person in the source system')),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('The name of the person in the source system')),
        ),
        source: v.pipe(
          v.string(),
          v.description(
            'The type of source: known values include github, twitter, discourse, email, linkedin, devto. Custom values can also be used',
          ),
        ),
        source_host: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the location of the source, such as the host of a Discourse instance',
            ),
          ),
        ),
        uid: v.optional(
          v.pipe(v.string(), v.description('The uid of the person in the source system')),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'For custom identities, an optional link to the profile on the source system',
            ),
          ),
        ),
        username: v.optional(
          v.pipe(v.string(), v.description('The username of the person in the source system')),
        ),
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
      v.object({
        workspace_slug: v.string(),
        member_slug: v.string(),
        page: v.optional(v.string()),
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
    .input(v.object({ workspace_slug: v.string(), member_slug: v.string(), body: v.string() })),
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
      v.object({
        workspace_slug: v.string(),
        member_slug: v.string(),
        id: v.string(),
        body: v.string(),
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
      v.object({
        workspace_slug: v.string(),
        query: v.optional(v.string()),
        page: v.optional(v.string()),
        direction: v.optional(v.picklist(['ASC', 'DESC'])),
        items: v.optional(v.picklist(['10', '50', '100'])),
        sort: v.optional(v.picklist(['name', 'website', 'members_count', 'employees_count'])),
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
    .input(v.object({ workspace_slug: v.string(), organization_id: v.string() })),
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
      v.object({
        workspace_slug: v.string(),
        organization_id: v.string(),
        crm_uid: v.optional(
          v.pipe(
            v.string(),
            v.description('The unique identifier of the organization in your CRM.'),
          ),
        ),
        crm_url: v.pipe(
          v.string(),
          v.description('A link to the organization profile in your CRM.'),
        ),
        deal_closed_date: v.optional(
          v.pipe(v.string(), v.description('The date the organization became a customer.')),
        ),
        lifecycle_stage: v.pipe(
          v.string(),
          v.description('The current stage of the organization in the marketing or sales process.'),
        ),
        owner_email: v.optional(
          v.pipe(
            v.string(),
            v.description('The email of the team member who is in charge of the organization.'),
          ),
        ),
        owner_name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the team member who is in charge of the organization.'),
          ),
        ),
        price_plan: v.optional(
          v.pipe(v.string(), v.description('The pricing plan the organization is on.')),
        ),
        source: v.pipe(
          v.string(),
          v.description('The name of the CRM you use for tracking the organization.'),
        ),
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
      v.object({
        workspace_slug: v.string(),
        organization_id: v.string(),
        page: v.optional(v.string()),
        direction: v.optional(v.picklist(['ASC', 'DESC'])),
        items: v.optional(v.picklist(['10', '50', '100'])),
        sort: v.optional(v.picklist(['occurred_at', 'member'])),
        activity_type: v.optional(
          v.picklist(['content', 'custom', 'discord', 'discourse', 'github', 'slack', 'twitter']),
        ),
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
      v.object({
        workspace_slug: v.string(),
        organization_id: v.string(),
        page: v.optional(v.string()),
        items: v.optional(v.picklist(['10', '50', '100'])),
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
      v.object({
        workspace_slug: v.string(),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
        relative: v.optional(v.string()),
        properties: v.optional(v.string()),
        activity_type: v.optional(v.string()),
        type: v.optional(v.string()),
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
    .input(v.object({ workspace_slug: v.string() })),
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
      v.object({
        workspace_slug: v.string(),
        activity_tags: v.optional(v.array(v.string())),
        activity_types: v.optional(v.array(v.string())),
        event_type: v.string(),
        member_tags: v.optional(v.array(v.string())),
        name: v.string(),
        secret: v.optional(v.string()),
        url: v.string(),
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
    .input(v.object({ workspace_slug: v.string(), id: v.string() })),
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
      v.object({
        workspace_slug: v.string(),
        id: v.string(),
        activity_tags: v.optional(v.array(v.string())),
        activity_types: v.optional(v.array(v.string())),
        event_type: v.string(),
        member_tags: v.optional(v.array(v.string())),
        name: v.string(),
        secret: v.optional(v.string()),
        url: v.string(),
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
    .input(v.object({ workspace_slug: v.string(), id: v.string() })),
}
