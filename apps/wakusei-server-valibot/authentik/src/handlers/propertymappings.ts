import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  GoogleWorkspaceProviderMappingRequestSchema,
  GoogleWorkspaceProviderMappingSchema,
  KerberosSourcePropertyMappingRequestSchema,
  KerberosSourcePropertyMappingSchema,
  LDAPSourcePropertyMappingRequestSchema,
  LDAPSourcePropertyMappingSchema,
  MicrosoftEntraProviderMappingRequestSchema,
  MicrosoftEntraProviderMappingSchema,
  NotificationWebhookMappingRequestSchema,
  NotificationWebhookMappingSchema,
  OAuthSourcePropertyMappingRequestSchema,
  OAuthSourcePropertyMappingSchema,
  PaginatedGoogleWorkspaceProviderMappingListSchema,
  PaginatedKerberosSourcePropertyMappingListSchema,
  PaginatedLDAPSourcePropertyMappingListSchema,
  PaginatedMicrosoftEntraProviderMappingListSchema,
  PaginatedNotificationWebhookMappingListSchema,
  PaginatedOAuthSourcePropertyMappingListSchema,
  PaginatedPlexSourcePropertyMappingListSchema,
  PaginatedPropertyMappingListSchema,
  PaginatedRACPropertyMappingListSchema,
  PaginatedRadiusProviderPropertyMappingListSchema,
  PaginatedSAMLPropertyMappingListSchema,
  PaginatedSAMLSourcePropertyMappingListSchema,
  PaginatedSCIMMappingListSchema,
  PaginatedSCIMSourcePropertyMappingListSchema,
  PaginatedScopeMappingListSchema,
  PaginatedTelegramSourcePropertyMappingListSchema,
  PlexSourcePropertyMappingRequestSchema,
  PlexSourcePropertyMappingSchema,
  PropertyMappingSchema,
  PropertyMappingTestResultSchema,
  RACPropertyMappingRequestSchema,
  RACPropertyMappingSchema,
  RadiusProviderPropertyMappingRequestSchema,
  RadiusProviderPropertyMappingSchema,
  SAMLPropertyMappingRequestSchema,
  SAMLPropertyMappingSchema,
  SAMLSourcePropertyMappingRequestSchema,
  SAMLSourcePropertyMappingSchema,
  SCIMMappingRequestSchema,
  SCIMMappingSchema,
  SCIMSourcePropertyMappingRequestSchema,
  SCIMSourcePropertyMappingSchema,
  ScopeMappingRequestSchema,
  ScopeMappingSchema,
  TelegramSourcePropertyMappingRequestSchema,
  TelegramSourcePropertyMappingSchema,
  TypeCreateSchema,
  UsedBySchema,
} from '../components'

