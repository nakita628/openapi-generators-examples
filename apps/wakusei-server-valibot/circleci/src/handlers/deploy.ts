import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ComponentSchema,
  EnvironmentSchema,
  PaginatedComponentListSchema,
  PaginatedComponentVersionListSchema,
  PaginatedEnvironmentListSchema,
} from '../components'

export const getDeployEnvironments = os
  .route({
    method: 'GET',
    path: '/deploy/environments',
    tags: ['Deploy'],
    summary: 'List Environments',
    description:
      '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nAllows listing environments for a given organization ID.',
    successDescription: 'Paginated environments list',
  })
  .input(
    v.object({
      'org-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      'page-size': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'page-token': v.optional(v.string()),
    }),
  )
  .output(PaginatedEnvironmentListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeployEnvironmentsEnvironmentId = os
  .route({
    method: 'GET',
    path: '/deploy/environments/{environment_id}',
    tags: ['Deploy'],
    summary: 'Get Environment',
    description:
      '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nAllows getting an environment for a given environment ID.',
    successDescription: 'Environment',
  })
  .input(
    v.object({
      environment_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(EnvironmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeployComponents = os
  .route({
    method: 'GET',
    path: '/deploy/components',
    tags: ['Deploy'],
    summary: 'List Components',
    description:
      '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nAllows for listing of components for a given organization ID.',
    successDescription: 'Paginated components list',
  })
  .input(
    v.object({
      'org-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      'project-id': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      'page-size': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'page-token': v.optional(v.string()),
    }),
  )
  .output(PaginatedComponentListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeployComponentsComponentId = os
  .route({
    method: 'GET',
    path: '/deploy/components/{component_id}',
    tags: ['Deploy'],
    summary: 'Get Component',
    description:
      '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nGet the details of a component by ID.',
    successDescription: 'Successful response.',
  })
  .input(v.object({ component_id: v.string() }))
  .output(ComponentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeployComponentsComponentIdVersions = os
  .route({
    method: 'GET',
    path: '/deploy/components/{component_id}/versions',
    tags: ['Deploy'],
    summary: 'List Component Versions',
    description:
      '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nList the versions for a component.',
    successDescription: 'Paginated component versions list',
  })
  .input(
    v.object({
      component_id: v.string(),
      'environment-id': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    }),
  )
  .output(PaginatedComponentVersionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
