import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'pretty?': type('string'),
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': type('string'),
      'fieldSelector?': type('string'),
      'labelSelector?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'resourceVersion?': type('string'),
      'resourceVersionMatch?': type('string'),
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': type('string'),
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    type({
      'pretty?': type('string'),
      'dryRun?': type('string'),
      'fieldManager?': type('string'),
      'fieldValidation?': type('string'),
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
    type({
      'pretty?': type('string'),
      'continue?': type('string'),
      'dryRun?': type('string'),
      'fieldSelector?': type('string'),
      'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'labelSelector?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'propagationPolicy?': type('string'),
      'resourceVersion?': type('string'),
      'resourceVersionMatch?': type('string'),
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': type('string'),
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  .input(type({ name: type('string'), 'pretty?': type('string') }))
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
    type({
      name: type('string'),
      'pretty?': type('string'),
      'dryRun?': type('string'),
      'fieldManager?': type('string'),
      'fieldValidation?': type('string'),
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
    type({
      name: type('string'),
      'pretty?': type('string'),
      'dryRun?': type('string'),
      'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'propagationPolicy?': type('string'),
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
    type({
      name: type('string'),
      'pretty?': type('string'),
      'dryRun?': type('string'),
      'fieldManager?': type('string'),
      'fieldValidation?': type('string'),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
  .input(type({ name: type('string'), 'pretty?': type('string') }))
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
    type({
      name: type('string'),
      'pretty?': type('string'),
      'dryRun?': type('string'),
      'fieldManager?': type('string'),
      'fieldValidation?': type('string'),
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
    type({
      name: type('string'),
      'pretty?': type('string'),
      'dryRun?': type('string'),
      'fieldManager?': type('string'),
      'fieldValidation?': type('string'),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
  .input(type({ name: type('string'), 'pretty?': type('string') }))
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
    type({
      name: type('string'),
      'pretty?': type('string'),
      'dryRun?': type('string'),
      'fieldManager?': type('string'),
      'fieldValidation?': type('string'),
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
    type({
      name: type('string'),
      'pretty?': type('string'),
      'dryRun?': type('string'),
      'fieldManager?': type('string'),
      'fieldValidation?': type('string'),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    type({
      'pretty?': type('string'),
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': type('string'),
      'fieldSelector?': type('string'),
      'labelSelector?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'resourceVersion?': type('string'),
      'resourceVersionMatch?': type('string'),
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': type('string'),
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    type({
      'pretty?': type('string'),
      'dryRun?': type('string'),
      'fieldManager?': type('string'),
      'fieldValidation?': type('string'),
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
    type({
      'pretty?': type('string'),
      'continue?': type('string'),
      'dryRun?': type('string'),
      'fieldSelector?': type('string'),
      'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'labelSelector?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'propagationPolicy?': type('string'),
      'resourceVersion?': type('string'),
      'resourceVersionMatch?': type('string'),
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': type('string'),
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  .input(type({ name: type('string'), 'pretty?': type('string') }))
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
    type({
      name: type('string'),
      'pretty?': type('string'),
      'dryRun?': type('string'),
      'fieldManager?': type('string'),
      'fieldValidation?': type('string'),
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
    type({
      name: type('string'),
      'pretty?': type('string'),
      'dryRun?': type('string'),
      'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'propagationPolicy?': type('string'),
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
    type({
      name: type('string'),
      'pretty?': type('string'),
      'dryRun?': type('string'),
      'fieldManager?': type('string'),
      'fieldValidation?': type('string'),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    type({
      namespace: type('string'),
      'pretty?': type('string'),
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': type('string'),
      'fieldSelector?': type('string'),
      'labelSelector?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'resourceVersion?': type('string'),
      'resourceVersionMatch?': type('string'),
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': type('string'),
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    type({
      namespace: type('string'),
      'pretty?': type('string'),
      'dryRun?': type('string'),
      'fieldManager?': type('string'),
      'fieldValidation?': type('string'),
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
    type({
      namespace: type('string'),
      'pretty?': type('string'),
      'continue?': type('string'),
      'dryRun?': type('string'),
      'fieldSelector?': type('string'),
      'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'labelSelector?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'propagationPolicy?': type('string'),
      'resourceVersion?': type('string'),
      'resourceVersionMatch?': type('string'),
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': type('string'),
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  .input(type({ name: type('string'), namespace: type('string'), 'pretty?': type('string') }))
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
    type({
      name: type('string'),
      namespace: type('string'),
      'pretty?': type('string'),
      'dryRun?': type('string'),
      'fieldManager?': type('string'),
      'fieldValidation?': type('string'),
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
    type({
      name: type('string'),
      namespace: type('string'),
      'pretty?': type('string'),
      'dryRun?': type('string'),
      'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'propagationPolicy?': type('string'),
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
    type({
      name: type('string'),
      namespace: type('string'),
      'pretty?': type('string'),
      'dryRun?': type('string'),
      'fieldManager?': type('string'),
      'fieldValidation?': type('string'),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
  .input(type({ name: type('string'), namespace: type('string'), 'pretty?': type('string') }))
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
    type({
      name: type('string'),
      namespace: type('string'),
      'pretty?': type('string'),
      'dryRun?': type('string'),
      'fieldManager?': type('string'),
      'fieldValidation?': type('string'),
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
    type({
      name: type('string'),
      namespace: type('string'),
      'pretty?': type('string'),
      'dryRun?': type('string'),
      'fieldManager?': type('string'),
      'fieldValidation?': type('string'),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': type('string'),
      'fieldSelector?': type('string'),
      'labelSelector?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': type('string'),
      'resourceVersion?': type('string'),
      'resourceVersionMatch?': type('string'),
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': type('string'),
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': type('string'),
      'fieldSelector?': type('string'),
      'labelSelector?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': type('string'),
      'resourceVersion?': type('string'),
      'resourceVersionMatch?': type('string'),
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': type('string'),
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    type({
      name: type('string'),
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': type('string'),
      'fieldSelector?': type('string'),
      'labelSelector?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': type('string'),
      'resourceVersion?': type('string'),
      'resourceVersionMatch?': type('string'),
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': type('string'),
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': type('string'),
      'fieldSelector?': type('string'),
      'labelSelector?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': type('string'),
      'resourceVersion?': type('string'),
      'resourceVersionMatch?': type('string'),
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': type('string'),
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    type({
      name: type('string'),
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': type('string'),
      'fieldSelector?': type('string'),
      'labelSelector?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': type('string'),
      'resourceVersion?': type('string'),
      'resourceVersionMatch?': type('string'),
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': type('string'),
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    type({
      namespace: type('string'),
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': type('string'),
      'fieldSelector?': type('string'),
      'labelSelector?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': type('string'),
      'resourceVersion?': type('string'),
      'resourceVersionMatch?': type('string'),
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': type('string'),
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    type({
      name: type('string'),
      namespace: type('string'),
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': type('string'),
      'fieldSelector?': type('string'),
      'labelSelector?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': type('string'),
      'resourceVersion?': type('string'),
      'resourceVersionMatch?': type('string'),
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': type('string'),
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': type('string'),
      'fieldSelector?': type('string'),
      'labelSelector?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': type('string'),
      'resourceVersion?': type('string'),
      'resourceVersionMatch?': type('string'),
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': type('string'),
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
