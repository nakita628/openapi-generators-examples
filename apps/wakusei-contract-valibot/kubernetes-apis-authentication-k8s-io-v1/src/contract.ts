import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        dryRun: v.optional(v.string()),
        fieldManager: v.optional(v.string()),
        fieldValidation: v.optional(v.string()),
        pretty: v.optional(v.string()),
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
      v.object({
        dryRun: v.optional(v.string()),
        fieldManager: v.optional(v.string()),
        fieldValidation: v.optional(v.string()),
        pretty: v.optional(v.string()),
      }),
    )
    .output(IoK8sApiAuthenticationV1TokenReviewSchema),
}
