import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageToken: Schema.optionalKey(Schema.String),
          alias: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
          'sort.field': Schema.optionalKey(
            ListSortFieldSchema.annotate({ description: 'Defaults to created_at when omitted.' }),
          ),
          'sort.direction': Schema.optionalKey(
            ListSortDirectionSchema.annotate({
              description:
                'Defaults to descending for timestamp fields and ascending for text fields.',
            }),
          ),
          sort_by: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'REST-friendly alias for sort.field. Supported values: created_at, last_modified_at, name, title.',
            }),
          ),
          sort_direction: Schema.optionalKey(
            Schema.String.annotate({
              description: 'REST-friendly alias for sort.direction. Supported values: asc, desc.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListPromptsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Prompts: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePromptRequestSchema))
    .output(Schema.toStandardSchemaV1(PromptSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PromptsPromptId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prompt_id: Schema.String,
          version: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [1] }),
          ),
          alias: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PromptSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2PromptsPromptId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ prompt_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeletePromptResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2PromptsPromptId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prompt_id: Schema.String,
          title: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Display title.' }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Display description.' }),
          ),
          sharingScope: Schema.optionalKey(
            Schema.NullOr(RegistrySharingScopeSchema).annotate({
              description: 'Registry sharing scope.',
            }),
          ),
          workspaceRelation: Schema.optionalKey(
            Schema.NullOr(ShareRelationSchema).annotate({
              description:
                "Access every workspace member gets when sharing_scope is `workspace`. Defaults to `writer`, which is what a workspace publish granted before this field existed, so omitting it preserves today's behaviour exactly. Rejected unless sharing_scope is `workspace`.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PromptSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PromptsPromptIdVersions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ prompt_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ListPromptVersionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PromptsPromptIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prompt_id: Schema.String,
          definition: PromptDefinitionSchema,
          notes: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Notes for this version.' }),
          ),
          aliases: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Aliases pointing to this version.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreatePromptVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PromptsPromptIdVersionsVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prompt_id: Schema.String,
          version: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [1] }),
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PromptSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2PromptsPromptIdVersionsVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prompt_id: Schema.String,
          version: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [1] }),
          notes: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Notes for this version.' }),
          ),
          aliases: Schema.optionalKey(
            AliasListSchema.annotate({ description: 'Aliases pointing to this version.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PromptSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Skills: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageToken: Schema.optionalKey(Schema.String),
          alias: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Projection over each listed Skill. definition.description is the only definition path a list accepts; body and assets are read one skill at a time with GetSkill.',
            }),
          ),
          'sort.field': Schema.optionalKey(
            ListSortFieldSchema.annotate({ description: 'Defaults to created_at when omitted.' }),
          ),
          'sort.direction': Schema.optionalKey(
            ListSortDirectionSchema.annotate({
              description:
                'Defaults to descending for timestamp fields and ascending for text fields.',
            }),
          ),
          sort_by: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'REST-friendly alias for sort.field. Supported values: created_at, last_modified_at, name, title.',
            }),
          ),
          sort_direction: Schema.optionalKey(
            Schema.String.annotate({
              description: 'REST-friendly alias for sort.direction. Supported values: asc, desc.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSkillsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Skills: t.procedure
    .input(Schema.toStandardSchemaV1(CreateSkillRequestSchema))
    .output(Schema.toStandardSchemaV1(SkillSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SkillsSkillId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skill_id: Schema.String,
          version: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [1] }),
          ),
          alias: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SkillSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2SkillsSkillId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ skill_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeleteSkillResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2SkillsSkillId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skill_id: Schema.String,
          sharingScope: Schema.optionalKey(
            Schema.NullOr(RegistrySharingScopeSchema).annotate({
              description: 'Registry sharing scope.',
            }),
          ),
          workspaceRelation: Schema.optionalKey(
            Schema.NullOr(ShareRelationSchema).annotate({
              description:
                "Access every workspace member gets when sharing_scope is `workspace`. Defaults to `writer`, which is what a workspace publish granted before this field existed, so omitting it preserves today's behaviour exactly. Rejected unless sharing_scope is `workspace`.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SkillSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SkillsSkillIdVersions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ skill_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ListSkillVersionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SkillsSkillIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skill_id: Schema.String,
          definition: SkillDefinitionSchema,
          notes: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Notes for this version.' }),
          ),
          aliases: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Aliases pointing to this version.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateSkillVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SkillsSkillIdVersionsVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skill_id: Schema.String,
          version: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [1] }),
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SkillSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2SkillsSkillIdVersionsVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skill_id: Schema.String,
          version: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [1] }),
          notes: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Notes for this version.' }),
          ),
          aliases: Schema.optionalKey(
            AliasListSchema.annotate({ description: 'Aliases pointing to this version.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SkillSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AudioVoices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ description: 'Maximum number of voices to return' }),
          page_token: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Cursor returned as next_page_token by the previous page',
            }),
          ),
          type: Schema.Literals(['all', 'custom', 'preset'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('all')))
            .annotate({ description: 'Filter the voices between customs and presets' }),
          gender: Schema.optionalKey(
            Schema.Union([
              Schema.Array(VoiceGenderSchema).check(Schema.isMaxLength(3)),
              Schema.Null,
            ]).annotate({ description: 'Keep voices matching any of these genders' }),
          ),
          language: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 12, {
                    expected: 'a string of at most 12 characters',
                  }),
                ),
              ).check(Schema.isMaxLength(16)),
              Schema.Null,
            ]).annotate({ description: 'Keep voices supporting any of these languages' }),
          ),
          query: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({ description: 'Case-insensitive match on voice name' }),
          ),
          kind: Schema.optionalKey(
            Schema.Union([VoiceKindSchema, Schema.Null]).annotate({
              description: 'Keep voices cloned with this technology',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VoiceListPageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
