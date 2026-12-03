import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      templateID: type('string'),
      hash: type('string')
        .and(/^[0-9a-f]{64}$/)
        .describe('Hash of the files (lowercase hex SHA-256)'),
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
    type({
      'teamID?': type('string').describe(
        'Identifier of the team, as its UUID or its public project ID (prj_)',
      ),
    }),
  )
  .output(type(TemplateSchema).array())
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
    type({
      templateID: type('string'),
      'nextToken?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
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
  .input(type({ templateID: type('string') }))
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
    type({
      templateID: type('string'),
      'public?': type('boolean').describe(
        'Whether the template is public or only accessible by the team',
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
    type({
      templateID: type('string'),
      'nextToken?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'statuses?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(TemplateBuildStatusSchema)
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      'tags?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('unknown[] <= 100')),
        ),
      ),
    }),
  )
  .output(type(TemplateBuildWithTagsSchema).array())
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
    type({
      templateID: type('string'),
      buildID: type('string'),
      'logsOffset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 100',
        ),
      'level?': LogLevelSchema,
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
    type({
      templateID: type('string'),
      buildID: type('string'),
      'cursor?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 100',
        ),
      'direction?': LogsDirectionSchema,
      'level?': LogLevelSchema,
      'source?': LogsSourceSchema,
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
  .input(type({ templateID: type('string') }))
  .output(type(TemplateTagSchema).array())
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
    type({
      templateID: type('string'),
      'assignmentLimit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 25',
        ),
      'tagsLimit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'tagsCursor?': type('string'),
      'search?': type('string')
        .and(/^[a-z0-9._-]*$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'sort?': type("'latest_desc' | 'latest_asc' | 'name_asc' | 'name_desc'"),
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
  .input(type({ templateID: type('string') }))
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
  .input(
    type({
      templateID: type('string'),
      tag: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
  )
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
    type({
      templateID: type('string'),
      tag: type('string').describe('Tag name'),
      'cursor?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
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
  .input(type({ alias: type('string').describe('Template alias') }))
  .output(TemplateAliasResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
