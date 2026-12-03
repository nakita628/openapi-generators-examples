import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  KubernetesDescribeResourceResponseSchema,
  KubernetesK8sApplicationResourceSchema,
  KubernetesK8sApplicationSchema,
  KubernetesK8sClusterRoleBindingSchema,
  KubernetesK8sClusterRoleSchema,
  KubernetesK8sConfigMapSchema,
  KubernetesK8sCronJobSchema,
  KubernetesK8sDashboardSchema,
  KubernetesK8sEventSchema,
  KubernetesK8sIngressClassSchema,
  KubernetesK8sIngressControllerSchema,
  KubernetesK8sIngressInfoSchema,
  KubernetesK8sIngressPathSchema,
  KubernetesK8sIngressTLSSchema,
  KubernetesK8sJobSchema,
  KubernetesK8sPersistentVolumeClaimSchema,
  KubernetesK8sPersistentVolumeSchema,
  KubernetesK8sPodTemplateSchema,
  KubernetesK8sResourceQuotaSchema,
  KubernetesK8sRoleBindingSchema,
  KubernetesK8sRoleSchema,
  KubernetesK8sSecretSchema,
  KubernetesK8sServiceAccountSchema,
  KubernetesK8sServiceInfoSchema,
  KubernetesK8sServiceIngressSchema,
  KubernetesK8sServicePortSchema,
  KubernetesK8sStorageClassSchema,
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

