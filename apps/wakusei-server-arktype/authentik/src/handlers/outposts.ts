import { os } from '@orpc/server'
import { type } from 'arktype'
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

export const getOutpostsInstances = os
  .route({
    method: 'GET',
    path: '/outposts/instances/',
    tags: ['outposts'],
    description: 'Outpost Viewset',
  })
  .input(
    type({
      'managed__icontains?': type('string'),
      'managed__iexact?': type('string'),
      'name__icontains?': type('string'),
      'name__iexact?': type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'providers__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'providers_by_pk?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'search?': type('string'),
      'service_connection__name__icontains?': type('string'),
      'service_connection__name__iexact?': type('string'),
    }),
  )
  .output(PaginatedOutpostListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOutpostsInstances = os
  .route({
    method: 'POST',
    path: '/outposts/instances/',
    tags: ['outposts'],
    description: 'Outpost Viewset',
    successStatus: 201,
  })
  .input(OutpostRequestSchema)
  .output(OutpostSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOutpostsInstancesUuid = os
  .route({
    method: 'GET',
    path: '/outposts/instances/{uuid}/',
    tags: ['outposts'],
    description: 'Outpost Viewset',
  })
  .input(type({ uuid: type('string.uuid') }))
  .output(OutpostSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOutpostsInstancesUuid = os
  .route({
    method: 'PUT',
    path: '/outposts/instances/{uuid}/',
    tags: ['outposts'],
    description: 'Outpost Viewset',
  })
  .input(
    type({
      uuid: type('string.uuid'),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      type: OutpostTypeEnumSchema,
      providers: type('number.integer[]'),
      'service_connection?': type('string.uuid | null').describe(
        'Select Service-Connection authentik should use to manage this outpost. Leave empty if authentik should not handle the deployment.',
      ),
      config: type({ '[string]': 'unknown' }),
      'managed?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe(
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        ),
    }),
  )
  .output(OutpostSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOutpostsInstancesUuid = os
  .route({
    method: 'DELETE',
    path: '/outposts/instances/{uuid}/',
    tags: ['outposts'],
    description: 'Outpost Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(type({ uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOutpostsInstancesUuid = os
  .route({
    method: 'PATCH',
    path: '/outposts/instances/{uuid}/',
    tags: ['outposts'],
    description: 'Outpost Viewset',
  })
  .input(
    type({
      uuid: type('string.uuid'),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'type?': OutpostTypeEnumSchema,
      'providers?': type('number.integer[]'),
      'service_connection?': type('string.uuid | null').describe(
        'Select Service-Connection authentik should use to manage this outpost. Leave empty if authentik should not handle the deployment.',
      ),
      'config?': type({ '[string]': 'unknown' }),
      'managed?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe(
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        ),
    }),
  )
  .output(OutpostSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOutpostsInstancesUuidHealth = os
  .route({
    method: 'GET',
    path: '/outposts/instances/{uuid}/health/',
    tags: ['outposts'],
    description: 'Get outposts current health',
  })
  .input(
    type({
      uuid: type('string.uuid'),
      'managed__icontains?': type('string'),
      'managed__iexact?': type('string'),
      'name__icontains?': type('string'),
      'name__iexact?': type('string'),
      'ordering?': type('string'),
      'providers__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'providers_by_pk?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'search?': type('string'),
      'service_connection__name__icontains?': type('string'),
      'service_connection__name__iexact?': type('string'),
    }),
  )
  .output(type(OutpostHealthSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOutpostsInstancesUuidRebuildPermissions = os
  .route({
    method: 'POST',
    path: '/outposts/instances/{uuid}/rebuild_permissions/',
    tags: ['outposts'],
    description: "Delete and recreate all permissions of the outpost's service account",
    successStatus: 204,
    successDescription: 'Permissions rebuilt',
  })
  .input(type({ uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOutpostsInstancesUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/outposts/instances/{uuid}/used_by/',
    tags: ['outposts'],
    description: 'Get a list of all objects that use this object',
  })
  .input(type({ uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOutpostsInstancesDefaultSettings = os
  .route({
    method: 'GET',
    path: '/outposts/instances/default_settings/',
    tags: ['outposts'],
    description: 'Global default outpost config',
  })
  .output(OutpostDefaultConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOutpostsLdap = os
  .route({
    method: 'GET',
    path: '/outposts/ldap/',
    tags: ['outposts'],
    description: 'LDAPProvider Viewset',
  })
  .input(
    type({
      'name?': type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
    }),
  )
  .output(PaginatedLDAPOutpostConfigListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOutpostsLdapIdCheckAccess = os
  .route({
    method: 'GET',
    path: '/outposts/ldap/{id}/check_access/',
    tags: ['outposts'],
    description: 'Check access to a single application by slug',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'app_slug?': type('string'),
    }),
  )
  .output(LDAPCheckAccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOutpostsProxy = os
  .route({
    method: 'GET',
    path: '/outposts/proxy/',
    tags: ['outposts'],
    description: 'ProxyProvider Viewset',
  })
  .input(
    type({
      'name?': type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
    }),
  )
  .output(PaginatedProxyOutpostConfigListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOutpostsRadius = os
  .route({
    method: 'GET',
    path: '/outposts/radius/',
    tags: ['outposts'],
    description: 'RadiusProvider Viewset',
  })
  .input(
    type({
      'name?': type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
    }),
  )
  .output(PaginatedRadiusOutpostConfigListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOutpostsRadiusIdCheckAccess = os
  .route({
    method: 'GET',
    path: '/outposts/radius/{id}/check_access/',
    tags: ['outposts'],
    description: 'Check access to a single application by slug',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'app_slug?': type('string'),
    }),
  )
  .output(RadiusCheckAccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOutpostsServiceConnectionsAll = os
  .route({
    method: 'GET',
    path: '/outposts/service_connections/all/',
    tags: ['outposts'],
    description: 'ServiceConnection Viewset',
  })
  .input(
    type({
      'name?': type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
    }),
  )
  .output(PaginatedServiceConnectionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOutpostsServiceConnectionsAllUuid = os
  .route({
    method: 'GET',
    path: '/outposts/service_connections/all/{uuid}/',
    tags: ['outposts'],
    description: 'ServiceConnection Viewset',
  })
  .input(type({ uuid: type('string.uuid') }))
  .output(ServiceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOutpostsServiceConnectionsAllUuid = os
  .route({
    method: 'DELETE',
    path: '/outposts/service_connections/all/{uuid}/',
    tags: ['outposts'],
    description: 'ServiceConnection Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(type({ uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOutpostsServiceConnectionsAllUuidState = os
  .route({
    method: 'GET',
    path: '/outposts/service_connections/all/{uuid}/state/',
    tags: ['outposts'],
    description: "Get the service connection's state",
  })
  .input(type({ uuid: type('string.uuid') }))
  .output(ServiceConnectionStateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOutpostsServiceConnectionsAllUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/outposts/service_connections/all/{uuid}/used_by/',
    tags: ['outposts'],
    description: 'Get a list of all objects that use this object',
  })
  .input(type({ uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOutpostsServiceConnectionsAllTypes = os
  .route({
    method: 'GET',
    path: '/outposts/service_connections/all/types/',
    tags: ['outposts'],
    description: 'Get all creatable types',
  })
  .output(type(TypeCreateSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOutpostsServiceConnectionsDocker = os
  .route({
    method: 'GET',
    path: '/outposts/service_connections/docker/',
    tags: ['outposts'],
    description: 'DockerServiceConnection Viewset',
  })
  .input(
    type({
      'local?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'name?': type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
      'tls_authentication?': type('string.uuid'),
      'tls_verification?': type('string.uuid'),
      'url?': type('string'),
    }),
  )
  .output(PaginatedDockerServiceConnectionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOutpostsServiceConnectionsDocker = os
  .route({
    method: 'POST',
    path: '/outposts/service_connections/docker/',
    tags: ['outposts'],
    description: 'DockerServiceConnection Viewset',
    successStatus: 201,
  })
  .input(DockerServiceConnectionRequestSchema)
  .output(DockerServiceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOutpostsServiceConnectionsDockerUuid = os
  .route({
    method: 'GET',
    path: '/outposts/service_connections/docker/{uuid}/',
    tags: ['outposts'],
    description: 'DockerServiceConnection Viewset',
  })
  .input(type({ uuid: type('string.uuid') }))
  .output(DockerServiceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOutpostsServiceConnectionsDockerUuid = os
  .route({
    method: 'PUT',
    path: '/outposts/service_connections/docker/{uuid}/',
    tags: ['outposts'],
    description: 'DockerServiceConnection Viewset',
  })
  .input(
    type({
      uuid: type('string.uuid'),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'local?': type('boolean').describe(
        'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
      ),
      url: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          "Can be in the format of 'unix://<path>' when connecting to a local docker daemon, or 'https://<hostname>:2376' when connecting to a remote system.",
        ),
      'tls_verification?': type('string.uuid | null').describe(
        "CA which the endpoint's Certificate is verified against. Can be left empty for no validation.",
      ),
      'tls_authentication?': type('string.uuid | null').describe(
        'Certificate/Key used for authentication. Can be left empty for no authentication.',
      ),
    }),
  )
  .output(DockerServiceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOutpostsServiceConnectionsDockerUuid = os
  .route({
    method: 'DELETE',
    path: '/outposts/service_connections/docker/{uuid}/',
    tags: ['outposts'],
    description: 'DockerServiceConnection Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(type({ uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOutpostsServiceConnectionsDockerUuid = os
  .route({
    method: 'PATCH',
    path: '/outposts/service_connections/docker/{uuid}/',
    tags: ['outposts'],
    description: 'DockerServiceConnection Viewset',
  })
  .input(
    type({
      uuid: type('string.uuid'),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'local?': type('boolean').describe(
        'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
      ),
      'url?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          "Can be in the format of 'unix://<path>' when connecting to a local docker daemon, or 'https://<hostname>:2376' when connecting to a remote system.",
        ),
      'tls_verification?': type('string.uuid | null').describe(
        "CA which the endpoint's Certificate is verified against. Can be left empty for no validation.",
      ),
      'tls_authentication?': type('string.uuid | null').describe(
        'Certificate/Key used for authentication. Can be left empty for no authentication.',
      ),
    }),
  )
  .output(DockerServiceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOutpostsServiceConnectionsDockerUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/outposts/service_connections/docker/{uuid}/used_by/',
    tags: ['outposts'],
    description: 'Get a list of all objects that use this object',
  })
  .input(type({ uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOutpostsServiceConnectionsKubernetes = os
  .route({
    method: 'GET',
    path: '/outposts/service_connections/kubernetes/',
    tags: ['outposts'],
    description: 'KubernetesServiceConnection Viewset',
  })
  .input(
    type({
      'local?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'name?': type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
    }),
  )
  .output(PaginatedKubernetesServiceConnectionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOutpostsServiceConnectionsKubernetes = os
  .route({
    method: 'POST',
    path: '/outposts/service_connections/kubernetes/',
    tags: ['outposts'],
    description: 'KubernetesServiceConnection Viewset',
    successStatus: 201,
  })
  .input(KubernetesServiceConnectionRequestSchema)
  .output(KubernetesServiceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOutpostsServiceConnectionsKubernetesUuid = os
  .route({
    method: 'GET',
    path: '/outposts/service_connections/kubernetes/{uuid}/',
    tags: ['outposts'],
    description: 'KubernetesServiceConnection Viewset',
  })
  .input(type({ uuid: type('string.uuid') }))
  .output(KubernetesServiceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOutpostsServiceConnectionsKubernetesUuid = os
  .route({
    method: 'PUT',
    path: '/outposts/service_connections/kubernetes/{uuid}/',
    tags: ['outposts'],
    description: 'KubernetesServiceConnection Viewset',
  })
  .input(
    type({
      uuid: type('string.uuid'),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'local?': type('boolean').describe(
        'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
      ),
      'kubeconfig?': type({ '[string]': 'unknown' }).describe(
        'Paste your kubeconfig here. authentik will automatically use the currently selected context.',
      ),
      'verify_ssl?': type('boolean').describe(
        'Verify SSL Certificates of the Kubernetes API endpoint',
      ),
    }),
  )
  .output(KubernetesServiceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOutpostsServiceConnectionsKubernetesUuid = os
  .route({
    method: 'DELETE',
    path: '/outposts/service_connections/kubernetes/{uuid}/',
    tags: ['outposts'],
    description: 'KubernetesServiceConnection Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(type({ uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOutpostsServiceConnectionsKubernetesUuid = os
  .route({
    method: 'PATCH',
    path: '/outposts/service_connections/kubernetes/{uuid}/',
    tags: ['outposts'],
    description: 'KubernetesServiceConnection Viewset',
  })
  .input(
    type({
      uuid: type('string.uuid'),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'local?': type('boolean').describe(
        'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
      ),
      'kubeconfig?': type({ '[string]': 'unknown' }).describe(
        'Paste your kubeconfig here. authentik will automatically use the currently selected context.',
      ),
      'verify_ssl?': type('boolean').describe(
        'Verify SSL Certificates of the Kubernetes API endpoint',
      ),
    }),
  )
  .output(KubernetesServiceConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOutpostsServiceConnectionsKubernetesUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/outposts/service_connections/kubernetes/{uuid}/used_by/',
    tags: ['outposts'],
    description: 'Get a list of all objects that use this object',
  })
  .input(type({ uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
