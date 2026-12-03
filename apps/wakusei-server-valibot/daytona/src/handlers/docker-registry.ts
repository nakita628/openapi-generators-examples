import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.array(DockerRegistrySchema))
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
  .input(v.object({ regionId: v.optional(v.string()) }))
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      name: v.pipe(v.string(), v.description('Registry name')),
      url: v.pipe(v.string(), v.description('Registry URL')),
      username: v.pipe(v.string(), v.description('Registry username')),
      password: v.optional(v.pipe(v.string(), v.description('Registry password'))),
      project: v.optional(v.pipe(v.string(), v.description('Registry project'))),
    }),
  )
  .output(DockerRegistrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
