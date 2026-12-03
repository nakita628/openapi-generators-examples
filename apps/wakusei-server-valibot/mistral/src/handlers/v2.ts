import { os } from '@orpc/server'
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

export const getV2Prompts = os
  .route({
    method: 'GET',
    path: '/v2/prompts',
    tags: ['beta.prompts'],
    summary: 'ListPrompts',
    description: 'ListPrompts',
    successDescription: 'Success',
  })
  .input(
    v.object({
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      pageToken: v.optional(v.string()),
      alias: v.optional(v.string()),
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      'sort.field': v.optional(
        v.pipe(ListSortFieldSchema, v.description('Defaults to created_at when omitted.')),
      ),
      'sort.direction': v.optional(
        v.pipe(
          ListSortDirectionSchema,
          v.description(
            'Defaults to descending for timestamp fields and ascending for text fields.',
          ),
        ),
      ),
      sort_by: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'REST-friendly alias for sort.field. Supported values: created_at, last_modified_at, name, title.',
          ),
        ),
      ),
      sort_direction: v.optional(
        v.pipe(
          v.string(),
          v.description('REST-friendly alias for sort.direction. Supported values: asc, desc.'),
        ),
      ),
    }),
  )
  .output(ListPromptsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2Prompts = os
  .route({
    method: 'POST',
    path: '/v2/prompts',
    tags: ['beta.prompts'],
    summary: 'CreatePrompt',
    description: 'CreatePrompt',
    successDescription: 'Success',
  })
  .input(CreatePromptRequestSchema)
  .output(PromptSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2PromptsPromptId = os
  .route({
    method: 'GET',
    path: '/v2/prompts/{prompt_id}',
    tags: ['beta.prompts'],
    summary: 'GetPrompt',
    description: 'GetPrompt',
    successDescription: 'Success',
  })
  .input(
    v.object({
      prompt_id: v.string(),
      version: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      alias: v.optional(v.string()),
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(PromptSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2PromptsPromptId = os
  .route({
    method: 'DELETE',
    path: '/v2/prompts/{prompt_id}',
    tags: ['beta.prompts'],
    summary: 'DeletePrompt',
    description: 'DeletePrompt',
    successDescription: 'Success',
  })
  .input(v.object({ prompt_id: v.string() }))
  .output(DeletePromptResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2PromptsPromptId = os
  .route({
    method: 'PATCH',
    path: '/v2/prompts/{prompt_id}',
    tags: ['beta.prompts'],
    summary: 'UpdatePrompt',
    description: 'UpdatePrompt',
    successDescription: 'Success',
  })
  .input(
    v.object({
      prompt_id: v.string(),
      title: v.optional(v.pipe(v.nullable(v.string()), v.description('Display title.'))),
      description: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Display description.')),
      ),
      sharingScope: v.optional(RegistrySharingScopeSchema),
      workspaceRelation: v.optional(ShareRelationSchema),
    }),
  )
  .output(PromptSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2PromptsPromptIdVersions = os
  .route({
    method: 'GET',
    path: '/v2/prompts/{prompt_id}/versions',
    tags: ['beta.prompts'],
    summary: 'ListPromptVersions',
    description: 'ListPromptVersions',
    successDescription: 'Success',
  })
  .input(v.object({ prompt_id: v.string() }))
  .output(ListPromptVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2PromptsPromptIdVersions = os
  .route({
    method: 'POST',
    path: '/v2/prompts/{prompt_id}/versions',
    tags: ['beta.prompts'],
    summary: 'CreatePromptVersion',
    description: 'CreatePromptVersion',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2PromptsPromptIdVersionsVersion = os
  .route({
    method: 'GET',
    path: '/v2/prompts/{prompt_id}/versions/{version}',
    tags: ['beta.prompts'],
    summary: 'GetPromptVersion',
    description: 'GetPromptVersion',
    successDescription: 'Success',
  })
  .input(
    v.object({
      prompt_id: v.string(),
      version: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [1] }),
      ),
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(PromptSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2PromptsPromptIdVersionsVersion = os
  .route({
    method: 'PATCH',
    path: '/v2/prompts/{prompt_id}/versions/{version}',
    tags: ['beta.prompts'],
    summary: 'UpdatePromptVersionMetadata',
    description: 'UpdatePromptVersionMetadata',
    successDescription: 'Success',
  })
  .input(
    v.object({
      prompt_id: v.string(),
      version: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [1] }),
      ),
      notes: v.optional(v.pipe(v.nullable(v.string()), v.description('Notes for this version.'))),
      aliases: v.optional(AliasListSchema),
    }),
  )
  .output(PromptSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Skills = os
  .route({
    method: 'GET',
    path: '/v2/skills',
    tags: ['beta.skills'],
    summary: 'ListSkills',
    description: 'ListSkills',
    successDescription: 'Success',
  })
  .input(
    v.object({
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      pageToken: v.optional(v.string()),
      alias: v.optional(v.string()),
      fields: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.description(
            'Projection over each listed Skill. definition.description is the only definition path a list accepts; body and assets are read one skill at a time with GetSkill.',
          ),
        ),
      ),
      'sort.field': v.optional(
        v.pipe(ListSortFieldSchema, v.description('Defaults to created_at when omitted.')),
      ),
      'sort.direction': v.optional(
        v.pipe(
          ListSortDirectionSchema,
          v.description(
            'Defaults to descending for timestamp fields and ascending for text fields.',
          ),
        ),
      ),
      sort_by: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'REST-friendly alias for sort.field. Supported values: created_at, last_modified_at, name, title.',
          ),
        ),
      ),
      sort_direction: v.optional(
        v.pipe(
          v.string(),
          v.description('REST-friendly alias for sort.direction. Supported values: asc, desc.'),
        ),
      ),
    }),
  )
  .output(ListSkillsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2Skills = os
  .route({
    method: 'POST',
    path: '/v2/skills',
    tags: ['beta.skills'],
    summary: 'CreateSkill',
    description: 'CreateSkill',
    successDescription: 'Success',
  })
  .input(CreateSkillRequestSchema)
  .output(SkillSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2SkillsSkillId = os
  .route({
    method: 'GET',
    path: '/v2/skills/{skill_id}',
    tags: ['beta.skills'],
    summary: 'GetSkill',
    description: 'GetSkill',
    successDescription: 'Success',
  })
  .input(
    v.object({
      skill_id: v.string(),
      version: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      alias: v.optional(v.string()),
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(SkillSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2SkillsSkillId = os
  .route({
    method: 'DELETE',
    path: '/v2/skills/{skill_id}',
    tags: ['beta.skills'],
    summary: 'DeleteSkill',
    description: 'DeleteSkill',
    successDescription: 'Success',
  })
  .input(v.object({ skill_id: v.string() }))
  .output(DeleteSkillResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2SkillsSkillId = os
  .route({
    method: 'PATCH',
    path: '/v2/skills/{skill_id}',
    tags: ['beta.skills'],
    summary: 'UpdateSkill',
    description: 'UpdateSkill',
    successDescription: 'Success',
  })
  .input(
    v.object({
      skill_id: v.string(),
      sharingScope: v.optional(RegistrySharingScopeSchema),
      workspaceRelation: v.optional(ShareRelationSchema),
    }),
  )
  .output(SkillSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2SkillsSkillIdVersions = os
  .route({
    method: 'GET',
    path: '/v2/skills/{skill_id}/versions',
    tags: ['beta.skills'],
    summary: 'ListSkillVersions',
    description: 'ListSkillVersions',
    successDescription: 'Success',
  })
  .input(v.object({ skill_id: v.string() }))
  .output(ListSkillVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2SkillsSkillIdVersions = os
  .route({
    method: 'POST',
    path: '/v2/skills/{skill_id}/versions',
    tags: ['beta.skills'],
    summary: 'CreateSkillVersion',
    description: 'CreateSkillVersion',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2SkillsSkillIdVersionsVersion = os
  .route({
    method: 'GET',
    path: '/v2/skills/{skill_id}/versions/{version}',
    tags: ['beta.skills'],
    summary: 'GetSkillVersion',
    description: 'GetSkillVersion',
    successDescription: 'Success',
  })
  .input(
    v.object({
      skill_id: v.string(),
      version: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [1] }),
      ),
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(SkillSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2SkillsSkillIdVersionsVersion = os
  .route({
    method: 'PATCH',
    path: '/v2/skills/{skill_id}/versions/{version}',
    tags: ['beta.skills'],
    summary: 'UpdateSkillVersionMetadata',
    description: 'UpdateSkillVersionMetadata',
    successDescription: 'Success',
  })
  .input(
    v.object({
      skill_id: v.string(),
      version: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [1] }),
      ),
      notes: v.optional(v.pipe(v.nullable(v.string()), v.description('Notes for this version.'))),
      aliases: v.optional(AliasListSchema),
    }),
  )
  .output(SkillSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2AudioVoices = os
  .route({
    method: 'GET',
    path: '/v2/audio/voices',
    tags: ['audio.voices'],
    summary: 'List voices, cursor-paginated',
    description: 'List voices, cursor-paginated',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.description('Maximum number of voices to return'),
          v.metadata({ default: 10 }),
        ),
      ),
      page_token: v.optional(
        v.pipe(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
          v.description('Cursor returned as next_page_token by the previous page'),
        ),
      ),
      type: v.optional(
        v.pipe(
          v.optional(v.picklist(['all', 'custom', 'preset']), 'all'),
          v.description('Filter the voices between customs and presets'),
        ),
      ),
      gender: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(VoiceGenderSchema),
                  v.maxLength(3),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
          v.description('Keep voices matching any of these genders'),
        ),
      ),
      language: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.maxCodePoints(12))),
                  v.maxLength(16),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
          v.description('Keep voices supporting any of these languages'),
        ),
      ),
      query: v.optional(
        v.pipe(
          v.union([
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
          v.description('Case-insensitive match on voice name'),
        ),
      ),
      kind: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                VoiceKindSchema,
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
          v.description('Keep voices cloned with this technology'),
        ),
      ),
    }),
  )
  .output(VoiceListPageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
