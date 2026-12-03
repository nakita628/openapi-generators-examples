import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  KubernetesDescribeResourceResponseSchema,
  KubernetesK8sApplicationResourceSchema,
  KubernetesK8sApplicationSchema,
  KubernetesK8sClusterRoleBindingSchema,
  KubernetesK8sClusterRoleSchema,
  KubernetesK8sConfigMapSchema,
  KubernetesK8sCronJobDeleteRequestsSchema,
  KubernetesK8sCronJobSchema,
  KubernetesK8sDashboardSchema,
  KubernetesK8sEventSchema,
  KubernetesK8sIngressClassSchema,
  KubernetesK8sIngressControllerSchema,
  KubernetesK8sIngressDeleteRequestsSchema,
  KubernetesK8sIngressInfoSchema,
  KubernetesK8sIngressPathSchema,
  KubernetesK8sIngressTLSSchema,
  KubernetesK8sJobDeleteRequestsSchema,
  KubernetesK8sJobSchema,
  KubernetesK8sPersistentVolumeClaimSchema,
  KubernetesK8sPersistentVolumeSchema,
  KubernetesK8sPodTemplateSchema,
  KubernetesK8sResourceQuotaSchema,
  KubernetesK8sRoleBindingDeleteRequestsSchema,
  KubernetesK8sRoleBindingSchema,
  KubernetesK8sRoleDeleteRequestsSchema,
  KubernetesK8sRoleSchema,
  KubernetesK8sSecretSchema,
  KubernetesK8sServiceAccountDeleteRequestsSchema,
  KubernetesK8sServiceAccountSchema,
  KubernetesK8sServiceDeleteRequestsSchema,
  KubernetesK8sServiceInfoSchema,
  KubernetesK8sServiceIngressSchema,
  KubernetesK8sServicePortSchema,
  KubernetesK8sStorageClassSchema,
  KubernetesK8sVolumeDeleteRequestSchema,
  KubernetesK8sVolumeInfoSchema,
  KubernetesKubernetesCreateNamespaceResponseSchema,
  KubernetesKubernetesDeploymentListResponseSchema,
  KubernetesKubernetesDeploymentResponseSchema,
  KubernetesKubernetesNodeResponseSchema,
  KubernetesKubernetesPodListResponseSchema,
  KubernetesKubernetesReplicaSetListResponseSchema,
  KubernetesKubernetesResourceQuotaListResponseSchema,
  KubernetesKubernetesVersionResponseSchema,
  KubernetesManifestDryRunResponseSchema,
  PortainerK8sNamespaceInfoSchema,
  PortainerK8sNodesLimitsSchema,
  V1PersistentVolumeAccessModeSchema,
  V1PersistentVolumeModeSchema,
  V1PersistentVolumeReclaimPolicySchema,
  V1beta1NodeMetricsListSchema,
  V1beta1NodeMetricsSchema,
  V1beta1PodMetricsListSchema,
  V1beta1PodMetricsSchema,
} from '../components'

const t = initTRPC.create()

