import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ActivityWithMemberSchema,
  CustomOrPostActivitySchema,
  IdentitySchema,
  MemberSchema,
  PostActivityWithMemberSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getWorkspaceSlugActivities: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspaceSlugActivities: t.procedure
    .input(
      v.object({
        workspace_slug: v.string(),
        activity: v.optional(v.union([ActivityWithMemberSchema, PostActivityWithMemberSchema])),
        identity: v.optional(IdentitySchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugActivitiesId: t.procedure
    .input(v.object({ workspace_slug: v.string(), id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugActivityTypes: t.procedure
    .input(v.object({ workspace_slug: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugMembers: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspaceSlugMembers: t.procedure
    .input(
      v.object({
        workspace_slug: v.string(),
        identity: v.optional(IdentitySchema),
        member: v.optional(MemberSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugMembersFind: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugMembersMemberSlug: t.procedure
    .input(v.object({ workspace_slug: v.string(), member_slug: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspaceSlugMembersMemberSlug: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspaceSlugMembersMemberSlug: t.procedure
    .input(v.object({ workspace_slug: v.string(), member_slug: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugMembersMemberSlugActivities: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspaceSlugMembersMemberSlugActivities: t.procedure
    .input(
      v.object({
        workspace_slug: v.string(),
        member_slug: v.string(),
        body: CustomOrPostActivitySchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspaceSlugMembersMemberSlugActivitiesId: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspaceSlugMembersMemberSlugActivitiesId: t.procedure
    .input(v.object({ workspace_slug: v.string(), member_slug: v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspaceSlugMembersMemberSlugIdentities: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspaceSlugMembersMemberSlugIdentities: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugMembersMemberSlugNotes: t.procedure
    .input(
      v.object({
        workspace_slug: v.string(),
        member_slug: v.string(),
        page: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspaceSlugMembersMemberSlugNotes: t.procedure
    .input(v.object({ workspace_slug: v.string(), member_slug: v.string(), body: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspaceSlugMembersMemberSlugNotesId: t.procedure
    .input(
      v.object({
        workspace_slug: v.string(),
        member_slug: v.string(),
        id: v.string(),
        body: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugOrganizations: t.procedure
    .input(
      v.object({
        workspace_slug: v.string(),
        query: v.optional(v.string()),
        page: v.optional(v.string()),
        direction: v.optional(v.picklist(['ASC', 'DESC'])),
        items: v.optional(v.picklist(['10', '50', '100'])),
        sort: v.optional(v.picklist(['name', 'website', 'members_count', 'employees_count'])),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugOrganizationsOrganizationId: t.procedure
    .input(v.object({ workspace_slug: v.string(), organization_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspaceSlugOrganizationsOrganizationId: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugOrganizationsOrganizationIdActivities: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugOrganizationsOrganizationIdMembers: t.procedure
    .input(
      v.object({
        workspace_slug: v.string(),
        organization_id: v.string(),
        page: v.optional(v.string()),
        items: v.optional(v.picklist(['10', '50', '100'])),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugReports: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugWebhooks: t.procedure
    .input(v.object({ workspace_slug: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspaceSlugWebhooks: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugWebhooksId: t.procedure
    .input(v.object({ workspace_slug: v.string(), id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspaceSlugWebhooksId: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspaceSlugWebhooksId: t.procedure
    .input(v.object({ workspace_slug: v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
