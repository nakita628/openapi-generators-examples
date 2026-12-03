import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  IoK8sApiCertificatesV1CertificateSigningRequestListSchema,
  IoK8sApiCertificatesV1CertificateSigningRequestSchema,
  IoK8sApiCertificatesV1ClusterTrustBundleListSchema,
  IoK8sApiCertificatesV1ClusterTrustBundleSchema,
  IoK8sApiCertificatesV1PodCertificateRequestListSchema,
  IoK8sApiCertificatesV1PodCertificateRequestSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1PatchSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from '../components'

const t = initTRPC.create()

export const apisRouter = t.router({
  getApisCertificatesK8sIoV1: t.procedure
    .output(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisCertificatesK8sIoV1Certificatesigningrequests: t.procedure
    .input(
      z.object({
        pretty: z.string().exactOptional(),
        allowWatchBookmarks: z.boolean().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.boolean().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z.int().exactOptional(),
        watch: z.boolean().exactOptional(),
      }),
    )
    .output(IoK8sApiCertificatesV1CertificateSigningRequestListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisCertificatesK8sIoV1Certificatesigningrequests: t.procedure
    .input(
      z.object({
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
      }),
    )
    .output(IoK8sApiCertificatesV1CertificateSigningRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisCertificatesK8sIoV1Certificatesigningrequests: t.procedure
    .input(
      z.object({
        pretty: z.string().exactOptional(),
        continue: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        gracePeriodSeconds: z.int().exactOptional(),
        ignoreStoreReadErrorWithClusterBreakingPotential: z.boolean().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        orphanDependents: z.boolean().exactOptional(),
        propagationPolicy: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.boolean().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z.int().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisCertificatesK8sIoV1CertificatesigningrequestsName: t.procedure
    .input(z.object({ name: z.string(), pretty: z.string().exactOptional() }))
    .output(IoK8sApiCertificatesV1CertificateSigningRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisCertificatesK8sIoV1CertificatesigningrequestsName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisCertificatesK8sIoV1CertificatesigningrequestsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        gracePeriodSeconds: z.int().exactOptional(),
        ignoreStoreReadErrorWithClusterBreakingPotential: z.boolean().exactOptional(),
        orphanDependents: z.boolean().exactOptional(),
        propagationPolicy: z.string().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApisCertificatesK8sIoV1CertificatesigningrequestsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
        force: z.boolean().exactOptional(),
        body: IoK8sApimachineryPkgApisMetaV1PatchSchema,
      }),
    )
    .output(IoK8sApiCertificatesV1CertificateSigningRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisCertificatesK8sIoV1CertificatesigningrequestsNameApproval: t.procedure
    .input(z.object({ name: z.string(), pretty: z.string().exactOptional() }))
    .output(IoK8sApiCertificatesV1CertificateSigningRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisCertificatesK8sIoV1CertificatesigningrequestsNameApproval: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApisCertificatesK8sIoV1CertificatesigningrequestsNameApproval: t.procedure
    .input(
      z.object({
        name: z.string(),
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
        force: z.boolean().exactOptional(),
        body: IoK8sApimachineryPkgApisMetaV1PatchSchema,
      }),
    )
    .output(IoK8sApiCertificatesV1CertificateSigningRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisCertificatesK8sIoV1CertificatesigningrequestsNameStatus: t.procedure
    .input(z.object({ name: z.string(), pretty: z.string().exactOptional() }))
    .output(IoK8sApiCertificatesV1CertificateSigningRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisCertificatesK8sIoV1CertificatesigningrequestsNameStatus: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApisCertificatesK8sIoV1CertificatesigningrequestsNameStatus: t.procedure
    .input(
      z.object({
        name: z.string(),
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
        force: z.boolean().exactOptional(),
        body: IoK8sApimachineryPkgApisMetaV1PatchSchema,
      }),
    )
    .output(IoK8sApiCertificatesV1CertificateSigningRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisCertificatesK8sIoV1Clustertrustbundles: t.procedure
    .input(
      z.object({
        pretty: z.string().exactOptional(),
        allowWatchBookmarks: z.boolean().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.boolean().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z.int().exactOptional(),
        watch: z.boolean().exactOptional(),
      }),
    )
    .output(IoK8sApiCertificatesV1ClusterTrustBundleListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisCertificatesK8sIoV1Clustertrustbundles: t.procedure
    .input(
      z.object({
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
      }),
    )
    .output(IoK8sApiCertificatesV1ClusterTrustBundleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisCertificatesK8sIoV1Clustertrustbundles: t.procedure
    .input(
      z.object({
        pretty: z.string().exactOptional(),
        continue: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        gracePeriodSeconds: z.int().exactOptional(),
        ignoreStoreReadErrorWithClusterBreakingPotential: z.boolean().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        orphanDependents: z.boolean().exactOptional(),
        propagationPolicy: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.boolean().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z.int().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisCertificatesK8sIoV1ClustertrustbundlesName: t.procedure
    .input(z.object({ name: z.string(), pretty: z.string().exactOptional() }))
    .output(IoK8sApiCertificatesV1ClusterTrustBundleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisCertificatesK8sIoV1ClustertrustbundlesName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisCertificatesK8sIoV1ClustertrustbundlesName: t.procedure
    .input(
      z.object({
        name: z.string(),
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        gracePeriodSeconds: z.int().exactOptional(),
        ignoreStoreReadErrorWithClusterBreakingPotential: z.boolean().exactOptional(),
        orphanDependents: z.boolean().exactOptional(),
        propagationPolicy: z.string().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApisCertificatesK8sIoV1ClustertrustbundlesName: t.procedure
    .input(
      z.object({
        name: z.string(),
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
        force: z.boolean().exactOptional(),
        body: IoK8sApimachineryPkgApisMetaV1PatchSchema,
      }),
    )
    .output(IoK8sApiCertificatesV1ClusterTrustBundleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequests: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        pretty: z.string().exactOptional(),
        allowWatchBookmarks: z.boolean().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.boolean().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z.int().exactOptional(),
        watch: z.boolean().exactOptional(),
      }),
    )
    .output(IoK8sApiCertificatesV1PodCertificateRequestListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequests: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequests: t.procedure
    .input(
      z.object({
        namespace: z.string(),
        pretty: z.string().exactOptional(),
        continue: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        gracePeriodSeconds: z.int().exactOptional(),
        ignoreStoreReadErrorWithClusterBreakingPotential: z.boolean().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        orphanDependents: z.boolean().exactOptional(),
        propagationPolicy: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.boolean().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z.int().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsName: t.procedure
    .input(
      z.object({ name: z.string(), namespace: z.string(), pretty: z.string().exactOptional() }),
    )
    .output(IoK8sApiCertificatesV1PodCertificateRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        namespace: z.string(),
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        gracePeriodSeconds: z.int().exactOptional(),
        ignoreStoreReadErrorWithClusterBreakingPotential: z.boolean().exactOptional(),
        orphanDependents: z.boolean().exactOptional(),
        propagationPolicy: z.string().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        namespace: z.string(),
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
        force: z.boolean().exactOptional(),
        body: IoK8sApimachineryPkgApisMetaV1PatchSchema,
      }),
    )
    .output(IoK8sApiCertificatesV1PodCertificateRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameStatus: t.procedure
    .input(
      z.object({ name: z.string(), namespace: z.string(), pretty: z.string().exactOptional() }),
    )
    .output(IoK8sApiCertificatesV1PodCertificateRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameStatus: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameStatus: t.procedure
    .input(
      z.object({
        name: z.string(),
        namespace: z.string(),
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
        force: z.boolean().exactOptional(),
        body: IoK8sApimachineryPkgApisMetaV1PatchSchema,
      }),
    )
    .output(IoK8sApiCertificatesV1PodCertificateRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisCertificatesK8sIoV1Podcertificaterequests: t.procedure
    .input(
      z.object({
        allowWatchBookmarks: z.boolean().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        pretty: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.boolean().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z.int().exactOptional(),
        watch: z.boolean().exactOptional(),
      }),
    )
    .output(IoK8sApiCertificatesV1PodCertificateRequestListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisCertificatesK8sIoV1WatchCertificatesigningrequests: t.procedure
    .input(
      z.object({
        allowWatchBookmarks: z.boolean().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        pretty: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.boolean().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z.int().exactOptional(),
        watch: z.boolean().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisCertificatesK8sIoV1WatchCertificatesigningrequestsName: t.procedure
    .input(
      z.object({
        allowWatchBookmarks: z.boolean().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        name: z.string(),
        pretty: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.boolean().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z.int().exactOptional(),
        watch: z.boolean().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisCertificatesK8sIoV1WatchClustertrustbundles: t.procedure
    .input(
      z.object({
        allowWatchBookmarks: z.boolean().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        pretty: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.boolean().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z.int().exactOptional(),
        watch: z.boolean().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisCertificatesK8sIoV1WatchClustertrustbundlesName: t.procedure
    .input(
      z.object({
        allowWatchBookmarks: z.boolean().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        name: z.string(),
        pretty: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.boolean().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z.int().exactOptional(),
        watch: z.boolean().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisCertificatesK8sIoV1WatchNamespacesNamespacePodcertificaterequests: t.procedure
    .input(
      z.object({
        allowWatchBookmarks: z.boolean().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        namespace: z.string(),
        pretty: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.boolean().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z.int().exactOptional(),
        watch: z.boolean().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisCertificatesK8sIoV1WatchNamespacesNamespacePodcertificaterequestsName: t.procedure
    .input(
      z.object({
        allowWatchBookmarks: z.boolean().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        name: z.string(),
        namespace: z.string(),
        pretty: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.boolean().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z.int().exactOptional(),
        watch: z.boolean().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisCertificatesK8sIoV1WatchPodcertificaterequests: t.procedure
    .input(
      z.object({
        allowWatchBookmarks: z.boolean().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        pretty: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.boolean().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z.int().exactOptional(),
        watch: z.boolean().exactOptional(),
      }),
    )
    .output(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
