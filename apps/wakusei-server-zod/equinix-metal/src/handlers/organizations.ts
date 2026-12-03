import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      personal: FindOrganizationsPersonalParameterSchema.exactOptional(),
      without_projects: FindOrganizationsPersonalParameterSchema.exactOptional(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      exclude: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100000),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(1000),
        )
        .default(10)
        .exactOptional(),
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
    z.object({
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      exclude: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      address: AddressSchema.exactOptional(),
      billing_address: AddressSchema.exactOptional(),
      customdata: z.object({}).exactOptional(),
      description: z.string().exactOptional(),
      enforce_2fa_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Force to all members to have enabled the two factor authentication after that date, unless the value is null',
        })
        .exactOptional(),
      logo: z
        .string()
        .meta({ description: 'The logo for the organization; must be base64-encoded image data' })
        .exactOptional(),
      name: z.string().exactOptional(),
      twitter: z.string().exactOptional(),
      website: z.string().exactOptional(),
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
    z.object({
      id: z.uuid(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      exclude: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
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
    z.object({
      id: z.uuid(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      exclude: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      address: AddressSchema.exactOptional(),
      billing_address: AddressSchema.exactOptional(),
      customdata: z.object({}).exactOptional(),
      description: z.string().exactOptional(),
      enforce_2fa_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Force to all members to have enabled the two factor authentication after that date, unless the value is null',
        })
        .exactOptional(),
      logo: z
        .string()
        .meta({ description: 'The logo for the organization; must be base64-encoded image data' })
        .exactOptional(),
      name: z.string().exactOptional(),
      twitter: z.string().exactOptional(),
      website: z.string().exactOptional(),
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
  .input(z.object({ id: z.uuid() }))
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
  .input(z.object({ id: z.uuid() }))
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
  .input(z.object({ id: z.uuid() }))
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
  .input(z.object({ id: z.uuid() }))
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
    z.object({
      id: z.uuid(),
      search: z.string().exactOptional(),
      categories: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(FindOrganizationDevicesCategoriesParameterInnerSchema),
        )
        .exactOptional(),
      facility: z.string().exactOptional(),
      hostname: z.string().exactOptional(),
      reserved: z.stringbool().exactOptional(),
      tag: z.string().exactOptional(),
      type: z.string().exactOptional(),
      has_termination_time: z.stringbool().exactOptional(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      exclude: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100000),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(1000),
        )
        .default(10)
        .exactOptional(),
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
    z.object({
      id: z.uuid(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      exclude: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100000),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(1000),
        )
        .default(10)
        .exactOptional(),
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
    z.object({
      id: z.uuid(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      exclude: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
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
    z.object({
      id: z.uuid(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.uuid(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100000),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(1000),
        )
        .default(10)
        .exactOptional(),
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
    z.object({
      id: z.uuid(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      invitee: z.email(),
      message: z.string().exactOptional(),
      organization_id: z.uuid().exactOptional(),
      projects_ids: z.array(z.uuid()).exactOptional(),
      roles: z.array(InvitationRolesInnerSchema).exactOptional(),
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
    z.object({
      id: z.uuid(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      status: z.string().exactOptional(),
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
    z.object({
      id: z.uuid(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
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
    z.object({
      id: z.uuid(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100000),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(1000),
        )
        .default(10)
        .exactOptional(),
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
    z.object({
      id: z.uuid(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      default: z.boolean().exactOptional(),
      name: z.string(),
      nonce: z.string(),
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
    z.object({
      id: z.uuid(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      exclude: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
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
    z.object({
      id: z.uuid(),
      name: z.string().exactOptional(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      exclude: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100000),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(1000),
        )
        .default(10)
        .exactOptional(),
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
    z.object({
      id: z.uuid(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      exclude: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      customdata: z.object({}).exactOptional(),
      name: z
        .string()
        .min(1)
        .max(80)
        .meta({
          description:
            'The name of the project. Cannot contain characters encoded in greater than 3 bytes such as emojis.',
        }),
      payment_method_id: z.uuid().exactOptional(),
      type: ProjectCreateFromRootInputTypeSchema.exactOptional(),
      tags: z.array(z.string()).exactOptional(),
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
    z.object({
      id: z.uuid(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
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
    z.object({
      organization_id: z.uuid(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      exclude: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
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
    z.object({
      organization_id: z.uuid(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      exclude: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(InterconnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
