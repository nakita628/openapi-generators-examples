import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        namespace: v.string(),
        nodeName: v.string(),
      }),
    )
    .output(v.array(KubernetesK8sApplicationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdApplicationsCount: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.pipe(v.number(), v.integer()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdClusterRoleBindingsDelete: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()), body: v.array(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdClusterRolesDelete: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()), body: v.array(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdClusterrolebindings: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(KubernetesK8sClusterRoleBindingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdClusterroles: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(KubernetesK8sClusterRoleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdConfigmaps: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()), isUsed: v.boolean() }))
    .output(v.array(KubernetesK8sConfigMapSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdConfigmapsCount: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.pipe(v.number(), v.integer()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdCronJobs: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(KubernetesK8sCronJobSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdCronJobsDelete: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        body: KubernetesK8sCronJobDeleteRequestsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdDashboard: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(KubernetesK8sDashboardSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdDeployments: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        labelSelector: v.optional(v.string()),
        fieldSelector: v.optional(v.string()),
      }),
    )
    .output(KubernetesKubernetesDeploymentListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdDescribe: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        name: v.string(),
        kind: v.string(),
        namespace: v.optional(v.string()),
      }),
    )
    .output(KubernetesDescribeResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdEvents: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()), resourceId: v.optional(v.string()) }))
    .output(v.array(KubernetesK8sEventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdIngressclasses: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(KubernetesK8sIngressClassSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdIngresscontrollers: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()), allowedOnly: v.optional(v.boolean()) }))
    .output(v.array(KubernetesK8sIngressControllerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdIngresscontrollers: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        body: v.array(KubernetesK8sIngressControllerSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdIngresses: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()), withServices: v.optional(v.boolean()) }))
    .output(v.array(KubernetesK8sIngressInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdIngressesCount: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.pipe(v.number(), v.integer()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdIngressesDelete: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        body: KubernetesK8sIngressDeleteRequestsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdJobs: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        includeCronJobChildren: v.optional(v.boolean()),
      }),
    )
    .output(v.array(KubernetesK8sJobSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdJobsDelete: t.procedure
    .input(
      v.object({ id: v.pipe(v.number(), v.integer()), body: KubernetesK8sJobDeleteRequestsSchema }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdManifestsDryRun: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        manifests: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The manifests to validate. Each entry may hold several YAML documents separated by "---".',
            ),
            v.metadata({
              examples: [['apiVersion: v1\nkind: ConfigMap\nmetadata:\n  name: app-config']],
            }),
          ),
        ),
        namespace: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The namespace applied to namespaced resources that do not declare one. A resource declaring a different namespace is rejected.',
            ),
            v.metadata({ examples: ['default'] }),
          ),
        ),
      }),
    )
    .output(KubernetesManifestDryRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdMaxResourceLimits: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(PortainerK8sNodesLimitsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdMetricsApplicationsResources: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()), node: v.string() }))
    .output(KubernetesK8sApplicationResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdMetricsNodes: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(V1beta1NodeMetricsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdMetricsNodesName: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()), name: v.string() }))
    .output(V1beta1NodeMetricsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdMetricsPodsNamespaceName: t.procedure
    .input(
      v.object({ id: v.pipe(v.number(), v.integer()), namespace: v.string(), name: v.string() }),
    )
    .output(V1beta1PodMetricsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdMetricsPodsNamespaceNamespace: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()), namespace: v.string() }))
    .output(V1beta1PodMetricsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespaces: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        withResourceQuota: v.optional(v.boolean()),
        withUnhealthyEvents: v.optional(v.boolean()),
      }),
    )
    .output(v.array(PortainerK8sNamespaceInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdNamespaces: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        namespace: v.string(),
        Annotations: v.optional(v.record(v.string(), v.string())),
        Name: v.optional(v.string()),
        Owner: v.optional(v.string()),
        ResourceQuota: v.optional(KubernetesK8sResourceQuotaSchema),
      }),
    )
    .output(PortainerK8sNamespaceInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdNamespaces: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        Annotations: v.optional(v.record(v.string(), v.string())),
        Name: v.optional(v.string()),
        Owner: v.optional(v.string()),
        ResourceQuota: v.optional(KubernetesK8sResourceQuotaSchema),
      }),
    )
    .output(KubernetesKubernetesCreateNamespaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKubernetesIdNamespaces: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()), body: v.array(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespace: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        namespace: v.string(),
        withResourceQuota: v.optional(v.boolean()),
      }),
    )
    .output(PortainerK8sNamespaceInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdNamespacesNamespace: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        namespace: v.string(),
        Annotations: v.optional(v.record(v.string(), v.string())),
        Name: v.optional(v.string()),
        Owner: v.optional(v.string()),
        ResourceQuota: v.optional(KubernetesK8sResourceQuotaSchema),
      }),
    )
    .output(PortainerK8sNamespaceInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdNamespacesNamespaceConfigmaps: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        namespace: v.string(),
        Annotations: v.optional(v.record(v.string(), v.string())),
        Data: v.optional(v.record(v.string(), v.string())),
        Labels: v.optional(v.record(v.string(), v.string())),
        Name: v.optional(v.string()),
      }),
    )
    .output(KubernetesK8sConfigMapSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceConfigmapsConfigmap: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        namespace: v.string(),
        configmap: v.string(),
      }),
    )
    .output(KubernetesK8sConfigMapSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdNamespacesNamespaceConfigmapsConfigmap: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        namespace: v.string(),
        configmap: v.string(),
        Annotations: v.optional(v.record(v.string(), v.string())),
        Data: v.optional(v.record(v.string(), v.string())),
        Labels: v.optional(v.record(v.string(), v.string())),
        Name: v.optional(v.string()),
      }),
    )
    .output(KubernetesK8sConfigMapSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKubernetesIdNamespacesNamespaceConfigmapsConfigmap: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        namespace: v.string(),
        configmap: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceDeployments: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        namespace: v.string(),
        labelSelector: v.optional(v.string()),
        fieldSelector: v.optional(v.string()),
      }),
    )
    .output(KubernetesKubernetesDeploymentListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdNamespacesNamespaceDeployments: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        namespace: v.string(),
        annotations: v.optional(v.record(v.string(), v.string())),
        labels: v.optional(v.record(v.string(), v.string())),
        name: v.optional(v.string()),
        pod: v.optional(KubernetesK8sPodTemplateSchema),
        replicas: v.optional(v.pipe(v.number(), v.integer())),
        selector: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Selector matches the pods this deployment owns. It is immutable once the\ndeployment exists, so it is only read on create.',
            ),
          ),
        ),
      }),
    )
    .output(KubernetesKubernetesDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceDeploymentsName: t.procedure
    .input(
      v.object({ id: v.pipe(v.number(), v.integer()), namespace: v.string(), name: v.string() }),
    )
    .output(KubernetesKubernetesDeploymentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdNamespacesNamespaceDeploymentsName: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        namespace: v.string(),
        name: v.string(),
        annotations: v.optional(v.record(v.string(), v.string())),
        labels: v.optional(v.record(v.string(), v.string())),
        pod: v.optional(KubernetesK8sPodTemplateSchema),
        replicas: v.optional(v.pipe(v.number(), v.integer())),
        selector: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Selector matches the pods this deployment owns. It is immutable once the\ndeployment exists, so it is only read on create.',
            ),
          ),
        ),
      }),
    )
    .output(KubernetesKubernetesDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKubernetesIdNamespacesNamespaceDeploymentsName: t.procedure
    .input(
      v.object({ id: v.pipe(v.number(), v.integer()), namespace: v.string(), name: v.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchKubernetesIdNamespacesNamespaceDeploymentsName: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        namespace: v.string(),
        name: v.string(),
        annotations: v.optional(v.record(v.string(), v.string())),
        podAnnotations: v.optional(v.record(v.string(), v.string())),
      }),
    )
    .output(KubernetesKubernetesDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdNamespacesNamespaceDeploymentsNameRollback: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        namespace: v.string(),
        name: v.string(),
        revision: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(KubernetesKubernetesDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdNamespacesNamespaceDeploymentsNameScale: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        namespace: v.string(),
        name: v.string(),
        replicas: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(KubernetesKubernetesDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceEvents: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        namespace: v.string(),
        resourceId: v.optional(v.string()),
      }),
    )
    .output(v.array(KubernetesK8sEventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceIngresscontrollers: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()), namespace: v.string() }))
    .output(v.array(KubernetesK8sIngressControllerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdNamespacesNamespaceIngresscontrollers: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        namespace: v.string(),
        body: v.array(KubernetesK8sIngressControllerSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceIngresses: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()), namespace: v.string() }))
    .output(v.array(KubernetesK8sIngressInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdNamespacesNamespaceIngresses: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        namespace: v.string(),
        Annotations: v.optional(v.record(v.string(), v.string())),
        ClassName: v.optional(v.string()),
        CreationDate: v.optional(v.string()),
        Hosts: v.optional(v.array(v.string())),
        Labels: v.optional(v.record(v.string(), v.string())),
        Name: v.optional(v.string()),
        Namespace: v.optional(v.string()),
        Paths: v.optional(v.array(KubernetesK8sIngressPathSchema)),
        TLS: v.optional(v.array(KubernetesK8sIngressTLSSchema)),
        Type: v.optional(v.string()),
        UID: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdNamespacesNamespaceIngresses: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        namespace: v.string(),
        Annotations: v.optional(v.record(v.string(), v.string())),
        ClassName: v.optional(v.string()),
        CreationDate: v.optional(v.string()),
        Hosts: v.optional(v.array(v.string())),
        Labels: v.optional(v.record(v.string(), v.string())),
        Name: v.optional(v.string()),
        Namespace: v.optional(v.string()),
        Paths: v.optional(v.array(KubernetesK8sIngressPathSchema)),
        TLS: v.optional(v.array(KubernetesK8sIngressTLSSchema)),
        Type: v.optional(v.string()),
        UID: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceIngressesIngress: t.procedure
    .input(
      v.object({ id: v.pipe(v.number(), v.integer()), namespace: v.string(), ingress: v.string() }),
    )
    .output(KubernetesK8sIngressInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespacePersistentVolumeClaims: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()), namespace: v.string() }))
    .output(v.array(KubernetesK8sPersistentVolumeClaimSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdNamespacesNamespacePersistentVolumeClaims: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        namespace: v.string(),
        accessModes: v.optional(v.array(V1PersistentVolumeAccessModeSchema)),
        annotations: v.optional(v.record(v.string(), v.string())),
        labels: v.optional(v.record(v.string(), v.string())),
        name: v.optional(v.string()),
        storage: v.optional(v.string()),
        storageClass: v.optional(v.string()),
        volumeMode: v.optional(V1PersistentVolumeModeSchema),
      }),
    )
    .output(KubernetesK8sPersistentVolumeClaimSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespacePersistentVolumeClaimsName: t.procedure
    .input(
      v.object({ id: v.pipe(v.number(), v.integer()), namespace: v.string(), name: v.string() }),
    )
    .output(KubernetesK8sPersistentVolumeClaimSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespacePods: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        namespace: v.string(),
        labelSelector: v.optional(v.string()),
        fieldSelector: v.optional(v.string()),
      }),
    )
    .output(KubernetesKubernetesPodListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKubernetesIdNamespacesNamespacePodsName: t.procedure
    .input(
      v.object({ id: v.pipe(v.number(), v.integer()), namespace: v.string(), name: v.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespacePodsNameLog: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        namespace: v.string(),
        name: v.string(),
        container: v.optional(v.string()),
        tailLines: v.optional(v.pipe(v.number(), v.integer())),
        sinceSeconds: v.optional(v.pipe(v.number(), v.integer())),
        timestamps: v.optional(v.boolean()),
        previous: v.optional(v.boolean()),
        follow: v.optional(v.boolean()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdNamespacesNamespacePodsNameRestart: t.procedure
    .input(
      v.object({ id: v.pipe(v.number(), v.integer()), namespace: v.string(), name: v.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceReplicasets: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        namespace: v.string(),
        deployment: v.optional(v.string()),
        labelSelector: v.optional(v.string()),
        fieldSelector: v.optional(v.string()),
      }),
    )
    .output(KubernetesKubernetesReplicaSetListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceResourceQuotas: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()), namespace: v.string() }))
    .output(KubernetesKubernetesResourceQuotaListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdNamespacesNamespaceSecrets: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        namespace: v.string(),
        Annotations: v.optional(v.record(v.string(), v.string())),
        Data: v.optional(v.record(v.string(), v.string())),
        Labels: v.optional(v.record(v.string(), v.string())),
        Name: v.optional(v.string()),
        SecretType: v.optional(v.string()),
      }),
    )
    .output(KubernetesK8sSecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceSecretsSecret: t.procedure
    .input(
      v.object({ id: v.pipe(v.number(), v.integer()), namespace: v.string(), secret: v.string() }),
    )
    .output(KubernetesK8sSecretSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdNamespacesNamespaceSecretsSecret: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        namespace: v.string(),
        secret: v.string(),
        Annotations: v.optional(v.record(v.string(), v.string())),
        Data: v.optional(v.record(v.string(), v.string())),
        Labels: v.optional(v.record(v.string(), v.string())),
        Name: v.optional(v.string()),
        SecretType: v.optional(v.string()),
      }),
    )
    .output(KubernetesK8sSecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKubernetesIdNamespacesNamespaceSecretsSecret: t.procedure
    .input(
      v.object({ id: v.pipe(v.number(), v.integer()), namespace: v.string(), secret: v.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceServiceAccountsName: t.procedure
    .input(
      v.object({ id: v.pipe(v.number(), v.integer()), namespace: v.string(), name: v.string() }),
    )
    .output(KubernetesK8sServiceAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdNamespacesNamespaceServiceAccountsNameImagePullSecrets: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        namespace: v.string(),
        name: v.string(),
        secretNames: v.optional(v.array(v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceServices: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()), namespace: v.string() }))
    .output(v.array(KubernetesK8sServiceInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdNamespacesNamespaceServices: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        namespace: v.string(),
        AllocateLoadBalancerNodePorts: v.optional(v.boolean()),
        Annotations: v.optional(v.record(v.string(), v.string())),
        Applications: v.optional(
          v.pipe(v.array(KubernetesK8sApplicationSchema), v.description('serviceList screen')),
        ),
        ClusterIPs: v.optional(v.array(v.string())),
        CreationDate: v.optional(v.string()),
        ExternalIPs: v.optional(v.array(v.string())),
        ExternalName: v.optional(v.string()),
        IngressStatus: v.optional(v.array(KubernetesK8sServiceIngressSchema)),
        Labels: v.optional(v.record(v.string(), v.string())),
        Name: v.optional(v.string()),
        Namespace: v.optional(v.string()),
        Ports: v.optional(v.array(KubernetesK8sServicePortSchema)),
        Selector: v.optional(v.record(v.string(), v.string())),
        Type: v.optional(v.string()),
        UID: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdNamespacesNamespaceServices: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        namespace: v.string(),
        AllocateLoadBalancerNodePorts: v.optional(v.boolean()),
        Annotations: v.optional(v.record(v.string(), v.string())),
        Applications: v.optional(
          v.pipe(v.array(KubernetesK8sApplicationSchema), v.description('serviceList screen')),
        ),
        ClusterIPs: v.optional(v.array(v.string())),
        CreationDate: v.optional(v.string()),
        ExternalIPs: v.optional(v.array(v.string())),
        ExternalName: v.optional(v.string()),
        IngressStatus: v.optional(v.array(KubernetesK8sServiceIngressSchema)),
        Labels: v.optional(v.record(v.string(), v.string())),
        Name: v.optional(v.string()),
        Namespace: v.optional(v.string()),
        Ports: v.optional(v.array(KubernetesK8sServicePortSchema)),
        Selector: v.optional(v.record(v.string(), v.string())),
        Type: v.optional(v.string()),
        UID: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdNamespacesNamespaceSystem: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        namespace: v.string(),
        System: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Toggle the system state of this namespace to true or false'),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceVolumes: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        namespace: v.string(),
        withApplications: v.optional(v.boolean()),
      }),
    )
    .output(v.record(v.string(), KubernetesK8sVolumeInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesCount: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.pipe(v.number(), v.integer()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNodes: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(KubernetesKubernetesNodeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdNodesNameDrain: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        name: v.string(),
        DeleteEmptyDirData: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'DeleteEmptyDirData allows eviction of pods using emptyDir volumes, whose data is lost once the pod is deleted.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        DisableEviction: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'DisableEviction forces the use of direct pod deletion instead of the eviction API, ignoring any configured PodDisruptionBudgets.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        Force: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Force allows deletion of standalone pods not managed by a controller.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        GracePeriodSeconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "GracePeriodSeconds overrides each pod's termination grace period. -1 uses the pod's own grace period.",
            ),
            v.metadata({ examples: [-1] }),
          ),
        ),
        IgnoreDaemonSets: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'IgnoreDaemonSets skips DaemonSet-managed pods, which would otherwise block the drain.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        TimeoutSeconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'TimeoutSeconds is the overall time to wait for the drain to complete. Defaults to 60 when omitted.',
            ),
            v.metadata({ examples: [60] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNodesLimits: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(PortainerK8sNodesLimitsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdPersistentVolumeClaims: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(KubernetesK8sPersistentVolumeClaimSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdPersistentVolumeClaimsDelete: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        body: v.array(KubernetesK8sVolumeDeleteRequestSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdPersistentVolumeClaimsResize: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        name: v.optional(v.string()),
        namespace: v.optional(v.string()),
        newSize: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdPersistentVolumes: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(KubernetesK8sPersistentVolumeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdPersistentVolumesName: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()), name: v.string() }))
    .output(KubernetesK8sPersistentVolumeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdPersistentVolumesDelete: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()), body: v.array(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdPersistentVolumesReclaimPolicy: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        name: v.optional(v.string()),
        reclaimPolicy: v.optional(V1PersistentVolumeReclaimPolicySchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdPods: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        labelSelector: v.optional(v.string()),
        fieldSelector: v.optional(v.string()),
      }),
    )
    .output(KubernetesKubernetesPodListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdRbacEnabled: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdRoleBindingsDelete: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        body: KubernetesK8sRoleBindingDeleteRequestsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdRolebindings: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(KubernetesK8sRoleBindingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdRoles: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(KubernetesK8sRoleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdRolesDelete: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        body: KubernetesK8sRoleDeleteRequestsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdSecrets: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()), isUsed: v.boolean() }))
    .output(v.array(KubernetesK8sSecretSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdSecretsCount: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.pipe(v.number(), v.integer()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdServiceAccountsDelete: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        body: KubernetesK8sServiceAccountDeleteRequestsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdServiceaccounts: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(KubernetesK8sServiceAccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdServices: t.procedure
    .input(
      v.object({ id: v.pipe(v.number(), v.integer()), withApplications: v.optional(v.boolean()) }),
    )
    .output(v.array(KubernetesK8sServiceInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdServicesCount: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.pipe(v.number(), v.integer()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdServicesDelete: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        body: KubernetesK8sServiceDeleteRequestsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdStorageClasses: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(KubernetesK8sStorageClassSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdStorageClassesName: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()), name: v.string() }))
    .output(KubernetesK8sStorageClassSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdStorageClassesNameDefault: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()), name: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdStorageClassesDelete: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()), body: v.array(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdVersion: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(KubernetesKubernetesVersionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdVolumes: t.procedure
    .input(
      v.object({ id: v.pipe(v.number(), v.integer()), withApplications: v.optional(v.boolean()) }),
    )
    .output(v.record(v.string(), KubernetesK8sVolumeInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdVolumesNamespaceVolume: t.procedure
    .input(
      v.object({ id: v.pipe(v.number(), v.integer()), namespace: v.string(), volume: v.string() }),
    )
    .output(KubernetesK8sVolumeInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdVolumesCount: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.pipe(v.number(), v.integer()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesConfig: t.procedure
    .input(
      v.partial(
        v.object({
          ids: v.array(v.pipe(v.number(), v.integer())),
          excludeIds: v.array(v.pipe(v.number(), v.integer())),
        }),
      ),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
