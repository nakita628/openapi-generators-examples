import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          managed__icontains: Schema.optionalKey(Schema.String),
          managed__iexact: Schema.optionalKey(Schema.String),
          name__icontains: Schema.optionalKey(Schema.String),
          name__iexact: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          providers__isnull: Schema.optionalKey(Schema.Boolean),
          providers_by_pk: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          search: Schema.optionalKey(Schema.String),
          service_connection__name__icontains: Schema.optionalKey(Schema.String),
          service_connection__name__iexact: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedOutpostListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOutpostsInstances: t.procedure
    .input(Schema.toStandardSchemaV1(OutpostRequestSchema))
    .output(Schema.toStandardSchemaV1(OutpostSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsInstancesUuid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(OutpostSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOutpostsInstancesUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          type: OutpostTypeEnumSchema,
          providers: Schema.Array(Schema.Number.check(Schema.isInt())),
          service_connection: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Select Service-Connection authentik should use to manage this outpost. Leave empty if authentik should not handle the deployment.',
            }),
          ),
          config: Schema.Record(Schema.String, Schema.Unknown),
          managed: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            ).annotate({
              description:
                'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OutpostSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOutpostsInstancesUuid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOutpostsInstancesUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          type: Schema.optionalKey(OutpostTypeEnumSchema),
          providers: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          service_connection: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Select Service-Connection authentik should use to manage this outpost. Leave empty if authentik should not handle the deployment.',
            }),
          ),
          config: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
          managed: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            ).annotate({
              description:
                'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OutpostSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsInstancesUuidHealth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          managed__icontains: Schema.optionalKey(Schema.String),
          managed__iexact: Schema.optionalKey(Schema.String),
          name__icontains: Schema.optionalKey(Schema.String),
          name__iexact: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          providers__isnull: Schema.optionalKey(Schema.Boolean),
          providers_by_pk: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          search: Schema.optionalKey(Schema.String),
          service_connection__name__icontains: Schema.optionalKey(Schema.String),
          service_connection__name__iexact: Schema.optionalKey(Schema.String),
          uuid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(OutpostHealthSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOutpostsInstancesUuidRebuildPermissions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsInstancesUuidUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsInstancesDefaultSettings: t.procedure
    .output(Schema.toStandardSchemaV1(OutpostDefaultConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsLdap: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedLDAPOutpostConfigListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsLdapIdCheckAccess: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_slug: Schema.optionalKey(Schema.String),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LDAPCheckAccessSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsProxy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedProxyOutpostConfigListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsRadius: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedRadiusOutpostConfigListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsRadiusIdCheckAccess: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_slug: Schema.optionalKey(Schema.String),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RadiusCheckAccessSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsServiceConnectionsAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedServiceConnectionListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsServiceConnectionsAllUuid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(ServiceConnectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOutpostsServiceConnectionsAllUuid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsServiceConnectionsAllUuidState: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(ServiceConnectionStateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsServiceConnectionsAllUuidUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsServiceConnectionsAllTypes: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(TypeCreateSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsServiceConnectionsDocker: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          local: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          tls_authentication: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          tls_verification: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          url: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedDockerServiceConnectionListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOutpostsServiceConnectionsDocker: t.procedure
    .input(Schema.toStandardSchemaV1(DockerServiceConnectionRequestSchema))
    .output(Schema.toStandardSchemaV1(DockerServiceConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsServiceConnectionsDockerUuid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(DockerServiceConnectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOutpostsServiceConnectionsDockerUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          local: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
            }),
          ),
          url: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({
            description:
              "Can be in the format of 'unix://<path>' when connecting to a local docker daemon, or 'https://<hostname>:2376' when connecting to a remote system.",
          }),
          tls_verification: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                "CA which the endpoint's Certificate is verified against. Can be left empty for no validation.",
            }),
          ),
          tls_authentication: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Certificate/Key used for authentication. Can be left empty for no authentication.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DockerServiceConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOutpostsServiceConnectionsDockerUuid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOutpostsServiceConnectionsDockerUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          local: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                "Can be in the format of 'unix://<path>' when connecting to a local docker daemon, or 'https://<hostname>:2376' when connecting to a remote system.",
            }),
          ),
          tls_verification: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                "CA which the endpoint's Certificate is verified against. Can be left empty for no validation.",
            }),
          ),
          tls_authentication: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Certificate/Key used for authentication. Can be left empty for no authentication.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DockerServiceConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsServiceConnectionsDockerUuidUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsServiceConnectionsKubernetes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          local: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedKubernetesServiceConnectionListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOutpostsServiceConnectionsKubernetes: t.procedure
    .input(Schema.toStandardSchemaV1(KubernetesServiceConnectionRequestSchema))
    .output(Schema.toStandardSchemaV1(KubernetesServiceConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsServiceConnectionsKubernetesUuid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(KubernetesServiceConnectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOutpostsServiceConnectionsKubernetesUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          local: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
            }),
          ),
          kubeconfig: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description:
                'Paste your kubeconfig here. authentik will automatically use the currently selected context.',
            }),
          ),
          verify_ssl: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Verify SSL Certificates of the Kubernetes API endpoint',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KubernetesServiceConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOutpostsServiceConnectionsKubernetesUuid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOutpostsServiceConnectionsKubernetesUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          local: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
            }),
          ),
          kubeconfig: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description:
                'Paste your kubeconfig here. authentik will automatically use the currently selected context.',
            }),
          ),
          verify_ssl: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Verify SSL Certificates of the Kubernetes API endpoint',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KubernetesServiceConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsServiceConnectionsKubernetesUuidUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
