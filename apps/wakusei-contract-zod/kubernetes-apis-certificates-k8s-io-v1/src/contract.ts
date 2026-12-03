import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  getApisCertificatesK8sIoV1: oc
    .route({
      method: 'GET',
      path: '/apis/certificates.k8s.io/v1/',
      tags: ['certificates_v1'],
      description: 'get available resources',
    })
    .output(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema),
  getApisCertificatesK8sIoV1Certificatesigningrequests: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApiCertificatesV1CertificateSigningRequestListSchema),
  postApisCertificatesK8sIoV1Certificatesigningrequests: oc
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
    .output(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
  deleteApisCertificatesK8sIoV1Certificatesigningrequests: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema),
  getApisCertificatesK8sIoV1CertificatesigningrequestsName: oc
    .route({
      method: 'GET',
      path: '/apis/certificates.k8s.io/v1/certificatesigningrequests/{name}',
      tags: ['certificates_v1'],
      description: 'read the specified CertificateSigningRequest',
    })
    .input(z.object({ name: z.string(), pretty: z.string().exactOptional() }))
    .output(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
  putApisCertificatesK8sIoV1CertificatesigningrequestsName: oc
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
    .output(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
  deleteApisCertificatesK8sIoV1CertificatesigningrequestsName: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
        orphanDependents: z.stringbool().exactOptional(),
        propagationPolicy: z.string().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema),
  patchApisCertificatesK8sIoV1CertificatesigningrequestsName: oc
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
    .output(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
  getApisCertificatesK8sIoV1CertificatesigningrequestsNameApproval: oc
    .route({
      method: 'GET',
      path: '/apis/certificates.k8s.io/v1/certificatesigningrequests/{name}/approval',
      tags: ['certificates_v1'],
      description: 'read approval of the specified CertificateSigningRequest',
    })
    .input(z.object({ name: z.string(), pretty: z.string().exactOptional() }))
    .output(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
  putApisCertificatesK8sIoV1CertificatesigningrequestsNameApproval: oc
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
    .output(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
  patchApisCertificatesK8sIoV1CertificatesigningrequestsNameApproval: oc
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
    .output(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
  getApisCertificatesK8sIoV1CertificatesigningrequestsNameStatus: oc
    .route({
      method: 'GET',
      path: '/apis/certificates.k8s.io/v1/certificatesigningrequests/{name}/status',
      tags: ['certificates_v1'],
      description: 'read status of the specified CertificateSigningRequest',
    })
    .input(z.object({ name: z.string(), pretty: z.string().exactOptional() }))
    .output(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
  putApisCertificatesK8sIoV1CertificatesigningrequestsNameStatus: oc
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
    .output(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
  patchApisCertificatesK8sIoV1CertificatesigningrequestsNameStatus: oc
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
    .output(IoK8sApiCertificatesV1CertificateSigningRequestSchema),
  getApisCertificatesK8sIoV1Clustertrustbundles: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApiCertificatesV1ClusterTrustBundleListSchema),
  postApisCertificatesK8sIoV1Clustertrustbundles: oc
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
    .output(IoK8sApiCertificatesV1ClusterTrustBundleSchema),
  deleteApisCertificatesK8sIoV1Clustertrustbundles: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema),
  getApisCertificatesK8sIoV1ClustertrustbundlesName: oc
    .route({
      method: 'GET',
      path: '/apis/certificates.k8s.io/v1/clustertrustbundles/{name}',
      tags: ['certificates_v1'],
      description: 'read the specified ClusterTrustBundle',
    })
    .input(z.object({ name: z.string(), pretty: z.string().exactOptional() }))
    .output(IoK8sApiCertificatesV1ClusterTrustBundleSchema),
  putApisCertificatesK8sIoV1ClustertrustbundlesName: oc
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
    .output(IoK8sApiCertificatesV1ClusterTrustBundleSchema),
  deleteApisCertificatesK8sIoV1ClustertrustbundlesName: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
        orphanDependents: z.stringbool().exactOptional(),
        propagationPolicy: z.string().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema),
  patchApisCertificatesK8sIoV1ClustertrustbundlesName: oc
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
    .output(IoK8sApiCertificatesV1ClusterTrustBundleSchema),
  getApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequests: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApiCertificatesV1PodCertificateRequestListSchema),
  postApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequests: oc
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
    .output(IoK8sApiCertificatesV1PodCertificateRequestSchema),
  deleteApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequests: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema),
  getApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsName: oc
    .route({
      method: 'GET',
      path: '/apis/certificates.k8s.io/v1/namespaces/{namespace}/podcertificaterequests/{name}',
      tags: ['certificates_v1'],
      description: 'read the specified PodCertificateRequest',
    })
    .input(
      z.object({ name: z.string(), namespace: z.string(), pretty: z.string().exactOptional() }),
    )
    .output(IoK8sApiCertificatesV1PodCertificateRequestSchema),
  putApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsName: oc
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
    .output(IoK8sApiCertificatesV1PodCertificateRequestSchema),
  deleteApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsName: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
        orphanDependents: z.stringbool().exactOptional(),
        propagationPolicy: z.string().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema),
  patchApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsName: oc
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
    .output(IoK8sApiCertificatesV1PodCertificateRequestSchema),
  getApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameStatus: oc
    .route({
      method: 'GET',
      path: '/apis/certificates.k8s.io/v1/namespaces/{namespace}/podcertificaterequests/{name}/status',
      tags: ['certificates_v1'],
      description: 'read status of the specified PodCertificateRequest',
    })
    .input(
      z.object({ name: z.string(), namespace: z.string(), pretty: z.string().exactOptional() }),
    )
    .output(IoK8sApiCertificatesV1PodCertificateRequestSchema),
  putApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameStatus: oc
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
    .output(IoK8sApiCertificatesV1PodCertificateRequestSchema),
  patchApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameStatus: oc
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
    .output(IoK8sApiCertificatesV1PodCertificateRequestSchema),
  getApisCertificatesK8sIoV1Podcertificaterequests: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApiCertificatesV1PodCertificateRequestListSchema),
  getApisCertificatesK8sIoV1WatchCertificatesigningrequests: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  getApisCertificatesK8sIoV1WatchCertificatesigningrequestsName: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  getApisCertificatesK8sIoV1WatchClustertrustbundles: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  getApisCertificatesK8sIoV1WatchClustertrustbundlesName: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  getApisCertificatesK8sIoV1WatchNamespacesNamespacePodcertificaterequests: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  getApisCertificatesK8sIoV1WatchNamespacesNamespacePodcertificaterequestsName: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  getApisCertificatesK8sIoV1WatchPodcertificaterequests: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
}
