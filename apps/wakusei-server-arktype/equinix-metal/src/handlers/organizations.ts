import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AddressSchema,
  CapacityListSchema,
  DeviceListSchema,
  EventListSchema,
  FacilityListSchema,
  FindOrganizationDevicesCategoriesParameterInnerSchema,
  FindOrganizationsPersonalParameterSchema,
  FirmwareSetListResponseSchema,
  InterconnectionListSchema,
  InterconnectionSchema,
  InvitationListSchema,
  InvitationRolesInnerSchema,
  InvitationSchema,
  InvoiceListSchema,
  OperatingSystemListSchema,
  OrganizationListSchema,
  OrganizationSchema,
  PaymentMethodListSchema,
  PaymentMethodSchema,
  PlanListSchema,
  ProjectCreateFromRootInputTypeSchema,
  ProjectListSchema,
  ProjectSchema,
  TransferRequestListSchema,
} from '../components'

export const getOrganizations = os
  .route({
    method: 'GET',
    path: '/organizations',
    tags: ['Organizations'],
    summary: 'Retrieve all organizations',
    description: 'Returns a list of organizations that are accessible to the current user.',
    successDescription: 'ok',
  })
  .input(
    type({
      'personal?': FindOrganizationsPersonalParameterSchema,
      'without_projects?': FindOrganizationsPersonalParameterSchema,
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'exclude?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    }),
  )
  .output(OrganizationListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizations = os
  .route({
    method: 'POST',
    path: '/organizations',
    tags: ['Organizations'],
    summary: 'Create an organization',
    description: 'Creates an organization.',
    successStatus: 201,
    successDescription: 'created',
  })
  .input(
    type({
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'exclude?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'address?': AddressSchema,
      'billing_address?': AddressSchema,
      'customdata?': type({}),
      'description?': type('string'),
      'enforce_2fa_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Force to all members to have enabled the two factor authentication after that date, unless the value is null',
      ),
      'logo?': type('string').describe(
        'The logo for the organization; must be base64-encoded image data',
      ),
      'name?': type('string'),
      'twitter?': type('string'),
      'website?': type('string'),
    }),
  )
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsId = os
  .route({
    method: 'GET',
    path: '/organizations/{id}',
    tags: ['Organizations'],
    summary: "Retrieve an organization's details",
    description: "Returns a single organization's details, if the user is authorized to view it.",
    successDescription: 'ok',
  })
  .input(
    type({
      id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'exclude?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationsId = os
  .route({
    method: 'PUT',
    path: '/organizations/{id}',
    tags: ['Organizations'],
    summary: 'Update the organization',
    description: 'Updates the organization.',
    successDescription: 'ok',
  })
  .input(
    type({
      id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'exclude?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'address?': AddressSchema,
      'billing_address?': AddressSchema,
      'customdata?': type({}),
      'description?': type('string'),
      'enforce_2fa_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Force to all members to have enabled the two factor authentication after that date, unless the value is null',
      ),
      'logo?': type('string').describe(
        'The logo for the organization; must be base64-encoded image data',
      ),
      'name?': type('string'),
      'twitter?': type('string'),
      'website?': type('string'),
    }),
  )
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationsId = os
  .route({
    method: 'DELETE',
    path: '/organizations/{id}',
    tags: ['Organizations'],
    summary: 'Delete the organization',
    description: 'Deletes the organization.',
    successStatus: 204,
    successDescription: 'no content',
  })
  .input(type({ id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsIdCapacity = os
  .route({
    method: 'GET',
    path: '/organizations/{id}/capacity',
    tags: ['Capacity'],
    summary: 'View available hardware plans per Facility for given organization',
    description: 'Returns a list of facilities and plans with their current capacity.',
    successDescription: 'ok',
  })
  .input(type({ id: type('string.uuid') }))
  .output(CapacityListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsIdCapacityMetros = os
  .route({
    method: 'GET',
    path: '/organizations/{id}/capacity/metros',
    tags: ['Capacity'],
    summary: 'View available hardware plans per Metro for given organization',
    description: 'Returns a list of metros and plans with their current capacity.',
    successDescription: 'ok',
  })
  .input(type({ id: type('string.uuid') }))
  .output(CapacityListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsIdCustomdata = os
  .route({
    method: 'GET',
    path: '/organizations/{id}/customdata',
    tags: ['Organizations'],
    summary: 'Retrieve the custom metadata of an organization',
    description: 'Provides the custom metadata stored for this organization in json format',
    successDescription: 'ok',
  })
  .input(type({ id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsIdDevices = os
  .route({
    method: 'GET',
    path: '/organizations/{id}/devices',
    tags: ['Devices'],
    summary: 'Retrieve all devices of an organization',
    description: 'Provides a collection of devices for a given organization.',
    successDescription: 'ok',
  })
  .input(
    type({
      id: type('string.uuid'),
      'search?': type('string'),
      'categories?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(FindOrganizationDevicesCategoriesParameterInnerSchema).array(),
      ),
      'facility?': type('string'),
      'hostname?': type('string'),
      'reserved?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'tag?': type('string'),
      'type?': type('string'),
      'has_termination_time?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'exclude?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    }),
  )
  .output(DeviceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsIdEvents = os
  .route({
    method: 'GET',
    path: '/organizations/{id}/events',
    tags: ['Events'],
    summary: "Retrieve organization's events",
    description: 'Returns a list of events for a single organization',
    successDescription: 'ok',
  })
  .input(
    type({
      id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'exclude?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    }),
  )
  .output(EventListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsIdFacilities = os
  .route({
    method: 'GET',
    path: '/organizations/{id}/facilities',
    tags: ['Facilities'],
    summary: 'Retrieve all facilities visible by the organization',
    description: 'Returns a listing of available datacenters for the given organization',
    deprecated: true,
    successDescription: 'ok',
  })
  .input(
    type({
      id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'exclude?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(FacilityListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsIdFirmwareSets = os
  .route({
    method: 'GET',
    path: '/organizations/{id}/firmware-sets',
    tags: ['Firmware Sets'],
    summary: "Get Organization's Firmware Sets",
    description: 'Returns all firmware sets associated with the organization.',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      id: type('string.uuid'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(FirmwareSetListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsIdInvitations = os
  .route({
    method: 'GET',
    path: '/organizations/{id}/invitations',
    tags: ['Organizations'],
    summary: 'Retrieve organization invitations',
    description: 'Returns all invitations in an organization.',
    successDescription: 'ok',
  })
  .input(
    type({
      id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    }),
  )
  .output(InvitationListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsIdInvitations = os
  .route({
    method: 'POST',
    path: '/organizations/{id}/invitations',
    tags: ['Organizations'],
    summary: 'Create an invitation for an organization',
    description:
      'In order to add a user to an organization, they must first be invited.\nTo invite to several projects the parameter `projects_ids:[a,b,c]` can be used',
    successStatus: 201,
    successDescription: 'created',
  })
  .input(
    type({
      id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      invitee: type('string.email'),
      'message?': type('string'),
      'organization_id?': type('string.uuid'),
      'projects_ids?': type('string.uuid[]'),
      'roles?': type(InvitationRolesInnerSchema).array(),
    }),
  )
  .output(InvitationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsIdInvoices = os
  .route({
    method: 'GET',
    path: '/organizations/{id}/invoices',
    tags: ['Invoices'],
    summary: 'Retrieve all invoices for an organization',
    description: 'Returns all invoices for an organization',
    successDescription: 'ok',
  })
  .input(
    type({
      id: type('string.uuid'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'status?': type('string'),
    }),
  )
  .output(InvoiceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsIdOperatingSystems = os
  .route({
    method: 'GET',
    path: '/organizations/{id}/operating-systems',
    tags: ['Organizations'],
    summary: 'Retrieve all operating systems visible by the organization',
    description: 'Returns a listing of available operating systems for the given organization',
    successDescription: 'ok',
  })
  .input(
    type({
      id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(OperatingSystemListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsIdPaymentMethods = os
  .route({
    method: 'GET',
    path: '/organizations/{id}/payment-methods',
    tags: ['Organizations'],
    summary: 'Retrieve all payment methods of an organization',
    description: 'Returns all payment methods of an organization.',
    successDescription: 'ok',
  })
  .input(
    type({
      id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    }),
  )
  .output(PaymentMethodListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsIdPaymentMethods = os
  .route({
    method: 'POST',
    path: '/organizations/{id}/payment-methods',
    tags: ['Organizations'],
    summary: 'Create a payment method for the given organization',
    description: 'Creates a payment method.',
    successStatus: 201,
    successDescription: 'created',
  })
  .input(
    type({
      id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'default?': type('boolean'),
      name: type('string'),
      nonce: type('string'),
    }),
  )
  .output(PaymentMethodSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsIdPlans = os
  .route({
    method: 'GET',
    path: '/organizations/{id}/plans',
    tags: ['Organizations'],
    summary: 'Retrieve all plans visible by the organization',
    description: 'Returns a listing of available plans for the given organization',
    successDescription: 'ok',
  })
  .input(
    type({
      id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'exclude?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(PlanListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsIdProjects = os
  .route({
    method: 'GET',
    path: '/organizations/{id}/projects',
    tags: ['Organizations'],
    summary: 'Retrieve all projects of an organization',
    description: 'Returns a collection of projects that belong to the organization.',
    successDescription: 'ok',
  })
  .input(
    type({
      id: type('string.uuid'),
      'name?': type('string'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'exclude?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    }),
  )
  .output(ProjectListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsIdProjects = os
  .route({
    method: 'POST',
    path: '/organizations/{id}/projects',
    tags: ['Organizations'],
    summary: 'Create a project for the organization',
    description: 'Creates a new project for the organization',
    successStatus: 201,
    successDescription: 'created',
  })
  .input(
    type({
      id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'exclude?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'customdata?': type({}),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
        .describe(
          'The name of the project. Cannot contain characters encoded in greater than 3 bytes such as emojis.',
        ),
      'payment_method_id?': type('string.uuid'),
      'type?': ProjectCreateFromRootInputTypeSchema,
      'tags?': type('string[]'),
    }),
  )
  .output(ProjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsIdTransfers = os
  .route({
    method: 'GET',
    path: '/organizations/{id}/transfers',
    tags: ['Organizations'],
    summary: 'Retrieve all project transfer requests from or to an organization',
    description: 'Provides a collection of project transfer requests from or to the organization.',
    successDescription: 'ok',
  })
  .input(
    type({
      id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(TransferRequestListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationIdConnections = os
  .route({
    method: 'GET',
    path: '/organizations/{organization_id}/connections',
    tags: ['Interconnections'],
    summary: 'List organization connections',
    description: 'List the connections belonging to the organization',
    successDescription: 'ok',
  })
  .input(
    type({
      organization_id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'exclude?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(InterconnectionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsOrganizationIdConnections = os
  .route({
    method: 'POST',
    path: '/organizations/{organization_id}/connections',
    tags: ['Interconnections'],
    summary: 'Request a new interconnection for the organization',
    description:
      'Creates a new interconnection request. A Project ID must be specified in the request body for connections on shared ports.',
    successStatus: 201,
    successDescription: 'created',
  })
  .input(
    type({
      organization_id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'exclude?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(InterconnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
