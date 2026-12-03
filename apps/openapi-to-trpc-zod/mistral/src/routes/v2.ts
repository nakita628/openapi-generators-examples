import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AliasListSchema,
  CreatePromptRequestSchema,
  CreatePromptVersionResponseSchema,
  CreateSkillRequestSchema,
  CreateSkillVersionResponseSchema,
  DeletePromptResponseSchema,
  DeleteSkillResponseSchema,
  ListPromptVersionsResponseSchema,
  ListPromptsResponseSchema,
  ListSkillVersionsResponseSchema,
  ListSkillsResponseSchema,
  ListSortDirectionSchema,
  ListSortFieldSchema,
  PromptDefinitionSchema,
  PromptSchema,
  RegistrySharingScopeSchema,
  ShareRelationSchema,
  SkillDefinitionSchema,
  SkillSchema,
  VoiceGenderSchema,
  VoiceKindSchema,
  VoiceListPageSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2Prompts: t.procedure
    .input(
      z.object({
        pageSize: z.int32().exactOptional(),
        pageToken: z.string().exactOptional(),
        alias: z.string().exactOptional(),
        fields: z.array(z.string()).exactOptional(),
        'sort.field': ListSortFieldSchema.meta({
          description: 'Defaults to created_at when omitted.',
        }).exactOptional(),
        'sort.direction': ListSortDirectionSchema.meta({
          description: 'Defaults to descending for timestamp fields and ascending for text fields.',
        }).exactOptional(),
        sort_by: z
          .string()
          .meta({
            description:
              'REST-friendly alias for sort.field. Supported values: created_at, last_modified_at, name, title.',
          })
          .exactOptional(),
        sort_direction: z
          .string()
          .meta({
            description: 'REST-friendly alias for sort.direction. Supported values: asc, desc.',
          })
          .exactOptional(),
      }),
    )
    .output(ListPromptsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Prompts: t.procedure
    .input(CreatePromptRequestSchema)
    .output(PromptSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PromptsPromptId: t.procedure
    .input(
      z.object({
        prompt_id: z.string(),
        version: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        alias: z.string().exactOptional(),
        fields: z.array(z.string()).exactOptional(),
      }),
    )
    .output(PromptSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2PromptsPromptId: t.procedure
    .input(z.object({ prompt_id: z.string() }))
    .output(DeletePromptResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2PromptsPromptId: t.procedure
    .input(
      z.object({
        prompt_id: z.string(),
        title: z.string().nullable().meta({ description: 'Display title.' }).exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ description: 'Display description.' })
          .exactOptional(),
        sharingScope: RegistrySharingScopeSchema.nullable()
          .meta({ description: 'Registry sharing scope.' })
          .exactOptional(),
        workspaceRelation: ShareRelationSchema.nullable()
          .meta({
            description:
              "Access every workspace member gets when sharing_scope is `workspace`. Defaults to `writer`, which is what a workspace publish granted before this field existed, so omitting it preserves today's behaviour exactly. Rejected unless sharing_scope is `workspace`.",
          })
          .exactOptional(),
      }),
    )
    .output(PromptSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PromptsPromptIdVersions: t.procedure
    .input(z.object({ prompt_id: z.string() }))
    .output(ListPromptVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PromptsPromptIdVersions: t.procedure
    .input(
      z.object({
        prompt_id: z.string(),
        definition: PromptDefinitionSchema,
        notes: z
          .string()
          .nullable()
          .meta({ description: 'Notes for this version.' })
          .exactOptional(),
        aliases: z
          .array(z.string())
          .meta({ description: 'Aliases pointing to this version.' })
          .exactOptional(),
      }),
    )
    .output(CreatePromptVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PromptsPromptIdVersionsVersion: t.procedure
    .input(
      z.object({
        prompt_id: z.string(),
        version: z.int32().meta({ examples: [1] }),
        fields: z.array(z.string()).exactOptional(),
      }),
    )
    .output(PromptSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2PromptsPromptIdVersionsVersion: t.procedure
    .input(
      z.object({
        prompt_id: z.string(),
        version: z.int32().meta({ examples: [1] }),
        notes: z
          .string()
          .nullable()
          .meta({ description: 'Notes for this version.' })
          .exactOptional(),
        aliases: AliasListSchema.meta({
          description: 'Aliases pointing to this version.',
        }).exactOptional(),
      }),
    )
    .output(PromptSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Skills: t.procedure
    .input(
      z.object({
        pageSize: z.int32().exactOptional(),
        pageToken: z.string().exactOptional(),
        alias: z.string().exactOptional(),
        fields: z
          .array(z.string())
          .meta({
            description:
              'Projection over each listed Skill. definition.description is the only definition path a list accepts; body and assets are read one skill at a time with GetSkill.',
          })
          .exactOptional(),
        'sort.field': ListSortFieldSchema.meta({
          description: 'Defaults to created_at when omitted.',
        }).exactOptional(),
        'sort.direction': ListSortDirectionSchema.meta({
          description: 'Defaults to descending for timestamp fields and ascending for text fields.',
        }).exactOptional(),
        sort_by: z
          .string()
          .meta({
            description:
              'REST-friendly alias for sort.field. Supported values: created_at, last_modified_at, name, title.',
          })
          .exactOptional(),
        sort_direction: z
          .string()
          .meta({
            description: 'REST-friendly alias for sort.direction. Supported values: asc, desc.',
          })
          .exactOptional(),
      }),
    )
    .output(ListSkillsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Skills: t.procedure
    .input(CreateSkillRequestSchema)
    .output(SkillSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SkillsSkillId: t.procedure
    .input(
      z.object({
        skill_id: z.string(),
        version: z
          .int32()
          .meta({ examples: [1] })
          .exactOptional(),
        alias: z.string().exactOptional(),
        fields: z.array(z.string()).exactOptional(),
      }),
    )
    .output(SkillSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2SkillsSkillId: t.procedure
    .input(z.object({ skill_id: z.string() }))
    .output(DeleteSkillResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2SkillsSkillId: t.procedure
    .input(
      z.object({
        skill_id: z.string(),
        sharingScope: RegistrySharingScopeSchema.nullable()
          .meta({ description: 'Registry sharing scope.' })
          .exactOptional(),
        workspaceRelation: ShareRelationSchema.nullable()
          .meta({
            description:
              "Access every workspace member gets when sharing_scope is `workspace`. Defaults to `writer`, which is what a workspace publish granted before this field existed, so omitting it preserves today's behaviour exactly. Rejected unless sharing_scope is `workspace`.",
          })
          .exactOptional(),
      }),
    )
    .output(SkillSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SkillsSkillIdVersions: t.procedure
    .input(z.object({ skill_id: z.string() }))
    .output(ListSkillVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SkillsSkillIdVersions: t.procedure
    .input(
      z.object({
        skill_id: z.string(),
        definition: SkillDefinitionSchema,
        notes: z
          .string()
          .nullable()
          .meta({ description: 'Notes for this version.' })
          .exactOptional(),
        aliases: z
          .array(z.string())
          .meta({ description: 'Aliases pointing to this version.' })
          .exactOptional(),
      }),
    )
    .output(CreateSkillVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SkillsSkillIdVersionsVersion: t.procedure
    .input(
      z.object({
        skill_id: z.string(),
        version: z.int32().meta({ examples: [1] }),
        fields: z.array(z.string()).exactOptional(),
      }),
    )
    .output(SkillSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2SkillsSkillIdVersionsVersion: t.procedure
    .input(
      z.object({
        skill_id: z.string(),
        version: z.int32().meta({ examples: [1] }),
        notes: z
          .string()
          .nullable()
          .meta({ description: 'Notes for this version.' })
          .exactOptional(),
        aliases: AliasListSchema.meta({
          description: 'Aliases pointing to this version.',
        }).exactOptional(),
      }),
    )
    .output(SkillSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AudioVoices: t.procedure
    .input(
      z.object({
        page_size: z
          .int()
          .min(1)
          .max(100)
          .default(10)
          .meta({ description: 'Maximum number of voices to return' })
          .exactOptional(),
        page_token: z
          .union([z.string(), z.null()])
          .meta({ description: 'Cursor returned as next_page_token by the previous page' })
          .exactOptional(),
        type: z
          .enum(['all', 'custom', 'preset'])
          .default('all')
          .meta({ description: 'Filter the voices between customs and presets' })
          .exactOptional(),
        gender: z
          .union([z.array(VoiceGenderSchema).max(3), z.null()])
          .meta({ description: 'Keep voices matching any of these genders' })
          .exactOptional(),
        language: z
          .union([z.array(z.string().max(12)).max(16), z.null()])
          .meta({ description: 'Keep voices supporting any of these languages' })
          .exactOptional(),
        query: z
          .union([z.string().max(100), z.null()])
          .meta({ description: 'Case-insensitive match on voice name' })
          .exactOptional(),
        kind: z
          .union([VoiceKindSchema, z.null()])
          .meta({ description: 'Keep voices cloned with this technology' })
          .exactOptional(),
      }),
    )
    .output(VoiceListPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
