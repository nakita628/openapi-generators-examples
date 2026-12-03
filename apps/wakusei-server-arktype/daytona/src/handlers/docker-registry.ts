import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateDockerRegistrySchema,
  DockerRegistrySchema,
  RegistryPushAccessDtoSchema,
} from '../components'

export const getDockerRegistry = os
  .route({
    method: 'GET',
    path: '/docker-registry',
    tags: ['docker-registry'],
    summary: 'List registries',
    successDescription: 'List of all docker registries',
  })
  .output(type(DockerRegistrySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDockerRegistry = os
  .route({
    method: 'POST',
    path: '/docker-registry',
    tags: ['docker-registry'],
    summary: 'Create registry',
    successStatus: 201,
    successDescription: 'The docker registry has been successfully created.',
  })
  .input(CreateDockerRegistrySchema)
  .output(DockerRegistrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDockerRegistryRegistryPushAccess = os
  .route({
    method: 'GET',
    path: '/docker-registry/registry-push-access',
    tags: ['docker-registry'],
    summary: 'Get temporary registry access for pushing snapshots',
    successDescription: 'Temporary registry access has been generated',
  })
  .input(type({ 'regionId?': type('string') }))
  .output(RegistryPushAccessDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDockerRegistryId = os
  .route({
    method: 'GET',
    path: '/docker-registry/{id}',
    tags: ['docker-registry'],
    summary: 'Get registry',
    successDescription: 'The docker registry',
  })
  .input(type({ id: type('string') }))
  .output(DockerRegistrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDockerRegistryId = os
  .route({
    method: 'DELETE',
    path: '/docker-registry/{id}',
    tags: ['docker-registry'],
    summary: 'Delete registry',
    successStatus: 204,
    successDescription: 'The docker registry has been successfully deleted.',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDockerRegistryId = os
  .route({
    method: 'PATCH',
    path: '/docker-registry/{id}',
    tags: ['docker-registry'],
    summary: 'Update registry',
    successDescription: 'The docker registry has been successfully updated.',
  })
  .input(
    type({
      id: type('string'),
      name: type('string').describe('Registry name'),
      url: type('string').describe('Registry URL'),
      username: type('string').describe('Registry username'),
      'password?': type('string').describe('Registry password'),
      'project?': type('string').describe('Registry project'),
    }),
  )
  .output(DockerRegistrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
