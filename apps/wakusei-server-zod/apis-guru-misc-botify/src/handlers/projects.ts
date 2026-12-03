import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      username: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      count: z.int().meta({ description: '', readOnly: true }).exactOptional(),
      next: z.string().meta({ description: '', readOnly: true }).exactOptional(),
      page: z.int().meta({ description: '', readOnly: true }).exactOptional(),
      previous: z.string().meta({ description: '', readOnly: true }).exactOptional(),
      results: z.array(ProjectSchema).meta({ description: '', readOnly: true }).exactOptional(),
      size: z.int().meta({ description: '', readOnly: true }).exactOptional(),
    }),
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
  .input(z.object({ username: z.string(), project_slug: z.string() }))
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
    z.object({
      username: z.string(),
      project_slug: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      count: z.int().meta({ description: '', readOnly: true }).exactOptional(),
      next: z.string().meta({ description: '', readOnly: true }).exactOptional(),
      page: z.int().meta({ description: '', readOnly: true }).exactOptional(),
      previous: z.string().meta({ description: '', readOnly: true }).exactOptional(),
      results: z
        .array(ProjectSavedFilterSchema)
        .meta({ description: '', readOnly: true })
        .exactOptional(),
      size: z.int().meta({ description: '', readOnly: true }).exactOptional(),
    }),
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
  .input(z.object({ username: z.string(), project_slug: z.string(), identifier: z.string() }))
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
    z.object({
      username: z.string(),
      project_slug: z.string(),
      area: z.enum(['current', 'disappeared', 'new']).default('current').exactOptional(),
      last_analysis_slug: z.string().exactOptional(),
      nb_analyses: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(20),
        )
        .default(20)
        .exactOptional(),
    }),
  )
  .output(DefaultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
