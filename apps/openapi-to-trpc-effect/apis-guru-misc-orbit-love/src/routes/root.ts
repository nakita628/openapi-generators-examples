import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_slug: Schema.String,
          affiliation: Schema.optionalKey(Schema.Literals(['member', 'teammate'])),
          member_tags: Schema.optionalKey(Schema.String),
          orbit: Schema.optionalKey(Schema.String),
          activity_type: Schema.optionalKey(
            Schema.Literals([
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
          identity: Schema.optionalKey(
            Schema.Literals([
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
          'company[]': Schema.optionalKey(Schema.String),
          'title[]': Schema.optionalKey(Schema.String),
          'regions[]': Schema.optionalKey(Schema.String),
          'countries[]': Schema.optionalKey(Schema.String),
          'cities[]': Schema.optionalKey(Schema.String),
          start_date: Schema.optionalKey(Schema.String),
          end_date: Schema.optionalKey(Schema.String),
          relative: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.String),
          direction: Schema.optionalKey(Schema.Literals(['ASC', 'DESC'])),
          items: Schema.optionalKey(Schema.Literals(['10', '50', '100'])),
          sort: Schema.optionalKey(Schema.Literals(['occurred_at', 'member'])),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspaceSlugActivities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_slug: Schema.String,
          activity: Schema.optionalKey(
            Schema.Union([ActivityWithMemberSchema, PostActivityWithMemberSchema]),
          ),
          identity: Schema.optionalKey(IdentitySchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugActivitiesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace_slug: Schema.String, id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugActivityTypes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace_slug: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_slug: Schema.String,
          affiliation: Schema.optionalKey(Schema.Literals(['member', 'teammate'])),
          member_tags: Schema.optionalKey(Schema.String),
          orbit: Schema.optionalKey(Schema.String),
          activity_type: Schema.optionalKey(
            Schema.Literals([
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
          identity: Schema.optionalKey(
            Schema.Literals([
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
          'company[]': Schema.optionalKey(Schema.String),
          'title[]': Schema.optionalKey(Schema.String),
          'regions[]': Schema.optionalKey(Schema.String),
          'countries[]': Schema.optionalKey(Schema.String),
          'cities[]': Schema.optionalKey(Schema.String),
          start_date: Schema.optionalKey(Schema.String),
          end_date: Schema.optionalKey(Schema.String),
          relative: Schema.optionalKey(Schema.String),
          query: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.String),
          direction: Schema.optionalKey(Schema.Literals(['ASC', 'DESC'])),
          items: Schema.optionalKey(Schema.Literals(['10', '50', '100'])),
          activities_count_min: Schema.optionalKey(Schema.String),
          activities_count_max: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(
            Schema.Literals([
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
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspaceSlugMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_slug: Schema.String,
          identity: Schema.optionalKey(IdentitySchema),
          member: Schema.optionalKey(MemberSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugMembersFind: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_slug: Schema.String,
          source: Schema.optionalKey(Schema.String),
          source_host: Schema.optionalKey(Schema.String),
          uid: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          github: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugMembersMemberSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace_slug: Schema.String, member_slug: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspaceSlugMembersMemberSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_slug: Schema.String,
          member_slug: Schema.String,
          bio: Schema.optionalKey(Schema.String),
          birthday: Schema.optionalKey(Schema.String),
          company: Schema.optionalKey(Schema.String),
          devto: Schema.optionalKey(
            Schema.String.annotate({ description: "The member's DEV username" }),
          ),
          email: Schema.optionalKey(Schema.String.annotate({ description: "The member's email" })),
          github: Schema.optionalKey(
            Schema.String.annotate({ description: "The member's GitHub username" }),
          ),
          linkedin: Schema.optionalKey(
            Schema.String.annotate({
              description: "The member's LinkedIn username, without the in/ or pub/",
            }),
          ),
          location: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          pronouns: Schema.optionalKey(Schema.String),
          shipping_address: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          tag_list: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Deprecated: Please use the tags attribute instead',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Replaces all tags for the member; comma-separated string or array',
            }),
          ),
          tags_to_add: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Adds tags to member; comma-separated string or array',
            }),
          ),
          teammate: Schema.optionalKey(Schema.Boolean),
          title: Schema.optionalKey(Schema.String),
          tshirt: Schema.optionalKey(Schema.String),
          twitter: Schema.optionalKey(
            Schema.String.annotate({ description: "The member's Twitter username" }),
          ),
          url: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspaceSlugMembersMemberSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace_slug: Schema.String, member_slug: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugMembersMemberSlugActivities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_slug: Schema.String,
          member_slug: Schema.String,
          page: Schema.optionalKey(Schema.String),
          direction: Schema.optionalKey(Schema.Literals(['ASC', 'DESC'])),
          items: Schema.optionalKey(Schema.Literals(['10', '50', '100'])),
          sort: Schema.optionalKey(Schema.Literals(['occurred_at', 'member'])),
          activity_type: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspaceSlugMembersMemberSlugActivities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_slug: Schema.String,
          member_slug: Schema.String,
          body: CustomOrPostActivitySchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspaceSlugMembersMemberSlugActivitiesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_slug: Schema.String,
          member_slug: Schema.String,
          id: Schema.String,
          activity_type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The type of activity - what action was done by the member. This is a legacy field, use activity_type_key instead.',
            }),
          ),
          activity_type_key: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The key for a custom activity type for the workspace. Will create a new activity type if it does not exist.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A description of the activity; displayed in the timeline',
            }),
          ),
          key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Supply a key that must be unique or leave blank to have one generated.',
            }),
          ),
          link: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A URL for the activity; displayed in the timeline',
            }),
          ),
          link_text: Schema.optionalKey(
            Schema.String.annotate({ description: 'The text for the timeline link' }),
          ),
          occurred_at: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The date and time the activity occurred; defaults to now',
            }),
          ),
          properties: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'Key-value pairs to provide contextual metadata about an activity.',
            }),
          ),
          title: Schema.String.annotate({
            description: 'A title for the activity; displayed in the timeline',
          }),
          weight: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A custom weight to be used in filters and reports; defaults to 1.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspaceSlugMembersMemberSlugActivitiesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_slug: Schema.String,
          member_slug: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspaceSlugMembersMemberSlugIdentities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_slug: Schema.String,
          member_slug: Schema.String,
          email: Schema.optionalKey(
            Schema.String.annotate({ description: 'The email of the person in the source system' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the person in the source system' }),
          ),
          source: Schema.String.annotate({
            description:
              'The type of source: known values include github, twitter, discourse, email, linkedin, devto. Custom values can also be used',
          }),
          source_host: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the location of the source, such as the host of a Discourse instance',
            }),
          ),
          uid: Schema.optionalKey(
            Schema.String.annotate({ description: 'The uid of the person in the source system' }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'For custom identities, an optional link to the profile on the source system',
            }),
          ),
          username: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The username of the person in the source system',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspaceSlugMembersMemberSlugIdentities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_slug: Schema.String,
          member_slug: Schema.String,
          email: Schema.optionalKey(
            Schema.String.annotate({ description: 'The email of the person in the source system' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the person in the source system' }),
          ),
          source: Schema.String.annotate({
            description:
              'The type of source: known values include github, twitter, discourse, email, linkedin, devto. Custom values can also be used',
          }),
          source_host: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the location of the source, such as the host of a Discourse instance',
            }),
          ),
          uid: Schema.optionalKey(
            Schema.String.annotate({ description: 'The uid of the person in the source system' }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'For custom identities, an optional link to the profile on the source system',
            }),
          ),
          username: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The username of the person in the source system',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugMembersMemberSlugNotes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_slug: Schema.String,
          member_slug: Schema.String,
          page: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspaceSlugMembersMemberSlugNotes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_slug: Schema.String,
          member_slug: Schema.String,
          body: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspaceSlugMembersMemberSlugNotesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_slug: Schema.String,
          member_slug: Schema.String,
          id: Schema.String,
          body: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugOrganizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_slug: Schema.String,
          query: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.String),
          direction: Schema.optionalKey(Schema.Literals(['ASC', 'DESC'])),
          items: Schema.optionalKey(Schema.Literals(['10', '50', '100'])),
          sort: Schema.optionalKey(
            Schema.Literals(['name', 'website', 'members_count', 'employees_count']),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugOrganizationsOrganizationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace_slug: Schema.String, organization_id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspaceSlugOrganizationsOrganizationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_slug: Schema.String,
          organization_id: Schema.String,
          crm_uid: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The unique identifier of the organization in your CRM.',
            }),
          ),
          crm_url: Schema.String.annotate({
            description: 'A link to the organization profile in your CRM.',
          }),
          deal_closed_date: Schema.optionalKey(
            Schema.String.annotate({ description: 'The date the organization became a customer.' }),
          ),
          lifecycle_stage: Schema.String.annotate({
            description: 'The current stage of the organization in the marketing or sales process.',
          }),
          owner_email: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The email of the team member who is in charge of the organization.',
            }),
          ),
          owner_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the team member who is in charge of the organization.',
            }),
          ),
          price_plan: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pricing plan the organization is on.' }),
          ),
          source: Schema.String.annotate({
            description: 'The name of the CRM you use for tracking the organization.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugOrganizationsOrganizationIdActivities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_slug: Schema.String,
          organization_id: Schema.String,
          page: Schema.optionalKey(Schema.String),
          direction: Schema.optionalKey(Schema.Literals(['ASC', 'DESC'])),
          items: Schema.optionalKey(Schema.Literals(['10', '50', '100'])),
          sort: Schema.optionalKey(Schema.Literals(['occurred_at', 'member'])),
          activity_type: Schema.optionalKey(
            Schema.Literals([
              'content',
              'custom',
              'discord',
              'discourse',
              'github',
              'slack',
              'twitter',
            ]),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugOrganizationsOrganizationIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_slug: Schema.String,
          organization_id: Schema.String,
          page: Schema.optionalKey(Schema.String),
          items: Schema.optionalKey(Schema.Literals(['10', '50', '100'])),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugReports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_slug: Schema.String,
          start_date: Schema.optionalKey(Schema.String),
          end_date: Schema.optionalKey(Schema.String),
          relative: Schema.optionalKey(Schema.String),
          properties: Schema.optionalKey(Schema.String),
          activity_type: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugWebhooks: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace_slug: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspaceSlugWebhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_slug: Schema.String,
          activity_tags: Schema.optionalKey(Schema.Array(Schema.String)),
          activity_types: Schema.optionalKey(Schema.Array(Schema.String)),
          event_type: Schema.String,
          member_tags: Schema.optionalKey(Schema.Array(Schema.String)),
          name: Schema.String,
          secret: Schema.optionalKey(Schema.String),
          url: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugWebhooksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace_slug: Schema.String, id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspaceSlugWebhooksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_slug: Schema.String,
          id: Schema.String,
          activity_tags: Schema.optionalKey(Schema.Array(Schema.String)),
          activity_types: Schema.optionalKey(Schema.Array(Schema.String)),
          event_type: Schema.String,
          member_tags: Schema.optionalKey(Schema.Array(Schema.String)),
          name: Schema.String,
          secret: Schema.optionalKey(Schema.String),
          url: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspaceSlugWebhooksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace_slug: Schema.String, id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
