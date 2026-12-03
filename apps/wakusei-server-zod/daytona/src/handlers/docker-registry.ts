import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.array(DockerRegistrySchema))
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
  .input(z.object({ regionId: z.string().exactOptional() }))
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
  .input(z.object({ id: z.string() }))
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
  .input(z.object({ id: z.string() }))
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
    z.object({
      id: z.string(),
      name: z.string().meta({ description: 'Registry name' }),
      url: z.string().meta({ description: 'Registry URL' }),
      username: z.string().meta({ description: 'Registry username' }),
      password: z.string().meta({ description: 'Registry password' }).exactOptional(),
      project: z.string().meta({ description: 'Registry project' }).exactOptional(),
    }),
  )
  .output(DockerRegistrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
