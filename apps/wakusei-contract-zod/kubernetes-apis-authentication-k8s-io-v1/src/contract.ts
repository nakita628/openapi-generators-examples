import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  IoK8sApiAuthenticationV1SelfSubjectReviewSchema,
  IoK8sApiAuthenticationV1TokenReviewSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
} from './components'

export const contract = {
  getApisAuthenticationK8sIoV1: oc
    .route({
      method: 'GET',
      path: '/apis/authentication.k8s.io/v1/',
      tags: ['authentication_v1'],
      description: 'get available resources',
    })
    .output(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema),
  postApisAuthenticationK8sIoV1Selfsubjectreviews: oc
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
    .output(IoK8sApiAuthenticationV1SelfSubjectReviewSchema),
  postApisAuthenticationK8sIoV1Tokenreviews: oc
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
    .output(IoK8sApiAuthenticationV1TokenReviewSchema),
}
