import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      managed__icontains: v.optional(v.string()),
      managed__iexact: v.optional(v.string()),
      name__icontains: v.optional(v.string()),
      name__iexact: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      providers__isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      providers_by_pk: v.optional(
        v.pipe(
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
      search: v.optional(v.string()),
      service_connection__name__icontains: v.optional(v.string()),
      service_connection__name__iexact: v.optional(v.string()),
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
  .input(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      type: OutpostTypeEnumSchema,
      providers: v.array(v.pipe(v.number(), v.integer())),
      service_connection: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Select Service-Connection authentik should use to manage this outpost. Leave empty if authentik should not handle the deployment.',
          ),
        ),
      ),
      config: v.record(v.string(), v.any()),
      managed: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
          v.description(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        ),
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
  .input(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOutpostsInstancesUuid = os
  .route({
    method: 'PATCH',
    path: '/outposts/instances/{uuid}/',
    tags: ['outposts'],
    description: 'Outpost Viewset',
  })
  .input(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      type: v.optional(OutpostTypeEnumSchema),
      providers: v.optional(v.array(v.pipe(v.number(), v.integer()))),
      service_connection: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Select Service-Connection authentik should use to manage this outpost. Leave empty if authentik should not handle the deployment.',
          ),
        ),
      ),
      config: v.optional(v.record(v.string(), v.any())),
      managed: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
          v.description(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        ),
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
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      managed__icontains: v.optional(v.string()),
      managed__iexact: v.optional(v.string()),
      name__icontains: v.optional(v.string()),
      name__iexact: v.optional(v.string()),
      ordering: v.optional(v.string()),
      providers__isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      providers_by_pk: v.optional(
        v.pipe(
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
      search: v.optional(v.string()),
      service_connection__name__icontains: v.optional(v.string()),
      service_connection__name__iexact: v.optional(v.string()),
    }),
  )
  .output(v.array(OutpostHealthSchema))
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
  .input(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOutpostsInstancesUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/outposts/instances/{uuid}/used_by/',
    tags: ['outposts'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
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
    v.object({
      name: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      app_slug: v.optional(v.string()),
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
    v.object({
      name: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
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
    v.object({
      name: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      app_slug: v.optional(v.string()),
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
    v.object({
      name: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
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
  .input(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOutpostsServiceConnectionsAllUuidState = os
  .route({
    method: 'GET',
    path: '/outposts/service_connections/all/{uuid}/state/',
    tags: ['outposts'],
    description: "Get the service connection's state",
  })
  .input(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(ServiceConnectionStateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOutpostsServiceConnectionsAllUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/outposts/service_connections/all/{uuid}/used_by/',
    tags: ['outposts'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOutpostsServiceConnectionsAllTypes = os
  .route({
    method: 'GET',
    path: '/outposts/service_connections/all/types/',
    tags: ['outposts'],
    description: 'Get all creatable types',
  })
  .output(v.array(TypeCreateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOutpostsServiceConnectionsDocker = os
  .route({
    method: 'GET',
    path: '/outposts/service_connections/docker/',
    tags: ['outposts'],
    description: 'DockerServiceConnection Viewset',
  })
  .input(
    v.object({
      local: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      name: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
      tls_authentication: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      tls_verification: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      url: v.optional(v.string()),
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
  .input(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      local: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
          ),
        ),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          "Can be in the format of 'unix://<path>' when connecting to a local docker daemon, or 'https://<hostname>:2376' when connecting to a remote system.",
        ),
      ),
      tls_verification: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            "CA which the endpoint's Certificate is verified against. Can be left empty for no validation.",
          ),
        ),
      ),
      tls_authentication: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Certificate/Key used for authentication. Can be left empty for no authentication.',
          ),
        ),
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
  .input(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOutpostsServiceConnectionsDockerUuid = os
  .route({
    method: 'PATCH',
    path: '/outposts/service_connections/docker/{uuid}/',
    tags: ['outposts'],
    description: 'DockerServiceConnection Viewset',
  })
  .input(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      local: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
          ),
        ),
      ),
      url: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            "Can be in the format of 'unix://<path>' when connecting to a local docker daemon, or 'https://<hostname>:2376' when connecting to a remote system.",
          ),
        ),
      ),
      tls_verification: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            "CA which the endpoint's Certificate is verified against. Can be left empty for no validation.",
          ),
        ),
      ),
      tls_authentication: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Certificate/Key used for authentication. Can be left empty for no authentication.',
          ),
        ),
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
  .input(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOutpostsServiceConnectionsKubernetes = os
  .route({
    method: 'GET',
    path: '/outposts/service_connections/kubernetes/',
    tags: ['outposts'],
    description: 'KubernetesServiceConnection Viewset',
  })
  .input(
    v.object({
      local: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      name: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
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
  .input(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      local: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
          ),
        ),
      ),
      kubeconfig: v.optional(
        v.pipe(
          v.record(v.string(), v.any()),
          v.description(
            'Paste your kubeconfig here. authentik will automatically use the currently selected context.',
          ),
        ),
      ),
      verify_ssl: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Verify SSL Certificates of the Kubernetes API endpoint'),
        ),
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
  .input(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOutpostsServiceConnectionsKubernetesUuid = os
  .route({
    method: 'PATCH',
    path: '/outposts/service_connections/kubernetes/{uuid}/',
    tags: ['outposts'],
    description: 'KubernetesServiceConnection Viewset',
  })
  .input(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      local: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
          ),
        ),
      ),
      kubeconfig: v.optional(
        v.pipe(
          v.record(v.string(), v.any()),
          v.description(
            'Paste your kubeconfig here. authentik will automatically use the currently selected context.',
          ),
        ),
      ),
      verify_ssl: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Verify SSL Certificates of the Kubernetes API endpoint'),
        ),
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
  .input(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
