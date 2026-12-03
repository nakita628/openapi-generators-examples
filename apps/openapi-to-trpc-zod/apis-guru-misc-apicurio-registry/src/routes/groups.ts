import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ArtifactIdSchema,
  ArtifactMetaDataSchema,
  ArtifactOwnerSchema,
  ArtifactReferenceSchema,
  ArtifactSearchResultsSchema,
  ArtifactStateSchema,
  CreateGroupMetaDataSchema,
  GroupIdSchema,
  GroupMetaDataSchema,
  GroupSearchResultsSchema,
  IfExistsSchema,
  PropertiesSchema,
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
  getGroups: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        order: SortOrderSchema.exactOptional(),
        orderby: SortBySchema.exactOptional(),
      }),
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
  getGroupsGroupId: t.procedure
    .input(z.object({ groupId: GroupIdSchema }))
    .output(GroupMetaDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupId: t.procedure.input(z.object({ groupId: GroupIdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGroupsGroupIdArtifacts: t.procedure
    .input(
      z.object({
        groupId: GroupIdSchema,
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        order: SortOrderSchema.exactOptional(),
        orderby: SortBySchema.exactOptional(),
      }),
    )
    .output(ArtifactSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsGroupIdArtifacts: t.procedure
    .input(
      z.object({
        groupId: GroupIdSchema,
        ifExists: IfExistsSchema.exactOptional(),
        canonical: z.boolean().exactOptional(),
        content: z
          .string()
          .meta({
            description:
              'Raw content of the artifact or a valid (and accessible) URL where the content can be found.',
            examples: [''],
          }),
        references: z
          .array(ArtifactReferenceSchema)
          .meta({ description: 'Collection of references to other artifacts.' }),
      }),
    )
    .output(ArtifactMetaDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupIdArtifacts: t.procedure
    .input(z.object({ groupId: GroupIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdArtifactsArtifactId: t.procedure
    .input(
      z.object({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        dereference: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsGroupIdArtifactsArtifactId: t.procedure
    .input(
      z.object({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        content: z
          .string()
          .meta({
            description:
              'Raw content of the artifact or a valid (and accessible) URL where the content can be found.',
            examples: [''],
          }),
        references: z
          .array(ArtifactReferenceSchema)
          .meta({ description: 'Collection of references to other artifacts.' }),
      }),
    )
    .output(ArtifactMetaDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupIdArtifactsArtifactId: t.procedure
    .input(z.object({ groupId: GroupIdSchema, artifactId: ArtifactIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdArtifactsArtifactIdMeta: t.procedure
    .input(z.object({ groupId: GroupIdSchema, artifactId: ArtifactIdSchema }))
    .output(ArtifactMetaDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsGroupIdArtifactsArtifactIdMeta: t.procedure
    .input(
      z.object({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        description: z.string().exactOptional(),
        labels: z.array(z.string()).meta({ description: '' }).exactOptional(),
        name: z.string().exactOptional(),
        properties: PropertiesSchema.meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsGroupIdArtifactsArtifactIdMeta: t.procedure
    .input(
      z.object({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        canonical: z.boolean().exactOptional(),
      }),
    )
    .output(VersionMetaDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdArtifactsArtifactIdOwner: t.procedure
    .input(z.object({ groupId: GroupIdSchema, artifactId: ArtifactIdSchema }))
    .output(ArtifactOwnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsGroupIdArtifactsArtifactIdOwner: t.procedure
    .input(
      z.object({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        owner: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdArtifactsArtifactIdRules: t.procedure
    .input(z.object({ groupId: GroupIdSchema, artifactId: ArtifactIdSchema }))
    .output(z.array(RuleTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsGroupIdArtifactsArtifactIdRules: t.procedure
    .input(
      z.object({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        config: z.string(),
        type: RuleTypeSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupIdArtifactsArtifactIdRules: t.procedure
    .input(z.object({ groupId: GroupIdSchema, artifactId: ArtifactIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdArtifactsArtifactIdRulesRule: t.procedure
    .input(
      z.object({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        rule: z.enum(['VALIDITY', 'COMPATIBILITY']),
      }),
    )
    .output(RuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsGroupIdArtifactsArtifactIdRulesRule: t.procedure
    .input(
      z.object({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        rule: z.enum(['VALIDITY', 'COMPATIBILITY']),
        config: z.string(),
        type: RuleTypeSchema.exactOptional(),
      }),
    )
    .output(RuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupIdArtifactsArtifactIdRulesRule: t.procedure
    .input(
      z.object({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        rule: z.enum(['VALIDITY', 'COMPATIBILITY']),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsGroupIdArtifactsArtifactIdState: t.procedure
    .input(
      z.object({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        state: ArtifactStateSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsGroupIdArtifactsArtifactIdTest: t.procedure
    .input(z.object({ groupId: GroupIdSchema, artifactId: ArtifactIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdArtifactsArtifactIdVersions: t.procedure
    .input(
      z.object({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(VersionSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsGroupIdArtifactsArtifactIdVersions: t.procedure
    .input(
      z.object({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        content: z
          .string()
          .meta({
            description:
              'Raw content of the artifact or a valid (and accessible) URL where the content can be found.',
            examples: [''],
          }),
        references: z
          .array(ArtifactReferenceSchema)
          .meta({ description: 'Collection of references to other artifacts.' }),
      }),
    )
    .output(VersionMetaDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdArtifactsArtifactIdVersionsVersion: t.procedure
    .input(
      z.object({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        version: VersionSchema,
        dereference: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdArtifactsArtifactIdVersionsVersionMeta: t.procedure
    .input(
      z.object({ groupId: GroupIdSchema, artifactId: ArtifactIdSchema, version: VersionSchema }),
    )
    .output(VersionMetaDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsGroupIdArtifactsArtifactIdVersionsVersionMeta: t.procedure
    .input(
      z.object({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        version: VersionSchema,
        description: z.string().exactOptional(),
        labels: z.array(z.string()).meta({ description: '' }).exactOptional(),
        name: z.string().exactOptional(),
        properties: PropertiesSchema.meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupIdArtifactsArtifactIdVersionsVersionMeta: t.procedure
    .input(
      z.object({ groupId: GroupIdSchema, artifactId: ArtifactIdSchema, version: VersionSchema }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdArtifactsArtifactIdVersionsVersionReferences: t.procedure
    .input(
      z.object({ groupId: GroupIdSchema, artifactId: ArtifactIdSchema, version: VersionSchema }),
    )
    .output(z.array(ArtifactReferenceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsGroupIdArtifactsArtifactIdVersionsVersionState: t.procedure
    .input(
      z.object({
        groupId: GroupIdSchema,
        artifactId: ArtifactIdSchema,
        version: VersionSchema,
        state: ArtifactStateSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
