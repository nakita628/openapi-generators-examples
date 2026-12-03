import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  IoK8sApiAuthenticationV1SelfSubjectReviewSchema,
  IoK8sApiAuthenticationV1TokenReviewSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
} from '../components'

export const getApisAuthenticationK8sIoV1 = os
  .route({
    method: 'GET',
    path: '/apis/authentication.k8s.io/v1/',
    tags: ['authentication_v1'],
    description: 'get available resources',
  })
  .output(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApisAuthenticationK8sIoV1Selfsubjectreviews = os
  .route({
    method: 'POST',
    path: '/apis/authentication.k8s.io/v1/selfsubjectreviews',
    tags: ['authentication_v1'],
    description: 'create a SelfSubjectReview',
  })
  .input(
    v.object({
      dryRun: v.optional(v.string()),
      fieldManager: v.optional(v.string()),
      fieldValidation: v.optional(v.string()),
      pretty: v.optional(v.string()),
    }),
  )
  .output(IoK8sApiAuthenticationV1SelfSubjectReviewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApisAuthenticationK8sIoV1Tokenreviews = os
  .route({
    method: 'POST',
    path: '/apis/authentication.k8s.io/v1/tokenreviews',
    tags: ['authentication_v1'],
    description: 'create a TokenReview',
  })
  .input(
    v.object({
      dryRun: v.optional(v.string()),
      fieldManager: v.optional(v.string()),
      fieldValidation: v.optional(v.string()),
      pretty: v.optional(v.string()),
    }),
  )
  .output(IoK8sApiAuthenticationV1TokenReviewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
