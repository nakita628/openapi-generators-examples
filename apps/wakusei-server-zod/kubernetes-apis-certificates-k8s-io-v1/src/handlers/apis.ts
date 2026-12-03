import { os } from '@orpc/server'
import * as z from 'zod'
import {
  IoK8sApiCertificatesV1CertificateSigningRequestListSchema,
  IoK8sApiCertificatesV1CertificateSigningRequestSchema,
  IoK8sApiCertificatesV1ClusterTrustBundleListSchema,
  IoK8sApiCertificatesV1ClusterTrustBundleSchema,
  IoK8sApiCertificatesV1PodCertificateRequestListSchema,
  IoK8sApiCertificatesV1PodCertificateRequestSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from '../components'

export const getApisCertificatesK8sIoV1 = os
  .route({
    method: 'GET',
    path: '/apis/certificates.k8s.io/v1/',
    tags: ['certificates_v1'],
    description: 'get available resources',
  })
  .output(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisCertificatesK8sIoV1Certificatesigningrequests = os
  .route({
    method: 'GET',
    path: '/apis/certificates.k8s.io/v1/certificatesigningrequests',
    tags: ['certificates_v1'],
    description: 'list or watch objects of kind CertificateSigningRequest',
  })
  .input(
    z.object({
      pretty: z.string().exactOptional(),
      allowWatchBookmarks: z.stringbool().exactOptional(),
      continue: z.string().exactOptional(),
      fieldSelector: z.string().exactOptional(),
      labelSelector: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      resourceVersion: z.string().exactOptional(),
      resourceVersionMatch: z.string().exactOptional(),
      sendInitialEvents: z.stringbool().exactOptional(),
      shardSelector: z.string().exactOptional(),
      timeoutSeconds: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      watch: z.stringbool().exactOptional(),
    }),
  )
  .output(IoK8sApiCertificatesV1CertificateSigningRequestListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApisCertificatesK8sIoV1Certificatesigningrequests = os
  .route({
    method: 'POST',
    path: '/apis/certificates.k8s.io/v1/certificatesigningrequests',
    tags: ['certificates_v1'],
    description: 'create a CertificateSigningRequest',
  })
  .input(
    z.object({
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
    }),
  )
  .output(IoK8sApiCertificatesV1CertificateSigningRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisCertificatesK8sIoV1Certificatesigningrequests = os
  .route({
    method: 'DELETE',
    path: '/apis/certificates.k8s.io/v1/certificatesigningrequests',
    tags: ['certificates_v1'],
    description: 'delete collection of CertificateSigningRequest',
  })
  .input(
    z.object({
      pretty: z.string().exactOptional(),
      continue: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldSelector: z.string().exactOptional(),
      gracePeriodSeconds: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
      labelSelector: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      orphanDependents: z.stringbool().exactOptional(),
      propagationPolicy: z.string().exactOptional(),
      resourceVersion: z.string().exactOptional(),
      resourceVersionMatch: z.string().exactOptional(),
      sendInitialEvents: z.stringbool().exactOptional(),
      shardSelector: z.string().exactOptional(),
      timeoutSeconds: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(IoK8sApimachineryPkgApisMetaV1StatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisCertificatesK8sIoV1CertificatesigningrequestsName = os
  .route({
    method: 'GET',
    path: '/apis/certificates.k8s.io/v1/certificatesigningrequests/{name}',
    tags: ['certificates_v1'],
    description: 'read the specified CertificateSigningRequest',
  })
  .input(z.object({ name: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiCertificatesV1CertificateSigningRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisCertificatesK8sIoV1CertificatesigningrequestsName = os
  .route({
    method: 'PUT',
    path: '/apis/certificates.k8s.io/v1/certificatesigningrequests/{name}',
    tags: ['certificates_v1'],
    description: 'replace the specified CertificateSigningRequest',
  })
  .input(
    z.object({
      name: z.string(),
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
    }),
  )
  .output(IoK8sApiCertificatesV1CertificateSigningRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisCertificatesK8sIoV1CertificatesigningrequestsName = os
  .route({
    method: 'DELETE',
    path: '/apis/certificates.k8s.io/v1/certificatesigningrequests/{name}',
    tags: ['certificates_v1'],
    description: 'delete a CertificateSigningRequest',
  })
  .input(
    z.object({
      name: z.string(),
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      gracePeriodSeconds: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
      orphanDependents: z.stringbool().exactOptional(),
      propagationPolicy: z.string().exactOptional(),
    }),
  )
  .output(IoK8sApimachineryPkgApisMetaV1StatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApisCertificatesK8sIoV1CertificatesigningrequestsName = os
  .route({
    method: 'PATCH',
    path: '/apis/certificates.k8s.io/v1/certificatesigningrequests/{name}',
    tags: ['certificates_v1'],
    description: 'partially update the specified CertificateSigningRequest',
  })
  .input(
    z.object({
      name: z.string(),
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
      force: z.stringbool().exactOptional(),
    }),
  )
  .output(IoK8sApiCertificatesV1CertificateSigningRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisCertificatesK8sIoV1CertificatesigningrequestsNameApproval = os
  .route({
    method: 'GET',
    path: '/apis/certificates.k8s.io/v1/certificatesigningrequests/{name}/approval',
    tags: ['certificates_v1'],
    description: 'read approval of the specified CertificateSigningRequest',
  })
  .input(z.object({ name: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiCertificatesV1CertificateSigningRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisCertificatesK8sIoV1CertificatesigningrequestsNameApproval = os
  .route({
    method: 'PUT',
    path: '/apis/certificates.k8s.io/v1/certificatesigningrequests/{name}/approval',
    tags: ['certificates_v1'],
    description: 'replace approval of the specified CertificateSigningRequest',
  })
  .input(
    z.object({
      name: z.string(),
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
    }),
  )
  .output(IoK8sApiCertificatesV1CertificateSigningRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApisCertificatesK8sIoV1CertificatesigningrequestsNameApproval = os
  .route({
    method: 'PATCH',
    path: '/apis/certificates.k8s.io/v1/certificatesigningrequests/{name}/approval',
    tags: ['certificates_v1'],
    description: 'partially update approval of the specified CertificateSigningRequest',
  })
  .input(
    z.object({
      name: z.string(),
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
      force: z.stringbool().exactOptional(),
    }),
  )
  .output(IoK8sApiCertificatesV1CertificateSigningRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisCertificatesK8sIoV1CertificatesigningrequestsNameStatus = os
  .route({
    method: 'GET',
    path: '/apis/certificates.k8s.io/v1/certificatesigningrequests/{name}/status',
    tags: ['certificates_v1'],
    description: 'read status of the specified CertificateSigningRequest',
  })
  .input(z.object({ name: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiCertificatesV1CertificateSigningRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisCertificatesK8sIoV1CertificatesigningrequestsNameStatus = os
  .route({
    method: 'PUT',
    path: '/apis/certificates.k8s.io/v1/certificatesigningrequests/{name}/status',
    tags: ['certificates_v1'],
    description: 'replace status of the specified CertificateSigningRequest',
  })
  .input(
    z.object({
      name: z.string(),
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
    }),
  )
  .output(IoK8sApiCertificatesV1CertificateSigningRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApisCertificatesK8sIoV1CertificatesigningrequestsNameStatus = os
  .route({
    method: 'PATCH',
    path: '/apis/certificates.k8s.io/v1/certificatesigningrequests/{name}/status',
    tags: ['certificates_v1'],
    description: 'partially update status of the specified CertificateSigningRequest',
  })
  .input(
    z.object({
      name: z.string(),
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
      force: z.stringbool().exactOptional(),
    }),
  )
  .output(IoK8sApiCertificatesV1CertificateSigningRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisCertificatesK8sIoV1Clustertrustbundles = os
  .route({
    method: 'GET',
    path: '/apis/certificates.k8s.io/v1/clustertrustbundles',
    tags: ['certificates_v1'],
    description: 'list or watch objects of kind ClusterTrustBundle',
  })
  .input(
    z.object({
      pretty: z.string().exactOptional(),
      allowWatchBookmarks: z.stringbool().exactOptional(),
      continue: z.string().exactOptional(),
      fieldSelector: z.string().exactOptional(),
      labelSelector: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      resourceVersion: z.string().exactOptional(),
      resourceVersionMatch: z.string().exactOptional(),
      sendInitialEvents: z.stringbool().exactOptional(),
      shardSelector: z.string().exactOptional(),
      timeoutSeconds: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      watch: z.stringbool().exactOptional(),
    }),
  )
  .output(IoK8sApiCertificatesV1ClusterTrustBundleListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApisCertificatesK8sIoV1Clustertrustbundles = os
  .route({
    method: 'POST',
    path: '/apis/certificates.k8s.io/v1/clustertrustbundles',
    tags: ['certificates_v1'],
    description: 'create a ClusterTrustBundle',
  })
  .input(
    z.object({
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
    }),
  )
  .output(IoK8sApiCertificatesV1ClusterTrustBundleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisCertificatesK8sIoV1Clustertrustbundles = os
  .route({
    method: 'DELETE',
    path: '/apis/certificates.k8s.io/v1/clustertrustbundles',
    tags: ['certificates_v1'],
    description: 'delete collection of ClusterTrustBundle',
  })
  .input(
    z.object({
      pretty: z.string().exactOptional(),
      continue: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldSelector: z.string().exactOptional(),
      gracePeriodSeconds: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
      labelSelector: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      orphanDependents: z.stringbool().exactOptional(),
      propagationPolicy: z.string().exactOptional(),
      resourceVersion: z.string().exactOptional(),
      resourceVersionMatch: z.string().exactOptional(),
      sendInitialEvents: z.stringbool().exactOptional(),
      shardSelector: z.string().exactOptional(),
      timeoutSeconds: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(IoK8sApimachineryPkgApisMetaV1StatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisCertificatesK8sIoV1ClustertrustbundlesName = os
  .route({
    method: 'GET',
    path: '/apis/certificates.k8s.io/v1/clustertrustbundles/{name}',
    tags: ['certificates_v1'],
    description: 'read the specified ClusterTrustBundle',
  })
  .input(z.object({ name: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiCertificatesV1ClusterTrustBundleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisCertificatesK8sIoV1ClustertrustbundlesName = os
  .route({
    method: 'PUT',
    path: '/apis/certificates.k8s.io/v1/clustertrustbundles/{name}',
    tags: ['certificates_v1'],
    description: 'replace the specified ClusterTrustBundle',
  })
  .input(
    z.object({
      name: z.string(),
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
    }),
  )
  .output(IoK8sApiCertificatesV1ClusterTrustBundleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisCertificatesK8sIoV1ClustertrustbundlesName = os
  .route({
    method: 'DELETE',
    path: '/apis/certificates.k8s.io/v1/clustertrustbundles/{name}',
    tags: ['certificates_v1'],
    description: 'delete a ClusterTrustBundle',
  })
  .input(
    z.object({
      name: z.string(),
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      gracePeriodSeconds: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
      orphanDependents: z.stringbool().exactOptional(),
      propagationPolicy: z.string().exactOptional(),
    }),
  )
  .output(IoK8sApimachineryPkgApisMetaV1StatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApisCertificatesK8sIoV1ClustertrustbundlesName = os
  .route({
    method: 'PATCH',
    path: '/apis/certificates.k8s.io/v1/clustertrustbundles/{name}',
    tags: ['certificates_v1'],
    description: 'partially update the specified ClusterTrustBundle',
  })
  .input(
    z.object({
      name: z.string(),
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
      force: z.stringbool().exactOptional(),
    }),
  )
  .output(IoK8sApiCertificatesV1ClusterTrustBundleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequests = os
  .route({
    method: 'GET',
    path: '/apis/certificates.k8s.io/v1/namespaces/{namespace}/podcertificaterequests',
    tags: ['certificates_v1'],
    description: 'list or watch objects of kind PodCertificateRequest',
  })
  .input(
    z.object({
      namespace: z.string(),
      pretty: z.string().exactOptional(),
      allowWatchBookmarks: z.stringbool().exactOptional(),
      continue: z.string().exactOptional(),
      fieldSelector: z.string().exactOptional(),
      labelSelector: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      resourceVersion: z.string().exactOptional(),
      resourceVersionMatch: z.string().exactOptional(),
      sendInitialEvents: z.stringbool().exactOptional(),
      shardSelector: z.string().exactOptional(),
      timeoutSeconds: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      watch: z.stringbool().exactOptional(),
    }),
  )
  .output(IoK8sApiCertificatesV1PodCertificateRequestListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequests = os
  .route({
    method: 'POST',
    path: '/apis/certificates.k8s.io/v1/namespaces/{namespace}/podcertificaterequests',
    tags: ['certificates_v1'],
    description: 'create a PodCertificateRequest',
  })
  .input(
    z.object({
      namespace: z.string(),
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
    }),
  )
  .output(IoK8sApiCertificatesV1PodCertificateRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequests = os
  .route({
    method: 'DELETE',
    path: '/apis/certificates.k8s.io/v1/namespaces/{namespace}/podcertificaterequests',
    tags: ['certificates_v1'],
    description: 'delete collection of PodCertificateRequest',
  })
  .input(
    z.object({
      namespace: z.string(),
      pretty: z.string().exactOptional(),
      continue: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldSelector: z.string().exactOptional(),
      gracePeriodSeconds: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
      labelSelector: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      orphanDependents: z.stringbool().exactOptional(),
      propagationPolicy: z.string().exactOptional(),
      resourceVersion: z.string().exactOptional(),
      resourceVersionMatch: z.string().exactOptional(),
      sendInitialEvents: z.stringbool().exactOptional(),
      shardSelector: z.string().exactOptional(),
      timeoutSeconds: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(IoK8sApimachineryPkgApisMetaV1StatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsName = os
  .route({
    method: 'GET',
    path: '/apis/certificates.k8s.io/v1/namespaces/{namespace}/podcertificaterequests/{name}',
    tags: ['certificates_v1'],
    description: 'read the specified PodCertificateRequest',
  })
  .input(z.object({ name: z.string(), namespace: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiCertificatesV1PodCertificateRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsName = os
  .route({
    method: 'PUT',
    path: '/apis/certificates.k8s.io/v1/namespaces/{namespace}/podcertificaterequests/{name}',
    tags: ['certificates_v1'],
    description: 'replace the specified PodCertificateRequest',
  })
  .input(
    z.object({
      name: z.string(),
      namespace: z.string(),
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
    }),
  )
  .output(IoK8sApiCertificatesV1PodCertificateRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsName = os
  .route({
    method: 'DELETE',
    path: '/apis/certificates.k8s.io/v1/namespaces/{namespace}/podcertificaterequests/{name}',
    tags: ['certificates_v1'],
    description: 'delete a PodCertificateRequest',
  })
  .input(
    z.object({
      name: z.string(),
      namespace: z.string(),
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      gracePeriodSeconds: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
      orphanDependents: z.stringbool().exactOptional(),
      propagationPolicy: z.string().exactOptional(),
    }),
  )
  .output(IoK8sApimachineryPkgApisMetaV1StatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsName = os
  .route({
    method: 'PATCH',
    path: '/apis/certificates.k8s.io/v1/namespaces/{namespace}/podcertificaterequests/{name}',
    tags: ['certificates_v1'],
    description: 'partially update the specified PodCertificateRequest',
  })
  .input(
    z.object({
      name: z.string(),
      namespace: z.string(),
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
      force: z.stringbool().exactOptional(),
    }),
  )
  .output(IoK8sApiCertificatesV1PodCertificateRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameStatus = os
  .route({
    method: 'GET',
    path: '/apis/certificates.k8s.io/v1/namespaces/{namespace}/podcertificaterequests/{name}/status',
    tags: ['certificates_v1'],
    description: 'read status of the specified PodCertificateRequest',
  })
  .input(z.object({ name: z.string(), namespace: z.string(), pretty: z.string().exactOptional() }))
  .output(IoK8sApiCertificatesV1PodCertificateRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameStatus = os
  .route({
    method: 'PUT',
    path: '/apis/certificates.k8s.io/v1/namespaces/{namespace}/podcertificaterequests/{name}/status',
    tags: ['certificates_v1'],
    description: 'replace status of the specified PodCertificateRequest',
  })
  .input(
    z.object({
      name: z.string(),
      namespace: z.string(),
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
    }),
  )
  .output(IoK8sApiCertificatesV1PodCertificateRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameStatus = os
  .route({
    method: 'PATCH',
    path: '/apis/certificates.k8s.io/v1/namespaces/{namespace}/podcertificaterequests/{name}/status',
    tags: ['certificates_v1'],
    description: 'partially update status of the specified PodCertificateRequest',
  })
  .input(
    z.object({
      name: z.string(),
      namespace: z.string(),
      pretty: z.string().exactOptional(),
      dryRun: z.string().exactOptional(),
      fieldManager: z.string().exactOptional(),
      fieldValidation: z.string().exactOptional(),
      force: z.stringbool().exactOptional(),
    }),
  )
  .output(IoK8sApiCertificatesV1PodCertificateRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisCertificatesK8sIoV1Podcertificaterequests = os
  .route({
    method: 'GET',
    path: '/apis/certificates.k8s.io/v1/podcertificaterequests',
    tags: ['certificates_v1'],
    description: 'list or watch objects of kind PodCertificateRequest',
  })
  .input(
    z.object({
      allowWatchBookmarks: z.stringbool().exactOptional(),
      continue: z.string().exactOptional(),
      fieldSelector: z.string().exactOptional(),
      labelSelector: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pretty: z.string().exactOptional(),
      resourceVersion: z.string().exactOptional(),
      resourceVersionMatch: z.string().exactOptional(),
      sendInitialEvents: z.stringbool().exactOptional(),
      shardSelector: z.string().exactOptional(),
      timeoutSeconds: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      watch: z.stringbool().exactOptional(),
    }),
  )
  .output(IoK8sApiCertificatesV1PodCertificateRequestListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisCertificatesK8sIoV1WatchCertificatesigningrequests = os
  .route({
    method: 'GET',
    path: '/apis/certificates.k8s.io/v1/watch/certificatesigningrequests',
    tags: ['certificates_v1'],
    description:
      "watch individual changes to a list of CertificateSigningRequest. deprecated: use the 'watch' parameter with a list operation instead.",
  })
  .input(
    z.object({
      allowWatchBookmarks: z.stringbool().exactOptional(),
      continue: z.string().exactOptional(),
      fieldSelector: z.string().exactOptional(),
      labelSelector: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pretty: z.string().exactOptional(),
      resourceVersion: z.string().exactOptional(),
      resourceVersionMatch: z.string().exactOptional(),
      sendInitialEvents: z.stringbool().exactOptional(),
      shardSelector: z.string().exactOptional(),
      timeoutSeconds: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      watch: z.stringbool().exactOptional(),
    }),
  )
  .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisCertificatesK8sIoV1WatchCertificatesigningrequestsName = os
  .route({
    method: 'GET',
    path: '/apis/certificates.k8s.io/v1/watch/certificatesigningrequests/{name}',
    tags: ['certificates_v1'],
    description:
      "watch changes to an object of kind CertificateSigningRequest. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
  })
  .input(
    z.object({
      name: z.string(),
      allowWatchBookmarks: z.stringbool().exactOptional(),
      continue: z.string().exactOptional(),
      fieldSelector: z.string().exactOptional(),
      labelSelector: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pretty: z.string().exactOptional(),
      resourceVersion: z.string().exactOptional(),
      resourceVersionMatch: z.string().exactOptional(),
      sendInitialEvents: z.stringbool().exactOptional(),
      shardSelector: z.string().exactOptional(),
      timeoutSeconds: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      watch: z.stringbool().exactOptional(),
    }),
  )
  .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisCertificatesK8sIoV1WatchClustertrustbundles = os
  .route({
    method: 'GET',
    path: '/apis/certificates.k8s.io/v1/watch/clustertrustbundles',
    tags: ['certificates_v1'],
    description:
      "watch individual changes to a list of ClusterTrustBundle. deprecated: use the 'watch' parameter with a list operation instead.",
  })
  .input(
    z.object({
      allowWatchBookmarks: z.stringbool().exactOptional(),
      continue: z.string().exactOptional(),
      fieldSelector: z.string().exactOptional(),
      labelSelector: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pretty: z.string().exactOptional(),
      resourceVersion: z.string().exactOptional(),
      resourceVersionMatch: z.string().exactOptional(),
      sendInitialEvents: z.stringbool().exactOptional(),
      shardSelector: z.string().exactOptional(),
      timeoutSeconds: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      watch: z.stringbool().exactOptional(),
    }),
  )
  .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisCertificatesK8sIoV1WatchClustertrustbundlesName = os
  .route({
    method: 'GET',
    path: '/apis/certificates.k8s.io/v1/watch/clustertrustbundles/{name}',
    tags: ['certificates_v1'],
    description:
      "watch changes to an object of kind ClusterTrustBundle. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
  })
  .input(
    z.object({
      name: z.string(),
      allowWatchBookmarks: z.stringbool().exactOptional(),
      continue: z.string().exactOptional(),
      fieldSelector: z.string().exactOptional(),
      labelSelector: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pretty: z.string().exactOptional(),
      resourceVersion: z.string().exactOptional(),
      resourceVersionMatch: z.string().exactOptional(),
      sendInitialEvents: z.stringbool().exactOptional(),
      shardSelector: z.string().exactOptional(),
      timeoutSeconds: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      watch: z.stringbool().exactOptional(),
    }),
  )
  .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisCertificatesK8sIoV1WatchNamespacesNamespacePodcertificaterequests = os
  .route({
    method: 'GET',
    path: '/apis/certificates.k8s.io/v1/watch/namespaces/{namespace}/podcertificaterequests',
    tags: ['certificates_v1'],
    description:
      "watch individual changes to a list of PodCertificateRequest. deprecated: use the 'watch' parameter with a list operation instead.",
  })
  .input(
    z.object({
      namespace: z.string(),
      allowWatchBookmarks: z.stringbool().exactOptional(),
      continue: z.string().exactOptional(),
      fieldSelector: z.string().exactOptional(),
      labelSelector: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pretty: z.string().exactOptional(),
      resourceVersion: z.string().exactOptional(),
      resourceVersionMatch: z.string().exactOptional(),
      sendInitialEvents: z.stringbool().exactOptional(),
      shardSelector: z.string().exactOptional(),
      timeoutSeconds: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      watch: z.stringbool().exactOptional(),
    }),
  )
  .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisCertificatesK8sIoV1WatchNamespacesNamespacePodcertificaterequestsName = os
  .route({
    method: 'GET',
    path: '/apis/certificates.k8s.io/v1/watch/namespaces/{namespace}/podcertificaterequests/{name}',
    tags: ['certificates_v1'],
    description:
      "watch changes to an object of kind PodCertificateRequest. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
  })
  .input(
    z.object({
      name: z.string(),
      namespace: z.string(),
      allowWatchBookmarks: z.stringbool().exactOptional(),
      continue: z.string().exactOptional(),
      fieldSelector: z.string().exactOptional(),
      labelSelector: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pretty: z.string().exactOptional(),
      resourceVersion: z.string().exactOptional(),
      resourceVersionMatch: z.string().exactOptional(),
      sendInitialEvents: z.stringbool().exactOptional(),
      shardSelector: z.string().exactOptional(),
      timeoutSeconds: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      watch: z.stringbool().exactOptional(),
    }),
  )
  .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisCertificatesK8sIoV1WatchPodcertificaterequests = os
  .route({
    method: 'GET',
    path: '/apis/certificates.k8s.io/v1/watch/podcertificaterequests',
    tags: ['certificates_v1'],
    description:
      "watch individual changes to a list of PodCertificateRequest. deprecated: use the 'watch' parameter with a list operation instead.",
  })
  .input(
    z.object({
      allowWatchBookmarks: z.stringbool().exactOptional(),
      continue: z.string().exactOptional(),
      fieldSelector: z.string().exactOptional(),
      labelSelector: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pretty: z.string().exactOptional(),
      resourceVersion: z.string().exactOptional(),
      resourceVersionMatch: z.string().exactOptional(),
      sendInitialEvents: z.stringbool().exactOptional(),
      shardSelector: z.string().exactOptional(),
      timeoutSeconds: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      watch: z.stringbool().exactOptional(),
    }),
  )
  .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
