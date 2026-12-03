import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'dryRun?': type('string'),
        'fieldManager?': type('string'),
        'fieldValidation?': type('string'),
        'pretty?': type('string'),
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
      type({
        'dryRun?': type('string'),
        'fieldManager?': type('string'),
        'fieldValidation?': type('string'),
        'pretty?': type('string'),
      }),
    )
    .output(IoK8sApiAuthenticationV1TokenReviewSchema),
}
