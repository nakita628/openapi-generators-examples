import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'managed?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'managed__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .output(PaginatedPropertyMappingListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsAllPmUuid = os
  .route({
    method: 'GET',
    path: '/propertymappings/all/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'PropertyMapping Viewset',
  })
  .input(type({ pm_uuid: type('string.uuid') }))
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
  .input(type({ pm_uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPropertymappingsAllPmUuidTest = os
  .route({
    method: 'POST',
    path: '/propertymappings/all/{pm_uuid}/test/',
    tags: ['propertymappings'],
    description: 'Test Property Mapping',
  })
  .input(
    type({
      pm_uuid: type('string.uuid'),
      'format_result?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'user?': type('number.integer | null'),
      'context?': type({ '[string]': 'unknown' }),
      'group?': type('string.uuid | null'),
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
  .input(type({ pm_uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsAllTypes = os
  .route({
    method: 'GET',
    path: '/propertymappings/all/types/',
    tags: ['propertymappings'],
    description: 'Get all creatable types',
  })
  .output(type(TypeCreateSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsNotification = os
  .route({
    method: 'GET',
    path: '/propertymappings/notification/',
    tags: ['propertymappings'],
    description: 'NotificationWebhookMapping Viewset',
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
  .input(type({ pm_uuid: type('string.uuid') }))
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
    type({
      pm_uuid: type('string.uuid'),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      expression: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
  .input(type({ pm_uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPropertymappingsNotificationPmUuid = os
  .route({
    method: 'PATCH',
    path: '/propertymappings/notification/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'NotificationWebhookMapping Viewset',
  })
  .input(
    type({
      pm_uuid: type('string.uuid'),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'expression?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
  .input(type({ pm_uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsProviderGoogleWorkspace = os
  .route({
    method: 'GET',
    path: '/propertymappings/provider/google_workspace/',
    tags: ['propertymappings'],
    description: 'GoogleWorkspaceProviderMapping Viewset',
  })
  .input(
    type({
      'expression?': type('string'),
      'managed?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
      'pm_uuid?': type('string.uuid'),
      'search?': type('string'),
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
  .input(type({ pm_uuid: type('string.uuid') }))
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
    type({
      pm_uuid: type('string.uuid'),
      'managed?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe(
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        ),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      expression: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
  .input(type({ pm_uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPropertymappingsProviderGoogleWorkspacePmUuid = os
  .route({
    method: 'PATCH',
    path: '/propertymappings/provider/google_workspace/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'GoogleWorkspaceProviderMapping Viewset',
  })
  .input(
    type({
      pm_uuid: type('string.uuid'),
      'managed?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe(
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        ),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'expression?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
  .input(type({ pm_uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsProviderMicrosoftEntra = os
  .route({
    method: 'GET',
    path: '/propertymappings/provider/microsoft_entra/',
    tags: ['propertymappings'],
    description: 'MicrosoftEntraProviderMapping Viewset',
  })
  .input(
    type({
      'expression?': type('string'),
      'managed?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
      'pm_uuid?': type('string.uuid'),
      'search?': type('string'),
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
  .input(type({ pm_uuid: type('string.uuid') }))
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
    type({
      pm_uuid: type('string.uuid'),
      'managed?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe(
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        ),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      expression: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
  .input(type({ pm_uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPropertymappingsProviderMicrosoftEntraPmUuid = os
  .route({
    method: 'PATCH',
    path: '/propertymappings/provider/microsoft_entra/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'MicrosoftEntraProviderMapping Viewset',
  })
  .input(
    type({
      pm_uuid: type('string.uuid'),
      'managed?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe(
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        ),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'expression?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
  .input(type({ pm_uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsProviderRac = os
  .route({
    method: 'GET',
    path: '/propertymappings/provider/rac/',
    tags: ['propertymappings'],
    description: 'RACPropertyMapping Viewset',
  })
  .input(
    type({
      'managed?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
  .input(type({ pm_uuid: type('string.uuid') }))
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
    type({
      pm_uuid: type('string.uuid'),
      'managed?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe(
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        ),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'expression?': type('string'),
      static_settings: type({ '[string]': 'unknown' }),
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
  .input(type({ pm_uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPropertymappingsProviderRacPmUuid = os
  .route({
    method: 'PATCH',
    path: '/propertymappings/provider/rac/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'RACPropertyMapping Viewset',
  })
  .input(
    type({
      pm_uuid: type('string.uuid'),
      'managed?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe(
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        ),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'expression?': type('string'),
      'static_settings?': type({ '[string]': 'unknown' }),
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
  .input(type({ pm_uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsProviderRadius = os
  .route({
    method: 'GET',
    path: '/propertymappings/provider/radius/',
    tags: ['propertymappings'],
    description: 'RadiusProviderPropertyMapping Viewset',
  })
  .input(
    type({
      'managed?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'managed__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ pm_uuid: type('string.uuid') }))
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
    type({
      pm_uuid: type('string.uuid'),
      'managed?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe(
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        ),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      expression: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
  .input(type({ pm_uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPropertymappingsProviderRadiusPmUuid = os
  .route({
    method: 'PATCH',
    path: '/propertymappings/provider/radius/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'RadiusProviderPropertyMapping Viewset',
  })
  .input(
    type({
      pm_uuid: type('string.uuid'),
      'managed?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe(
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        ),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'expression?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
  .input(type({ pm_uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsProviderSaml = os
  .route({
    method: 'GET',
    path: '/propertymappings/provider/saml/',
    tags: ['propertymappings'],
    description: 'SAMLPropertyMapping Viewset',
  })
  .input(
    type({
      'friendly_name?': type('string'),
      'managed?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'managed__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      'saml_name?': type('string'),
      'search?': type('string'),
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
  .input(type({ pm_uuid: type('string.uuid') }))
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
    type({
      pm_uuid: type('string.uuid'),
      'managed?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe(
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        ),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      expression: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      saml_name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'friendly_name?': type('string | null'),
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
  .input(type({ pm_uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPropertymappingsProviderSamlPmUuid = os
  .route({
    method: 'PATCH',
    path: '/propertymappings/provider/saml/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'SAMLPropertyMapping Viewset',
  })
  .input(
    type({
      pm_uuid: type('string.uuid'),
      'managed?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe(
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        ),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'expression?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'saml_name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'friendly_name?': type('string | null'),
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
  .input(type({ pm_uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsProviderScim = os
  .route({
    method: 'GET',
    path: '/propertymappings/provider/scim/',
    tags: ['propertymappings'],
    description: 'SCIMMapping Viewset',
  })
  .input(
    type({
      'managed?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'managed__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ pm_uuid: type('string.uuid') }))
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
    type({
      pm_uuid: type('string.uuid'),
      'managed?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe(
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        ),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      expression: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
  .input(type({ pm_uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPropertymappingsProviderScimPmUuid = os
  .route({
    method: 'PATCH',
    path: '/propertymappings/provider/scim/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'SCIMMapping Viewset',
  })
  .input(
    type({
      pm_uuid: type('string.uuid'),
      'managed?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe(
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        ),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'expression?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
  .input(type({ pm_uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsProviderScope = os
  .route({
    method: 'GET',
    path: '/propertymappings/provider/scope/',
    tags: ['propertymappings'],
    description: 'ScopeMapping Viewset',
  })
  .input(
    type({
      'managed?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'managed__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      'scope_name?': type('string'),
      'search?': type('string'),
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
  .input(type({ pm_uuid: type('string.uuid') }))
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
    type({
      pm_uuid: type('string.uuid'),
      'managed?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe(
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        ),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      expression: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      scope_name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Scope name requested by the client'),
      'description?': type('string').describe(
        "Description shown to the user when consenting. If left empty, the user won't be informed.",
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
  .input(type({ pm_uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPropertymappingsProviderScopePmUuid = os
  .route({
    method: 'PATCH',
    path: '/propertymappings/provider/scope/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'ScopeMapping Viewset',
  })
  .input(
    type({
      pm_uuid: type('string.uuid'),
      'managed?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe(
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        ),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'expression?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'scope_name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Scope name requested by the client'),
      'description?': type('string').describe(
        "Description shown to the user when consenting. If left empty, the user won't be informed.",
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
  .input(type({ pm_uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsSourceKerberos = os
  .route({
    method: 'GET',
    path: '/propertymappings/source/kerberos/',
    tags: ['propertymappings'],
    description: 'KerberosSource PropertyMapping Viewset',
  })
  .input(
    type({
      'managed?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'managed__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ pm_uuid: type('string.uuid') }))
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
    type({
      pm_uuid: type('string.uuid'),
      'managed?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe(
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        ),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      expression: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
  .input(type({ pm_uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPropertymappingsSourceKerberosPmUuid = os
  .route({
    method: 'PATCH',
    path: '/propertymappings/source/kerberos/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'KerberosSource PropertyMapping Viewset',
  })
  .input(
    type({
      pm_uuid: type('string.uuid'),
      'managed?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe(
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        ),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'expression?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
  .input(type({ pm_uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsSourceLdap = os
  .route({
    method: 'GET',
    path: '/propertymappings/source/ldap/',
    tags: ['propertymappings'],
    description: 'LDAP PropertyMapping Viewset',
  })
  .input(
    type({
      'managed?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'managed__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ pm_uuid: type('string.uuid') }))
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
    type({
      pm_uuid: type('string.uuid'),
      'managed?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe(
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        ),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      expression: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
  .input(type({ pm_uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPropertymappingsSourceLdapPmUuid = os
  .route({
    method: 'PATCH',
    path: '/propertymappings/source/ldap/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'LDAP PropertyMapping Viewset',
  })
  .input(
    type({
      pm_uuid: type('string.uuid'),
      'managed?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe(
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        ),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'expression?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
  .input(type({ pm_uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsSourceOauth = os
  .route({
    method: 'GET',
    path: '/propertymappings/source/oauth/',
    tags: ['propertymappings'],
    description: 'OAuthSourcePropertyMapping Viewset',
  })
  .input(
    type({
      'managed?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'managed__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ pm_uuid: type('string.uuid') }))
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
    type({
      pm_uuid: type('string.uuid'),
      'managed?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe(
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        ),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      expression: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
  .input(type({ pm_uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPropertymappingsSourceOauthPmUuid = os
  .route({
    method: 'PATCH',
    path: '/propertymappings/source/oauth/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'OAuthSourcePropertyMapping Viewset',
  })
  .input(
    type({
      pm_uuid: type('string.uuid'),
      'managed?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe(
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        ),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'expression?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
  .input(type({ pm_uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsSourcePlex = os
  .route({
    method: 'GET',
    path: '/propertymappings/source/plex/',
    tags: ['propertymappings'],
    description: 'PlexSourcePropertyMapping Viewset',
  })
  .input(
    type({
      'managed?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'managed__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ pm_uuid: type('string.uuid') }))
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
    type({
      pm_uuid: type('string.uuid'),
      'managed?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe(
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        ),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      expression: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
  .input(type({ pm_uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPropertymappingsSourcePlexPmUuid = os
  .route({
    method: 'PATCH',
    path: '/propertymappings/source/plex/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'PlexSourcePropertyMapping Viewset',
  })
  .input(
    type({
      pm_uuid: type('string.uuid'),
      'managed?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe(
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        ),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'expression?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
  .input(type({ pm_uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsSourceSaml = os
  .route({
    method: 'GET',
    path: '/propertymappings/source/saml/',
    tags: ['propertymappings'],
    description: 'SAMLSourcePropertyMapping Viewset',
  })
  .input(
    type({
      'managed?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'managed__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ pm_uuid: type('string.uuid') }))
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
    type({
      pm_uuid: type('string.uuid'),
      'managed?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe(
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        ),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      expression: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
  .input(type({ pm_uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPropertymappingsSourceSamlPmUuid = os
  .route({
    method: 'PATCH',
    path: '/propertymappings/source/saml/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'SAMLSourcePropertyMapping Viewset',
  })
  .input(
    type({
      pm_uuid: type('string.uuid'),
      'managed?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe(
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        ),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'expression?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
  .input(type({ pm_uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsSourceScim = os
  .route({
    method: 'GET',
    path: '/propertymappings/source/scim/',
    tags: ['propertymappings'],
    description: 'SCIMSourcePropertyMapping Viewset',
  })
  .input(
    type({
      'managed?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'managed__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ pm_uuid: type('string.uuid') }))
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
    type({
      pm_uuid: type('string.uuid'),
      'managed?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe(
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        ),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      expression: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
  .input(type({ pm_uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPropertymappingsSourceScimPmUuid = os
  .route({
    method: 'PATCH',
    path: '/propertymappings/source/scim/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'SCIMSourcePropertyMapping Viewset',
  })
  .input(
    type({
      pm_uuid: type('string.uuid'),
      'managed?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe(
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        ),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'expression?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
  .input(type({ pm_uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPropertymappingsSourceTelegram = os
  .route({
    method: 'GET',
    path: '/propertymappings/source/telegram/',
    tags: ['propertymappings'],
    description: 'TelegramSourcePropertyMapping Viewset',
  })
  .input(
    type({
      'managed?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'managed__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ pm_uuid: type('string.uuid') }))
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
    type({
      pm_uuid: type('string.uuid'),
      'managed?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe(
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        ),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      expression: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
  .input(type({ pm_uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPropertymappingsSourceTelegramPmUuid = os
  .route({
    method: 'PATCH',
    path: '/propertymappings/source/telegram/{pm_uuid}/',
    tags: ['propertymappings'],
    description: 'TelegramSourcePropertyMapping Viewset',
  })
  .input(
    type({
      pm_uuid: type('string.uuid'),
      'managed?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe(
          'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
        ),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'expression?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
  .input(type({ pm_uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
