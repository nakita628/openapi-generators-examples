import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          namespace: Schema.String,
          nodeName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sApplicationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdApplicationsCount: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdClusterRoleBindingsDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          body: Schema.Array(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdClusterRolesDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          body: Schema.Array(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdClusterrolebindings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sClusterRoleBindingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdClusterroles: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sClusterRoleSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdConfigmaps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Number.check(Schema.isInt()), isUsed: Schema.Boolean }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sConfigMapSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdConfigmapsCount: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdCronJobs: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sCronJobSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdCronJobsDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          body: KubernetesK8sCronJobDeleteRequestsSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdDashboard: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sDashboardSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdDeployments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          labelSelector: Schema.optionalKey(Schema.String),
          fieldSelector: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KubernetesKubernetesDeploymentListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdDescribe: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.String,
          kind: Schema.String,
          namespace: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KubernetesDescribeResourceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          resourceId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sEventSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdIngressclasses: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sIngressClassSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdIngresscontrollers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          allowedOnly: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sIngressControllerSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdIngresscontrollers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          body: Schema.Array(KubernetesK8sIngressControllerSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdIngresses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          withServices: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sIngressInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdIngressesCount: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdIngressesDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          body: KubernetesK8sIngressDeleteRequestsSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdJobs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          includeCronJobChildren: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sJobSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdJobsDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          body: KubernetesK8sJobDeleteRequestsSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdManifestsDryRun: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          manifests: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The manifests to validate. Each entry may hold several YAML documents separated by "---".',
              jsonSchemaExamples: [
                ['apiVersion: v1\nkind: ConfigMap\nmetadata:\n  name: app-config'],
              ],
            }),
          ),
          namespace: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The namespace applied to namespaced resources that do not declare one. A resource declaring a different namespace is rejected.',
              jsonSchemaExamples: ['default'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KubernetesManifestDryRunResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdMaxResourceLimits: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(PortainerK8sNodesLimitsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdMetricsApplicationsResources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Number.check(Schema.isInt()), node: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KubernetesK8sApplicationResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdMetricsNodes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(V1beta1NodeMetricsListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdMetricsNodesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Number.check(Schema.isInt()), name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(V1beta1NodeMetricsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdMetricsPodsNamespaceName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          namespace: Schema.String,
          name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(V1beta1PodMetricsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdMetricsPodsNamespaceNamespace: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Number.check(Schema.isInt()), namespace: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(V1beta1PodMetricsListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespaces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          withResourceQuota: Schema.optionalKey(Schema.Boolean),
          withUnhealthyEvents: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PortainerK8sNamespaceInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdNamespaces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          namespace: Schema.String,
          Annotations: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          Name: Schema.optionalKey(Schema.String),
          Owner: Schema.optionalKey(Schema.String),
          ResourceQuota: Schema.optionalKey(KubernetesK8sResourceQuotaSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortainerK8sNamespaceInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdNamespaces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          Annotations: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          Name: Schema.optionalKey(Schema.String),
          Owner: Schema.optionalKey(Schema.String),
          ResourceQuota: Schema.optionalKey(KubernetesK8sResourceQuotaSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KubernetesKubernetesCreateNamespaceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKubernetesIdNamespaces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          body: Schema.Array(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespace: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          namespace: Schema.String,
          withResourceQuota: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortainerK8sNamespaceInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdNamespacesNamespace: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          namespace: Schema.String,
          Annotations: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          Name: Schema.optionalKey(Schema.String),
          Owner: Schema.optionalKey(Schema.String),
          ResourceQuota: Schema.optionalKey(KubernetesK8sResourceQuotaSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortainerK8sNamespaceInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdNamespacesNamespaceConfigmaps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          namespace: Schema.String,
          Annotations: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          Data: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          Labels: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          Name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KubernetesK8sConfigMapSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceConfigmapsConfigmap: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          namespace: Schema.String,
          configmap: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KubernetesK8sConfigMapSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdNamespacesNamespaceConfigmapsConfigmap: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          namespace: Schema.String,
          configmap: Schema.String,
          Annotations: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          Data: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          Labels: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          Name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KubernetesK8sConfigMapSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKubernetesIdNamespacesNamespaceConfigmapsConfigmap: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          namespace: Schema.String,
          configmap: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceDeployments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          namespace: Schema.String,
          labelSelector: Schema.optionalKey(Schema.String),
          fieldSelector: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KubernetesKubernetesDeploymentListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdNamespacesNamespaceDeployments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          namespace: Schema.String,
          annotations: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          labels: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          name: Schema.optionalKey(Schema.String),
          pod: Schema.optionalKey(KubernetesK8sPodTemplateSchema),
          replicas: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          selector: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Selector matches the pods this deployment owns. It is immutable once the\ndeployment exists, so it is only read on create.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KubernetesKubernetesDeploymentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceDeploymentsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          namespace: Schema.String,
          name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KubernetesKubernetesDeploymentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdNamespacesNamespaceDeploymentsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          namespace: Schema.String,
          name: Schema.String,
          annotations: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          labels: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          pod: Schema.optionalKey(KubernetesK8sPodTemplateSchema),
          replicas: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          selector: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Selector matches the pods this deployment owns. It is immutable once the\ndeployment exists, so it is only read on create.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KubernetesKubernetesDeploymentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKubernetesIdNamespacesNamespaceDeploymentsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          namespace: Schema.String,
          name: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchKubernetesIdNamespacesNamespaceDeploymentsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          namespace: Schema.String,
          name: Schema.String,
          annotations: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          podAnnotations: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KubernetesKubernetesDeploymentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdNamespacesNamespaceDeploymentsNameRollback: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          namespace: Schema.String,
          name: Schema.String,
          revision: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KubernetesKubernetesDeploymentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdNamespacesNamespaceDeploymentsNameScale: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          namespace: Schema.String,
          name: Schema.String,
          replicas: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KubernetesKubernetesDeploymentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          namespace: Schema.String,
          resourceId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sEventSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceIngresscontrollers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Number.check(Schema.isInt()), namespace: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sIngressControllerSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdNamespacesNamespaceIngresscontrollers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          namespace: Schema.String,
          body: Schema.Array(KubernetesK8sIngressControllerSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceIngresses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Number.check(Schema.isInt()), namespace: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sIngressInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdNamespacesNamespaceIngresses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          namespace: Schema.String,
          Annotations: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          ClassName: Schema.optionalKey(Schema.String),
          CreationDate: Schema.optionalKey(Schema.String),
          Hosts: Schema.optionalKey(Schema.Array(Schema.String)),
          Labels: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          Name: Schema.optionalKey(Schema.String),
          Namespace: Schema.optionalKey(Schema.String),
          Paths: Schema.optionalKey(Schema.Array(KubernetesK8sIngressPathSchema)),
          TLS: Schema.optionalKey(Schema.Array(KubernetesK8sIngressTLSSchema)),
          Type: Schema.optionalKey(Schema.String),
          UID: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdNamespacesNamespaceIngresses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          namespace: Schema.String,
          Annotations: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          ClassName: Schema.optionalKey(Schema.String),
          CreationDate: Schema.optionalKey(Schema.String),
          Hosts: Schema.optionalKey(Schema.Array(Schema.String)),
          Labels: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          Name: Schema.optionalKey(Schema.String),
          Namespace: Schema.optionalKey(Schema.String),
          Paths: Schema.optionalKey(Schema.Array(KubernetesK8sIngressPathSchema)),
          TLS: Schema.optionalKey(Schema.Array(KubernetesK8sIngressTLSSchema)),
          Type: Schema.optionalKey(Schema.String),
          UID: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceIngressesIngress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          namespace: Schema.String,
          ingress: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KubernetesK8sIngressInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespacePersistentVolumeClaims: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Number.check(Schema.isInt()), namespace: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sPersistentVolumeClaimSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdNamespacesNamespacePersistentVolumeClaims: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          namespace: Schema.String,
          accessModes: Schema.optionalKey(Schema.Array(V1PersistentVolumeAccessModeSchema)),
          annotations: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          labels: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          name: Schema.optionalKey(Schema.String),
          storage: Schema.optionalKey(Schema.String),
          storageClass: Schema.optionalKey(Schema.String),
          volumeMode: Schema.optionalKey(V1PersistentVolumeModeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KubernetesK8sPersistentVolumeClaimSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespacePersistentVolumeClaimsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          namespace: Schema.String,
          name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KubernetesK8sPersistentVolumeClaimSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespacePods: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          namespace: Schema.String,
          labelSelector: Schema.optionalKey(Schema.String),
          fieldSelector: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KubernetesKubernetesPodListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKubernetesIdNamespacesNamespacePodsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          namespace: Schema.String,
          name: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespacePodsNameLog: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          namespace: Schema.String,
          name: Schema.String,
          container: Schema.optionalKey(Schema.String),
          tailLines: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sinceSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          timestamps: Schema.optionalKey(Schema.Boolean),
          previous: Schema.optionalKey(Schema.Boolean),
          follow: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdNamespacesNamespacePodsNameRestart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          namespace: Schema.String,
          name: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceReplicasets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          namespace: Schema.String,
          deployment: Schema.optionalKey(Schema.String),
          labelSelector: Schema.optionalKey(Schema.String),
          fieldSelector: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KubernetesKubernetesReplicaSetListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceResourceQuotas: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Number.check(Schema.isInt()), namespace: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KubernetesKubernetesResourceQuotaListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdNamespacesNamespaceSecrets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          namespace: Schema.String,
          Annotations: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          Data: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          Labels: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          Name: Schema.optionalKey(Schema.String),
          SecretType: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KubernetesK8sSecretSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceSecretsSecret: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          namespace: Schema.String,
          secret: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KubernetesK8sSecretSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdNamespacesNamespaceSecretsSecret: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          namespace: Schema.String,
          secret: Schema.String,
          Annotations: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          Data: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          Labels: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          Name: Schema.optionalKey(Schema.String),
          SecretType: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KubernetesK8sSecretSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKubernetesIdNamespacesNamespaceSecretsSecret: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          namespace: Schema.String,
          secret: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceServiceAccountsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          namespace: Schema.String,
          name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KubernetesK8sServiceAccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdNamespacesNamespaceServiceAccountsNameImagePullSecrets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          namespace: Schema.String,
          name: Schema.String,
          secretNames: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceServices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Number.check(Schema.isInt()), namespace: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sServiceInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdNamespacesNamespaceServices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          namespace: Schema.String,
          AllocateLoadBalancerNodePorts: Schema.optionalKey(Schema.Boolean),
          Annotations: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          Applications: Schema.optionalKey(
            Schema.Array(KubernetesK8sApplicationSchema).annotate({
              description: 'serviceList screen',
            }),
          ),
          ClusterIPs: Schema.optionalKey(Schema.Array(Schema.String)),
          CreationDate: Schema.optionalKey(Schema.String),
          ExternalIPs: Schema.optionalKey(Schema.Array(Schema.String)),
          ExternalName: Schema.optionalKey(Schema.String),
          IngressStatus: Schema.optionalKey(Schema.Array(KubernetesK8sServiceIngressSchema)),
          Labels: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          Name: Schema.optionalKey(Schema.String),
          Namespace: Schema.optionalKey(Schema.String),
          Ports: Schema.optionalKey(Schema.Array(KubernetesK8sServicePortSchema)),
          Selector: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          Type: Schema.optionalKey(Schema.String),
          UID: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdNamespacesNamespaceServices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          namespace: Schema.String,
          AllocateLoadBalancerNodePorts: Schema.optionalKey(Schema.Boolean),
          Annotations: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          Applications: Schema.optionalKey(
            Schema.Array(KubernetesK8sApplicationSchema).annotate({
              description: 'serviceList screen',
            }),
          ),
          ClusterIPs: Schema.optionalKey(Schema.Array(Schema.String)),
          CreationDate: Schema.optionalKey(Schema.String),
          ExternalIPs: Schema.optionalKey(Schema.Array(Schema.String)),
          ExternalName: Schema.optionalKey(Schema.String),
          IngressStatus: Schema.optionalKey(Schema.Array(KubernetesK8sServiceIngressSchema)),
          Labels: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          Name: Schema.optionalKey(Schema.String),
          Namespace: Schema.optionalKey(Schema.String),
          Ports: Schema.optionalKey(Schema.Array(KubernetesK8sServicePortSchema)),
          Selector: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          Type: Schema.optionalKey(Schema.String),
          UID: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdNamespacesNamespaceSystem: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          namespace: Schema.String,
          System: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Toggle the system state of this namespace to true or false',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesNamespaceVolumes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          namespace: Schema.String,
          withApplications: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, KubernetesK8sVolumeInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNamespacesCount: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNodes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(KubernetesKubernetesNodeResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdNodesNameDrain: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.String,
          DeleteEmptyDirData: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'DeleteEmptyDirData allows eviction of pods using emptyDir volumes, whose data is lost once the pod is deleted.',
              jsonSchemaExamples: [true],
            }),
          ),
          DisableEviction: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'DisableEviction forces the use of direct pod deletion instead of the eviction API, ignoring any configured PodDisruptionBudgets.',
              jsonSchemaExamples: [false],
            }),
          ),
          Force: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Force allows deletion of standalone pods not managed by a controller.',
              jsonSchemaExamples: [false],
            }),
          ),
          GracePeriodSeconds: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "GracePeriodSeconds overrides each pod's termination grace period. -1 uses the pod's own grace period.",
              jsonSchemaExamples: [-1],
            }),
          ),
          IgnoreDaemonSets: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'IgnoreDaemonSets skips DaemonSet-managed pods, which would otherwise block the drain.',
              jsonSchemaExamples: [true],
            }),
          ),
          TimeoutSeconds: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'TimeoutSeconds is the overall time to wait for the drain to complete. Defaults to 60 when omitted.',
              jsonSchemaExamples: [60],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdNodesLimits: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(PortainerK8sNodesLimitsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdPersistentVolumeClaims: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sPersistentVolumeClaimSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdPersistentVolumeClaimsDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          body: Schema.Array(KubernetesK8sVolumeDeleteRequestSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdPersistentVolumeClaimsResize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          newSize: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdPersistentVolumes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sPersistentVolumeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdPersistentVolumesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Number.check(Schema.isInt()), name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KubernetesK8sPersistentVolumeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdPersistentVolumesDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          body: Schema.Array(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdPersistentVolumesReclaimPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(Schema.String),
          reclaimPolicy: Schema.optionalKey(V1PersistentVolumeReclaimPolicySchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdPods: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          labelSelector: Schema.optionalKey(Schema.String),
          fieldSelector: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KubernetesKubernetesPodListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdRbacEnabled: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdRoleBindingsDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          body: KubernetesK8sRoleBindingDeleteRequestsSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdRolebindings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sRoleBindingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdRoles: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sRoleSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdRolesDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          body: KubernetesK8sRoleDeleteRequestsSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdSecrets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Number.check(Schema.isInt()), isUsed: Schema.Boolean }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sSecretSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdSecretsCount: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdServiceAccountsDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          body: KubernetesK8sServiceAccountDeleteRequestsSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdServiceaccounts: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sServiceAccountSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdServices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          withApplications: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sServiceInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdServicesCount: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdServicesDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          body: KubernetesK8sServiceDeleteRequestsSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdStorageClasses: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(KubernetesK8sStorageClassSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdStorageClassesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Number.check(Schema.isInt()), name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KubernetesK8sStorageClassSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKubernetesIdStorageClassesNameDefault: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Number.check(Schema.isInt()), name: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKubernetesIdStorageClassesDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          body: Schema.Array(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdVersion: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(KubernetesKubernetesVersionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdVolumes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          withApplications: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, KubernetesK8sVolumeInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdVolumesNamespaceVolume: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          namespace: Schema.String,
          volume: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KubernetesK8sVolumeInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesIdVolumesCount: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKubernetesConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          excludeIds: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
