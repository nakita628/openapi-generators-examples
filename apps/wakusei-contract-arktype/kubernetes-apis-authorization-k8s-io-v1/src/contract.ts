import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  IoK8sApiAuthorizationV1LocalSubjectAccessReviewSchema,
  IoK8sApiAuthorizationV1SelfSubjectAccessReviewSchema,
  IoK8sApiAuthorizationV1SelfSubjectRulesReviewSchema,
  IoK8sApiAuthorizationV1SubjectAccessReviewSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
} from './components'

export const contract = {
  getApisAuthorizationK8sIoV1: oc
    .route({
      method: 'GET',
      path: '/apis/authorization.k8s.io/v1/',
      tags: ['authorization_v1'],
      description: 'get available resources',
    })
    .output(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema),
  postApisAuthorizationK8sIoV1NamespacesNamespaceLocalsubjectaccessreviews: oc
    .route({
      method: 'POST',
      path: '/apis/authorization.k8s.io/v1/namespaces/{namespace}/localsubjectaccessreviews',
      tags: ['authorization_v1'],
      description: 'create a LocalSubjectAccessReview',
    })
    .input(
      type({
        namespace: type('string'),
        'dryRun?': type('string'),
        'fieldManager?': type('string'),
        'fieldValidation?': type('string'),
        'pretty?': type('string'),
      }),
    )
    .output(IoK8sApiAuthorizationV1LocalSubjectAccessReviewSchema),
  postApisAuthorizationK8sIoV1Selfsubjectaccessreviews: oc
    .route({
      method: 'POST',
      path: '/apis/authorization.k8s.io/v1/selfsubjectaccessreviews',
      tags: ['authorization_v1'],
      description: 'create a SelfSubjectAccessReview',
    })
    .input(
      type({
        'dryRun?': type('string'),
        'fieldManager?': type('string'),
        'fieldValidation?': type('string'),
        'pretty?': type('string'),
      }),
    )
    .output(IoK8sApiAuthorizationV1SelfSubjectAccessReviewSchema),
  postApisAuthorizationK8sIoV1Selfsubjectrulesreviews: oc
    .route({
      method: 'POST',
      path: '/apis/authorization.k8s.io/v1/selfsubjectrulesreviews',
      tags: ['authorization_v1'],
      description: 'create a SelfSubjectRulesReview',
    })
    .input(
      type({
        'dryRun?': type('string'),
        'fieldManager?': type('string'),
        'fieldValidation?': type('string'),
        'pretty?': type('string'),
      }),
    )
    .output(IoK8sApiAuthorizationV1SelfSubjectRulesReviewSchema),
  postApisAuthorizationK8sIoV1Subjectaccessreviews: oc
    .route({
      method: 'POST',
      path: '/apis/authorization.k8s.io/v1/subjectaccessreviews',
      tags: ['authorization_v1'],
      description: 'create a SubjectAccessReview',
    })
    .input(
      type({
        'dryRun?': type('string'),
        'fieldManager?': type('string'),
        'fieldValidation?': type('string'),
        'pretty?': type('string'),
      }),
    )
    .output(IoK8sApiAuthorizationV1SubjectAccessReviewSchema),
}
