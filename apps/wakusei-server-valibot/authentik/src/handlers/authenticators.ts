import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DeviceSchema,
  DuoDeviceRequestSchema,
  DuoDeviceSchema,
  EmailDeviceRequestSchema,
  EmailDeviceSchema,
  GoogleEndpointDeviceRequestSchema,
  GoogleEndpointDeviceSchema,
  PaginatedDuoDeviceListSchema,
  PaginatedEmailDeviceListSchema,
  PaginatedGoogleEndpointDeviceListSchema,
  PaginatedSMSDeviceListSchema,
  PaginatedStaticDeviceListSchema,
  PaginatedTOTPDeviceListSchema,
  PaginatedWebAuthnDeviceListSchema,
  SMSDeviceRequestSchema,
  SMSDeviceSchema,
  StaticDeviceRequestSchema,
  StaticDeviceSchema,
  TOTPDeviceRequestSchema,
  TOTPDeviceSchema,
  UsedBySchema,
  WebAuthnDeviceRequestSchema,
  WebAuthnDeviceSchema,
} from '../components'

export const getAuthenticatorsAdminAll = os
  .route({
    method: 'GET',
    path: '/authenticators/admin/all/',
    tags: ['authenticators'],
    description: 'Get all devices for current user',
  })
  .input(
    v.object({
      user: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(DeviceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthenticatorsAdminDuo = os
  .route({
    method: 'GET',
    path: '/authenticators/admin/duo/',
    tags: ['authenticators'],
    description: 'Viewset for Duo authenticator devices (for admins)',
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
  .output(PaginatedDuoDeviceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthenticatorsAdminDuo = os
  .route({
    method: 'POST',
    path: '/authenticators/admin/duo/',
    tags: ['authenticators'],
    description: 'Viewset for Duo authenticator devices (for admins)',
    successStatus: 201,
  })
  .input(DuoDeviceRequestSchema)
  .output(DuoDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthenticatorsAdminDuoId = os
  .route({
    method: 'GET',
    path: '/authenticators/admin/duo/{id}/',
    tags: ['authenticators'],
    description: 'Viewset for Duo authenticator devices (for admins)',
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
  .output(DuoDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAuthenticatorsAdminDuoId = os
  .route({
    method: 'PUT',
    path: '/authenticators/admin/duo/{id}/',
    tags: ['authenticators'],
    description: 'Viewset for Duo authenticator devices (for admins)',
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
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('The human-readable name of this device.'),
      ),
    }),
  )
  .output(DuoDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAuthenticatorsAdminDuoId = os
  .route({
    method: 'DELETE',
    path: '/authenticators/admin/duo/{id}/',
    tags: ['authenticators'],
    description: 'Viewset for Duo authenticator devices (for admins)',
    successStatus: 204,
    successDescription: 'No response body',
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

export const patchAuthenticatorsAdminDuoId = os
  .route({
    method: 'PATCH',
    path: '/authenticators/admin/duo/{id}/',
    tags: ['authenticators'],
    description: 'Viewset for Duo authenticator devices (for admins)',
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
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('The human-readable name of this device.'),
        ),
      ),
    }),
  )
  .output(DuoDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthenticatorsAdminEmail = os
  .route({
    method: 'GET',
    path: '/authenticators/admin/email/',
    tags: ['authenticators'],
    description: 'Viewset for email authenticator devices (for admins)',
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
  .output(PaginatedEmailDeviceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthenticatorsAdminEmail = os
  .route({
    method: 'POST',
    path: '/authenticators/admin/email/',
    tags: ['authenticators'],
    description: 'Viewset for email authenticator devices (for admins)',
    successStatus: 201,
  })
  .input(EmailDeviceRequestSchema)
  .output(EmailDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthenticatorsAdminEmailId = os
  .route({
    method: 'GET',
    path: '/authenticators/admin/email/{id}/',
    tags: ['authenticators'],
    description: 'Viewset for email authenticator devices (for admins)',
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
  .output(EmailDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAuthenticatorsAdminEmailId = os
  .route({
    method: 'PUT',
    path: '/authenticators/admin/email/{id}/',
    tags: ['authenticators'],
    description: 'Viewset for email authenticator devices (for admins)',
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
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('The human-readable name of this device.'),
      ),
    }),
  )
  .output(EmailDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAuthenticatorsAdminEmailId = os
  .route({
    method: 'DELETE',
    path: '/authenticators/admin/email/{id}/',
    tags: ['authenticators'],
    description: 'Viewset for email authenticator devices (for admins)',
    successStatus: 204,
    successDescription: 'No response body',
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

export const patchAuthenticatorsAdminEmailId = os
  .route({
    method: 'PATCH',
    path: '/authenticators/admin/email/{id}/',
    tags: ['authenticators'],
    description: 'Viewset for email authenticator devices (for admins)',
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
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('The human-readable name of this device.'),
        ),
      ),
    }),
  )
  .output(EmailDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthenticatorsAdminEndpoint = os
  .route({
    method: 'GET',
    path: '/authenticators/admin/endpoint/',
    tags: ['authenticators'],
    description: 'Viewset for Endpoint authenticator devices (for admins)',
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
  .output(PaginatedGoogleEndpointDeviceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthenticatorsAdminEndpoint = os
  .route({
    method: 'POST',
    path: '/authenticators/admin/endpoint/',
    tags: ['authenticators'],
    description: 'Viewset for Endpoint authenticator devices (for admins)',
    successStatus: 201,
  })
  .input(GoogleEndpointDeviceRequestSchema)
  .output(GoogleEndpointDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthenticatorsAdminEndpointUuid = os
  .route({
    method: 'GET',
    path: '/authenticators/admin/endpoint/{uuid}/',
    tags: ['authenticators'],
    description: 'Viewset for Endpoint authenticator devices (for admins)',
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
  .output(GoogleEndpointDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAuthenticatorsAdminEndpointUuid = os
  .route({
    method: 'PUT',
    path: '/authenticators/admin/endpoint/{uuid}/',
    tags: ['authenticators'],
    description: 'Viewset for Endpoint authenticator devices (for admins)',
  })
  .input(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      pk: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('The human-readable name of this device.'),
      ),
    }),
  )
  .output(GoogleEndpointDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAuthenticatorsAdminEndpointUuid = os
  .route({
    method: 'DELETE',
    path: '/authenticators/admin/endpoint/{uuid}/',
    tags: ['authenticators'],
    description: 'Viewset for Endpoint authenticator devices (for admins)',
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

export const patchAuthenticatorsAdminEndpointUuid = os
  .route({
    method: 'PATCH',
    path: '/authenticators/admin/endpoint/{uuid}/',
    tags: ['authenticators'],
    description: 'Viewset for Endpoint authenticator devices (for admins)',
  })
  .input(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      pk: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('The human-readable name of this device.'),
        ),
      ),
    }),
  )
  .output(GoogleEndpointDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthenticatorsAdminSms = os
  .route({
    method: 'GET',
    path: '/authenticators/admin/sms/',
    tags: ['authenticators'],
    description: 'Viewset for sms authenticator devices (for admins)',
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
  .output(PaginatedSMSDeviceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthenticatorsAdminSms = os
  .route({
    method: 'POST',
    path: '/authenticators/admin/sms/',
    tags: ['authenticators'],
    description: 'Viewset for sms authenticator devices (for admins)',
    successStatus: 201,
  })
  .input(SMSDeviceRequestSchema)
  .output(SMSDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthenticatorsAdminSmsId = os
  .route({
    method: 'GET',
    path: '/authenticators/admin/sms/{id}/',
    tags: ['authenticators'],
    description: 'Viewset for sms authenticator devices (for admins)',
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
  .output(SMSDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAuthenticatorsAdminSmsId = os
  .route({
    method: 'PUT',
    path: '/authenticators/admin/sms/{id}/',
    tags: ['authenticators'],
    description: 'Viewset for sms authenticator devices (for admins)',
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
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('The human-readable name of this device.'),
      ),
    }),
  )
  .output(SMSDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAuthenticatorsAdminSmsId = os
  .route({
    method: 'DELETE',
    path: '/authenticators/admin/sms/{id}/',
    tags: ['authenticators'],
    description: 'Viewset for sms authenticator devices (for admins)',
    successStatus: 204,
    successDescription: 'No response body',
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

export const patchAuthenticatorsAdminSmsId = os
  .route({
    method: 'PATCH',
    path: '/authenticators/admin/sms/{id}/',
    tags: ['authenticators'],
    description: 'Viewset for sms authenticator devices (for admins)',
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
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('The human-readable name of this device.'),
        ),
      ),
    }),
  )
  .output(SMSDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthenticatorsAdminStatic = os
  .route({
    method: 'GET',
    path: '/authenticators/admin/static/',
    tags: ['authenticators'],
    description: 'Viewset for static authenticator devices (for admins)',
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
  .output(PaginatedStaticDeviceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthenticatorsAdminStatic = os
  .route({
    method: 'POST',
    path: '/authenticators/admin/static/',
    tags: ['authenticators'],
    description: 'Viewset for static authenticator devices (for admins)',
    successStatus: 201,
  })
  .input(StaticDeviceRequestSchema)
  .output(StaticDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthenticatorsAdminStaticId = os
  .route({
    method: 'GET',
    path: '/authenticators/admin/static/{id}/',
    tags: ['authenticators'],
    description: 'Viewset for static authenticator devices (for admins)',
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
  .output(StaticDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAuthenticatorsAdminStaticId = os
  .route({
    method: 'PUT',
    path: '/authenticators/admin/static/{id}/',
    tags: ['authenticators'],
    description: 'Viewset for static authenticator devices (for admins)',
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
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('The human-readable name of this device.'),
      ),
    }),
  )
  .output(StaticDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAuthenticatorsAdminStaticId = os
  .route({
    method: 'DELETE',
    path: '/authenticators/admin/static/{id}/',
    tags: ['authenticators'],
    description: 'Viewset for static authenticator devices (for admins)',
    successStatus: 204,
    successDescription: 'No response body',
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

export const patchAuthenticatorsAdminStaticId = os
  .route({
    method: 'PATCH',
    path: '/authenticators/admin/static/{id}/',
    tags: ['authenticators'],
    description: 'Viewset for static authenticator devices (for admins)',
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
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('The human-readable name of this device.'),
        ),
      ),
    }),
  )
  .output(StaticDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthenticatorsAdminTotp = os
  .route({
    method: 'GET',
    path: '/authenticators/admin/totp/',
    tags: ['authenticators'],
    description: 'Viewset for totp authenticator devices (for admins)',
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
  .output(PaginatedTOTPDeviceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthenticatorsAdminTotp = os
  .route({
    method: 'POST',
    path: '/authenticators/admin/totp/',
    tags: ['authenticators'],
    description: 'Viewset for totp authenticator devices (for admins)',
    successStatus: 201,
  })
  .input(TOTPDeviceRequestSchema)
  .output(TOTPDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthenticatorsAdminTotpId = os
  .route({
    method: 'GET',
    path: '/authenticators/admin/totp/{id}/',
    tags: ['authenticators'],
    description: 'Viewset for totp authenticator devices (for admins)',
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
  .output(TOTPDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAuthenticatorsAdminTotpId = os
  .route({
    method: 'PUT',
    path: '/authenticators/admin/totp/{id}/',
    tags: ['authenticators'],
    description: 'Viewset for totp authenticator devices (for admins)',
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
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('The human-readable name of this device.'),
      ),
    }),
  )
  .output(TOTPDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAuthenticatorsAdminTotpId = os
  .route({
    method: 'DELETE',
    path: '/authenticators/admin/totp/{id}/',
    tags: ['authenticators'],
    description: 'Viewset for totp authenticator devices (for admins)',
    successStatus: 204,
    successDescription: 'No response body',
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

export const patchAuthenticatorsAdminTotpId = os
  .route({
    method: 'PATCH',
    path: '/authenticators/admin/totp/{id}/',
    tags: ['authenticators'],
    description: 'Viewset for totp authenticator devices (for admins)',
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
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('The human-readable name of this device.'),
        ),
      ),
    }),
  )
  .output(TOTPDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthenticatorsAdminWebauthn = os
  .route({
    method: 'GET',
    path: '/authenticators/admin/webauthn/',
    tags: ['authenticators'],
    description: 'Viewset for WebAuthn authenticator devices (for admins)',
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
  .output(PaginatedWebAuthnDeviceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthenticatorsAdminWebauthn = os
  .route({
    method: 'POST',
    path: '/authenticators/admin/webauthn/',
    tags: ['authenticators'],
    description: 'Viewset for WebAuthn authenticator devices (for admins)',
    successStatus: 201,
  })
  .input(WebAuthnDeviceRequestSchema)
  .output(WebAuthnDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthenticatorsAdminWebauthnId = os
  .route({
    method: 'GET',
    path: '/authenticators/admin/webauthn/{id}/',
    tags: ['authenticators'],
    description: 'Viewset for WebAuthn authenticator devices (for admins)',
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
  .output(WebAuthnDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAuthenticatorsAdminWebauthnId = os
  .route({
    method: 'PUT',
    path: '/authenticators/admin/webauthn/{id}/',
    tags: ['authenticators'],
    description: 'Viewset for WebAuthn authenticator devices (for admins)',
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
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
    }),
  )
  .output(WebAuthnDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAuthenticatorsAdminWebauthnId = os
  .route({
    method: 'DELETE',
    path: '/authenticators/admin/webauthn/{id}/',
    tags: ['authenticators'],
    description: 'Viewset for WebAuthn authenticator devices (for admins)',
    successStatus: 204,
    successDescription: 'No response body',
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

export const patchAuthenticatorsAdminWebauthnId = os
  .route({
    method: 'PATCH',
    path: '/authenticators/admin/webauthn/{id}/',
    tags: ['authenticators'],
    description: 'Viewset for WebAuthn authenticator devices (for admins)',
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
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200))),
    }),
  )
  .output(WebAuthnDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthenticatorsAll = os
  .route({
    method: 'GET',
    path: '/authenticators/all/',
    tags: ['authenticators'],
    description: 'Get all devices for current user',
  })
  .output(v.array(DeviceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthenticatorsDuo = os
  .route({
    method: 'GET',
    path: '/authenticators/duo/',
    tags: ['authenticators'],
    description: 'Viewset for Duo authenticator devices',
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
  .output(PaginatedDuoDeviceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthenticatorsDuoId = os
  .route({
    method: 'GET',
    path: '/authenticators/duo/{id}/',
    tags: ['authenticators'],
    description: 'Viewset for Duo authenticator devices',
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
  .output(DuoDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAuthenticatorsDuoId = os
  .route({
    method: 'PUT',
    path: '/authenticators/duo/{id}/',
    tags: ['authenticators'],
    description: 'Viewset for Duo authenticator devices',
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
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('The human-readable name of this device.'),
      ),
    }),
  )
  .output(DuoDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAuthenticatorsDuoId = os
  .route({
    method: 'DELETE',
    path: '/authenticators/duo/{id}/',
    tags: ['authenticators'],
    description: 'Viewset for Duo authenticator devices',
    successStatus: 204,
    successDescription: 'No response body',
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

export const patchAuthenticatorsDuoId = os
  .route({
    method: 'PATCH',
    path: '/authenticators/duo/{id}/',
    tags: ['authenticators'],
    description: 'Viewset for Duo authenticator devices',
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
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('The human-readable name of this device.'),
        ),
      ),
    }),
  )
  .output(DuoDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthenticatorsDuoIdUsedBy = os
  .route({
    method: 'GET',
    path: '/authenticators/duo/{id}/used_by/',
    tags: ['authenticators'],
    description: 'Get a list of all objects that use this object',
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
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthenticatorsEmail = os
  .route({
    method: 'GET',
    path: '/authenticators/email/',
    tags: ['authenticators'],
    description: 'Viewset for email authenticator devices',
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
  .output(PaginatedEmailDeviceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthenticatorsEmailId = os
  .route({
    method: 'GET',
    path: '/authenticators/email/{id}/',
    tags: ['authenticators'],
    description: 'Viewset for email authenticator devices',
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
  .output(EmailDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAuthenticatorsEmailId = os
  .route({
    method: 'PUT',
    path: '/authenticators/email/{id}/',
    tags: ['authenticators'],
    description: 'Viewset for email authenticator devices',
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
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('The human-readable name of this device.'),
      ),
    }),
  )
  .output(EmailDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAuthenticatorsEmailId = os
  .route({
    method: 'DELETE',
    path: '/authenticators/email/{id}/',
    tags: ['authenticators'],
    description: 'Viewset for email authenticator devices',
    successStatus: 204,
    successDescription: 'No response body',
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

export const patchAuthenticatorsEmailId = os
  .route({
    method: 'PATCH',
    path: '/authenticators/email/{id}/',
    tags: ['authenticators'],
    description: 'Viewset for email authenticator devices',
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
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('The human-readable name of this device.'),
        ),
      ),
    }),
  )
  .output(EmailDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthenticatorsEmailIdUsedBy = os
  .route({
    method: 'GET',
    path: '/authenticators/email/{id}/used_by/',
    tags: ['authenticators'],
    description: 'Get a list of all objects that use this object',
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
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthenticatorsEndpoint = os
  .route({
    method: 'GET',
    path: '/authenticators/endpoint/',
    tags: ['authenticators'],
    description: 'Viewset for Endpoint authenticator devices',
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
  .output(PaginatedGoogleEndpointDeviceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthenticatorsEndpointUuid = os
  .route({
    method: 'GET',
    path: '/authenticators/endpoint/{uuid}/',
    tags: ['authenticators'],
    description: 'Viewset for Endpoint authenticator devices',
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
  .output(GoogleEndpointDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthenticatorsEndpointUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/authenticators/endpoint/{uuid}/used_by/',
    tags: ['authenticators'],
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

export const postAuthenticatorsPasswordIdLock = os
  .route({
    method: 'POST',
    path: '/authenticators/password/{id}/lock/',
    tags: ['authenticators'],
    description: 'Prevent a password authenticator from authenticating.',
    successStatus: 204,
    successDescription: 'Successfully locked authenticator',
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

export const postAuthenticatorsPasswordIdUnlock = os
  .route({
    method: 'POST',
    path: '/authenticators/password/{id}/unlock/',
    tags: ['authenticators'],
    description: 'Allow a locked password authenticator to authenticate again.',
    successStatus: 204,
    successDescription: 'Successfully unlocked authenticator',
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

export const getAuthenticatorsSms = os
  .route({
    method: 'GET',
    path: '/authenticators/sms/',
    tags: ['authenticators'],
    description: 'Viewset for sms authenticator devices',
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
  .output(PaginatedSMSDeviceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthenticatorsSmsId = os
  .route({
    method: 'GET',
    path: '/authenticators/sms/{id}/',
    tags: ['authenticators'],
    description: 'Viewset for sms authenticator devices',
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
  .output(SMSDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAuthenticatorsSmsId = os
  .route({
    method: 'PUT',
    path: '/authenticators/sms/{id}/',
    tags: ['authenticators'],
    description: 'Viewset for sms authenticator devices',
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
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('The human-readable name of this device.'),
      ),
    }),
  )
  .output(SMSDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAuthenticatorsSmsId = os
  .route({
    method: 'DELETE',
    path: '/authenticators/sms/{id}/',
    tags: ['authenticators'],
    description: 'Viewset for sms authenticator devices',
    successStatus: 204,
    successDescription: 'No response body',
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

export const patchAuthenticatorsSmsId = os
  .route({
    method: 'PATCH',
    path: '/authenticators/sms/{id}/',
    tags: ['authenticators'],
    description: 'Viewset for sms authenticator devices',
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
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('The human-readable name of this device.'),
        ),
      ),
    }),
  )
  .output(SMSDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthenticatorsSmsIdUsedBy = os
  .route({
    method: 'GET',
    path: '/authenticators/sms/{id}/used_by/',
    tags: ['authenticators'],
    description: 'Get a list of all objects that use this object',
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
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthenticatorsStatic = os
  .route({
    method: 'GET',
    path: '/authenticators/static/',
    tags: ['authenticators'],
    description: 'Viewset for static authenticator devices',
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
  .output(PaginatedStaticDeviceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthenticatorsStaticId = os
  .route({
    method: 'GET',
    path: '/authenticators/static/{id}/',
    tags: ['authenticators'],
    description: 'Viewset for static authenticator devices',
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
  .output(StaticDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAuthenticatorsStaticId = os
  .route({
    method: 'PUT',
    path: '/authenticators/static/{id}/',
    tags: ['authenticators'],
    description: 'Viewset for static authenticator devices',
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
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('The human-readable name of this device.'),
      ),
    }),
  )
  .output(StaticDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAuthenticatorsStaticId = os
  .route({
    method: 'DELETE',
    path: '/authenticators/static/{id}/',
    tags: ['authenticators'],
    description: 'Viewset for static authenticator devices',
    successStatus: 204,
    successDescription: 'No response body',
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

export const patchAuthenticatorsStaticId = os
  .route({
    method: 'PATCH',
    path: '/authenticators/static/{id}/',
    tags: ['authenticators'],
    description: 'Viewset for static authenticator devices',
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
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('The human-readable name of this device.'),
        ),
      ),
    }),
  )
  .output(StaticDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthenticatorsStaticIdUsedBy = os
  .route({
    method: 'GET',
    path: '/authenticators/static/{id}/used_by/',
    tags: ['authenticators'],
    description: 'Get a list of all objects that use this object',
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
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthenticatorsTotp = os
  .route({
    method: 'GET',
    path: '/authenticators/totp/',
    tags: ['authenticators'],
    description: 'Viewset for totp authenticator devices',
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
  .output(PaginatedTOTPDeviceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthenticatorsTotpId = os
  .route({
    method: 'GET',
    path: '/authenticators/totp/{id}/',
    tags: ['authenticators'],
    description: 'Viewset for totp authenticator devices',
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
  .output(TOTPDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAuthenticatorsTotpId = os
  .route({
    method: 'PUT',
    path: '/authenticators/totp/{id}/',
    tags: ['authenticators'],
    description: 'Viewset for totp authenticator devices',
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
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('The human-readable name of this device.'),
      ),
    }),
  )
  .output(TOTPDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAuthenticatorsTotpId = os
  .route({
    method: 'DELETE',
    path: '/authenticators/totp/{id}/',
    tags: ['authenticators'],
    description: 'Viewset for totp authenticator devices',
    successStatus: 204,
    successDescription: 'No response body',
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

export const patchAuthenticatorsTotpId = os
  .route({
    method: 'PATCH',
    path: '/authenticators/totp/{id}/',
    tags: ['authenticators'],
    description: 'Viewset for totp authenticator devices',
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
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('The human-readable name of this device.'),
        ),
      ),
    }),
  )
  .output(TOTPDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthenticatorsTotpIdUsedBy = os
  .route({
    method: 'GET',
    path: '/authenticators/totp/{id}/used_by/',
    tags: ['authenticators'],
    description: 'Get a list of all objects that use this object',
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
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthenticatorsWebauthn = os
  .route({
    method: 'GET',
    path: '/authenticators/webauthn/',
    tags: ['authenticators'],
    description: 'Viewset for WebAuthn authenticator devices',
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
  .output(PaginatedWebAuthnDeviceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthenticatorsWebauthnId = os
  .route({
    method: 'GET',
    path: '/authenticators/webauthn/{id}/',
    tags: ['authenticators'],
    description: 'Viewset for WebAuthn authenticator devices',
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
  .output(WebAuthnDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAuthenticatorsWebauthnId = os
  .route({
    method: 'PUT',
    path: '/authenticators/webauthn/{id}/',
    tags: ['authenticators'],
    description: 'Viewset for WebAuthn authenticator devices',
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
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
    }),
  )
  .output(WebAuthnDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAuthenticatorsWebauthnId = os
  .route({
    method: 'DELETE',
    path: '/authenticators/webauthn/{id}/',
    tags: ['authenticators'],
    description: 'Viewset for WebAuthn authenticator devices',
    successStatus: 204,
    successDescription: 'No response body',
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

export const patchAuthenticatorsWebauthnId = os
  .route({
    method: 'PATCH',
    path: '/authenticators/webauthn/{id}/',
    tags: ['authenticators'],
    description: 'Viewset for WebAuthn authenticator devices',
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
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200))),
    }),
  )
  .output(WebAuthnDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthenticatorsWebauthnIdUsedBy = os
  .route({
    method: 'GET',
    path: '/authenticators/webauthn/{id}/used_by/',
    tags: ['authenticators'],
    description: 'Get a list of all objects that use this object',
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
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
