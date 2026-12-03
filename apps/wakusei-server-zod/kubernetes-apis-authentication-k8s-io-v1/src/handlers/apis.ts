import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
      pretty: z.string().exactOptional(),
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
    z.object({
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
      pretty: z.string().exactOptional(),
    }),
  )
  .output(IoK8sApiAuthenticationV1TokenReviewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