export const kubernetesRouter = t.router({
  getKubernetesIdApplications: t.procedure
    .input(z.object({ id: z.int(), namespace: z.string(), nodeName: z.string() }))
    .output(z.array(KubernetesK8sApplicationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdApplicationsCount: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.int())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdClusterRoleBindingsDelete: t.procedure
    .input(z.object({ id: z.int(), body: z.array(z.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdClusterRolesDelete: t.procedure
    .input(z.object({ id: z.int(), body: z.array(z.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdClusterrolebindings: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(KubernetesK8sClusterRoleBindingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdClusterroles: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(KubernetesK8sClusterRoleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdConfigmaps: t.procedure
    .input(z.object({ id: z.int(), isUsed: z.boolean() }))
    .output(z.array(KubernetesK8sConfigMapSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdConfigmapsCount: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.int())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdCronJobs: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(KubernetesK8sCronJobSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdCronJobsDelete: t.procedure
    .input(z.object({ id: z.int(), body: KubernetesK8sCronJobDeleteRequestsSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdDashboard: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(KubernetesK8sDashboardSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdDeployments: t.procedure
    .input(
      z.object({
        id: z.int(),
        labelSelector: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
      }),
    )
    .output(KubernetesKubernetesDeploymentListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdDescribe: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z.string(),
        kind: z.string(),
        namespace: z.string().exactOptional(),
      }),
    )
    .output(KubernetesDescribeResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdEvents: t.procedure
    .input(z.object({ id: z.int(), resourceId: z.string().exactOptional() }))
    .output(z.array(KubernetesK8sEventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdIngressclasses: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(KubernetesK8sIngressClassSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdIngresscontrollers: t.procedure
    .input(z.object({ id: z.int(), allowedOnly: z.boolean().exactOptional() }))
    .output(z.array(KubernetesK8sIngressControllerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdIngresscontrollers: t.procedure
    .input(z.object({ id: z.int(), body: z.array(KubernetesK8sIngressControllerSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdIngresses: t.procedure
    .input(z.object({ id: z.int(), withServices: z.boolean().exactOptional() }))
    .output(z.array(KubernetesK8sIngressInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdIngressesCount: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.int())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdIngressesDelete: t.procedure
    .input(z.object({ id: z.int(), body: KubernetesK8sIngressDeleteRequestsSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdJobs: t.procedure
    .input(z.object({ id: z.int(), includeCronJobChildren: z.boolean().exactOptional() }))
    .output(z.array(KubernetesK8sJobSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdJobsDelete: t.procedure
    .input(z.object({ id: z.int(), body: KubernetesK8sJobDeleteRequestsSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdManifestsDryRun: t.procedure
    .input(
      z.object({
        id: z.int(),
        manifests: z
          .array(z.string())
          .meta({
            description:
              'The manifests to validate. Each entry may hold several YAML documents separated by "---".',
            examples: [['apiVersion: v1\nkind: ConfigMap\nmetadata:\n  name: app-config']],
          })
          .exactOptional(),
        namespace: z
          .string()
          .meta({
            description:
              'The namespace applied to namespaced resources that do not declare one. A resource declaring a different namespace is rejected.',
            examples: ['default'],
          })
          .exactOptional(),
      }),
    )
    .output(KubernetesManifestDryRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdMaxResourceLimits: t.procedure
    .input(z.object({ id: z.int() }))
    .output(PortainerK8sNodesLimitsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdMetricsApplicationsResources: t.procedure
    .input(z.object({ id: z.int(), node: z.string() }))
    .output(KubernetesK8sApplicationResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdMetricsNodes: t.procedure
    .input(z.object({ id: z.int() }))
    .output(V1beta1NodeMetricsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdMetricsNodesName: t.procedure
    .input(z.object({ id: z.int(), name: z.string() }))
    .output(V1beta1NodeMetricsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdMetricsPodsNamespaceName: t.procedure
    .input(z.object({ id: z.int(), namespace: z.string(), name: z.string() }))
    .output(V1beta1PodMetricsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdMetricsPodsNamespaceNamespace: t.procedure
    .input(z.object({ id: z.int(), namespace: z.string() }))
    .output(V1beta1PodMetricsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespaces: t.procedure
    .input(
      z.object({
        id: z.int(),
        withResourceQuota: z.boolean().exactOptional(),
        withUnhealthyEvents: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(PortainerK8sNamespaceInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdNamespaces: t.procedure
    .input(
      z.object({
        id: z.int(),
        namespace: z.string(),
        Annotations: z.record(z.string(), z.string()).exactOptional(),
        Name: z.string().exactOptional(),
        Owner: z.string().exactOptional(),
        ResourceQuota: KubernetesK8sResourceQuotaSchema.exactOptional(),
      }),
    )
    .output(PortainerK8sNamespaceInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdNamespaces: t.procedure
    .input(
      z.object({
        id: z.int(),
        Annotations: z.record(z.string(), z.string()).exactOptional(),
        Name: z.string().exactOptional(),
        Owner: z.string().exactOptional(),
        ResourceQuota: KubernetesK8sResourceQuotaSchema.exactOptional(),
      }),
    )
    .output(KubernetesKubernetesCreateNamespaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKubernetesIdNamespaces: t.procedure
    .input(z.object({ id: z.int(), body: z.array(z.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespace: t.procedure
    .input(
      z.object({
        id: z.int(),
        namespace: z.string(),
        withResourceQuota: z.boolean().exactOptional(),
      }),
    )
    .output(PortainerK8sNamespaceInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdNamespacesNamespace: t.procedure
    .input(
      z.object({
        id: z.int(),
        namespace: z.string(),
        Annotations: z.record(z.string(), z.string()).exactOptional(),
        Name: z.string().exactOptional(),
        Owner: z.string().exactOptional(),
        ResourceQuota: KubernetesK8sResourceQuotaSchema.exactOptional(),
      }),
    )
    .output(PortainerK8sNamespaceInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdNamespacesNamespaceConfigmaps: t.procedure
    .input(
      z.object({
        id: z.int(),
        namespace: z.string(),
        Annotations: z.record(z.string(), z.string()).exactOptional(),
        Data: z.record(z.string(), z.string()).exactOptional(),
        Labels: z.record(z.string(), z.string()).exactOptional(),
        Name: z.string().exactOptional(),
      }),
    )
    .output(KubernetesK8sConfigMapSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceConfigmapsConfigmap: t.procedure
    .input(z.object({ id: z.int(), namespace: z.string(), configmap: z.string() }))
    .output(KubernetesK8sConfigMapSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdNamespacesNamespaceConfigmapsConfigmap: t.procedure
    .input(
      z.object({
        id: z.int(),
        namespace: z.string(),
        configmap: z.string(),
        Annotations: z.record(z.string(), z.string()).exactOptional(),
        Data: z.record(z.string(), z.string()).exactOptional(),
        Labels: z.record(z.string(), z.string()).exactOptional(),
        Name: z.string().exactOptional(),
      }),
    )
    .output(KubernetesK8sConfigMapSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKubernetesIdNamespacesNamespaceConfigmapsConfigmap: t.procedure
    .input(z.object({ id: z.int(), namespace: z.string(), configmap: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceDeployments: t.procedure
    .input(
      z.object({
        id: z.int(),
        namespace: z.string(),
        labelSelector: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
      }),
    )
    .output(KubernetesKubernetesDeploymentListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdNamespacesNamespaceDeployments: t.procedure
    .input(
      z.object({
        id: z.int(),
        namespace: z.string(),
        annotations: z.record(z.string(), z.string()).exactOptional(),
        labels: z.record(z.string(), z.string()).exactOptional(),
        name: z.string().exactOptional(),
        pod: KubernetesK8sPodTemplateSchema.exactOptional(),
        replicas: z.int().exactOptional(),
        selector: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Selector matches the pods this deployment owns. It is immutable once the\ndeployment exists, so it is only read on create.',
          })
          .exactOptional(),
      }),
    )
    .output(KubernetesKubernetesDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceDeploymentsName: t.procedure
    .input(z.object({ id: z.int(), namespace: z.string(), name: z.string() }))
    .output(KubernetesKubernetesDeploymentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdNamespacesNamespaceDeploymentsName: t.procedure
    .input(
      z.object({
        id: z.int(),
        namespace: z.string(),
        name: z.string(),
        annotations: z.record(z.string(), z.string()).exactOptional(),
        labels: z.record(z.string(), z.string()).exactOptional(),
        pod: KubernetesK8sPodTemplateSchema.exactOptional(),
        replicas: z.int().exactOptional(),
        selector: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Selector matches the pods this deployment owns. It is immutable once the\ndeployment exists, so it is only read on create.',
          })
          .exactOptional(),
      }),
    )
    .output(KubernetesKubernetesDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKubernetesIdNamespacesNamespaceDeploymentsName: t.procedure
    .input(z.object({ id: z.int(), namespace: z.string(), name: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchKubernetesIdNamespacesNamespaceDeploymentsName: t.procedure
    .input(
      z.object({
        id: z.int(),
        namespace: z.string(),
        name: z.string(),
        annotations: z.record(z.string(), z.string()).exactOptional(),
        podAnnotations: z.record(z.string(), z.string()).exactOptional(),
      }),
    )
    .output(KubernetesKubernetesDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdNamespacesNamespaceDeploymentsNameRollback: t.procedure
    .input(
      z.object({
        id: z.int(),
        namespace: z.string(),
        name: z.string(),
        revision: z.int().exactOptional(),
      }),
    )
    .output(KubernetesKubernetesDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdNamespacesNamespaceDeploymentsNameScale: t.procedure
    .input(
      z.object({
        id: z.int(),
        namespace: z.string(),
        name: z.string(),
        replicas: z.int().exactOptional(),
      }),
    )
    .output(KubernetesKubernetesDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceEvents: t.procedure
    .input(z.object({ id: z.int(), namespace: z.string(), resourceId: z.string().exactOptional() }))
    .output(z.array(KubernetesK8sEventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceIngresscontrollers: t.procedure
    .input(z.object({ id: z.int(), namespace: z.string() }))
    .output(z.array(KubernetesK8sIngressControllerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdNamespacesNamespaceIngresscontrollers: t.procedure
    .input(
      z.object({
        id: z.int(),
        namespace: z.string(),
        body: z.array(KubernetesK8sIngressControllerSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceIngresses: t.procedure
    .input(z.object({ id: z.int(), namespace: z.string() }))
    .output(z.array(KubernetesK8sIngressInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdNamespacesNamespaceIngresses: t.procedure
    .input(
      z.object({
        id: z.int(),
        namespace: z.string(),
        Annotations: z.record(z.string(), z.string()).exactOptional(),
        ClassName: z.string().exactOptional(),
        CreationDate: z.string().exactOptional(),
        Hosts: z.array(z.string()).exactOptional(),
        Labels: z.record(z.string(), z.string()).exactOptional(),
        Name: z.string().exactOptional(),
        Namespace: z.string().exactOptional(),
        Paths: z.array(KubernetesK8sIngressPathSchema).exactOptional(),
        TLS: z.array(KubernetesK8sIngressTLSSchema).exactOptional(),
        Type: z.string().exactOptional(),
        UID: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdNamespacesNamespaceIngresses: t.procedure
    .input(
      z.object({
        id: z.int(),
        namespace: z.string(),
        Annotations: z.record(z.string(), z.string()).exactOptional(),
        ClassName: z.string().exactOptional(),
        CreationDate: z.string().exactOptional(),
        Hosts: z.array(z.string()).exactOptional(),
        Labels: z.record(z.string(), z.string()).exactOptional(),
        Name: z.string().exactOptional(),
        Namespace: z.string().exactOptional(),
        Paths: z.array(KubernetesK8sIngressPathSchema).exactOptional(),
        TLS: z.array(KubernetesK8sIngressTLSSchema).exactOptional(),
        Type: z.string().exactOptional(),
        UID: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceIngressesIngress: t.procedure
    .input(z.object({ id: z.int(), namespace: z.string(), ingress: z.string() }))
    .output(KubernetesK8sIngressInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespacePersistentVolumeClaims: t.procedure
    .input(z.object({ id: z.int(), namespace: z.string() }))
    .output(z.array(KubernetesK8sPersistentVolumeClaimSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdNamespacesNamespacePersistentVolumeClaims: t.procedure
    .input(
      z.object({
        id: z.int(),
        namespace: z.string(),
        accessModes: z.array(V1PersistentVolumeAccessModeSchema).exactOptional(),
        annotations: z.record(z.string(), z.string()).exactOptional(),
        labels: z.record(z.string(), z.string()).exactOptional(),
        name: z.string().exactOptional(),
        storage: z.string().exactOptional(),
        storageClass: z.string().exactOptional(),
        volumeMode: V1PersistentVolumeModeSchema.exactOptional(),
      }),
    )
    .output(KubernetesK8sPersistentVolumeClaimSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespacePersistentVolumeClaimsName: t.procedure
    .input(z.object({ id: z.int(), namespace: z.string(), name: z.string() }))
    .output(KubernetesK8sPersistentVolumeClaimSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespacePods: t.procedure
    .input(
      z.object({
        id: z.int(),
        namespace: z.string(),
        labelSelector: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
      }),
    )
    .output(KubernetesKubernetesPodListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKubernetesIdNamespacesNamespacePodsName: t.procedure
    .input(z.object({ id: z.int(), namespace: z.string(), name: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespacePodsNameLog: t.procedure
    .input(
      z.object({
        id: z.int(),
        namespace: z.string(),
        name: z.string(),
        container: z.string().exactOptional(),
        tailLines: z.int().exactOptional(),
        sinceSeconds: z.int().exactOptional(),
        timestamps: z.boolean().exactOptional(),
        previous: z.boolean().exactOptional(),
        follow: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdNamespacesNamespacePodsNameRestart: t.procedure
    .input(z.object({ id: z.int(), namespace: z.string(), name: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceReplicasets: t.procedure
    .input(
      z.object({
        id: z.int(),
        namespace: z.string(),
        deployment: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
      }),
    )
    .output(KubernetesKubernetesReplicaSetListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceResourceQuotas: t.procedure
    .input(z.object({ id: z.int(), namespace: z.string() }))
    .output(KubernetesKubernetesResourceQuotaListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdNamespacesNamespaceSecrets: t.procedure
    .input(
      z.object({
        id: z.int(),
        namespace: z.string(),
        Annotations: z.record(z.string(), z.string()).exactOptional(),
        Data: z.record(z.string(), z.string()).exactOptional(),
        Labels: z.record(z.string(), z.string()).exactOptional(),
        Name: z.string().exactOptional(),
        SecretType: z.string().exactOptional(),
      }),
    )
    .output(KubernetesK8sSecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceSecretsSecret: t.procedure
    .input(z.object({ id: z.int(), namespace: z.string(), secret: z.string() }))
    .output(KubernetesK8sSecretSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdNamespacesNamespaceSecretsSecret: t.procedure
    .input(
      z.object({
        id: z.int(),
        namespace: z.string(),
        secret: z.string(),
        Annotations: z.record(z.string(), z.string()).exactOptional(),
        Data: z.record(z.string(), z.string()).exactOptional(),
        Labels: z.record(z.string(), z.string()).exactOptional(),
        Name: z.string().exactOptional(),
        SecretType: z.string().exactOptional(),
      }),
    )
    .output(KubernetesK8sSecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKubernetesIdNamespacesNamespaceSecretsSecret: t.procedure
    .input(z.object({ id: z.int(), namespace: z.string(), secret: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceServiceAccountsName: t.procedure
    .input(z.object({ id: z.int(), namespace: z.string(), name: z.string() }))
    .output(KubernetesK8sServiceAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdNamespacesNamespaceServiceAccountsNameImagePullSecrets: t.procedure
    .input(
      z.object({
        id: z.int(),
        namespace: z.string(),
        name: z.string(),
        secretNames: z.array(z.string()).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceServices: t.procedure
    .input(z.object({ id: z.int(), namespace: z.string() }))
    .output(z.array(KubernetesK8sServiceInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdNamespacesNamespaceServices: t.procedure
    .input(
      z.object({
        id: z.int(),
        namespace: z.string(),
        AllocateLoadBalancerNodePorts: z.boolean().exactOptional(),
        Annotations: z.record(z.string(), z.string()).exactOptional(),
        Applications: z
          .array(KubernetesK8sApplicationSchema)
          .meta({ description: 'serviceList screen' })
          .exactOptional(),
        ClusterIPs: z.array(z.string()).exactOptional(),
        CreationDate: z.string().exactOptional(),
        ExternalIPs: z.array(z.string()).exactOptional(),
        ExternalName: z.string().exactOptional(),
        IngressStatus: z.array(KubernetesK8sServiceIngressSchema).exactOptional(),
        Labels: z.record(z.string(), z.string()).exactOptional(),
        Name: z.string().exactOptional(),
        Namespace: z.string().exactOptional(),
        Ports: z.array(KubernetesK8sServicePortSchema).exactOptional(),
        Selector: z.record(z.string(), z.string()).exactOptional(),
        Type: z.string().exactOptional(),
        UID: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdNamespacesNamespaceServices: t.procedure
    .input(
      z.object({
        id: z.int(),
        namespace: z.string(),
        AllocateLoadBalancerNodePorts: z.boolean().exactOptional(),
        Annotations: z.record(z.string(), z.string()).exactOptional(),
        Applications: z
          .array(KubernetesK8sApplicationSchema)
          .meta({ description: 'serviceList screen' })
          .exactOptional(),
        ClusterIPs: z.array(z.string()).exactOptional(),
        CreationDate: z.string().exactOptional(),
        ExternalIPs: z.array(z.string()).exactOptional(),
        ExternalName: z.string().exactOptional(),
        IngressStatus: z.array(KubernetesK8sServiceIngressSchema).exactOptional(),
        Labels: z.record(z.string(), z.string()).exactOptional(),
        Name: z.string().exactOptional(),
        Namespace: z.string().exactOptional(),
        Ports: z.array(KubernetesK8sServicePortSchema).exactOptional(),
        Selector: z.record(z.string(), z.string()).exactOptional(),
        Type: z.string().exactOptional(),
        UID: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdNamespacesNamespaceSystem: t.procedure
    .input(
      z.object({
        id: z.int(),
        namespace: z.string(),
        System: z
          .boolean()
          .meta({
            description: 'Toggle the system state of this namespace to true or false',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceVolumes: t.procedure
    .input(
      z.object({
        id: z.int(),
        namespace: z.string(),
        withApplications: z.boolean().exactOptional(),
      }),
    )
    .output(z.record(z.string(), KubernetesK8sVolumeInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesCount: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.int())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNodes: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(KubernetesKubernetesNodeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdNodesNameDrain: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z.string(),
        DeleteEmptyDirData: z
          .boolean()
          .meta({
            description:
              'DeleteEmptyDirData allows eviction of pods using emptyDir volumes, whose data is lost once the pod is deleted.',
            examples: [true],
          })
          .exactOptional(),
        DisableEviction: z
          .boolean()
          .meta({
            description:
              'DisableEviction forces the use of direct pod deletion instead of the eviction API, ignoring any configured PodDisruptionBudgets.',
            examples: [false],
          })
          .exactOptional(),
        Force: z
          .boolean()
          .meta({
            description: 'Force allows deletion of standalone pods not managed by a controller.',
            examples: [false],
          })
          .exactOptional(),
        GracePeriodSeconds: z
          .int()
          .meta({
            description:
              "GracePeriodSeconds overrides each pod's termination grace period. -1 uses the pod's own grace period.",
            examples: [-1],
          })
          .exactOptional(),
        IgnoreDaemonSets: z
          .boolean()
          .meta({
            description:
              'IgnoreDaemonSets skips DaemonSet-managed pods, which would otherwise block the drain.',
            examples: [true],
          })
          .exactOptional(),
        TimeoutSeconds: z
          .int()
          .meta({
            description:
              'TimeoutSeconds is the overall time to wait for the drain to complete. Defaults to 60 when omitted.',
            examples: [60],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNodesLimits: t.procedure
    .input(z.object({ id: z.int() }))
    .output(PortainerK8sNodesLimitsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdPersistentVolumeClaims: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(KubernetesK8sPersistentVolumeClaimSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdPersistentVolumeClaimsDelete: t.procedure
    .input(z.object({ id: z.int(), body: z.array(KubernetesK8sVolumeDeleteRequestSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdPersistentVolumeClaimsResize: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        newSize: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdPersistentVolumes: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(KubernetesK8sPersistentVolumeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdPersistentVolumesName: t.procedure
    .input(z.object({ id: z.int(), name: z.string() }))
    .output(KubernetesK8sPersistentVolumeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdPersistentVolumesDelete: t.procedure
    .input(z.object({ id: z.int(), body: z.array(z.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdPersistentVolumesReclaimPolicy: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z.string().exactOptional(),
        reclaimPolicy: V1PersistentVolumeReclaimPolicySchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdPods: t.procedure
    .input(
      z.object({
        id: z.int(),
        labelSelector: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
      }),
    )
    .output(KubernetesKubernetesPodListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdRbacEnabled: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdRoleBindingsDelete: t.procedure
    .input(z.object({ id: z.int(), body: KubernetesK8sRoleBindingDeleteRequestsSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdRolebindings: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(KubernetesK8sRoleBindingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdRoles: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(KubernetesK8sRoleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdRolesDelete: t.procedure
    .input(z.object({ id: z.int(), body: KubernetesK8sRoleDeleteRequestsSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdSecrets: t.procedure
    .input(z.object({ id: z.int(), isUsed: z.boolean() }))
    .output(z.array(KubernetesK8sSecretSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdSecretsCount: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.int())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdServiceAccountsDelete: t.procedure
    .input(z.object({ id: z.int(), body: KubernetesK8sServiceAccountDeleteRequestsSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdServiceaccounts: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(KubernetesK8sServiceAccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdServices: t.procedure
    .input(z.object({ id: z.int(), withApplications: z.boolean().exactOptional() }))
    .output(z.array(KubernetesK8sServiceInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdServicesCount: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.int())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdServicesDelete: t.procedure
    .input(z.object({ id: z.int(), body: KubernetesK8sServiceDeleteRequestsSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdStorageClasses: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(KubernetesK8sStorageClassSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdStorageClassesName: t.procedure
    .input(z.object({ id: z.int(), name: z.string() }))
    .output(KubernetesK8sStorageClassSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdStorageClassesNameDefault: t.procedure
    .input(z.object({ id: z.int(), name: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdStorageClassesDelete: t.procedure
    .input(z.object({ id: z.int(), body: z.array(z.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdVersion: t.procedure
    .input(z.object({ id: z.int() }))
    .output(KubernetesKubernetesVersionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdVolumes: t.procedure
    .input(z.object({ id: z.int(), withApplications: z.boolean().exactOptional() }))
    .output(z.record(z.string(), KubernetesK8sVolumeInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdVolumesNamespaceVolume: t.procedure
    .input(z.object({ id: z.int(), namespace: z.string(), volume: z.string() }))
    .output(KubernetesK8sVolumeInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdVolumesCount: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.int())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesConfig: t.procedure
    .input(
      z.object({
        ids: z.array(z.int()).exactOptional(),
        excludeIds: z.array(z.int()).exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
