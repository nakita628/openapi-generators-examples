import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DockerServiceConnectionRequestSchema,
  DockerServiceConnectionSchema,
  KubernetesServiceConnectionRequestSchema,
  KubernetesServiceConnectionSchema,
  LDAPCheckAccessSchema,
  OutpostDefaultConfigSchema,
  OutpostHealthSchema,
  OutpostRequestSchema,
  OutpostSchema,
  OutpostTypeEnumSchema,
  PaginatedDockerServiceConnectionListSchema,
  PaginatedKubernetesServiceConnectionListSchema,
  PaginatedLDAPOutpostConfigListSchema,
  PaginatedOutpostListSchema,
  PaginatedProxyOutpostConfigListSchema,
  PaginatedRadiusOutpostConfigListSchema,
  PaginatedServiceConnectionListSchema,
  RadiusCheckAccessSchema,
  ServiceConnectionSchema,
  ServiceConnectionStateSchema,
  TypeCreateSchema,
  UsedBySchema,
} from '../components'

const t = initTRPC.create()

export const outpostsRouter = t.router({
  getOutpostsInstances: t.procedure
    .input(
      z.object({
        managed__icontains: z.string().exactOptional(),
        managed__iexact: z.string().exactOptional(),
        name__icontains: z.string().exactOptional(),
        name__iexact: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        providers__isnull: z.boolean().exactOptional(),
        providers_by_pk: z.array(z.int()).exactOptional(),
        search: z.string().exactOptional(),
        service_connection__name__icontains: z.string().exactOptional(),
        service_connection__name__iexact: z.string().exactOptional(),
      }),
    )
    .output(PaginatedOutpostListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOutpostsInstances: t.procedure
    .input(OutpostRequestSchema)
    .output(OutpostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsInstancesUuid: t.procedure
    .input(z.object({ uuid: z.uuid() }))
    .output(OutpostSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOutpostsInstancesUuid: t.procedure
    .input(
      z.object({
        uuid: z.uuid(),
        name: z.string().min(1),
        type: OutpostTypeEnumSchema,
        providers: z.array(z.int()),
        service_connection: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Select Service-Connection authentik should use to manage this outpost. Leave empty if authentik should not handle the deployment.',
          })
          .exactOptional(),
        config: z.record(z.string(), z.any()),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
      }),
    )
    .output(OutpostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOutpostsInstancesUuid: t.procedure.input(z.object({ uuid: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchOutpostsInstancesUuid: t.procedure
    .input(
      z.object({
        uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        type: OutpostTypeEnumSchema.exactOptional(),
        providers: z.array(z.int()).exactOptional(),
        service_connection: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Select Service-Connection authentik should use to manage this outpost. Leave empty if authentik should not handle the deployment.',
          })
          .exactOptional(),
        config: z.record(z.string(), z.any()).exactOptional(),
        managed: z
          .string()
          .min(1)
          .nullable()
          .meta({
            description:
              'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          })
          .exactOptional(),
      }),
    )
    .output(OutpostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsInstancesUuidHealth: t.procedure
    .input(
      z.object({
        managed__icontains: z.string().exactOptional(),
        managed__iexact: z.string().exactOptional(),
        name__icontains: z.string().exactOptional(),
        name__iexact: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        providers__isnull: z.boolean().exactOptional(),
        providers_by_pk: z.array(z.int()).exactOptional(),
        search: z.string().exactOptional(),
        service_connection__name__icontains: z.string().exactOptional(),
        service_connection__name__iexact: z.string().exactOptional(),
        uuid: z.uuid(),
      }),
    )
    .output(z.array(OutpostHealthSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOutpostsInstancesUuidRebuildPermissions: t.procedure
    .input(z.object({ uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsInstancesUuidUsedBy: t.procedure
    .input(z.object({ uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsInstancesDefaultSettings: t.procedure.output(OutpostDefaultConfigSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOutpostsLdap: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedLDAPOutpostConfigListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsLdapIdCheckAccess: t.procedure
    .input(z.object({ app_slug: z.string().exactOptional(), id: z.int() }))
    .output(LDAPCheckAccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsProxy: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedProxyOutpostConfigListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsRadius: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedRadiusOutpostConfigListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsRadiusIdCheckAccess: t.procedure
    .input(z.object({ app_slug: z.string().exactOptional(), id: z.int() }))
    .output(RadiusCheckAccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsServiceConnectionsAll: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedServiceConnectionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsServiceConnectionsAllUuid: t.procedure
    .input(z.object({ uuid: z.uuid() }))
    .output(ServiceConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOutpostsServiceConnectionsAllUuid: t.procedure
    .input(z.object({ uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsServiceConnectionsAllUuidState: t.procedure
    .input(z.object({ uuid: z.uuid() }))
    .output(ServiceConnectionStateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsServiceConnectionsAllUuidUsedBy: t.procedure
    .input(z.object({ uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsServiceConnectionsAllTypes: t.procedure.output(z.array(TypeCreateSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOutpostsServiceConnectionsDocker: t.procedure
    .input(
      z.object({
        local: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        tls_authentication: z.uuid().exactOptional(),
        tls_verification: z.uuid().exactOptional(),
        url: z.string().exactOptional(),
      }),
    )
    .output(PaginatedDockerServiceConnectionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOutpostsServiceConnectionsDocker: t.procedure
    .input(DockerServiceConnectionRequestSchema)
    .output(DockerServiceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsServiceConnectionsDockerUuid: t.procedure
    .input(z.object({ uuid: z.uuid() }))
    .output(DockerServiceConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOutpostsServiceConnectionsDockerUuid: t.procedure
    .input(
      z.object({
        uuid: z.uuid(),
        name: z.string().min(1),
        local: z
          .boolean()
          .meta({
            description:
              'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
          })
          .exactOptional(),
        url: z
          .string()
          .min(1)
          .meta({
            description:
              "Can be in the format of 'unix://<path>' when connecting to a local docker daemon, or 'https://<hostname>:2376' when connecting to a remote system.",
          }),
        tls_verification: z
          .uuid()
          .nullable()
          .meta({
            description:
              "CA which the endpoint's Certificate is verified against. Can be left empty for no validation.",
          })
          .exactOptional(),
        tls_authentication: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Certificate/Key used for authentication. Can be left empty for no authentication.',
          })
          .exactOptional(),
      }),
    )
    .output(DockerServiceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOutpostsServiceConnectionsDockerUuid: t.procedure
    .input(z.object({ uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOutpostsServiceConnectionsDockerUuid: t.procedure
    .input(
      z.object({
        uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        local: z
          .boolean()
          .meta({
            description:
              'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
          })
          .exactOptional(),
        url: z
          .string()
          .min(1)
          .meta({
            description:
              "Can be in the format of 'unix://<path>' when connecting to a local docker daemon, or 'https://<hostname>:2376' when connecting to a remote system.",
          })
          .exactOptional(),
        tls_verification: z
          .uuid()
          .nullable()
          .meta({
            description:
              "CA which the endpoint's Certificate is verified against. Can be left empty for no validation.",
          })
          .exactOptional(),
        tls_authentication: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Certificate/Key used for authentication. Can be left empty for no authentication.',
          })
          .exactOptional(),
      }),
    )
    .output(DockerServiceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsServiceConnectionsDockerUuidUsedBy: t.procedure
    .input(z.object({ uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsServiceConnectionsKubernetes: t.procedure
    .input(
      z.object({
        local: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedKubernetesServiceConnectionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOutpostsServiceConnectionsKubernetes: t.procedure
    .input(KubernetesServiceConnectionRequestSchema)
    .output(KubernetesServiceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsServiceConnectionsKubernetesUuid: t.procedure
    .input(z.object({ uuid: z.uuid() }))
    .output(KubernetesServiceConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOutpostsServiceConnectionsKubernetesUuid: t.procedure
    .input(
      z.object({
        uuid: z.uuid(),
        name: z.string().min(1),
        local: z
          .boolean()
          .meta({
            description:
              'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
          })
          .exactOptional(),
        kubeconfig: z
          .record(z.string(), z.any())
          .meta({
            description:
              'Paste your kubeconfig here. authentik will automatically use the currently selected context.',
          })
          .exactOptional(),
        verify_ssl: z
          .boolean()
          .meta({ description: 'Verify SSL Certificates of the Kubernetes API endpoint' })
          .exactOptional(),
      }),
    )
    .output(KubernetesServiceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOutpostsServiceConnectionsKubernetesUuid: t.procedure
    .input(z.object({ uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOutpostsServiceConnectionsKubernetesUuid: t.procedure
    .input(
      z.object({
        uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        local: z
          .boolean()
          .meta({
            description:
              'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
          })
          .exactOptional(),
        kubeconfig: z
          .record(z.string(), z.any())
          .meta({
            description:
              'Paste your kubeconfig here. authentik will automatically use the currently selected context.',
          })
          .exactOptional(),
        verify_ssl: z
          .boolean()
          .meta({ description: 'Verify SSL Certificates of the Kubernetes API endpoint' })
          .exactOptional(),
      }),
    )
    .output(KubernetesServiceConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsServiceConnectionsKubernetesUuidUsedBy: t.procedure
    .input(z.object({ uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
