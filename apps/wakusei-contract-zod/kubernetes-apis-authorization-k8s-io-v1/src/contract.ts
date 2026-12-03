import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        namespace: z.string(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
        pretty: z.string().exactOptional(),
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
      z.object({
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
        pretty: z.string().exactOptional(),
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
      z.object({
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
        pretty: z.string().exactOptional(),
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
      z.object({
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
        pretty: z.string().exactOptional(),
      }),
    )
    .output(IoK8sApiAuthorizationV1SubjectAccessReviewSchema),
}
