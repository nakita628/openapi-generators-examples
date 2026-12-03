import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AssignTemplateTagsRequestSchema,
  AssignedTemplateTagsSchema,
  DeleteTemplateTagsRequestSchema,
  LogLevelSchema,
  LogsDirectionSchema,
  LogsSourceSchema,
  TemplateAliasResponseSchema,
  TemplateBuildFileUploadSchema,
  TemplateBuildInfoSchema,
  TemplateBuildLogsResponseSchema,
  TemplateBuildStatusSchema,
  TemplateBuildWithTagsSchema,
  TemplateSchema,
  TemplateTagAssignmentsResponseSchema,
  TemplateTagExistsResponseSchema,
  TemplateTagGroupsResponseSchema,
  TemplateTagSchema,
  TemplateTagsCountResponseSchema,
  TemplateWithBuildsSchema,
} from '../components'

export const getTemplatesTemplateIDFilesHash = os
  .route({
    method: 'GET',
    path: '/templates/{templateID}/files/{hash}',
    tags: ['templates'],
    summary: 'Template build file upload URL',
    description: 'Get an upload link for a tar file containing build layer files',
    successStatus: 201,
    successDescription: 'The upload link where to upload the tar file',
  })
  .input(
    v.object({
      templateID: v.string(),
      hash: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9a-f]{64}$/)),
        v.description('Hash of the files (lowercase hex SHA-256)'),
      ),
    }),
  )
  .output(TemplateBuildFileUploadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTemplates = os
  .route({
    method: 'GET',
    path: '/templates',
    tags: ['templates'],
    summary: 'List templates',
    description:
      'List all templates. Returns 400 when the team has more than 5000 templates; use /v2/templates to page through them.',
    deprecated: true,
    successDescription: 'Successfully returned all templates',
  })
  .input(
    v.object({
      teamID: v.optional(
        v.pipe(
          v.string(),
          v.description('Identifier of the team, as its UUID or its public project ID (prj_)'),
        ),
      ),
    }),
  )
  .output(v.array(TemplateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTemplatesTemplateID = os
  .route({
    method: 'GET',
    path: '/templates/{templateID}',
    tags: ['templates'],
    summary: 'List template builds',
    description: 'List all builds for a template',
    successDescription: 'Successfully returned the template with its builds',
  })
  .input(
    v.object({
      templateID: v.string(),
      nextToken: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
    }),
  )
  .output(TemplateWithBuildsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTemplatesTemplateID = os
  .route({
    method: 'DELETE',
    path: '/templates/{templateID}',
    tags: ['templates'],
    summary: 'Delete template',
    description: 'Delete a template',
    successStatus: 204,
    successDescription: 'The template was deleted successfully',
  })
  .input(v.object({ templateID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTemplatesTemplateID = os
  .route({
    method: 'PATCH',
    path: '/templates/{templateID}',
    tags: ['templates'],
    summary: 'Update template',
    description: 'Update template',
    deprecated: true,
    successDescription: 'The template was updated successfully',
  })
  .input(
    v.object({
      templateID: v.string(),
      public: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether the template is public or only accessible by the team'),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTemplatesTemplateIDBuilds = os
  .route({
    method: 'GET',
    path: '/templates/{templateID}/builds',
    tags: ['templates'],
    summary: "List a template's builds",
    description:
      'List the builds of a template, newest first. The template is given by its ID or name. A template named `aliases` is given by its ID or by its name with the team prefix.',
    successDescription: 'Successfully returned the template builds',
  })
  .input(
    v.object({
      templateID: v.string(),
      nextToken: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      statuses: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TemplateBuildStatusSchema),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.maxLength(100),
        ),
      ),
    }),
  )
  .output(v.array(TemplateBuildWithTagsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTemplatesTemplateIDBuildsBuildIDStatus = os
  .route({
    method: 'GET',
    path: '/templates/{templateID}/builds/{buildID}/status',
    tags: ['templates'],
    summary: 'Template build status',
    description: 'Get template build info',
    successDescription: 'Successfully returned the template',
  })
  .input(
    v.object({
      templateID: v.string(),
      buildID: v.string(),
      logsOffset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      level: v.optional(LogLevelSchema),
    }),
  )
  .output(TemplateBuildInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTemplatesTemplateIDBuildsBuildIDLogs = os
  .route({
    method: 'GET',
    path: '/templates/{templateID}/builds/{buildID}/logs',
    tags: ['templates'],
    summary: 'Template build logs',
    description: 'Get template build logs',
    successDescription: 'Successfully returned the template build logs',
  })
  .input(
    v.object({
      templateID: v.string(),
      buildID: v.string(),
      cursor: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      direction: v.optional(LogsDirectionSchema),
      level: v.optional(LogLevelSchema),
      source: v.optional(LogsSourceSchema),
    }),
  )
  .output(TemplateBuildLogsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplatesTags = os
  .route({
    method: 'POST',
    path: '/templates/tags',
    tags: ['tags'],
    summary: 'Assign template tags',
    description: 'Assign tag(s) to a template build.',
    successStatus: 201,
    successDescription: 'Tag assigned successfully',
  })
  .input(AssignTemplateTagsRequestSchema)
  .output(AssignedTemplateTagsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTemplatesTags = os
  .route({
    method: 'DELETE',
    path: '/templates/tags',
    tags: ['tags'],
    summary: 'Delete template tags',
    description: 'Delete multiple tags from templates',
    successStatus: 204,
    successDescription: 'Tags deleted successfully',
  })
  .input(DeleteTemplateTagsRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTemplatesTemplateIDTags = os
  .route({
    method: 'GET',
    path: '/templates/{templateID}/tags',
    tags: ['tags'],
    summary: 'List template tags',
    description: 'List all tags for a template',
    successDescription: 'Successfully returned the template tags',
  })
  .input(v.object({ templateID: v.string() }))
  .output(v.array(TemplateTagSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTemplatesTemplateIDTagsGroups = os
  .route({
    method: 'GET',
    path: '/templates/{templateID}/tags/groups',
    tags: ['tags'],
    summary: 'List template tag groups',
    description:
      "Lists the template's tags that have at least one ready build, each with its most recent ready assignments, paginated over tags with a keyset cursor. Returns 404 when the template does not exist or belongs to another team.\n",
    successDescription: 'Successfully returned template tag groups',
  })
  .input(
    v.object({
      templateID: v.string(),
      assignmentLimit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(25),
            ),
            '6',
          ),
          v.metadata({ default: 6 }),
        ),
      ),
      tagsLimit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      tagsCursor: v.optional(v.string()),
      search: v.optional(v.pipe(v.string(), v.regex(/^[a-z0-9._-]*$/), v.maxCodePoints(64))),
      sort: v.optional(
        v.optional(
          v.picklist(['latest_desc', 'latest_asc', 'name_asc', 'name_desc']),
          'latest_desc',
        ),
      ),
    }),
  )
  .output(TemplateTagGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTemplatesTemplateIDTagsCount = os
  .route({
    method: 'GET',
    path: '/templates/{templateID}/tags/count',
    tags: ['tags'],
    summary: 'Count template tags',
    description:
      'Returns the number of distinct tags of the template that have at least one ready build. Returns 404 when the template does not exist or belongs to another team.\n',
    successDescription: 'Successfully returned the tag count',
  })
  .input(v.object({ templateID: v.string() }))
  .output(TemplateTagsCountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTemplatesTemplateIDTagsExists = os
  .route({
    method: 'GET',
    path: '/templates/{templateID}/tags/exists',
    tags: ['tags'],
    summary: 'Check template tag',
    description:
      'Checks whether a tag of the template has at least one ready build. Returns 404 when the template does not exist or belongs to another team.\n',
    successDescription: 'Successfully checked the tag',
  })
  .input(v.object({ templateID: v.string(), tag: v.pipe(v.string(), v.minCodePoints(1)) }))
  .output(TemplateTagExistsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTemplatesTemplateIDTagsTagAssignments = os
  .route({
    method: 'GET',
    path: '/templates/{templateID}/tags/{tag}/assignments',
    tags: ['tags'],
    summary: 'List template tag assignments',
    description:
      'Lists the ready assignments of one tag of the template, newest first, with keyset cursor pagination. Returns 404 when the template does not exist or belongs to another team.\n',
    successDescription: 'Successfully returned the tag assignments',
  })
  .input(
    v.object({
      templateID: v.string(),
      tag: v.pipe(v.string(), v.description('Tag name')),
      cursor: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
    }),
  )
  .output(TemplateTagAssignmentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTemplatesAliasesAlias = os
  .route({
    method: 'GET',
    path: '/templates/aliases/{alias}',
    tags: ['templates'],
    summary: 'Check template alias',
    description: 'Check if template with given alias exists',
    successDescription: 'Successfully queried template by alias',
  })
  .input(v.object({ alias: v.pipe(v.string(), v.description('Template alias')) }))
  .output(TemplateAliasResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
