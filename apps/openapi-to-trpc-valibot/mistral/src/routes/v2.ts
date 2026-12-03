import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageToken: v.string(),
          alias: v.string(),
          fields: v.array(v.string()),
          'sort.field': v.pipe(
            ListSortFieldSchema,
            v.description('Defaults to created_at when omitted.'),
          ),
          'sort.direction': v.pipe(
            ListSortDirectionSchema,
            v.description(
              'Defaults to descending for timestamp fields and ascending for text fields.',
            ),
          ),
          sort_by: v.pipe(
            v.string(),
            v.description(
              'REST-friendly alias for sort.field. Supported values: created_at, last_modified_at, name, title.',
            ),
          ),
          sort_direction: v.pipe(
            v.string(),
            v.description('REST-friendly alias for sort.direction. Supported values: asc, desc.'),
          ),
        }),
      ),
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
      v.object({
        prompt_id: v.string(),
        version: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        alias: v.optional(v.string()),
        fields: v.optional(v.array(v.string())),
      }),
    )
    .output(PromptSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2PromptsPromptId: t.procedure
    .input(v.object({ prompt_id: v.string() }))
    .output(DeletePromptResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2PromptsPromptId: t.procedure
    .input(
      v.object({
        prompt_id: v.string(),
        title: v.optional(v.pipe(v.nullable(v.string()), v.description('Display title.'))),
        description: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Display description.')),
        ),
        sharingScope: v.optional(
          v.pipe(v.nullable(RegistrySharingScopeSchema), v.description('Registry sharing scope.')),
        ),
        workspaceRelation: v.optional(
          v.pipe(
            v.nullable(ShareRelationSchema),
            v.description(
              "Access every workspace member gets when sharing_scope is `workspace`. Defaults to `writer`, which is what a workspace publish granted before this field existed, so omitting it preserves today's behaviour exactly. Rejected unless sharing_scope is `workspace`.",
            ),
          ),
        ),
      }),
    )
    .output(PromptSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PromptsPromptIdVersions: t.procedure
    .input(v.object({ prompt_id: v.string() }))
    .output(ListPromptVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PromptsPromptIdVersions: t.procedure
    .input(
      v.object({
        prompt_id: v.string(),
        definition: PromptDefinitionSchema,
        notes: v.optional(v.pipe(v.nullable(v.string()), v.description('Notes for this version.'))),
        aliases: v.optional(
          v.pipe(v.array(v.string()), v.description('Aliases pointing to this version.')),
        ),
      }),
    )
    .output(CreatePromptVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PromptsPromptIdVersionsVersion: t.procedure
    .input(
      v.object({
        prompt_id: v.string(),
        version: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [1] }),
        ),
        fields: v.optional(v.array(v.string())),
      }),
    )
    .output(PromptSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2PromptsPromptIdVersionsVersion: t.procedure
    .input(
      v.object({
        prompt_id: v.string(),
        version: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [1] }),
        ),
        notes: v.optional(v.pipe(v.nullable(v.string()), v.description('Notes for this version.'))),
        aliases: v.optional(
          v.pipe(AliasListSchema, v.description('Aliases pointing to this version.')),
        ),
      }),
    )
    .output(PromptSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Skills: t.procedure
    .input(
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageToken: v.string(),
          alias: v.string(),
          fields: v.pipe(
            v.array(v.string()),
            v.description(
              'Projection over each listed Skill. definition.description is the only definition path a list accepts; body and assets are read one skill at a time with GetSkill.',
            ),
          ),
          'sort.field': v.pipe(
            ListSortFieldSchema,
            v.description('Defaults to created_at when omitted.'),
          ),
          'sort.direction': v.pipe(
            ListSortDirectionSchema,
            v.description(
              'Defaults to descending for timestamp fields and ascending for text fields.',
            ),
          ),
          sort_by: v.pipe(
            v.string(),
            v.description(
              'REST-friendly alias for sort.field. Supported values: created_at, last_modified_at, name, title.',
            ),
          ),
          sort_direction: v.pipe(
            v.string(),
            v.description('REST-friendly alias for sort.direction. Supported values: asc, desc.'),
          ),
        }),
      ),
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
      v.object({
        skill_id: v.string(),
        version: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [1] }),
          ),
        ),
        alias: v.optional(v.string()),
        fields: v.optional(v.array(v.string())),
      }),
    )
    .output(SkillSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2SkillsSkillId: t.procedure
    .input(v.object({ skill_id: v.string() }))
    .output(DeleteSkillResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2SkillsSkillId: t.procedure
    .input(
      v.object({
        skill_id: v.string(),
        sharingScope: v.optional(
          v.pipe(v.nullable(RegistrySharingScopeSchema), v.description('Registry sharing scope.')),
        ),
        workspaceRelation: v.optional(
          v.pipe(
            v.nullable(ShareRelationSchema),
            v.description(
              "Access every workspace member gets when sharing_scope is `workspace`. Defaults to `writer`, which is what a workspace publish granted before this field existed, so omitting it preserves today's behaviour exactly. Rejected unless sharing_scope is `workspace`.",
            ),
          ),
        ),
      }),
    )
    .output(SkillSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SkillsSkillIdVersions: t.procedure
    .input(v.object({ skill_id: v.string() }))
    .output(ListSkillVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SkillsSkillIdVersions: t.procedure
    .input(
      v.object({
        skill_id: v.string(),
        definition: SkillDefinitionSchema,
        notes: v.optional(v.pipe(v.nullable(v.string()), v.description('Notes for this version.'))),
        aliases: v.optional(
          v.pipe(v.array(v.string()), v.description('Aliases pointing to this version.')),
        ),
      }),
    )
    .output(CreateSkillVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SkillsSkillIdVersionsVersion: t.procedure
    .input(
      v.object({
        skill_id: v.string(),
        version: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [1] }),
        ),
        fields: v.optional(v.array(v.string())),
      }),
    )
    .output(SkillSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2SkillsSkillIdVersionsVersion: t.procedure
    .input(
      v.object({
        skill_id: v.string(),
        version: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [1] }),
        ),
        notes: v.optional(v.pipe(v.nullable(v.string()), v.description('Notes for this version.'))),
        aliases: v.optional(
          v.pipe(AliasListSchema, v.description('Aliases pointing to this version.')),
        ),
      }),
    )
    .output(SkillSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AudioVoices: t.procedure
    .input(
      v.object({
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
          v.description('Maximum number of voices to return'),
        ),
        page_token: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Cursor returned as next_page_token by the previous page'),
          ),
        ),
        type: v.pipe(
          v.optional(v.picklist(['all', 'custom', 'preset']), 'all'),
          v.description('Filter the voices between customs and presets'),
        ),
        gender: v.optional(
          v.pipe(
            v.union([v.pipe(v.array(VoiceGenderSchema), v.maxLength(3)), v.null()]),
            v.description('Keep voices matching any of these genders'),
          ),
        ),
        language: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.array(v.pipe(v.string(), v.maxCodePoints(12))), v.maxLength(16)),
              v.null(),
            ]),
            v.description('Keep voices supporting any of these languages'),
          ),
        ),
        query: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(100)), v.null()]),
            v.description('Case-insensitive match on voice name'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.union([VoiceKindSchema, v.null()]),
            v.description('Keep voices cloned with this technology'),
          ),
        ),
      }),
    )
    .output(VoiceListPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