export const getPropertymappingsAll = os
  .route({
    method: 'GET',
    path: '/propertymappings/all/',
    tags: ['propertymappings'],
    description: 'PropertyMapping Viewset',
  })
  .input(
    v.object({
      managed: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      managed__isnull: v.optional(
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
  .output(PaginatedPropertyMappingListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsAllPmUuid = os
  .route({
    method: 'GET',
    path: '/propertymappings/all/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'PropertyMapping Viewset',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(PropertyMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePropertymappingsAllPmUuid = os
  .route({
    method: 'DELETE',
    path: '/propertymappings/all/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'PropertyMapping Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPropertymappingsAllPmUuidTest = os
  .route({
    method: 'POST',
    path: '/propertymappings/all/{pm_uuid}/test/',
    tags: ['propertymappings'],
    description: 'Test Property Mapping',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format_result: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      user: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      context: v.optional(v.record(v.string(), v.any())),
      group: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
    }),
  )
  .output(PropertyMappingTestResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsAllPmUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/propertymappings/all/{pm_uuid}/used_by/',
    tags: ['propertymappings'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsAllTypes = os
  .route({
    method: 'GET',
    path: '/propertymappings/all/types/',
    tags: ['propertymappings'],
    description: 'Get all creatable types',
  })
  .output(v.array(TypeCreateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsNotification = os
  .route({
    method: 'GET',
    path: '/propertymappings/notification/',
    tags: ['propertymappings'],
    description: 'NotificationWebhookMapping Viewset',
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
  .output(PaginatedNotificationWebhookMappingListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPropertymappingsNotification = os
  .route({
    method: 'POST',
    path: '/propertymappings/notification/',
    tags: ['propertymappings'],
    description: 'NotificationWebhookMapping Viewset',
    successStatus: 201,
  })
  .input(NotificationWebhookMappingRequestSchema)
  .output(NotificationWebhookMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsNotificationPmUuid = os
  .route({
    method: 'GET',
    path: '/propertymappings/notification/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'NotificationWebhookMapping Viewset',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(NotificationWebhookMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPropertymappingsNotificationPmUuid = os
  .route({
    method: 'PUT',
    path: '/propertymappings/notification/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'NotificationWebhookMapping Viewset',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      expression: v.pipe(v.string(), v.minCodePoints(1)),
    }),
  )
  .output(NotificationWebhookMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePropertymappingsNotificationPmUuid = os
  .route({
    method: 'DELETE',
    path: '/propertymappings/notification/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'NotificationWebhookMapping Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPropertymappingsNotificationPmUuid = os
  .route({
    method: 'PATCH',
    path: '/propertymappings/notification/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'NotificationWebhookMapping Viewset',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      expression: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    }),
  )
  .output(NotificationWebhookMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsNotificationPmUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/propertymappings/notification/{pm_uuid}/used_by/',
    tags: ['propertymappings'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsProviderGoogleWorkspace = os
  .route({
    method: 'GET',
    path: '/propertymappings/provider/google_workspace/',
    tags: ['propertymappings'],
    description: 'GoogleWorkspaceProviderMapping Viewset',
  })
  .input(
    v.object({
      expression: v.optional(v.string()),
      managed: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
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
      pm_uuid: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      search: v.optional(v.string()),
    }),
  )
  .output(PaginatedGoogleWorkspaceProviderMappingListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPropertymappingsProviderGoogleWorkspace = os
  .route({
    method: 'POST',
    path: '/propertymappings/provider/google_workspace/',
    tags: ['propertymappings'],
    description: 'GoogleWorkspaceProviderMapping Viewset',
    successStatus: 201,
  })
  .input(GoogleWorkspaceProviderMappingRequestSchema)
  .output(GoogleWorkspaceProviderMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsProviderGoogleWorkspacePmUuid = os
  .route({
    method: 'GET',
    path: '/propertymappings/provider/google_workspace/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'GoogleWorkspaceProviderMapping Viewset',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(GoogleWorkspaceProviderMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPropertymappingsProviderGoogleWorkspacePmUuid = os
  .route({
    method: 'PUT',
    path: '/propertymappings/provider/google_workspace/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'GoogleWorkspaceProviderMapping Viewset',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      managed: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
          v.description(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      expression: v.pipe(v.string(), v.minCodePoints(1)),
    }),
  )
  .output(GoogleWorkspaceProviderMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePropertymappingsProviderGoogleWorkspacePmUuid = os
  .route({
    method: 'DELETE',
    path: '/propertymappings/provider/google_workspace/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'GoogleWorkspaceProviderMapping Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPropertymappingsProviderGoogleWorkspacePmUuid = os
  .route({
    method: 'PATCH',
    path: '/propertymappings/provider/google_workspace/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'GoogleWorkspaceProviderMapping Viewset',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      managed: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
          v.description(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      expression: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    }),
  )
  .output(GoogleWorkspaceProviderMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsProviderGoogleWorkspacePmUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/propertymappings/provider/google_workspace/{pm_uuid}/used_by/',
    tags: ['propertymappings'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsProviderMicrosoftEntra = os
  .route({
    method: 'GET',
    path: '/propertymappings/provider/microsoft_entra/',
    tags: ['propertymappings'],
    description: 'MicrosoftEntraProviderMapping Viewset',
  })
  .input(
    v.object({
      expression: v.optional(v.string()),
      managed: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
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
      pm_uuid: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      search: v.optional(v.string()),
    }),
  )
  .output(PaginatedMicrosoftEntraProviderMappingListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPropertymappingsProviderMicrosoftEntra = os
  .route({
    method: 'POST',
    path: '/propertymappings/provider/microsoft_entra/',
    tags: ['propertymappings'],
    description: 'MicrosoftEntraProviderMapping Viewset',
    successStatus: 201,
  })
  .input(MicrosoftEntraProviderMappingRequestSchema)
  .output(MicrosoftEntraProviderMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsProviderMicrosoftEntraPmUuid = os
  .route({
    method: 'GET',
    path: '/propertymappings/provider/microsoft_entra/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'MicrosoftEntraProviderMapping Viewset',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(MicrosoftEntraProviderMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPropertymappingsProviderMicrosoftEntraPmUuid = os
  .route({
    method: 'PUT',
    path: '/propertymappings/provider/microsoft_entra/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'MicrosoftEntraProviderMapping Viewset',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      managed: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
          v.description(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      expression: v.pipe(v.string(), v.minCodePoints(1)),
    }),
  )
  .output(MicrosoftEntraProviderMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePropertymappingsProviderMicrosoftEntraPmUuid = os
  .route({
    method: 'DELETE',
    path: '/propertymappings/provider/microsoft_entra/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'MicrosoftEntraProviderMapping Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPropertymappingsProviderMicrosoftEntraPmUuid = os
  .route({
    method: 'PATCH',
    path: '/propertymappings/provider/microsoft_entra/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'MicrosoftEntraProviderMapping Viewset',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      managed: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
          v.description(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      expression: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    }),
  )
  .output(MicrosoftEntraProviderMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsProviderMicrosoftEntraPmUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/propertymappings/provider/microsoft_entra/{pm_uuid}/used_by/',
    tags: ['propertymappings'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsProviderRac = os
  .route({
    method: 'GET',
    path: '/propertymappings/provider/rac/',
    tags: ['propertymappings'],
    description: 'RACPropertyMapping Viewset',
  })
  .input(
    v.object({
      managed: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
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
  .output(PaginatedRACPropertyMappingListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPropertymappingsProviderRac = os
  .route({
    method: 'POST',
    path: '/propertymappings/provider/rac/',
    tags: ['propertymappings'],
    description: 'RACPropertyMapping Viewset',
    successStatus: 201,
  })
  .input(RACPropertyMappingRequestSchema)
  .output(RACPropertyMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsProviderRacPmUuid = os
  .route({
    method: 'GET',
    path: '/propertymappings/provider/rac/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'RACPropertyMapping Viewset',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(RACPropertyMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPropertymappingsProviderRacPmUuid = os
  .route({
    method: 'PUT',
    path: '/propertymappings/provider/rac/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'RACPropertyMapping Viewset',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      managed: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
          v.description(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      expression: v.optional(v.string()),
      static_settings: v.record(v.string(), v.any()),
    }),
  )
  .output(RACPropertyMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePropertymappingsProviderRacPmUuid = os
  .route({
    method: 'DELETE',
    path: '/propertymappings/provider/rac/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'RACPropertyMapping Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPropertymappingsProviderRacPmUuid = os
  .route({
    method: 'PATCH',
    path: '/propertymappings/provider/rac/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'RACPropertyMapping Viewset',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      managed: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
          v.description(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      expression: v.optional(v.string()),
      static_settings: v.optional(v.record(v.string(), v.any())),
    }),
  )
  .output(RACPropertyMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsProviderRacPmUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/propertymappings/provider/rac/{pm_uuid}/used_by/',
    tags: ['propertymappings'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsProviderRadius = os
  .route({
    method: 'GET',
    path: '/propertymappings/provider/radius/',
    tags: ['propertymappings'],
    description: 'RadiusProviderPropertyMapping Viewset',
  })
  .input(
    v.object({
      managed: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      managed__isnull: v.optional(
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
  .output(PaginatedRadiusProviderPropertyMappingListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPropertymappingsProviderRadius = os
  .route({
    method: 'POST',
    path: '/propertymappings/provider/radius/',
    tags: ['propertymappings'],
    description: 'RadiusProviderPropertyMapping Viewset',
    successStatus: 201,
  })
  .input(RadiusProviderPropertyMappingRequestSchema)
  .output(RadiusProviderPropertyMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsProviderRadiusPmUuid = os
  .route({
    method: 'GET',
    path: '/propertymappings/provider/radius/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'RadiusProviderPropertyMapping Viewset',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(RadiusProviderPropertyMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPropertymappingsProviderRadiusPmUuid = os
  .route({
    method: 'PUT',
    path: '/propertymappings/provider/radius/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'RadiusProviderPropertyMapping Viewset',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      managed: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
          v.description(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      expression: v.pipe(v.string(), v.minCodePoints(1)),
    }),
  )
  .output(RadiusProviderPropertyMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePropertymappingsProviderRadiusPmUuid = os
  .route({
    method: 'DELETE',
    path: '/propertymappings/provider/radius/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'RadiusProviderPropertyMapping Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPropertymappingsProviderRadiusPmUuid = os
  .route({
    method: 'PATCH',
    path: '/propertymappings/provider/radius/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'RadiusProviderPropertyMapping Viewset',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      managed: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
          v.description(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      expression: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    }),
  )
  .output(RadiusProviderPropertyMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsProviderRadiusPmUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/propertymappings/provider/radius/{pm_uuid}/used_by/',
    tags: ['propertymappings'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsProviderSaml = os
  .route({
    method: 'GET',
    path: '/propertymappings/provider/saml/',
    tags: ['propertymappings'],
    description: 'SAMLPropertyMapping Viewset',
  })
  .input(
    v.object({
      friendly_name: v.optional(v.string()),
      managed: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      managed__isnull: v.optional(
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
      saml_name: v.optional(v.string()),
      search: v.optional(v.string()),
    }),
  )
  .output(PaginatedSAMLPropertyMappingListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPropertymappingsProviderSaml = os
  .route({
    method: 'POST',
    path: '/propertymappings/provider/saml/',
    tags: ['propertymappings'],
    description: 'SAMLPropertyMapping Viewset',
    successStatus: 201,
  })
  .input(SAMLPropertyMappingRequestSchema)
  .output(SAMLPropertyMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsProviderSamlPmUuid = os
  .route({
    method: 'GET',
    path: '/propertymappings/provider/saml/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'SAMLPropertyMapping Viewset',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(SAMLPropertyMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPropertymappingsProviderSamlPmUuid = os
  .route({
    method: 'PUT',
    path: '/propertymappings/provider/saml/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'SAMLPropertyMapping Viewset',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      managed: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
          v.description(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      expression: v.pipe(v.string(), v.minCodePoints(1)),
      saml_name: v.pipe(v.string(), v.minCodePoints(1)),
      friendly_name: v.optional(v.nullable(v.string())),
    }),
  )
  .output(SAMLPropertyMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePropertymappingsProviderSamlPmUuid = os
  .route({
    method: 'DELETE',
    path: '/propertymappings/provider/saml/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'SAMLPropertyMapping Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPropertymappingsProviderSamlPmUuid = os
  .route({
    method: 'PATCH',
    path: '/propertymappings/provider/saml/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'SAMLPropertyMapping Viewset',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      managed: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
          v.description(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      expression: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      saml_name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      friendly_name: v.optional(v.nullable(v.string())),
    }),
  )
  .output(SAMLPropertyMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsProviderSamlPmUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/propertymappings/provider/saml/{pm_uuid}/used_by/',
    tags: ['propertymappings'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsProviderScim = os
  .route({
    method: 'GET',
    path: '/propertymappings/provider/scim/',
    tags: ['propertymappings'],
    description: 'SCIMMapping Viewset',
  })
  .input(
    v.object({
      managed: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      managed__isnull: v.optional(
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
  .output(PaginatedSCIMMappingListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPropertymappingsProviderScim = os
  .route({
    method: 'POST',
    path: '/propertymappings/provider/scim/',
    tags: ['propertymappings'],
    description: 'SCIMMapping Viewset',
    successStatus: 201,
  })
  .input(SCIMMappingRequestSchema)
  .output(SCIMMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsProviderScimPmUuid = os
  .route({
    method: 'GET',
    path: '/propertymappings/provider/scim/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'SCIMMapping Viewset',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(SCIMMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPropertymappingsProviderScimPmUuid = os
  .route({
    method: 'PUT',
    path: '/propertymappings/provider/scim/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'SCIMMapping Viewset',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      managed: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
          v.description(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      expression: v.pipe(v.string(), v.minCodePoints(1)),
    }),
  )
  .output(SCIMMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePropertymappingsProviderScimPmUuid = os
  .route({
    method: 'DELETE',
    path: '/propertymappings/provider/scim/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'SCIMMapping Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPropertymappingsProviderScimPmUuid = os
  .route({
    method: 'PATCH',
    path: '/propertymappings/provider/scim/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'SCIMMapping Viewset',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      managed: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
          v.description(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      expression: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    }),
  )
  .output(SCIMMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsProviderScimPmUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/propertymappings/provider/scim/{pm_uuid}/used_by/',
    tags: ['propertymappings'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsProviderScope = os
  .route({
    method: 'GET',
    path: '/propertymappings/provider/scope/',
    tags: ['propertymappings'],
    description: 'ScopeMapping Viewset',
  })
  .input(
    v.object({
      managed: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      managed__isnull: v.optional(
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
      scope_name: v.optional(v.string()),
      search: v.optional(v.string()),
    }),
  )
  .output(PaginatedScopeMappingListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPropertymappingsProviderScope = os
  .route({
    method: 'POST',
    path: '/propertymappings/provider/scope/',
    tags: ['propertymappings'],
    description: 'ScopeMapping Viewset',
    successStatus: 201,
  })
  .input(ScopeMappingRequestSchema)
  .output(ScopeMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsProviderScopePmUuid = os
  .route({
    method: 'GET',
    path: '/propertymappings/provider/scope/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'ScopeMapping Viewset',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(ScopeMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPropertymappingsProviderScopePmUuid = os
  .route({
    method: 'PUT',
    path: '/propertymappings/provider/scope/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'ScopeMapping Viewset',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      managed: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
          v.description(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      expression: v.pipe(v.string(), v.minCodePoints(1)),
      scope_name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Scope name requested by the client'),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Description shown to the user when consenting. If left empty, the user won't be informed.",
          ),
        ),
      ),
    }),
  )
  .output(ScopeMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePropertymappingsProviderScopePmUuid = os
  .route({
    method: 'DELETE',
    path: '/propertymappings/provider/scope/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'ScopeMapping Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPropertymappingsProviderScopePmUuid = os
  .route({
    method: 'PATCH',
    path: '/propertymappings/provider/scope/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'ScopeMapping Viewset',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      managed: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
          v.description(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      expression: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      scope_name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Scope name requested by the client'),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Description shown to the user when consenting. If left empty, the user won't be informed.",
          ),
        ),
      ),
    }),
  )
  .output(ScopeMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsProviderScopePmUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/propertymappings/provider/scope/{pm_uuid}/used_by/',
    tags: ['propertymappings'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsSourceKerberos = os
  .route({
    method: 'GET',
    path: '/propertymappings/source/kerberos/',
    tags: ['propertymappings'],
    description: 'KerberosSource PropertyMapping Viewset',
  })
  .input(
    v.object({
      managed: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      managed__isnull: v.optional(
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
  .output(PaginatedKerberosSourcePropertyMappingListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPropertymappingsSourceKerberos = os
  .route({
    method: 'POST',
    path: '/propertymappings/source/kerberos/',
    tags: ['propertymappings'],
    description: 'KerberosSource PropertyMapping Viewset',
    successStatus: 201,
  })
  .input(KerberosSourcePropertyMappingRequestSchema)
  .output(KerberosSourcePropertyMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsSourceKerberosPmUuid = os
  .route({
    method: 'GET',
    path: '/propertymappings/source/kerberos/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'KerberosSource PropertyMapping Viewset',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(KerberosSourcePropertyMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPropertymappingsSourceKerberosPmUuid = os
  .route({
    method: 'PUT',
    path: '/propertymappings/source/kerberos/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'KerberosSource PropertyMapping Viewset',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      managed: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
          v.description(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      expression: v.pipe(v.string(), v.minCodePoints(1)),
    }),
  )
  .output(KerberosSourcePropertyMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePropertymappingsSourceKerberosPmUuid = os
  .route({
    method: 'DELETE',
    path: '/propertymappings/source/kerberos/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'KerberosSource PropertyMapping Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPropertymappingsSourceKerberosPmUuid = os
  .route({
    method: 'PATCH',
    path: '/propertymappings/source/kerberos/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'KerberosSource PropertyMapping Viewset',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      managed: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
          v.description(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      expression: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    }),
  )
  .output(KerberosSourcePropertyMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsSourceKerberosPmUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/propertymappings/source/kerberos/{pm_uuid}/used_by/',
    tags: ['propertymappings'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsSourceLdap = os
  .route({
    method: 'GET',
    path: '/propertymappings/source/ldap/',
    tags: ['propertymappings'],
    description: 'LDAP PropertyMapping Viewset',
  })
  .input(
    v.object({
      managed: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      managed__isnull: v.optional(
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
  .output(PaginatedLDAPSourcePropertyMappingListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPropertymappingsSourceLdap = os
  .route({
    method: 'POST',
    path: '/propertymappings/source/ldap/',
    tags: ['propertymappings'],
    description: 'LDAP PropertyMapping Viewset',
    successStatus: 201,
  })
  .input(LDAPSourcePropertyMappingRequestSchema)
  .output(LDAPSourcePropertyMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsSourceLdapPmUuid = os
  .route({
    method: 'GET',
    path: '/propertymappings/source/ldap/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'LDAP PropertyMapping Viewset',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(LDAPSourcePropertyMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPropertymappingsSourceLdapPmUuid = os
  .route({
    method: 'PUT',
    path: '/propertymappings/source/ldap/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'LDAP PropertyMapping Viewset',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      managed: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
          v.description(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      expression: v.pipe(v.string(), v.minCodePoints(1)),
    }),
  )
  .output(LDAPSourcePropertyMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePropertymappingsSourceLdapPmUuid = os
  .route({
    method: 'DELETE',
    path: '/propertymappings/source/ldap/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'LDAP PropertyMapping Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPropertymappingsSourceLdapPmUuid = os
  .route({
    method: 'PATCH',
    path: '/propertymappings/source/ldap/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'LDAP PropertyMapping Viewset',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      managed: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
          v.description(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      expression: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    }),
  )
  .output(LDAPSourcePropertyMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsSourceLdapPmUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/propertymappings/source/ldap/{pm_uuid}/used_by/',
    tags: ['propertymappings'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsSourceOauth = os
  .route({
    method: 'GET',
    path: '/propertymappings/source/oauth/',
    tags: ['propertymappings'],
    description: 'OAuthSourcePropertyMapping Viewset',
  })
  .input(
    v.object({
      managed: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      managed__isnull: v.optional(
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
  .output(PaginatedOAuthSourcePropertyMappingListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPropertymappingsSourceOauth = os
  .route({
    method: 'POST',
    path: '/propertymappings/source/oauth/',
    tags: ['propertymappings'],
    description: 'OAuthSourcePropertyMapping Viewset',
    successStatus: 201,
  })
  .input(OAuthSourcePropertyMappingRequestSchema)
  .output(OAuthSourcePropertyMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsSourceOauthPmUuid = os
  .route({
    method: 'GET',
    path: '/propertymappings/source/oauth/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'OAuthSourcePropertyMapping Viewset',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(OAuthSourcePropertyMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPropertymappingsSourceOauthPmUuid = os
  .route({
    method: 'PUT',
    path: '/propertymappings/source/oauth/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'OAuthSourcePropertyMapping Viewset',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      managed: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
          v.description(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      expression: v.pipe(v.string(), v.minCodePoints(1)),
    }),
  )
  .output(OAuthSourcePropertyMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePropertymappingsSourceOauthPmUuid = os
  .route({
    method: 'DELETE',
    path: '/propertymappings/source/oauth/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'OAuthSourcePropertyMapping Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPropertymappingsSourceOauthPmUuid = os
  .route({
    method: 'PATCH',
    path: '/propertymappings/source/oauth/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'OAuthSourcePropertyMapping Viewset',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      managed: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
          v.description(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      expression: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    }),
  )
  .output(OAuthSourcePropertyMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsSourceOauthPmUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/propertymappings/source/oauth/{pm_uuid}/used_by/',
    tags: ['propertymappings'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsSourcePlex = os
  .route({
    method: 'GET',
    path: '/propertymappings/source/plex/',
    tags: ['propertymappings'],
    description: 'PlexSourcePropertyMapping Viewset',
  })
  .input(
    v.object({
      managed: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      managed__isnull: v.optional(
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
  .output(PaginatedPlexSourcePropertyMappingListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPropertymappingsSourcePlex = os
  .route({
    method: 'POST',
    path: '/propertymappings/source/plex/',
    tags: ['propertymappings'],
    description: 'PlexSourcePropertyMapping Viewset',
    successStatus: 201,
  })
  .input(PlexSourcePropertyMappingRequestSchema)
  .output(PlexSourcePropertyMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsSourcePlexPmUuid = os
  .route({
    method: 'GET',
    path: '/propertymappings/source/plex/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'PlexSourcePropertyMapping Viewset',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(PlexSourcePropertyMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPropertymappingsSourcePlexPmUuid = os
  .route({
    method: 'PUT',
    path: '/propertymappings/source/plex/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'PlexSourcePropertyMapping Viewset',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      managed: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
          v.description(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      expression: v.pipe(v.string(), v.minCodePoints(1)),
    }),
  )
  .output(PlexSourcePropertyMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePropertymappingsSourcePlexPmUuid = os
  .route({
    method: 'DELETE',
    path: '/propertymappings/source/plex/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'PlexSourcePropertyMapping Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPropertymappingsSourcePlexPmUuid = os
  .route({
    method: 'PATCH',
    path: '/propertymappings/source/plex/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'PlexSourcePropertyMapping Viewset',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      managed: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
          v.description(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      expression: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    }),
  )
  .output(PlexSourcePropertyMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsSourcePlexPmUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/propertymappings/source/plex/{pm_uuid}/used_by/',
    tags: ['propertymappings'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsSourceSaml = os
  .route({
    method: 'GET',
    path: '/propertymappings/source/saml/',
    tags: ['propertymappings'],
    description: 'SAMLSourcePropertyMapping Viewset',
  })
  .input(
    v.object({
      managed: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      managed__isnull: v.optional(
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
  .output(PaginatedSAMLSourcePropertyMappingListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPropertymappingsSourceSaml = os
  .route({
    method: 'POST',
    path: '/propertymappings/source/saml/',
    tags: ['propertymappings'],
    description: 'SAMLSourcePropertyMapping Viewset',
    successStatus: 201,
  })
  .input(SAMLSourcePropertyMappingRequestSchema)
  .output(SAMLSourcePropertyMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsSourceSamlPmUuid = os
  .route({
    method: 'GET',
    path: '/propertymappings/source/saml/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'SAMLSourcePropertyMapping Viewset',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(SAMLSourcePropertyMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPropertymappingsSourceSamlPmUuid = os
  .route({
    method: 'PUT',
    path: '/propertymappings/source/saml/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'SAMLSourcePropertyMapping Viewset',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      managed: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
          v.description(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      expression: v.pipe(v.string(), v.minCodePoints(1)),
    }),
  )
  .output(SAMLSourcePropertyMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePropertymappingsSourceSamlPmUuid = os
  .route({
    method: 'DELETE',
    path: '/propertymappings/source/saml/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'SAMLSourcePropertyMapping Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPropertymappingsSourceSamlPmUuid = os
  .route({
    method: 'PATCH',
    path: '/propertymappings/source/saml/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'SAMLSourcePropertyMapping Viewset',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      managed: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
          v.description(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      expression: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    }),
  )
  .output(SAMLSourcePropertyMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsSourceSamlPmUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/propertymappings/source/saml/{pm_uuid}/used_by/',
    tags: ['propertymappings'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsSourceScim = os
  .route({
    method: 'GET',
    path: '/propertymappings/source/scim/',
    tags: ['propertymappings'],
    description: 'SCIMSourcePropertyMapping Viewset',
  })
  .input(
    v.object({
      managed: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      managed__isnull: v.optional(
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
  .output(PaginatedSCIMSourcePropertyMappingListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPropertymappingsSourceScim = os
  .route({
    method: 'POST',
    path: '/propertymappings/source/scim/',
    tags: ['propertymappings'],
    description: 'SCIMSourcePropertyMapping Viewset',
    successStatus: 201,
  })
  .input(SCIMSourcePropertyMappingRequestSchema)
  .output(SCIMSourcePropertyMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsSourceScimPmUuid = os
  .route({
    method: 'GET',
    path: '/propertymappings/source/scim/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'SCIMSourcePropertyMapping Viewset',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(SCIMSourcePropertyMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPropertymappingsSourceScimPmUuid = os
  .route({
    method: 'PUT',
    path: '/propertymappings/source/scim/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'SCIMSourcePropertyMapping Viewset',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      managed: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
          v.description(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      expression: v.pipe(v.string(), v.minCodePoints(1)),
    }),
  )
  .output(SCIMSourcePropertyMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePropertymappingsSourceScimPmUuid = os
  .route({
    method: 'DELETE',
    path: '/propertymappings/source/scim/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'SCIMSourcePropertyMapping Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPropertymappingsSourceScimPmUuid = os
  .route({
    method: 'PATCH',
    path: '/propertymappings/source/scim/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'SCIMSourcePropertyMapping Viewset',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      managed: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
          v.description(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      expression: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    }),
  )
  .output(SCIMSourcePropertyMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsSourceScimPmUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/propertymappings/source/scim/{pm_uuid}/used_by/',
    tags: ['propertymappings'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsSourceTelegram = os
  .route({
    method: 'GET',
    path: '/propertymappings/source/telegram/',
    tags: ['propertymappings'],
    description: 'TelegramSourcePropertyMapping Viewset',
  })
  .input(
    v.object({
      managed: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      managed__isnull: v.optional(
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
  .output(PaginatedTelegramSourcePropertyMappingListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPropertymappingsSourceTelegram = os
  .route({
    method: 'POST',
    path: '/propertymappings/source/telegram/',
    tags: ['propertymappings'],
    description: 'TelegramSourcePropertyMapping Viewset',
    successStatus: 201,
  })
  .input(TelegramSourcePropertyMappingRequestSchema)
  .output(TelegramSourcePropertyMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsSourceTelegramPmUuid = os
  .route({
    method: 'GET',
    path: '/propertymappings/source/telegram/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'TelegramSourcePropertyMapping Viewset',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(TelegramSourcePropertyMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPropertymappingsSourceTelegramPmUuid = os
  .route({
    method: 'PUT',
    path: '/propertymappings/source/telegram/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'TelegramSourcePropertyMapping Viewset',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      managed: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
          v.description(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      expression: v.pipe(v.string(), v.minCodePoints(1)),
    }),
  )
  .output(TelegramSourcePropertyMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePropertymappingsSourceTelegramPmUuid = os
  .route({
    method: 'DELETE',
    path: '/propertymappings/source/telegram/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'TelegramSourcePropertyMapping Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPropertymappingsSourceTelegramPmUuid = os
  .route({
    method: 'PATCH',
    path: '/propertymappings/source/telegram/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'TelegramSourcePropertyMapping Viewset',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      managed: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
          v.description(
            'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
          ),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      expression: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    }),
  )
  .output(TelegramSourcePropertyMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsSourceTelegramPmUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/propertymappings/source/telegram/{pm_uuid}/used_by/',
    tags: ['propertymappings'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      pm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
