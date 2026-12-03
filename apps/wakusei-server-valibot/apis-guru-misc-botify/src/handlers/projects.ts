import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DefaultSchema,
  ProjectSavedFilterSchema,
  ProjectSchema,
  URLRewritingRulesSerializerSchema,
} from '../components'

export const getProjectsUsername = os
  .route({
    method: 'GET',
    path: '/projects/{username}',
    tags: ['User'],
    summary: 'List all active projects for the user',
    description: 'List all active projects for the user',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      username: v.string(),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(''),
          v.metadata({ readOnly: true }),
        ),
        next: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
        page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(''),
          v.metadata({ readOnly: true }),
        ),
        previous: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
        results: v.pipe(v.array(ProjectSchema), v.description(''), v.metadata({ readOnly: true })),
        size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(''),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsUsernameProjectSlugFeaturesUrlRewritingRulesValidator = os
  .route({
    method: 'POST',
    path: '/projects/{username}/{project_slug}/features/url_rewriting/rules_validator',
    tags: ['Project'],
    summary: 'Match and replace parts of a URL based on rules passed in POST data',
    description: 'Match and replace parts of a URL based on rules passed in POST data.',
    successStatus: 201,
    successDescription: 'Successful operation',
  })
  .input(v.object({ username: v.string(), project_slug: v.string() }))
  .output(URLRewritingRulesSerializerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsUsernameProjectSlugFilters = os
  .route({
    method: 'GET',
    path: '/projects/{username}/{project_slug}/filters',
    tags: ['Project'],
    summary: "List all the project's saved filters (each filter's name, ID and filter value)",
    description: "List all the project's saved filters (each filter's name, ID and filter value)",
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      username: v.string(),
      project_slug: v.string(),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(''),
          v.metadata({ readOnly: true }),
        ),
        next: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
        page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(''),
          v.metadata({ readOnly: true }),
        ),
        previous: v.pipe(v.string(), v.description(''), v.metadata({ readOnly: true })),
        results: v.pipe(
          v.array(ProjectSavedFilterSchema),
          v.description(''),
          v.metadata({ readOnly: true }),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(''),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsUsernameProjectSlugFiltersIdentifier = os
  .route({
    method: 'GET',
    path: '/projects/{username}/{project_slug}/filters/{identifier}',
    tags: ['Project'],
    summary: "Retrieves a specific saved filter's name, ID and filter value",
    description: "Retrieves a specific saved filter's name, ID and filter value",
    successDescription: 'Successful operation',
  })
  .input(v.object({ username: v.string(), project_slug: v.string(), identifier: v.string() }))
  .output(ProjectSavedFilterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsUsernameProjectSlugUrlsAggs = os
  .route({
    method: 'POST',
    path: '/projects/{username}/{project_slug}/urls/aggs',
    tags: ['Project'],
    summary: 'Project Query aggregator',
    description:
      'Project Query aggregator. It accepts multiple queries that will be executed on all completed analyses in the project',
    successStatus: 201,
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      username: v.string(),
      project_slug: v.string(),
      area: v.optional(v.optional(v.picklist(['current', 'disappeared', 'new']), 'current')),
      last_analysis_slug: v.optional(v.string()),
      nb_analyses: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 20 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(20),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(DefaultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
