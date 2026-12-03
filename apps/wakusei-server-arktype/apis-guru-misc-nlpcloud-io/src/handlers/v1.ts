import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DependenciesOutSchema,
  EntitiesOutSchema,
  SentenceDependenciesOutSchema,
  UserRequestInSchema,
  VersionOutSchema,
} from '../components'

export const getV1EnCoreWebSm = os
  .route({
    method: 'GET',
    path: '/v1/en_core_web_sm/',
    summary: 'Read Root',
    successDescription: 'Successful Response',
  })
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1EnCoreWebSmDependencies = os
  .route({
    method: 'POST',
    path: '/v1/en_core_web_sm/dependencies',
    summary: 'Read Dependencies',
    successDescription: 'Successful Response',
  })
  .input(UserRequestInSchema)
  .output(DependenciesOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1EnCoreWebSmEntities = os
  .route({
    method: 'POST',
    path: '/v1/en_core_web_sm/entities',
    summary: 'Read Entities',
    successDescription: 'Successful Response',
  })
  .input(UserRequestInSchema)
  .output(EntitiesOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1EnCoreWebSmSentenceDependencies = os
  .route({
    method: 'POST',
    path: '/v1/en_core_web_sm/sentence-dependencies',
    summary: 'Read Sentence Dependencies',
    successDescription: 'Successful Response',
  })
  .input(UserRequestInSchema)
  .output(SentenceDependenciesOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1EnCoreWebSmVersion = os
  .route({
    method: 'GET',
    path: '/v1/en_core_web_sm/version',
    summary: 'Read Version',
    successDescription: 'Successful Response',
  })
  .output(VersionOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
