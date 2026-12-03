import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspaceSlugActivities: t.procedure
    .input(
      z.object({
        workspace_slug: z.string(),
        activity: z.xor([ActivityWithMemberSchema, PostActivityWithMemberSchema]).exactOptional(),
        identity: IdentitySchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugActivitiesId: t.procedure
    .input(z.object({ workspace_slug: z.string(), id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugActivityTypes: t.procedure
    .input(z.object({ workspace_slug: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugMembers: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspaceSlugMembers: t.procedure
    .input(
      z.object({
        workspace_slug: z.string(),
        identity: IdentitySchema.exactOptional(),
        member: MemberSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugMembersFind: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugMembersMemberSlug: t.procedure
    .input(z.object({ workspace_slug: z.string(), member_slug: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspaceSlugMembersMemberSlug: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspaceSlugMembersMemberSlug: t.procedure
    .input(z.object({ workspace_slug: z.string(), member_slug: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugMembersMemberSlugActivities: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspaceSlugMembersMemberSlugActivities: t.procedure
    .input(
      z.object({
        workspace_slug: z.string(),
        member_slug: z.string(),
        body: CustomOrPostActivitySchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspaceSlugMembersMemberSlugActivitiesId: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspaceSlugMembersMemberSlugActivitiesId: t.procedure
    .input(z.object({ workspace_slug: z.string(), member_slug: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspaceSlugMembersMemberSlugIdentities: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspaceSlugMembersMemberSlugIdentities: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugMembersMemberSlugNotes: t.procedure
    .input(
      z.object({
        workspace_slug: z.string(),
        member_slug: z.string(),
        page: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspaceSlugMembersMemberSlugNotes: t.procedure
    .input(z.object({ workspace_slug: z.string(), member_slug: z.string(), body: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspaceSlugMembersMemberSlugNotesId: t.procedure
    .input(
      z.object({
        workspace_slug: z.string(),
        member_slug: z.string(),
        id: z.string(),
        body: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugOrganizations: t.procedure
    .input(
      z.object({
        workspace_slug: z.string(),
        query: z.string().exactOptional(),
        page: z.string().exactOptional(),
        direction: z.enum(['ASC', 'DESC']).exactOptional(),
        items: z.enum(['10', '50', '100']).exactOptional(),
        sort: z.enum(['name', 'website', 'members_count', 'employees_count']).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugOrganizationsOrganizationId: t.procedure
    .input(z.object({ workspace_slug: z.string(), organization_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspaceSlugOrganizationsOrganizationId: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugOrganizationsOrganizationIdActivities: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugOrganizationsOrganizationIdMembers: t.procedure
    .input(
      z.object({
        workspace_slug: z.string(),
        organization_id: z.string(),
        page: z.string().exactOptional(),
        items: z.enum(['10', '50', '100']).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugReports: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugWebhooks: t.procedure
    .input(z.object({ workspace_slug: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspaceSlugWebhooks: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugWebhooksId: t.procedure
    .input(z.object({ workspace_slug: z.string(), id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspaceSlugWebhooksId: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspaceSlugWebhooksId: t.procedure
    .input(z.object({ workspace_slug: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
