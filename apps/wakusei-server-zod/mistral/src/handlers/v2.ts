import { os } from '@orpc/server'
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
    z.object({
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
      alias: z.string().exactOptional(),
      fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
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
    z.object({
      prompt_id: z.string(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      alias: z.string().exactOptional(),
      fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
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
  .input(z.object({ prompt_id: z.string() }))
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
    z.object({
      prompt_id: z.string(),
      title: z.string().nullable().meta({ description: 'Display title.' }).exactOptional(),
      description: z
        .string()
        .nullable()
        .meta({ description: 'Display description.' })
        .exactOptional(),
      sharingScope: RegistrySharingScopeSchema.exactOptional(),
      workspaceRelation: ShareRelationSchema.exactOptional(),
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
  .input(z.object({ prompt_id: z.string() }))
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
    z.object({
      prompt_id: z.string(),
      definition: PromptDefinitionSchema,
      notes: z.string().nullable().meta({ description: 'Notes for this version.' }).exactOptional(),
      aliases: z
        .array(z.string())
        .meta({ description: 'Aliases pointing to this version.' })
        .exactOptional(),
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
    z.object({
      prompt_id: z.string(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [1] }),
      fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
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
    z.object({
      prompt_id: z.string(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [1] }),
      notes: z.string().nullable().meta({ description: 'Notes for this version.' }).exactOptional(),
      aliases: AliasListSchema.exactOptional(),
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
    z.object({
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
      alias: z.string().exactOptional(),
      fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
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
    z.object({
      skill_id: z.string(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      alias: z.string().exactOptional(),
      fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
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
  .input(z.object({ skill_id: z.string() }))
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
    z.object({
      skill_id: z.string(),
      sharingScope: RegistrySharingScopeSchema.exactOptional(),
      workspaceRelation: ShareRelationSchema.exactOptional(),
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
  .input(z.object({ skill_id: z.string() }))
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
    z.object({
      skill_id: z.string(),
      definition: SkillDefinitionSchema,
      notes: z.string().nullable().meta({ description: 'Notes for this version.' }).exactOptional(),
      aliases: z
        .array(z.string())
        .meta({ description: 'Aliases pointing to this version.' })
        .exactOptional(),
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
    z.object({
      skill_id: z.string(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [1] }),
      fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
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
    z.object({
      skill_id: z.string(),
      version: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [1] }),
      notes: z.string().nullable().meta({ description: 'Notes for this version.' }).exactOptional(),
      aliases: AliasListSchema.exactOptional(),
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
    z.object({
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(10)
        .meta({ description: 'Maximum number of voices to return' })
        .exactOptional(),
      page_token: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .meta({ description: 'Cursor returned as next_page_token by the previous page' })
        .exactOptional(),
      type: z
        .enum(['all', 'custom', 'preset'])
        .default('all')
        .meta({ description: 'Filter the voices between customs and presets' })
        .exactOptional(),
      gender: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(VoiceGenderSchema).max(3),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .meta({ description: 'Keep voices matching any of these genders' })
            .nullable(),
        )
        .exactOptional(),
      language: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().max(12)).max(16),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .meta({ description: 'Keep voices supporting any of these languages' })
            .nullable(),
        )
        .exactOptional(),
      query: z
        .union([
          z.string().max(100),
          z.preprocess((val) => (val === 'null' ? null : val), z.null()),
        ])
        .meta({ description: 'Case-insensitive match on voice name' })
        .exactOptional(),
      kind: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              VoiceKindSchema,
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .meta({ description: 'Keep voices cloned with this technology' })
            .nullable(),
        )
        .exactOptional(),
    }),
  )
  .output(VoiceListPageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
