import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  DependenciesOutSchema,
  EntitiesOutSchema,
  SentenceDependenciesOutSchema,
  UserRequestInSchema,
  VersionOutSchema,
} from './components'

export const contract = {
  getV1EnCoreWebSm: oc
    .route({
      method: 'GET',
      path: '/v1/en_core_web_sm/',
      summary: 'Read Root',
      successDescription: 'Successful Response',
    })
    .output(type('unknown')),
  postV1EnCoreWebSmDependencies: oc
    .route({
      method: 'POST',
      path: '/v1/en_core_web_sm/dependencies',
      summary: 'Read Dependencies',
      successDescription: 'Successful Response',
    })
    .input(UserRequestInSchema)
    .output(DependenciesOutSchema),
  postV1EnCoreWebSmEntities: oc
    .route({
      method: 'POST',
      path: '/v1/en_core_web_sm/entities',
      summary: 'Read Entities',
      successDescription: 'Successful Response',
    })
    .input(UserRequestInSchema)
    .output(EntitiesOutSchema),
  postV1EnCoreWebSmSentenceDependencies: oc
    .route({
      method: 'POST',
      path: '/v1/en_core_web_sm/sentence-dependencies',
      summary: 'Read Sentence Dependencies',
      successDescription: 'Successful Response',
    })
    .input(UserRequestInSchema)
    .output(SentenceDependenciesOutSchema),
  getV1EnCoreWebSmVersion: oc
    .route({
      method: 'GET',
      path: '/v1/en_core_web_sm/version',
      summary: 'Read Version',
      successDescription: 'Successful Response',
    })
    .output(VersionOutSchema),
}