export const getKubernetesIdApplications = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/applications',
    tags: ['kubernetes'],
    summary:
      'Get a list of applications across all namespaces in the cluster. If the nodeName is provided, it will return the applications running on that node.',
    description:
      'Get a list of applications across all namespaces in the cluster. If the nodeName is provided, it will return the applications running on that node.\n**Access policy**: authenticated',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      namespace: v.string(),
      nodeName: v.string(),
    }),
  )
  .output(v.array(KubernetesK8sApplicationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdApplicationsCount = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/applications/count',
    tags: ['kubernetes'],
    summary: 'Get Applications count',
    description:
      'Get the count of Applications across all namespaces in the cluster. If the nodeName is provided, it will return the count of applications running on that node.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.pipe(v.number(), v.integer()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKubernetesIdClusterRoleBindingsDelete = os
  .route({
    method: 'POST',
    path: '/kubernetes/{id}/cluster_role_bindings/delete',
    tags: ['kubernetes'],
    summary: 'Delete cluster role bindings',
    description:
      'Delete the provided list of cluster role bindings.\n**Access policy**: Authenticated user.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKubernetesIdClusterRolesDelete = os
  .route({
    method: 'POST',
    path: '/kubernetes/{id}/cluster_roles/delete',
    tags: ['kubernetes'],
    summary: 'Delete cluster roles',
    description:
      'Delete the provided list of cluster roles.\n**Access policy**: Authenticated user.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdClusterrolebindings = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/clusterrolebindings',
    tags: ['kubernetes'],
    summary: 'Get a list of kubernetes cluster role bindings',
    description:
      'Get a list of kubernetes cluster role bindings within the given environment at the cluster level.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(KubernetesK8sClusterRoleBindingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdClusterroles = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/clusterroles',
    tags: ['kubernetes'],
    summary: 'Get a list of kubernetes cluster roles',
    description:
      'Get a list of kubernetes cluster roles within the given environment at the cluster level.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(KubernetesK8sClusterRoleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdConfigmaps = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/configmaps',
    tags: ['kubernetes'],
    summary: 'Get a list of ConfigMaps',
    description:
      'Get a list of ConfigMaps across all namespaces in the cluster. For non-admin users, it will only return ConfigMaps based on the namespaces that they have access to.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      isUsed: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  )
  .output(v.array(KubernetesK8sConfigMapSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdConfigmapsCount = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/configmaps/count',
    tags: ['kubernetes'],
    summary: 'Get ConfigMaps count',
    description:
      'Get the count of ConfigMaps across all namespaces in the cluster. For non-admin users, it will only return the count of ConfigMaps based on the namespaces that they have access to.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.pipe(v.number(), v.integer()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdCronJobs = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/cron_jobs',
    tags: ['kubernetes'],
    summary: 'Get a list of kubernetes Cron Jobs',
    description:
      'Get a list of kubernetes Cron Jobs that the user has access to.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(KubernetesK8sCronJobSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKubernetesIdCronJobsDelete = os
  .route({
    method: 'POST',
    path: '/kubernetes/{id}/cron_jobs/delete',
    tags: ['kubernetes'],
    summary: 'Delete Cron Jobs',
    description: 'Delete the provided list of Cron Jobs.\n**Access policy**: Authenticated user.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdDashboard = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/dashboard',
    tags: ['kubernetes'],
    summary: 'Get the dashboard summary data',
    description:
      'Get the dashboard summary data which is simply a count of a range of different commonly used kubernetes resources.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(KubernetesK8sDashboardSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdDeployments = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/deployments',
    tags: ['kubernetes'],
    summary: 'Get Kubernetes deployments',
    description:
      'Get the list of Kubernetes deployments across all namespaces the user can access.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      labelSelector: v.optional(v.string()),
      fieldSelector: v.optional(v.string()),
    }),
  )
  .output(KubernetesKubernetesDeploymentListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdDescribe = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/describe',
    tags: ['kubernetes'],
    summary: 'Get a description of a kubernetes resource',
    description:
      'Get a description of a kubernetes resource.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.string(),
      kind: v.string(),
      namespace: v.optional(v.string()),
    }),
  )
  .output(KubernetesDescribeResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdEvents = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/events',
    tags: ['kubernetes'],
    summary: 'Gets kubernetes events',
    description: 'Get events by query param resourceId\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      resourceId: v.optional(v.string()),
    }),
  )
  .output(v.array(KubernetesK8sEventSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdIngressclasses = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/ingressclasses',
    tags: ['kubernetes'],
    summary: 'Get Kubernetes ingress classes',
    description:
      'Get the list of Kubernetes ingress classes (cluster-scoped), as read\nmodels, distinct from the ingress controllers returned by /ingresscontrollers.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(KubernetesK8sIngressClassSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdIngresscontrollers = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/ingresscontrollers',
    tags: ['kubernetes'],
    summary: 'Get a list of ingress controllers',
    description:
      "Get a list of ingress controllers for the given environment. If the allowedOnly query parameter is set, only ingress controllers that are allowed by the environment's ingress configuration will be returned.\n**Access policy**: Authenticated user.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      allowedOnly: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.array(KubernetesK8sIngressControllerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKubernetesIdIngresscontrollers = os
  .route({
    method: 'PUT',
    path: '/kubernetes/{id}/ingresscontrollers',
    tags: ['kubernetes'],
    summary: 'Update (block/unblock) ingress controllers',
    description:
      'Update (block/unblock) ingress controllers for the provided environment.\n**Access policy**: Authenticated user.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdIngresses = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/ingresses',
    tags: ['kubernetes'],
    summary: 'Get kubernetes ingresses at the cluster level',
    description:
      'Get kubernetes ingresses at the cluster level for the provided environment.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      withServices: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.array(KubernetesK8sIngressInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdIngressesCount = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/ingresses/count',
    tags: ['kubernetes'],
    summary: 'Get Ingresses count',
    description:
      'Get the number of kubernetes ingresses within the given environment.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.pipe(v.number(), v.integer()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKubernetesIdIngressesDelete = os
  .route({
    method: 'POST',
    path: '/kubernetes/{id}/ingresses/delete',
    tags: ['kubernetes'],
    summary: 'Delete one or more Ingresses',
    description:
      'Delete one or more Ingresses in the provided environment.\n**Access policy**: Authenticated user.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdJobs = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/jobs',
    tags: ['kubernetes'],
    summary: 'Get a list of kubernetes Jobs',
    description:
      'Get a list of kubernetes Jobs that the user has access to.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      includeCronJobChildren: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.array(KubernetesK8sJobSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKubernetesIdJobsDelete = os
  .route({
    method: 'POST',
    path: '/kubernetes/{id}/jobs/delete',
    tags: ['kubernetes'],
    summary: 'Delete Jobs',
    description: 'Delete the provided list of Jobs.\n**Access policy**: Authenticated user.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKubernetesIdManifestsDryRun = os
  .route({
    method: 'POST',
    path: '/kubernetes/{id}/manifests/dry_run',
    tags: ['kubernetes'],
    summary: 'Validate Kubernetes manifests without applying them',
    description:
      'Validate Kubernetes manifests against the cluster with a server-side dry-run apply, without persisting anything.\nEach resource is reported on its own, so a rejected resource does not hide the outcome of the others.\nThe dry-run runs with the permissions of the requesting user, so it also surfaces missing permissions.\nA resource living in a namespace created by another manifest of the same request is reported as failed, because the dry-run never persists that namespace.\n**Access policy**: authenticated',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdMaxResourceLimits = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/max_resource_limits',
    tags: ['kubernetes'],
    summary: 'Get max CPU and memory limits of all nodes within k8s cluster',
    description:
      'Get max CPU and memory limits (unused resources) of all nodes within k8s cluster.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(PortainerK8sNodesLimitsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdMetricsApplicationsResources = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/metrics/applications_resources',
    tags: ['kubernetes'],
    summary: 'Get the total resource requests and limits of all applications',
    description:
      'Get the total CPU (cores) and memory (bytes) requests and limits of all applications across all namespaces.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      node: v.string(),
    }),
  )
  .output(KubernetesK8sApplicationResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdMetricsNodes = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/metrics/nodes',
    tags: ['kubernetes'],
    summary: 'Get a list of nodes with their live metrics',
    description:
      'Get a list of metrics associated with all nodes of a cluster.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(V1beta1NodeMetricsListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdMetricsNodesName = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/metrics/nodes/{name}',
    tags: ['kubernetes'],
    summary: 'Get live metrics for a node',
    description: 'Get live metrics for the specified node.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.string(),
    }),
  )
  .output(V1beta1NodeMetricsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdMetricsPodsNamespaceName = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/metrics/pods/{namespace}/{name}',
    tags: ['kubernetes'],
    summary: 'Get live metrics for a pod',
    description: 'Get live metrics for the specified pod.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      namespace: v.string(),
      name: v.string(),
    }),
  )
  .output(V1beta1PodMetricsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdMetricsPodsNamespaceNamespace = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/metrics/pods/namespace/{namespace}',
    tags: ['kubernetes'],
    summary: 'Get a list of pods with their live metrics',
    description:
      'Get a list of pods with their live metrics for the specified namespace.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      namespace: v.string(),
    }),
  )
  .output(V1beta1PodMetricsListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdNamespaces = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/namespaces',
    tags: ['kubernetes'],
    summary: 'Get a list of namespaces',
    description:
      'Get a list of all namespaces within the given environment based on the user role and permissions. If the user is an admin, they can access all namespaces. If the user is not an admin, they can only access namespaces that they have access to.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      withResourceQuota: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      withUnhealthyEvents: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.array(PortainerK8sNamespaceInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKubernetesIdNamespaces = os
  .route({
    method: 'POST',
    path: '/kubernetes/{id}/namespaces',
    tags: ['kubernetes'],
    summary: 'Create a namespace',
    description:
      'Create a namespace within the given environment.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      Annotations: v.optional(v.record(v.string(), v.string())),
      Name: v.optional(v.string()),
      Owner: v.optional(v.string()),
      ResourceQuota: v.optional(KubernetesK8sResourceQuotaSchema),
    }),
  )
  .output(KubernetesKubernetesCreateNamespaceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKubernetesIdNamespaces = os
  .route({
    method: 'PUT',
    path: '/kubernetes/{id}/namespaces',
    tags: ['kubernetes'],
    summary: 'Update a namespace',
    description:
      'Update a namespace within the given environment.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      namespace: v.string(),
      Annotations: v.optional(v.record(v.string(), v.string())),
      Name: v.optional(v.string()),
      Owner: v.optional(v.string()),
      ResourceQuota: v.optional(KubernetesK8sResourceQuotaSchema),
    }),
  )
  .output(PortainerK8sNamespaceInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteKubernetesIdNamespaces = os
  .route({
    method: 'DELETE',
    path: '/kubernetes/{id}/namespaces',
    tags: ['kubernetes'],
    summary: 'Delete kubernetes namespaces',
    description:
      'Delete one or more kubernetes namespaces within the given environment.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdNamespacesNamespace = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/namespaces/{namespace}',
    tags: ['kubernetes'],
    summary: 'Get namespace details',
    description:
      'Get namespace details for the provided namespace within the given environment.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      namespace: v.string(),
      withResourceQuota: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(PortainerK8sNamespaceInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKubernetesIdNamespacesNamespace = os
  .route({
    method: 'PUT',
    path: '/kubernetes/{id}/namespaces/{namespace}',
    tags: ['kubernetes'],
    summary: 'Update a namespace',
    description:
      'Update a namespace within the given environment.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      namespace: v.string(),
      Annotations: v.optional(v.record(v.string(), v.string())),
      Name: v.optional(v.string()),
      Owner: v.optional(v.string()),
      ResourceQuota: v.optional(KubernetesK8sResourceQuotaSchema),
    }),
  )
  .output(PortainerK8sNamespaceInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKubernetesIdNamespacesNamespaceConfigmaps = os
  .route({
    method: 'POST',
    path: '/kubernetes/{id}/namespaces/{namespace}/configmaps',
    tags: ['kubernetes'],
    summary: 'Create a ConfigMap',
    description:
      "Create a ConfigMap in the given namespace. The response carries the\ncreated ConfigMap's metadata only, not its data.\n**Access policy**: Authenticated user.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      namespace: v.string(),
      Annotations: v.optional(v.record(v.string(), v.string())),
      Data: v.optional(v.record(v.string(), v.string())),
      Labels: v.optional(v.record(v.string(), v.string())),
      Name: v.optional(v.string()),
    }),
  )
  .output(KubernetesK8sConfigMapSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdNamespacesNamespaceConfigmapsConfigmap = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/namespaces/{namespace}/configmaps/{configmap}',
    tags: ['kubernetes'],
    summary: 'Get a ConfigMap',
    description:
      'Get a ConfigMap by name for a given namespace.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      namespace: v.string(),
      configmap: v.string(),
    }),
  )
  .output(KubernetesK8sConfigMapSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKubernetesIdNamespacesNamespaceConfigmapsConfigmap = os
  .route({
    method: 'PUT',
    path: '/kubernetes/{id}/namespaces/{namespace}/configmaps/{configmap}',
    tags: ['kubernetes'],
    summary: 'Update a ConfigMap',
    description:
      "Update a ConfigMap in the given namespace. A nil field leaves the live\nvalue untouched, so an empty map clears it, and binary data is preserved.\nThe response carries the updated ConfigMap's metadata only.\n**Access policy**: Authenticated user.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      namespace: v.string(),
      configmap: v.string(),
      Annotations: v.optional(v.record(v.string(), v.string())),
      Data: v.optional(v.record(v.string(), v.string())),
      Labels: v.optional(v.record(v.string(), v.string())),
      Name: v.optional(v.string()),
    }),
  )
  .output(KubernetesK8sConfigMapSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteKubernetesIdNamespacesNamespaceConfigmapsConfigmap = os
  .route({
    method: 'DELETE',
    path: '/kubernetes/{id}/namespaces/{namespace}/configmaps/{configmap}',
    tags: ['kubernetes'],
    summary: 'Delete a ConfigMap',
    description:
      'Delete a ConfigMap in the given namespace.\n**Access policy**: Authenticated user.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      namespace: v.string(),
      configmap: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdNamespacesNamespaceDeployments = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/namespaces/{namespace}/deployments',
    tags: ['kubernetes'],
    summary: 'Get Kubernetes deployments within a namespace',
    description:
      'Get the list of Kubernetes deployments in the given namespace.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      namespace: v.string(),
      labelSelector: v.optional(v.string()),
      fieldSelector: v.optional(v.string()),
    }),
  )
  .output(KubernetesKubernetesDeploymentListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKubernetesIdNamespacesNamespaceDeployments = os
  .route({
    method: 'POST',
    path: '/kubernetes/{id}/namespaces/{namespace}/deployments',
    tags: ['kubernetes'],
    summary: 'Create a Kubernetes deployment',
    description:
      'Create a deployment in the given namespace. The namespace comes from the\nroute, and the payload models the fields the deployment forms drive.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdNamespacesNamespaceDeploymentsName = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/namespaces/{namespace}/deployments/{name}',
    tags: ['kubernetes'],
    summary: 'Get a Kubernetes deployment',
    description:
      'Get a Kubernetes deployment in the given namespace. The response is\ntrimmed of server-managed and heavy fields (managed fields,\nlast-applied-config annotation) while preserving the full pod template,\nspec and resourceVersion so an edit form can be reconstructed from the\nlive cluster and the workload subsequently updated.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      namespace: v.string(),
      name: v.string(),
    }),
  )
  .output(KubernetesKubernetesDeploymentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKubernetesIdNamespacesNamespaceDeploymentsName = os
  .route({
    method: 'PUT',
    path: '/kubernetes/{id}/namespaces/{namespace}/deployments/{name}',
    tags: ['kubernetes'],
    summary: 'Update a Kubernetes deployment',
    description:
      'Update a deployment in the given namespace. The payload is merged onto the\nlive deployment: fields it does not model, such as the update strategy or\nthe pod affinity rules, are preserved, and a field left out leaves the live\nvalue untouched. The selector is immutable and is ignored.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteKubernetesIdNamespacesNamespaceDeploymentsName = os
  .route({
    method: 'DELETE',
    path: '/kubernetes/{id}/namespaces/{namespace}/deployments/{name}',
    tags: ['kubernetes'],
    summary: 'Delete a Kubernetes deployment',
    description:
      'Delete a deployment in the given namespace. The replica sets and pods it\nowns are garbage collected by the cluster.\n**Access policy**: Authenticated user.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      namespace: v.string(),
      name: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchKubernetesIdNamespacesNamespaceDeploymentsName = os
  .route({
    method: 'PATCH',
    path: '/kubernetes/{id}/namespaces/{namespace}/deployments/{name}',
    tags: ['kubernetes'],
    summary: 'Annotate a Kubernetes deployment',
    description:
      'Add or overwrite annotations on a deployment and on the pods it creates.\nAnnotations the payload does not name are kept. Changing a pod annotation\nrolls the workload, which is how a rollout restart is triggered.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      namespace: v.string(),
      name: v.string(),
      annotations: v.optional(v.record(v.string(), v.string())),
      podAnnotations: v.optional(v.record(v.string(), v.string())),
    }),
  )
  .output(KubernetesKubernetesDeploymentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKubernetesIdNamespacesNamespaceDeploymentsNameRollback = os
  .route({
    method: 'POST',
    path: '/kubernetes/{id}/namespaces/{namespace}/deployments/{name}/rollback',
    tags: ['kubernetes'],
    summary: 'Roll a Kubernetes deployment back',
    description:
      'Roll a deployment back to an earlier revision by replaying the pod template\nthe corresponding replica set recorded. A revision of 0, or an omitted one,\nselects the revision immediately before the current.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      namespace: v.string(),
      name: v.string(),
      revision: v.optional(v.pipe(v.number(), v.integer())),
    }),
  )
  .output(KubernetesKubernetesDeploymentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKubernetesIdNamespacesNamespaceDeploymentsNameScale = os
  .route({
    method: 'PUT',
    path: '/kubernetes/{id}/namespaces/{namespace}/deployments/{name}/scale',
    tags: ['kubernetes'],
    summary: 'Scale a Kubernetes deployment',
    description:
      'Set the desired replica count of a deployment in the given namespace.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      namespace: v.string(),
      name: v.string(),
      replicas: v.optional(v.pipe(v.number(), v.integer())),
    }),
  )
  .output(KubernetesKubernetesDeploymentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdNamespacesNamespaceEvents = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/namespaces/{namespace}/events',
    tags: ['kubernetes'],
    summary: 'Gets kubernetes events for namespace',
    description:
      'Get events by optional query param resourceId for a given namespace.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      namespace: v.string(),
      resourceId: v.optional(v.string()),
    }),
  )
  .output(v.array(KubernetesK8sEventSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdNamespacesNamespaceIngresscontrollers = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/namespaces/{namespace}/ingresscontrollers',
    tags: ['kubernetes'],
    summary: 'Get a list ingress controllers by namespace',
    description:
      'Get a list of ingress controllers for the given environment in the provided namespace.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      namespace: v.string(),
    }),
  )
  .output(v.array(KubernetesK8sIngressControllerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKubernetesIdNamespacesNamespaceIngresscontrollers = os
  .route({
    method: 'PUT',
    path: '/kubernetes/{id}/namespaces/{namespace}/ingresscontrollers',
    tags: ['kubernetes'],
    summary: 'Update (block/unblock) ingress controllers by namespace',
    description:
      'Update (block/unblock) ingress controllers by namespace for the provided environment.\n**Access policy**: Authenticated user.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      namespace: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdNamespacesNamespaceIngresses = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/namespaces/{namespace}/ingresses',
    tags: ['kubernetes'],
    summary: 'Get a list of Ingresses',
    description:
      'Get a list of Ingresses. If namespace is provided, it will return the list of Ingresses in that namespace.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      namespace: v.string(),
    }),
  )
  .output(v.array(KubernetesK8sIngressInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKubernetesIdNamespacesNamespaceIngresses = os
  .route({
    method: 'POST',
    path: '/kubernetes/{id}/namespaces/{namespace}/ingresses',
    tags: ['kubernetes'],
    summary: 'Create an Ingress',
    description:
      'Create an Ingress for the provided environment.\n**Access policy**: Authenticated user.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKubernetesIdNamespacesNamespaceIngresses = os
  .route({
    method: 'PUT',
    path: '/kubernetes/{id}/namespaces/{namespace}/ingresses',
    tags: ['kubernetes'],
    summary: 'Update an Ingress',
    description:
      'Update an Ingress for the provided environment.\n**Access policy**: Authenticated user.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdNamespacesNamespaceIngressesIngress = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/namespaces/{namespace}/ingresses/{ingress}',
    tags: ['kubernetes'],
    summary: 'Get an Ingress by name',
    description:
      'Get an Ingress by name for the provided environment.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      namespace: v.string(),
      ingress: v.string(),
    }),
  )
  .output(KubernetesK8sIngressInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdNamespacesNamespacePersistentVolumeClaims = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/namespaces/{namespace}/persistent_volume_claims',
    tags: ['kubernetes'],
    summary: 'Get PersistentVolumeClaims in a namespace',
    description:
      'Get a list of PersistentVolumeClaims in the specified namespace.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      namespace: v.string(),
    }),
  )
  .output(v.array(KubernetesK8sPersistentVolumeClaimSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKubernetesIdNamespacesNamespacePersistentVolumeClaims = os
  .route({
    method: 'POST',
    path: '/kubernetes/{id}/namespaces/{namespace}/persistent_volume_claims',
    tags: ['kubernetes'],
    summary: 'Create a PersistentVolumeClaim',
    description:
      'Create a PersistentVolumeClaim in the given namespace. The access mode\ndefaults to ReadWriteOnce and an omitted storage class leaves the choice to\nthe cluster default.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdNamespacesNamespacePersistentVolumeClaimsName = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/namespaces/{namespace}/persistent_volume_claims/{name}',
    tags: ['kubernetes'],
    summary: 'Get a specific PersistentVolumeClaim',
    description:
      'Get a PersistentVolumeClaim by name within a namespace.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      namespace: v.string(),
      name: v.string(),
    }),
  )
  .output(KubernetesK8sPersistentVolumeClaimSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdNamespacesNamespacePods = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/namespaces/{namespace}/pods',
    tags: ['kubernetes'],
    summary: 'Get Kubernetes pods within a namespace',
    description:
      'Get the list of Kubernetes pods in the given namespace.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      namespace: v.string(),
      labelSelector: v.optional(v.string()),
      fieldSelector: v.optional(v.string()),
    }),
  )
  .output(KubernetesKubernetesPodListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteKubernetesIdNamespacesNamespacePodsName = os
  .route({
    method: 'DELETE',
    path: '/kubernetes/{id}/namespaces/{namespace}/pods/{name}',
    tags: ['kubernetes'],
    summary: 'Delete a kubernetes pod',
    description:
      'Delete a single Kubernetes pod in the given namespace. The owning\ncontroller (Deployment, StatefulSet, DaemonSet, ...) is responsible\nfor recreating the pod. For naked pods the pod is removed permanently.\n**Access policy**: Authenticated user.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      namespace: v.string(),
      name: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdNamespacesNamespacePodsNameLog = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/namespaces/{namespace}/pods/{name}/log',
    tags: ['kubernetes'],
    summary: 'Get logs for a Kubernetes pod',
    description:
      'Stream the logs for a pod in the given namespace as text/plain. When\nfollow is set the response stays open and emits new log lines until the\nclient disconnects. When the pod has more than one container, the\ncontainer query parameter is required.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      namespace: v.string(),
      name: v.string(),
      container: v.optional(v.string()),
      tailLines: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sinceSeconds: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      timestamps: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      previous: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      follow: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKubernetesIdNamespacesNamespacePodsNameRestart = os
  .route({
    method: 'POST',
    path: '/kubernetes/{id}/namespaces/{namespace}/pods/{name}/restart',
    tags: ['kubernetes'],
    summary: 'Restart all containers in a Kubernetes pod',
    description:
      'Restart all containers in a single Kubernetes pod in place using\nthe Kubernetes 1.35 alpha pod-restart subresource. The pod itself\nis preserved. Requires the cluster to expose the corresponding\nsubresource (and the matching feature gate to be enabled).\n**Access policy**: Authenticated user.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      namespace: v.string(),
      name: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdNamespacesNamespaceReplicasets = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/namespaces/{namespace}/replicasets',
    tags: ['kubernetes'],
    summary: 'Get Kubernetes replica sets within a namespace',
    description:
      'Get the list of Kubernetes replica sets in the given namespace, optionally\nrestricted to those owned by a given deployment. This backs the deployment\nrevisions view. The response uses the Kubernetes list shape ({items: [...]}).\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      namespace: v.string(),
      deployment: v.optional(v.string()),
      labelSelector: v.optional(v.string()),
      fieldSelector: v.optional(v.string()),
    }),
  )
  .output(KubernetesKubernetesReplicaSetListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdNamespacesNamespaceResourceQuotas = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/namespaces/{namespace}/resource_quotas',
    tags: ['kubernetes'],
    summary: 'Get Kubernetes resource quotas within a namespace',
    description:
      'Get the list of Kubernetes resource quotas in the given namespace.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      namespace: v.string(),
    }),
  )
  .output(KubernetesKubernetesResourceQuotaListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKubernetesIdNamespacesNamespaceSecrets = os
  .route({
    method: 'POST',
    path: '/kubernetes/{id}/namespaces/{namespace}/secrets',
    tags: ['kubernetes'],
    summary: 'Create a Secret',
    description:
      "Create a Secret in the given namespace. Data values are sent as plain\nstrings and encoded server-side. The response carries the created\nSecret's metadata only, not its data.\n**Access policy**: Authenticated user.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      namespace: v.string(),
      Annotations: v.optional(v.record(v.string(), v.string())),
      Data: v.optional(v.record(v.string(), v.string())),
      Labels: v.optional(v.record(v.string(), v.string())),
      Name: v.optional(v.string()),
      SecretType: v.optional(v.string()),
    }),
  )
  .output(KubernetesK8sSecretSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdNamespacesNamespaceSecretsSecret = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/namespaces/{namespace}/secrets/{secret}',
    tags: ['kubernetes'],
    summary: 'Get a Secret',
    description:
      'Get a Secret by name for a given namespace.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      namespace: v.string(),
      secret: v.string(),
    }),
  )
  .output(KubernetesK8sSecretSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKubernetesIdNamespacesNamespaceSecretsSecret = os
  .route({
    method: 'PUT',
    path: '/kubernetes/{id}/namespaces/{namespace}/secrets/{secret}',
    tags: ['kubernetes'],
    summary: 'Update a Secret',
    description:
      "Update a Secret in the given namespace. A nil field leaves the live value\nuntouched, so an empty map clears it, and the secret type cannot be\nchanged. The response carries the updated Secret's metadata only.\n**Access policy**: Authenticated user.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteKubernetesIdNamespacesNamespaceSecretsSecret = os
  .route({
    method: 'DELETE',
    path: '/kubernetes/{id}/namespaces/{namespace}/secrets/{secret}',
    tags: ['kubernetes'],
    summary: 'Delete a Secret',
    description: 'Delete a Secret in the given namespace.\n**Access policy**: Authenticated user.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      namespace: v.string(),
      secret: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdNamespacesNamespaceServiceAccountsName = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/namespaces/{namespace}/service_accounts/{name}',
    tags: ['kubernetes'],
    summary: 'Get a kubernetes service account',
    description:
      'Get a kubernetes service account in the given namespace.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      namespace: v.string(),
      name: v.string(),
    }),
  )
  .output(KubernetesK8sServiceAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKubernetesIdNamespacesNamespaceServiceAccountsNameImagePullSecrets = os
  .route({
    method: 'PUT',
    path: '/kubernetes/{id}/namespaces/{namespace}/service_accounts/{name}/image_pull_secrets',
    tags: ['kubernetes'],
    summary: 'Update image pull secrets for a service account',
    description:
      'Replace the imagePullSecrets list on a service account with the provided list.\n**Access policy**: Authenticated user.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      namespace: v.string(),
      name: v.string(),
      secretNames: v.optional(v.array(v.string())),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdNamespacesNamespaceServices = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/namespaces/{namespace}/services',
    tags: ['kubernetes'],
    summary: 'Get a list of services for a given namespace',
    description:
      'Get a list of services for a given namespace.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      namespace: v.string(),
    }),
  )
  .output(v.array(KubernetesK8sServiceInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKubernetesIdNamespacesNamespaceServices = os
  .route({
    method: 'POST',
    path: '/kubernetes/{id}/namespaces/{namespace}/services',
    tags: ['kubernetes'],
    summary: 'Create a service',
    description:
      'Create a service within a given namespace\n**Access policy**: Authenticated user.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKubernetesIdNamespacesNamespaceServices = os
  .route({
    method: 'PUT',
    path: '/kubernetes/{id}/namespaces/{namespace}/services',
    tags: ['kubernetes'],
    summary: 'Update a service',
    description:
      'Update a service within a given namespace.\n**Access policy**: Authenticated user.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKubernetesIdNamespacesNamespaceSystem = os
  .route({
    method: 'PUT',
    path: '/kubernetes/{id}/namespaces/{namespace}/system',
    tags: ['kubernetes'],
    summary: 'Toggle the system state for a namespace',
    description:
      'Toggle the system state for a namespace\n**Access policy**: Administrator or environment administrator.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdNamespacesNamespaceVolumes = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/namespaces/{namespace}/volumes',
    tags: ['kubernetes'],
    summary: 'Get Kubernetes volumes within a namespace in the given Portainer environment',
    description:
      'Get a list of kubernetes volumes within the specified namespace in the given environment (Endpoint). The Endpoint ID must be a valid Portainer environment identifier.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      namespace: v.string(),
      withApplications: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.record(v.string(), KubernetesK8sVolumeInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdNamespacesCount = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/namespaces/count',
    tags: ['kubernetes'],
    summary:
      'Get the total number of kubernetes namespaces within the given Portainer environment.',
    description:
      "Get the total number of kubernetes namespaces within the given environment, including the system namespaces. The total count depends on the user's role and permissions.\n**Access policy**: Authenticated user.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.pipe(v.number(), v.integer()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdNodes = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/nodes',
    tags: ['kubernetes'],
    summary: 'Get Kubernetes cluster nodes',
    description:
      'Returns the list of Kubernetes nodes for the selected environment.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(KubernetesKubernetesNodeResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKubernetesIdNodesNameDrain = os
  .route({
    method: 'POST',
    path: '/kubernetes/{id}/nodes/{name}/drain',
    tags: ['kubernetes'],
    summary: 'Drain a Kubernetes node',
    description:
      'Drain a Kubernetes node by safely evicting all pods from the node, preparing it for maintenance or removal\n**Access policy**: authenticated',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdNodesLimits = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/nodes_limits',
    tags: ['kubernetes'],
    summary: 'Get CPU and memory limits of all nodes within k8s cluster',
    description:
      'Get CPU and memory limits of all nodes within k8s cluster.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(PortainerK8sNodesLimitsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdPersistentVolumeClaims = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/persistent_volume_claims',
    tags: ['kubernetes'],
    summary: 'Get all PersistentVolumeClaims',
    description:
      'Get a list of all PersistentVolumeClaims within the given environment. Scoped by namespace for non-admin users.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(KubernetesK8sPersistentVolumeClaimSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKubernetesIdPersistentVolumeClaimsDelete = os
  .route({
    method: 'POST',
    path: '/kubernetes/{id}/persistent_volume_claims/delete',
    tags: ['kubernetes'],
    summary: 'Delete PersistentVolumeClaims',
    description:
      'Delete the provided list of PersistentVolumeClaims.\n**Access policy**: Authenticated user.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKubernetesIdPersistentVolumeClaimsResize = os
  .route({
    method: 'PUT',
    path: '/kubernetes/{id}/persistent_volume_claims/resize',
    tags: ['kubernetes'],
    summary: 'Resize a PersistentVolumeClaim',
    description:
      'Resize a PVC to a new size. The StorageClass must support volume expansion.\n**Access policy**: Authenticated user.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.optional(v.string()),
      namespace: v.optional(v.string()),
      newSize: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdPersistentVolumes = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/persistent_volumes',
    tags: ['kubernetes'],
    summary: 'Get all PersistentVolumes in the cluster',
    description:
      'Get a list of all PersistentVolumes in the given environment.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(KubernetesK8sPersistentVolumeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdPersistentVolumesName = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/persistent_volumes/{name}',
    tags: ['kubernetes'],
    summary: 'Get a specific PersistentVolume',
    description:
      'Get a PersistentVolume by name in the given environment.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.string(),
    }),
  )
  .output(KubernetesK8sPersistentVolumeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKubernetesIdPersistentVolumesDelete = os
  .route({
    method: 'POST',
    path: '/kubernetes/{id}/persistent_volumes/delete',
    tags: ['kubernetes'],
    summary: 'Delete PersistentVolumes',
    description:
      'Delete the provided list of PersistentVolumes.\n**Access policy**: Authenticated user.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKubernetesIdPersistentVolumesReclaimPolicy = os
  .route({
    method: 'PUT',
    path: '/kubernetes/{id}/persistent_volumes/reclaim_policy',
    tags: ['kubernetes'],
    summary: 'Update reclaim policy of a PersistentVolume',
    description:
      'Update the reclaim policy of a PersistentVolume.\n**Access policy**: Authenticated user.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.optional(v.string()),
      reclaimPolicy: v.optional(V1PersistentVolumeReclaimPolicySchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdPods = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/pods',
    tags: ['kubernetes'],
    summary: 'Get Kubernetes pods',
    description:
      'Get the list of Kubernetes pods across all namespaces the user can access.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      labelSelector: v.optional(v.string()),
      fieldSelector: v.optional(v.string()),
    }),
  )
  .output(KubernetesKubernetesPodListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdRbacEnabled = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/rbac_enabled',
    tags: ['kubernetes'],
    summary: 'Check if RBAC is enabled',
    description:
      'Check if RBAC is enabled in the specified Kubernetes cluster.\n**Access policy**: Authenticated user.',
    successDescription: 'RBAC status',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKubernetesIdRoleBindingsDelete = os
  .route({
    method: 'POST',
    path: '/kubernetes/{id}/role_bindings/delete',
    tags: ['kubernetes'],
    summary: 'Delete role bindings',
    description:
      'Delete the provided list of role bindings.\n**Access policy**: Authenticated user.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdRolebindings = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/rolebindings',
    tags: ['kubernetes'],
    summary: 'Get a list of kubernetes role bindings',
    description:
      'Get a list of kubernetes role bindings that the user has access to.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(KubernetesK8sRoleBindingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdRoles = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/roles',
    tags: ['kubernetes'],
    summary: 'Get a list of kubernetes roles',
    description:
      'Get a list of kubernetes roles that the user has access to.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(KubernetesK8sRoleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKubernetesIdRolesDelete = os
  .route({
    method: 'POST',
    path: '/kubernetes/{id}/roles/delete',
    tags: ['kubernetes'],
    summary: 'Delete roles',
    description: 'Delete the provided list of roles.\n**Access policy**: Authenticated user.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdSecrets = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/secrets',
    tags: ['kubernetes'],
    summary: 'Get a list of Secrets',
    description:
      'Get a list of Secrets for a given namespace. If isUsed is set to true, information about the applications that use the secrets is also returned.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      isUsed: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  )
  .output(v.array(KubernetesK8sSecretSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdSecretsCount = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/secrets/count',
    tags: ['kubernetes'],
    summary: 'Get Secrets count',
    description:
      'Get the count of Secrets across all namespaces that the user has access to.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.pipe(v.number(), v.integer()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKubernetesIdServiceAccountsDelete = os
  .route({
    method: 'POST',
    path: '/kubernetes/{id}/service_accounts/delete',
    tags: ['kubernetes'],
    summary: 'Delete service accounts',
    description:
      'Delete the provided list of service accounts.\n**Access policy**: Authenticated user.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdServiceaccounts = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/serviceaccounts',
    tags: ['kubernetes'],
    summary: 'Get a list of kubernetes service accounts',
    description:
      'Get a list of kubernetes service accounts that the user has access to.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(KubernetesK8sServiceAccountSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdServices = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/services',
    tags: ['kubernetes'],
    summary: 'Get a list of services',
    description:
      'Get a list of services that the user has access to.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      withApplications: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.array(KubernetesK8sServiceInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdServicesCount = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/services/count',
    tags: ['kubernetes'],
    summary: 'Get services count',
    description:
      'Get the count of services that the user has access to.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.pipe(v.number(), v.integer()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKubernetesIdServicesDelete = os
  .route({
    method: 'POST',
    path: '/kubernetes/{id}/services/delete',
    tags: ['kubernetes'],
    summary: 'Delete services',
    description: 'Delete the provided list of services.\n**Access policy**: Authenticated user.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdStorageClasses = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/storage_classes',
    tags: ['kubernetes'],
    summary: 'Get all StorageClasses',
    description:
      'Get a list of all StorageClasses in the given environment.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(KubernetesK8sStorageClassSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdStorageClassesName = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/storage_classes/{name}',
    tags: ['kubernetes'],
    summary: 'Get a specific StorageClass',
    description:
      'Get a StorageClass by name in the given environment.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.string(),
    }),
  )
  .output(KubernetesK8sStorageClassSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKubernetesIdStorageClassesNameDefault = os
  .route({
    method: 'PUT',
    path: '/kubernetes/{id}/storage_classes/{name}/default',
    tags: ['kubernetes'],
    summary: 'Set a StorageClass as default',
    description:
      'Set the specified StorageClass as the cluster default, removing default from any other.\n**Access policy**: Authenticated user.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKubernetesIdStorageClassesDelete = os
  .route({
    method: 'POST',
    path: '/kubernetes/{id}/storage_classes/delete',
    tags: ['kubernetes'],
    summary: 'Delete StorageClasses',
    description:
      'Delete the provided list of StorageClasses.\n**Access policy**: Authenticated user.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdVersion = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/version',
    tags: ['kubernetes'],
    summary: 'Get the Kubernetes cluster version and Portainer-relevant capabilities',
    description:
      "Get the Kubernetes cluster version (major, minor, gitVersion, ...)\nas reported by the cluster's discovery API, augmented with capability\nflags Portainer uses to gate UI features (e.g. supportsPodRestart).\n**Access policy**: Authenticated user.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(KubernetesKubernetesVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdVolumes = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/volumes',
    tags: ['kubernetes'],
    summary: 'Get Kubernetes volumes within the given Portainer environment',
    description:
      'Get a list of all kubernetes volumes within the given environment (Endpoint). The Endpoint ID must be a valid Portainer environment identifier.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      withApplications: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.record(v.string(), KubernetesK8sVolumeInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdVolumesNamespaceVolume = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/volumes/{namespace}/{volume}',
    tags: ['kubernetes'],
    summary: 'Get a Kubernetes volume within the given Portainer environment',
    description:
      'Get a Kubernetes volume within the given environment (Endpoint). The Endpoint ID must be a valid Portainer environment identifier.\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      namespace: v.string(),
      volume: v.string(),
    }),
  )
  .output(KubernetesK8sVolumeInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesIdVolumesCount = os
  .route({
    method: 'GET',
    path: '/kubernetes/{id}/volumes/count',
    tags: ['kubernetes'],
    summary: 'Get the total number of kubernetes volumes within the given Portainer environment.',
    description:
      "Get the total number of kubernetes volumes within the given environment (Endpoint). The total count depends on the user's role and permissions. The Endpoint ID must be a valid Portainer environment identifier.\n**Access policy**: Authenticated user.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.pipe(v.number(), v.integer()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKubernetesConfig = os
  .route({
    method: 'GET',
    path: '/kubernetes/config',
    tags: ['kubernetes'],
    summary: 'Generate a kubeconfig file',
    description:
      'Generate a kubeconfig file that allows a client to communicate with the Kubernetes API server\n**Access policy**: Authenticated user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ids: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      excludeIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
