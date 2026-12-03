import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AuthTokenListSchema,
  AuthTokenSchema,
  BatchesListSchema,
  BgpConfigRequestInputDeploymentTypeSchema,
  BgpConfigSchema,
  BgpSessionListSchema,
  CreateSelfServiceReservationRequestPeriodSchema,
  DeviceListSchema,
  DeviceSchema,
  EventListSchema,
  FacilityListSchema,
  FindIPReservationsTypesParameterInnerSchema,
  FindMetalGatewayById200ResponseSchema,
  FindOrganizationDevicesCategoriesParameterInnerSchema,
  FindProjectHardwareReservationsProvisionableParameterSchema,
  FindProjectHardwareReservationsStateParameterSchema,
  FirmwareSetListResponseSchema,
  GlobalBgpRangeListSchema,
  HardwareReservationListSchema,
  IPReservationListSchema,
  InstancesBatchCreateInputBatchesInnerSchema,
  InterconnectionListSchema,
  InterconnectionSchema,
  InvitationListSchema,
  InvitationRolesInnerSchema,
  InvitationSchema,
  LicenseListSchema,
  LicenseSchema,
  MembershipListSchema,
  MetalGatewayListSchema,
  PlanListSchema,
  ProjectCreateFromRootInputTypeSchema,
  ProjectListSchema,
  ProjectSchema,
  ProjectUsageListSchema,
  RequestIPReservation201ResponseSchema,
  SSHKeyListSchema,
  SSHKeySchema,
  SelfServiceReservationItemRequestSchema,
  SelfServiceReservationListSchema,
  SelfServiceReservationResponseSchema,
  SpotMarketRequestCreateInputInstanceParametersSchema,
  SpotMarketRequestListSchema,
  SpotMarketRequestSchema,
  TransferRequestSchema,
  VirtualNetworkListSchema,
  VirtualNetworkSchema,
  VrfListSchema,
  VrfSchema,
} from '../components'

