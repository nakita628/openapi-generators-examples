import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      username: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      'count?': type('number.integer').describe(''),
      'next?': type('string').describe(''),
      'page?': type('number.integer').describe(''),
      'previous?': type('string').describe(''),
      'results?': type(ProjectSchema).array().describe(''),
      'size?': type('number.integer').describe(''),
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
  .input(type({ username: type('string'), project_slug: type('string') }))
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
    type({
      username: type('string'),
      project_slug: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      'count?': type('number.integer').describe(''),
      'next?': type('string').describe(''),
      'page?': type('number.integer').describe(''),
      'previous?': type('string').describe(''),
      'results?': type(ProjectSavedFilterSchema).array().describe(''),
      'size?': type('number.integer').describe(''),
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
  .input(
    type({ username: type('string'), project_slug: type('string'), identifier: type('string') }),
  )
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
    type({
      username: type('string'),
      project_slug: type('string'),
      'area?': type("'current' | 'disappeared' | 'new'"),
      'last_analysis_slug?': type('string'),
      'nb_analyses?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 20',
        ),
    }),
  )
  .output(DefaultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
