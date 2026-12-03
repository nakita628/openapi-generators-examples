import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      templateID: z.string(),
      hash: z
        .string()
        .regex(/^[0-9a-f]{64}$/)
        .meta({ description: 'Hash of the files (lowercase hex SHA-256)' }),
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
    z.object({
      teamID: z
        .string()
        .meta({
          description: 'Identifier of the team, as its UUID or its public project ID (prj_)',
        })
        .exactOptional(),
    }),
  )
  .output(z.array(TemplateSchema))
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
    z.object({
      templateID: z.string(),
      nextToken: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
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
  .input(z.object({ templateID: z.string() }))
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
    z.object({
      templateID: z.string(),
      public: z
        .boolean()
        .meta({ description: 'Whether the template is public or only accessible by the team' })
        .exactOptional(),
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
    z.object({
      templateID: z.string(),
      nextToken: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
      statuses: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TemplateBuildStatusSchema).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      tags: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).max(100),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(TemplateBuildWithTagsSchema))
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
    z.object({
      templateID: z.string(),
      buildID: z.string(),
      logsOffset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        )
        .default(0)
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0).max(100),
        )
        .default(100)
        .exactOptional(),
      level: LogLevelSchema.exactOptional(),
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
    z.object({
      templateID: z.string(),
      buildID: z.string(),
      cursor: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0).max(100),
        )
        .default(100)
        .exactOptional(),
      direction: LogsDirectionSchema.exactOptional(),
      level: LogLevelSchema.exactOptional(),
      source: LogsSourceSchema.exactOptional(),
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
  .input(z.object({ templateID: z.string() }))
  .output(z.array(TemplateTagSchema))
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
    z.object({
      templateID: z.string(),
      assignmentLimit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(25),
        )
        .default(6)
        .exactOptional(),
      tagsLimit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(25)
        .exactOptional(),
      tagsCursor: z.string().exactOptional(),
      search: z
        .string()
        .regex(/^[a-z0-9._-]*$/)
        .max(64)
        .exactOptional(),
      sort: z
        .enum(['latest_desc', 'latest_asc', 'name_asc', 'name_desc'])
        .default('latest_desc')
        .exactOptional(),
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
  .input(z.object({ templateID: z.string() }))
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
  .input(z.object({ templateID: z.string(), tag: z.string().min(1) }))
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
    z.object({
      templateID: z.string(),
      tag: z.string().meta({ description: 'Tag name' }),
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(50)
        .exactOptional(),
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
  .input(z.object({ alias: z.string().meta({ description: 'Template alias' }) }))
  .output(TemplateAliasResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