export const getProjects = os
  .route({
    method: 'GET',
    path: '/projects',
    tags: ['Projects'],
    summary: 'Retrieve all projects',
    description: 'Returns a collection of projects that the current user is a member of.',
    successDescription: 'ok',
  })
  .input(
    z.object({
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

export const postProjects = os
  .route({
    method: 'POST',
    path: '/projects',
    tags: ['Projects'],
    summary: 'Create a project',
    description:
      "Creates a new project for the user default organization. If the user don't have an organization, a new one will be created.",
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
      customdata: z.object({}).exactOptional(),
      name: z
        .string()
        .min(1)
        .max(80)
        .meta({
          description:
            'The name of the project. Cannot contain characters encoded in greater than 3 bytes such as emojis.',
        }),
      organization_id: z.uuid().exactOptional(),
      payment_method_id: z.uuid().exactOptional(),
      type: ProjectCreateFromRootInputTypeSchema.exactOptional(),
      tags: z.array(z.string()).exactOptional(),
    }),
  )
  .output(ProjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsId = os
  .route({
    method: 'GET',
    path: '/projects/{id}',
    tags: ['Projects'],
    summary: 'Retrieve a project',
    description: 'Returns a single project if the user has access',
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
  .output(ProjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectsId = os
  .route({
    method: 'PUT',
    path: '/projects/{id}',
    tags: ['Projects'],
    summary: 'Update the project',
    description: 'Updates the project.',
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
      backend_transfer_enabled: z.boolean().exactOptional(),
      customdata: z.object({}).exactOptional(),
      name: z
        .string()
        .min(1)
        .max(80)
        .meta({
          description:
            'The name of the project. Cannot contain characters encoded in greater than 3 bytes such as emojis.',
        })
        .exactOptional(),
      payment_method_id: z.uuid().exactOptional(),
      tags: z.array(z.string()).exactOptional(),
    }),
  )
  .output(ProjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsId = os
  .route({
    method: 'DELETE',
    path: '/projects/{id}',
    tags: ['Projects'],
    summary: 'Delete the project',
    description: 'Deletes the project.',
    successStatus: 204,
    successDescription: 'no content',
  })
  .input(z.object({ id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsIdApiKeys = os
  .route({
    method: 'GET',
    path: '/projects/{id}/api-keys',
    tags: ['Authentication'],
    summary: 'Retrieve all API keys for the project.',
    description: 'Returns all API keys for a specific project.',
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
  .output(AuthTokenListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsIdApiKeys = os
  .route({
    method: 'POST',
    path: '/projects/{id}/api-keys',
    tags: ['Authentication'],
    summary: 'Create an API key for a project.',
    description: 'Creates an API key for a project.',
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
      description: z.string().exactOptional(),
      read_only: z.boolean().exactOptional(),
    }),
  )
  .output(AuthTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsIdBatches = os
  .route({
    method: 'GET',
    path: '/projects/{id}/batches',
    tags: ['Batches'],
    summary: 'Retrieve all batches by project',
    description: 'Returns all batches for the given project',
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
  .output(BatchesListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsIdBgpConfig = os
  .route({
    method: 'GET',
    path: '/projects/{id}/bgp-config',
    tags: ['BGP'],
    summary: 'Retrieve a bgp config',
    description: 'Returns a bgp config',
    successDescription:
      'ok\n\nWhen BGP configuration is not enabled empty structure is returned.\nWhen BGP configuration is disabled after being enabled BGP configuration data is returned with status disabled.\n',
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
  .output(BgpConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsIdBgpConfigs = os
  .route({
    method: 'POST',
    path: '/projects/{id}/bgp-configs',
    tags: ['BGP'],
    summary: 'Requesting bgp config',
    description: 'Requests to enable bgp configuration for a project.',
    successStatus: 204,
    successDescription: 'no content',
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
      asn: z
        .int()
        .min(0)
        .max(4294967295)
        .meta({
          description: 'Autonomous System Number for local BGP deployment.',
          examples: [65000],
        }),
      deployment_type: BgpConfigRequestInputDeploymentTypeSchema,
      md5: z
        .string()
        .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{10,20}$/)
        .meta({
          description:
            'The plaintext password to share between BGP neighbors as an MD5 checksum:\n* must be 10-20 characters long\n* may not include punctuation\n* must be a combination of numbers and letters\n* must contain at least one lowercase, uppercase, and digit character\n',
        })
        .exactOptional(),
      use_case: z
        .string()
        .meta({ description: 'A use case explanation (necessary for global BGP request review).' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsIdBgpSessions = os
  .route({
    method: 'GET',
    path: '/projects/{id}/bgp/sessions',
    tags: ['BGP'],
    summary: 'Retrieve all BGP sessions for project',
    description: 'Provides a listing of available BGP sessions for the project.',
    successDescription: 'ok',
  })
  .input(z.object({ id: z.uuid() }))
  .output(BgpSessionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsIdCustomdata = os
  .route({
    method: 'GET',
    path: '/projects/{id}/customdata',
    tags: ['Projects'],
    summary: 'Retrieve the custom metadata of a project',
    description: 'Provides the custom metadata stored for this project in json format',
    successDescription: 'ok',
  })
  .input(z.object({ id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsIdDevices = os
  .route({
    method: 'GET',
    path: '/projects/{id}/devices',
    tags: ['Devices'],
    summary: 'Retrieve all devices of a project',
    description: 'Provides a collection of devices for a given project.',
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
      metro: z.string().exactOptional(),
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

export const postProjectsIdDevices = os
  .route({
    method: 'POST',
    path: '/projects/{id}/devices',
    tags: ['Devices'],
    summary: 'Create a device',
    description:
      'Creates a new device and provisions it in the specified location.\n\nDevice type-specific options are accepted.  For example, `baremetal` devices accept `operating_system`, `hostname`, and `plan`. These parameters may not be accepted for other device types. The default device type is `baremetal`.',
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
    }),
  )
  .output(DeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsIdDevicesBatch = os
  .route({
    method: 'POST',
    path: '/projects/{id}/devices/batch',
    tags: ['Batches'],
    summary: 'Create a devices batch',
    description: 'Creates new devices in batch and provisions them in our datacenter.',
    successStatus: 201,
    successDescription: 'created',
  })
  .input(
    z.object({
      id: z.uuid(),
      batches: z.array(InstancesBatchCreateInputBatchesInnerSchema).exactOptional(),
    }),
  )
  .output(BatchesListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsIdEvents = os
  .route({
    method: 'GET',
    path: '/projects/{id}/events',
    tags: ['Events'],
    summary: "Retrieve project's events",
    description: 'Returns a list of events for a single project',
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

export const getProjectsIdFacilities = os
  .route({
    method: 'GET',
    path: '/projects/{id}/facilities',
    tags: ['Facilities'],
    summary: 'Retrieve all facilities visible by the project',
    description: 'Returns a listing of available datacenters for the given project',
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

export const getProjectsIdFirmwareSets = os
  .route({
    method: 'GET',
    path: '/projects/{id}/firmware-sets',
    tags: ['Firmware Sets'],
    summary: "Get Project's Firmware Sets",
    description: 'Returns all firmware sets associated with the project or organization.',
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

export const getProjectsIdGlobalBgpRanges = os
  .route({
    method: 'GET',
    path: '/projects/{id}/global-bgp-ranges',
    tags: ['BGP'],
    summary: 'Retrieve all global bgp ranges',
    description: 'Returns all global bgp ranges for a project',
    successDescription: 'ok',
  })
  .input(z.object({ id: z.uuid() }))
  .output(GlobalBgpRangeListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsIdHardwareReservations = os
  .route({
    method: 'GET',
    path: '/projects/{id}/hardware-reservations',
    tags: ['HardwareReservations'],
    summary: 'Retrieve all hardware reservations for a given project',
    description: 'Provides a collection of hardware reservations for a given project.',
    successDescription: 'ok',
  })
  .input(
    z.object({
      id: z.uuid(),
      query: z.string().exactOptional(),
      state: FindProjectHardwareReservationsStateParameterSchema.exactOptional(),
      provisionable: FindProjectHardwareReservationsProvisionableParameterSchema.exactOptional(),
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
  .output(HardwareReservationListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsIdIps = os
  .route({
    method: 'GET',
    path: '/projects/{id}/ips',
    tags: ['IPAddresses'],
    summary: 'Retrieve all ip reservations',
    description: 'Provides a paginated list of IP reservations for a single project.',
    successDescription: 'ok',
  })
  .input(
    z.object({
      id: z.uuid(),
      types: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(FindIPReservationsTypesParameterInnerSchema),
        )
        .exactOptional(),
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
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(1000),
        )
        .default(250)
        .exactOptional(),
    }),
  )
  .output(IPReservationListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsIdIps = os
  .route({
    method: 'POST',
    path: '/projects/{id}/ips',
    tags: ['IPAddresses'],
    summary: 'Requesting IP reservations',
    description:
      'Request more IP space for a project in order to have additional IP addresses to assign to devices.  If the request is within the max quota, an IP reservation will be created. If the project will exceed its IP quota, a request will be submitted for review, and will return an IP Reservation with a `state` of `pending`. You can automatically have the request fail with HTTP status 422 instead of triggering the review process by providing the `fail_on_approval_required` parameter set to `true` in the request.',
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
    }),
  )
  .output(RequestIPReservation201ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsIdLicenses = os
  .route({
    method: 'GET',
    path: '/projects/{id}/licenses',
    tags: ['Licenses'],
    summary: 'Retrieve all licenses',
    description: 'Provides a collection of licenses for a given project.',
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
  .output(LicenseListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsIdLicenses = os
  .route({
    method: 'POST',
    path: '/projects/{id}/licenses',
    tags: ['Licenses'],
    summary: 'Create a License',
    description: 'Creates a new license for the given project',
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
      description: z.string().exactOptional(),
      licensee_product_id: z.string().exactOptional(),
      size: z.number().exactOptional(),
    }),
  )
  .output(LicenseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsIdPlans = os
  .route({
    method: 'GET',
    path: '/projects/{id}/plans',
    tags: ['Plans'],
    summary: 'Retrieve all plans visible by the project',
    description: 'Returns a listing of available plans for the given project',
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

export const getProjectsIdSpotMarketRequests = os
  .route({
    method: 'GET',
    path: '/projects/{id}/spot-market-requests',
    tags: ['SpotMarket'],
    summary: 'List spot market requests',
    description: 'View all spot market requests for a given project.',
    successDescription: 'ok',
  })
  .input(z.object({ id: z.uuid() }))
  .output(SpotMarketRequestListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsIdSpotMarketRequests = os
  .route({
    method: 'POST',
    path: '/projects/{id}/spot-market-requests',
    tags: ['SpotMarket'],
    summary: 'Create a spot market request',
    description:
      'Creates a new spot market request.\n\nType-specific options (such as operating_system for baremetal devices) should be included in the main data structure alongside hostname and plan.\n\nThe features attribute allows you to optionally specify what features your server should have. For example, if you require a server with a TPM chip, you may specify `{ "features": { "tpm": "required" } }` (or `{ "features": ["tpm"] }` in shorthand).\n\nThe request will fail if there are no available servers matching your criteria. Alternatively, if you do not require a certain feature, but would prefer to be assigned a server with that feature if there are any available, you may specify that feature with a preferred value (see the example request below).\n\nThe request will not fail if we have no servers with that feature in our inventory.',
    successStatus: 201,
    successDescription: 'created',
  })
  .input(
    z.object({
      id: z.uuid(),
      devices_max: z.int().exactOptional(),
      devices_min: z.int().exactOptional(),
      end_at: z.iso.datetime({ offset: true }).exactOptional(),
      facilities: z.array(z.uuid()).meta({ deprecated: true }).exactOptional(),
      instance_parameters: SpotMarketRequestCreateInputInstanceParametersSchema.exactOptional(),
      max_bid_price: z.float32().exactOptional(),
      metro: z
        .string()
        .meta({ description: 'The metro ID or code the spot market request will be created in.' })
        .exactOptional(),
    }),
  )
  .output(SpotMarketRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsIdSshKeys = os
  .route({
    method: 'GET',
    path: '/projects/{id}/ssh-keys',
    tags: ['SSHKeys'],
    summary: "Retrieve a project's ssh keys",
    description: "Returns a collection of the project's ssh keys.",
    successDescription: 'ok',
  })
  .input(
    z.object({
      id: z.uuid(),
      query: z.string().exactOptional(),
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
  .output(SSHKeyListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsIdSshKeys = os
  .route({
    method: 'POST',
    path: '/projects/{id}/ssh-keys',
    tags: ['SSHKeys'],
    summary: 'Create a ssh key for the given project',
    description: 'Creates a ssh key.',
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
      instances_ids: z
        .array(z.uuid())
        .meta({
          description:
            'List of instance UUIDs to associate SSH key with, when empty array is sent all instances belonging\n      to entity will be included',
        })
        .exactOptional(),
      key: z.string().exactOptional(),
      label: z.string().exactOptional(),
      tags: z.array(z.string()).exactOptional(),
    }),
  )
  .output(SSHKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsIdTransfers = os
  .route({
    method: 'POST',
    path: '/projects/{id}/transfers',
    tags: ['Projects'],
    summary: 'Create a transfer request',
    description: 'Organization owners can transfer their projects to other organizations.',
    deprecated: true,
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
      target_organization_id: z.uuid().exactOptional(),
    }),
  )
  .output(TransferRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsIdUsages = os
  .route({
    method: 'GET',
    path: '/projects/{id}/usages',
    tags: ['Usages'],
    summary: 'Retrieve all usages for project',
    description: 'Returns all usages for a project.',
    successDescription: 'ok',
  })
  .input(
    z.object({
      id: z.uuid(),
      'created[after]': z.string().exactOptional(),
      'created[before]': z.string().exactOptional(),
    }),
  )
  .output(ProjectUsageListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsIdVirtualNetworks = os
  .route({
    method: 'GET',
    path: '/projects/{id}/virtual-networks',
    tags: ['VLANs'],
    summary: 'Retrieve all virtual networks',
    description: 'Provides a list of virtual networks for a single project.',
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
      facility: z.string().exactOptional(),
      metro: z.string().exactOptional(),
    }),
  )
  .output(VirtualNetworkListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsIdVirtualNetworks = os
  .route({
    method: 'POST',
    path: '/projects/{id}/virtual-networks',
    tags: ['VLANs'],
    summary: 'Create a virtual network',
    description: 'Creates an virtual network.',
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
      description: z.string().exactOptional(),
      facility: z
        .string()
        .meta({
          description:
            'The UUID (or facility code) for the Facility in which to create this Virtual network.',
          deprecated: true,
        })
        .exactOptional(),
      metro: z
        .string()
        .meta({
          description:
            'The UUID (or metro code) for the Metro in which to create this Virtual Network.',
        })
        .exactOptional(),
      vxlan: z
        .int()
        .meta({
          description:
            'VLAN ID between 2-3999. Must be unique for the project within the Metro in which this Virtual Network is being created. If no value is specified, the next-available VLAN ID in the range 1000-1999 will be automatically selected.',
          examples: [1099],
        })
        .exactOptional(),
      tags: z.array(z.string()).exactOptional(),
    }),
  )
  .output(VirtualNetworkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsIdVrfs = os
  .route({
    method: 'GET',
    path: '/projects/{id}/vrfs',
    tags: ['VRFs'],
    summary: 'Retrieve all VRFs in the project',
    description: 'Returns the list of VRFs for a single project.',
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
      metro: z.string().exactOptional(),
    }),
  )
  .output(VrfListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsIdVrfs = os
  .route({
    method: 'POST',
    path: '/projects/{id}/vrfs',
    tags: ['VRFs'],
    summary: 'Create a new VRF in the specified project',
    description: 'Creates a new VRF in the specified project',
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
      bgp_dynamic_neighbors_enabled: z
        .boolean()
        .meta({ description: 'Toggle to enable the dynamic bgp neighbors feature on the VRF' })
        .exactOptional(),
      bgp_dynamic_neighbors_export_route_map: z
        .boolean()
        .meta({ description: 'Toggle to export the VRF route-map to the dynamic bgp neighbors' })
        .exactOptional(),
      bgp_dynamic_neighbors_bfd_enabled: z
        .boolean()
        .meta({ description: 'Toggle BFD on dynamic bgp neighbors sessions' })
        .exactOptional(),
      description: z.string().exactOptional(),
      ip_ranges: z
        .array(z.string())
        .meta({
          description:
            'A list of CIDR network addresses. Like ["10.0.0.0/16", "2001:d78::/56"]. IPv4 blocks must be between /8 and /29 in size. IPv6 blocks must be between /56 and /64. A VRF\\\'s IP ranges must be defined in order to create VRF IP Reservations, which can then be used for Metal Gateways or Virtual Circuits.',
        })
        .exactOptional(),
      local_asn: z.int32().exactOptional(),
      metro: z
        .string()
        .meta({
          description: 'The UUID (or metro code) for the Metro in which to create this VRF.',
        }),
      name: z.string(),
      tags: z.array(z.string()).exactOptional(),
    }),
  )
  .output(VrfSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdConnections = os
  .route({
    method: 'GET',
    path: '/projects/{project_id}/connections',
    tags: ['Interconnections'],
    summary: 'List project connections',
    description: 'List the connections belonging to the project',
    successDescription: 'ok',
  })
  .input(
    z.object({
      project_id: z.uuid(),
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
  .output(InterconnectionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdConnections = os
  .route({
    method: 'POST',
    path: '/projects/{project_id}/connections',
    tags: ['Interconnections'],
    summary: "Request a new interconnection for the project's organization",
    description: 'Creates a new interconnection request',
    successStatus: 201,
    successDescription: 'created',
  })
  .input(
    z.object({
      project_id: z.uuid(),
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

export const getProjectsProjectIdInvitations = os
  .route({
    method: 'GET',
    path: '/projects/{project_id}/invitations',
    tags: ['Projects'],
    summary: 'Retrieve project invitations',
    description: 'Returns all invitations in a project.',
    successDescription: 'ok',
  })
  .input(
    z.object({
      project_id: z.uuid(),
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

export const postProjectsProjectIdInvitations = os
  .route({
    method: 'POST',
    path: '/projects/{project_id}/invitations',
    tags: ['Projects'],
    summary: 'Create an invitation for a project',
    description: 'In order to add a user to a project, they must first be invited.',
    successStatus: 201,
    successDescription: 'created',
  })
  .input(
    z.object({
      project_id: z.uuid(),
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

export const getProjectsProjectIdIpsIdCustomdata = os
  .route({
    method: 'GET',
    path: '/projects/{project_id}/ips/{id}/customdata',
    tags: ['Projects'],
    summary: 'Retrieve the custom metadata of an IP Reservation',
    description: 'Provides the custom metadata stored for this IP Reservation in json format',
    successDescription: 'ok',
  })
  .input(z.object({ project_id: z.uuid(), id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdMemberships = os
  .route({
    method: 'GET',
    path: '/projects/{project_id}/memberships',
    tags: ['Projects'],
    summary: 'Retrieve project memberships',
    description: 'Returns all memberships in a project.',
    successDescription: 'ok',
  })
  .input(
    z.object({
      project_id: z.uuid(),
      search: z.string().exactOptional(),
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
  .output(MembershipListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdMetalGateways = os
  .route({
    method: 'GET',
    path: '/projects/{project_id}/metal-gateways',
    tags: ['MetalGateways'],
    summary: 'Returns all metal gateways for a project',
    description: 'Return all metal gateways for a project',
    successDescription: 'ok',
  })
  .input(
    z.object({
      project_id: z.uuid(),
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
  .output(MetalGatewayListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdMetalGateways = os
  .route({
    method: 'POST',
    path: '/projects/{project_id}/metal-gateways',
    tags: ['MetalGateways'],
    summary: 'Create a metal gateway',
    description: 'Create a metal gateway in a project',
    successStatus: 201,
    successDescription: 'created',
  })
  .input(
    z.object({
      project_id: z.uuid(),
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
  .output(FindMetalGatewayById200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdSelfServiceReservations = os
  .route({
    method: 'GET',
    path: '/projects/{project_id}/self-service/reservations',
    tags: ['SelfServiceReservations'],
    summary: 'Retrieve all reservations',
    description: 'Returns all reservations.',
    successDescription: 'ok',
  })
  .input(
    z.object({
      project_id: z.uuid(),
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
      categories: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(FindOrganizationDevicesCategoriesParameterInnerSchema),
        )
        .exactOptional(),
    }),
  )
  .output(SelfServiceReservationListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdSelfServiceReservations = os
  .route({
    method: 'POST',
    path: '/projects/{project_id}/self-service/reservations',
    tags: ['SelfServiceReservations'],
    summary: 'Create a reservation',
    description: 'Creates a reservation.',
    successStatus: 201,
    successDescription: 'created',
  })
  .input(
    z.object({
      project_id: z.uuid(),
      item: z.array(SelfServiceReservationItemRequestSchema).exactOptional(),
      notes: z.string().exactOptional(),
      period: CreateSelfServiceReservationRequestPeriodSchema.exactOptional(),
      start_date: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .output(SelfServiceReservationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdSelfServiceReservationsId = os
  .route({
    method: 'GET',
    path: '/projects/{project_id}/self-service/reservations/{id}',
    tags: ['SelfServiceReservations'],
    summary: 'Retrieve a reservation',
    description: 'Returns a reservation',
    successDescription: 'ok',
  })
  .input(z.object({ id: z.uuid(), project_id: z.uuid() }))
  .output(SelfServiceReservationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
