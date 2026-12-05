import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ArtifactIdSchema,
  ArtifactMetaDataSchema,
  ArtifactOwnerSchema,
  ArtifactReferenceSchema,
  ArtifactSearchResultsSchema,
  ArtifactStateSchema,
  CommentSchema,
  CreateGroupMetaDataSchema,
  GroupIdSchema,
  GroupMetaDataSchema,
  GroupSearchResultsSchema,
  IfExistsSchema,
  PropertiesSchema,
  ReferenceTypeSchema,
  RuleSchema,
  RuleTypeSchema,
  SortBySchema,
  SortOrderSchema,
  VersionMetaDataSchema,
  VersionSchema,
  VersionSearchResultsSchema,
} from '../components'

const t = initTRPC.create()

export const groupsRouter = t.router({
  putGroupsGroupIdArtifactsArtifactIdState: t.procedure
    .input(
      v.object({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        state: ArtifactStateSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdArtifactsArtifactIdVersionsVersionMeta: t.procedure
    .input(
      v.object({ groupId: GroupIdSchema, artifactId: ArtifactIdSchema, version: VersionSchema }),
    )
    .output(VersionMetaDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsGroupIdArtifactsArtifactIdVersionsVersionMeta: t.procedure
    .input(
      v.object({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        version: VersionSchema,
        name: v.optional(v.string()),
        description: v.optional(v.string()),
        labels: v.optional(v.pipe(v.array(v.string()), v.description(''))),
        properties: v.optional(v.pipe(PropertiesSchema, v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupIdArtifactsArtifactIdVersionsVersionMeta: t.procedure
    .input(
      v.object({ groupId: GroupIdSchema, artifactId: ArtifactIdSchema, version: VersionSchema }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdArtifactsArtifactIdVersionsVersion: t.procedure
    .input(
      v.object({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        version: VersionSchema,
        dereference: v.optional(v.boolean()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupIdArtifactsArtifactIdVersionsVersion: t.procedure
    .input(
      v.object({ groupId: GroupIdSchema, artifactId: ArtifactIdSchema, version: VersionSchema }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsGroupIdArtifactsArtifactIdVersionsVersionState: t.procedure
    .input(
      v.object({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        version: VersionSchema,
        state: ArtifactStateSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdArtifactsArtifactIdRules: t.procedure
    .input(v.object({ groupId: GroupIdSchema, artifactId: ArtifactIdSchema }))
    .output(v.array(RuleTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsGroupIdArtifactsArtifactIdRules: t.procedure
    .input(
      v.object({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        config: v.string(),
        type: v.optional(RuleTypeSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupIdArtifactsArtifactIdRules: t.procedure
    .input(v.object({ groupId: GroupIdSchema, artifactId: ArtifactIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdArtifactsArtifactIdRulesRule: t.procedure
    .input(
      v.object({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        rule: v.picklist(['VALIDITY', 'COMPATIBILITY', 'INTEGRITY', 'GOVERNANCE']),
      }),
    )
    .output(RuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsGroupIdArtifactsArtifactIdRulesRule: t.procedure
    .input(
      v.object({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        rule: v.picklist(['VALIDITY', 'COMPATIBILITY', 'INTEGRITY', 'GOVERNANCE']),
        config: v.string(),
        type: v.optional(RuleTypeSchema),
      }),
    )
    .output(RuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupIdArtifactsArtifactIdRulesRule: t.procedure
    .input(
      v.object({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        rule: v.picklist(['VALIDITY', 'COMPATIBILITY', 'INTEGRITY', 'GOVERNANCE']),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdArtifactsArtifactIdVersionsVersionReferences: t.procedure
    .input(
      v.object({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        version: VersionSchema,
        refType: v.optional(ReferenceTypeSchema),
      }),
    )
    .output(v.array(ArtifactReferenceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdArtifactsArtifactId: t.procedure
    .input(
      v.object({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        dereference: v.optional(v.boolean()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsGroupIdArtifactsArtifactId: t.procedure
    .input(
      v.object({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        content: v.pipe(
          v.string(),
          v.description(
            'Raw content of the artifact or a valid (and accessible) URL where the content can be found.',
          ),
          v.metadata({ examples: [''] }),
        ),
        references: v.pipe(
          v.array(ArtifactReferenceSchema),
          v.description('Collection of references to other artifacts.'),
        ),
      }),
    )
    .output(ArtifactMetaDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupIdArtifactsArtifactId: t.procedure
    .input(v.object({ groupId: GroupIdSchema, artifactId: ArtifactIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdArtifacts: t.procedure
    .input(
      v.object({
        groupId: GroupIdSchema,
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        order: v.optional(SortOrderSchema),
        orderby: v.optional(SortBySchema),
      }),
    )
    .output(ArtifactSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsGroupIdArtifacts: t.procedure
    .input(
      v.object({
        groupId: GroupIdSchema,
        ifExists: v.optional(IfExistsSchema),
        canonical: v.optional(v.boolean()),
        content: v.pipe(
          v.string(),
          v.description(
            'Raw content of the artifact or a valid (and accessible) URL where the content can be found.',
          ),
          v.metadata({ examples: [''] }),
        ),
        references: v.pipe(
          v.array(ArtifactReferenceSchema),
          v.description('Collection of references to other artifacts.'),
        ),
      }),
    )
    .output(ArtifactMetaDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupIdArtifacts: t.procedure
    .input(v.object({ groupId: GroupIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsGroupIdArtifactsArtifactIdTest: t.procedure
    .input(v.object({ groupId: GroupIdSchema, artifactId: ArtifactIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdArtifactsArtifactIdVersions: t.procedure
    .input(
      v.object({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        offset: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(VersionSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsGroupIdArtifactsArtifactIdVersions: t.procedure
    .input(
      v.object({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        content: v.pipe(
          v.string(),
          v.description(
            'Raw content of the artifact or a valid (and accessible) URL where the content can be found.',
          ),
          v.metadata({ examples: [''] }),
        ),
        references: v.pipe(
          v.array(ArtifactReferenceSchema),
          v.description('Collection of references to other artifacts.'),
        ),
      }),
    )
    .output(VersionMetaDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdArtifactsArtifactIdOwner: t.procedure
    .input(v.object({ groupId: GroupIdSchema, artifactId: ArtifactIdSchema }))
    .output(ArtifactOwnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsGroupIdArtifactsArtifactIdOwner: t.procedure
    .input(
      v.object({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        owner: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupId: t.procedure
    .input(v.object({ groupId: GroupIdSchema }))
    .output(GroupMetaDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupId: t.procedure.input(v.object({ groupId: GroupIdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGroups: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          order: SortOrderSchema,
          orderby: SortBySchema,
        }),
      ),
    )
    .output(GroupSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroups: t.procedure
    .input(CreateGroupMetaDataSchema)
    .output(GroupMetaDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdArtifactsArtifactIdMeta: t.procedure
    .input(v.object({ groupId: GroupIdSchema, artifactId: ArtifactIdSchema }))
    .output(ArtifactMetaDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsGroupIdArtifactsArtifactIdMeta: t.procedure
    .input(
      v.object({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        name: v.optional(v.string()),
        description: v.optional(v.string()),
        labels: v.optional(v.pipe(v.array(v.string()), v.description(''))),
        properties: v.optional(v.pipe(PropertiesSchema, v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsGroupIdArtifactsArtifactIdMeta: t.procedure
    .input(
      v.object({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        canonical: v.optional(v.boolean()),
        content: v.pipe(
          v.string(),
          v.description(
            'Raw content of the artifact or a valid (and accessible) URL where the content can be found.',
          ),
          v.metadata({ examples: [''] }),
        ),
        references: v.pipe(
          v.array(ArtifactReferenceSchema),
          v.description('Collection of references to other artifacts.'),
        ),
      }),
    )
    .output(VersionMetaDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdArtifactsArtifactIdVersionsVersionComments: t.procedure
    .input(
      v.object({ groupId: GroupIdSchema, artifactId: ArtifactIdSchema, version: VersionSchema }),
    )
    .output(v.array(CommentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsGroupIdArtifactsArtifactIdVersionsVersionComments: t.procedure
    .input(
      v.object({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        version: VersionSchema,
        value: v.string(),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsGroupIdArtifactsArtifactIdVersionsVersionCommentsCommentId: t.procedure
    .input(
      v.object({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        version: VersionSchema,
        commentId: v.string(),
        value: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupIdArtifactsArtifactIdVersionsVersionCommentsCommentId: t.procedure
    .input(
      v.object({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        version: VersionSchema,
        commentId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
