import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      'org-id': z.uuid(),
      'page-size': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'page-token': z.string().exactOptional(),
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
  .input(z.object({ environment_id: z.uuid() }))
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
    z.object({
      'org-id': z.uuid(),
      'project-id': z.uuid().exactOptional(),
      'page-size': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      'page-token': z.string().exactOptional(),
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
  .input(z.object({ component_id: z.string() }))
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
  .input(z.object({ component_id: z.string(), 'environment-id': z.uuid().exactOptional() }))
  .output(PaginatedComponentVersionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
