import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageToken?': type('string'),
      'alias?': type('string'),
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort.field?': ListSortFieldSchema.describe('Defaults to created_at when omitted.'),
      'sort.direction?': ListSortDirectionSchema.describe(
        'Defaults to descending for timestamp fields and ascending for text fields.',
      ),
      'sort_by?': type('string').describe(
        'REST-friendly alias for sort.field. Supported values: created_at, last_modified_at, name, title.',
      ),
      'sort_direction?': type('string').describe(
        'REST-friendly alias for sort.direction. Supported values: asc, desc.',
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
    type({
      prompt_id: type('string'),
      'version?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'alias?': type('string'),
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
  .input(type({ prompt_id: type('string') }))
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
    type({
      prompt_id: type('string'),
      'title?': type('string | null').describe('Display title.'),
      'description?': type('string | null').describe('Display description.'),
      'sharingScope?': RegistrySharingScopeSchema,
      'workspaceRelation?': ShareRelationSchema,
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
  .input(type({ prompt_id: type('string') }))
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
    type({
      prompt_id: type('string'),
      definition: PromptDefinitionSchema,
      'notes?': type('string | null').describe('Notes for this version.'),
      'aliases?': type('string[]').describe('Aliases pointing to this version.'),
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
    type({
      prompt_id: type('string'),
      version: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
    type({
      prompt_id: type('string'),
      version: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'notes?': type('string | null').describe('Notes for this version.'),
      'aliases?': AliasListSchema,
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
    type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageToken?': type('string'),
      'alias?': type('string'),
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Projection over each listed Skill. definition.description is the only definition path a list accepts; body and assets are read one skill at a time with GetSkill.',
        ),
      'sort.field?': ListSortFieldSchema.describe('Defaults to created_at when omitted.'),
      'sort.direction?': ListSortDirectionSchema.describe(
        'Defaults to descending for timestamp fields and ascending for text fields.',
      ),
      'sort_by?': type('string').describe(
        'REST-friendly alias for sort.field. Supported values: created_at, last_modified_at, name, title.',
      ),
      'sort_direction?': type('string').describe(
        'REST-friendly alias for sort.direction. Supported values: asc, desc.',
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
    type({
      skill_id: type('string'),
      'version?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'alias?': type('string'),
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
  .input(type({ skill_id: type('string') }))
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
    type({
      skill_id: type('string'),
      'sharingScope?': RegistrySharingScopeSchema,
      'workspaceRelation?': ShareRelationSchema,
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
  .input(type({ skill_id: type('string') }))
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
    type({
      skill_id: type('string'),
      definition: SkillDefinitionSchema,
      'notes?': type('string | null').describe('Notes for this version.'),
      'aliases?': type('string[]').describe('Aliases pointing to this version.'),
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
    type({
      skill_id: type('string'),
      version: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
    type({
      skill_id: type('string'),
      version: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'notes?': type('string | null').describe('Notes for this version.'),
      'aliases?': AliasListSchema,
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
    type({
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Maximum number of voices to return'),
      'page_token?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Cursor returned as next_page_token by the previous page'),
      'type?': type("'all' | 'custom' | 'preset'").describe(
        'Filter the voices between customs and presets',
      ),
      'gender?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type(VoiceGenderSchema).array()).and(type('unknown[] <= 3')),
                ),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe('Keep voices matching any of these genders'),
        ).or('null'),
      ),
      'language?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type(
                      type('string').narrow(
                        (data, ctx) =>
                          [...data].length <= 12 || ctx.mustBe('at most 12 characters'),
                      ),
                    ).array(),
                  ).and(type('unknown[] <= 16')),
                ),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe('Keep voices supporting any of these languages'),
        ).or('null'),
      ),
      'query?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Case-insensitive match on voice name'),
      'kind?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                VoiceKindSchema,
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe('Keep voices cloned with this technology'),
        ).or('null'),
      ),
    }),
  )
  .output(VoiceListPageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
