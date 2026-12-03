import { os } from '@orpc/server'
import * as z from 'zod'

export const getOrganizations = os
  .route({
    method: 'GET',
    path: '/organizations',
    tags: ['Organizations'],
    summary: 'List the organizations that the user has privileges on',
    description: 'List the organizations that the user has privileges on',
    successDescription: 'Successful operation',
  })
  .output(z.array(z.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationId = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationId}',
    tags: ['Organizations'],
    summary: 'Return an organization',
    description: 'Return an organization',
    successDescription: 'Successful operation',
  })
  .input(z.object({ organizationId: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationIdActionBatches = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationId}/actionBatches',
    tags: ['Action batches'],
    summary: 'Return the list of action batches in the organization',
    description: 'Return the list of action batches in the organization',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      organizationId: z.string(),
      status: z.enum(['completed', 'failed', 'pending']).exactOptional(),
    }),
  )
  .output(z.array(z.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsOrganizationIdActionBatches = os
  .route({
    method: 'POST',
    path: '/organizations/{organizationId}/actionBatches',
    tags: ['Action batches'],
    summary: 'Create an action batch',
    description: 'Create an action batch',
    successStatus: 201,
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      organizationId: z.string(),
      actions: z
        .array(
          z.object({
            body: z
              .object({})
              .default({})
              .meta({ description: 'The body of the action' })
              .exactOptional(),
            operation: z.string().meta({ description: 'The operation to be used' }),
            resource: z
              .string()
              .meta({ description: 'Unique identifier for the resource to be acted on' }),
          }),
        )
        .meta({
          description:
            "A set of changes to make as part of this action (<a href='https://developer.cisco.com/meraki/api/#/rest/guides/action-batches/'>more details</a>)",
        }),
      confirmed: z
        .boolean()
        .meta({
          description:
            'Set to true for immediate execution. Set to false if the action should be previewed before executing. This property cannot be unset once it is true. Defaults to false.',
        })
        .exactOptional(),
      synchronous: z
        .boolean()
        .meta({
          description:
            'Set to true to force the batch to run synchronous. There can be at most 20 actions in synchronous batch. Defaults to false.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationsOrganizationIdActionBatchesActionBatchId = os
  .route({
    method: 'PUT',
    path: '/organizations/{organizationId}/actionBatches/{actionBatchId}',
    tags: ['Action batches'],
    summary: 'Update an action batch',
    description: 'Update an action batch',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      organizationId: z.string(),
      actionBatchId: z.string(),
      confirmed: z
        .boolean()
        .meta({
          description:
            'A boolean representing whether or not the batch has been confirmed. This property cannot be unset once it is true.',
        })
        .exactOptional(),
      synchronous: z
        .boolean()
        .meta({
          description:
            'Set to true to force the batch to run synchronous. There can be at most 20 actions in synchronous batch.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationsOrganizationIdActionBatchesActionBatchId = os
  .route({
    method: 'DELETE',
    path: '/organizations/{organizationId}/actionBatches/{actionBatchId}',
    tags: ['Action batches'],
    summary: 'Delete an action batch',
    description: 'Delete an action batch',
    successStatus: 204,
    successDescription: 'Successful operation',
  })
  .input(z.object({ organizationId: z.string(), actionBatchId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationIdAdmins = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationId}/admins',
    tags: ['Admins'],
    summary: 'List the dashboard administrators in this organization',
    description: 'List the dashboard administrators in this organization',
    successDescription: 'Successful operation',
  })
  .input(z.object({ organizationId: z.string() }))
  .output(z.array(z.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsOrganizationIdAdmins = os
  .route({
    method: 'POST',
    path: '/organizations/{organizationId}/admins',
    tags: ['Admins'],
    summary: 'Create a new dashboard administrator',
    description: 'Create a new dashboard administrator',
    successStatus: 201,
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      organizationId: z.string(),
      authenticationMethod: z
        .enum(['Cisco SecureX Sign-On', 'Email'])
        .meta({
          description:
            "The method of authentication the user will use to sign in to the Meraki dashboard. Can be one of 'Email' or 'Cisco SecureX Sign-On'. The default is Email authentication",
        })
        .exactOptional(),
      email: z
        .string()
        .meta({
          description:
            'The email of the dashboard administrator. This attribute can not be updated.',
        }),
      name: z.string().meta({ description: 'The name of the dashboard administrator' }),
      networks: z
        .array(
          z.object({
            access: z
              .string()
              .meta({ description: 'The privilege of the dashboard administrator on the network' }),
            id: z.string().meta({ description: 'The network ID' }),
          }),
        )
        .meta({
          description: 'The list of networks that the dashboard administrator has privileges on',
        })
        .exactOptional(),
      orgAccess: z
        .enum(['enterprise', 'full', 'none', 'read-only'])
        .meta({
          description:
            "The privilege of the dashboard administrator on the organization. Can be one of 'full', 'read-only', 'enterprise' or 'none'",
        }),
      tags: z
        .array(
          z.object({
            access: z
              .string()
              .meta({ description: 'The privilege of the dashboard administrator on the tag' }),
            tag: z.string().meta({ description: 'The name of the tag' }),
          }),
        )
        .meta({
          description: 'The list of tags that the dashboard administrator has privileges on',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationsOrganizationIdAdminsAdminId = os
  .route({
    method: 'PUT',
    path: '/organizations/{organizationId}/admins/{adminId}',
    tags: ['Admins'],
    summary: 'Update an administrator',
    description: 'Update an administrator',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      organizationId: z.string(),
      adminId: z.string(),
      name: z
        .string()
        .meta({ description: 'The name of the dashboard administrator' })
        .exactOptional(),
      networks: z
        .array(
          z.object({
            access: z
              .string()
              .meta({ description: 'The privilege of the dashboard administrator on the network' }),
            id: z.string().meta({ description: 'The network ID' }),
          }),
        )
        .meta({
          description: 'The list of networks that the dashboard administrator has privileges on',
        })
        .exactOptional(),
      orgAccess: z
        .enum(['enterprise', 'full', 'none', 'read-only'])
        .meta({
          description:
            "The privilege of the dashboard administrator on the organization. Can be one of 'full', 'read-only', 'enterprise' or 'none'",
        })
        .exactOptional(),
      tags: z
        .array(
          z.object({
            access: z
              .string()
              .meta({ description: 'The privilege of the dashboard administrator on the tag' }),
            tag: z.string().meta({ description: 'The name of the tag' }),
          }),
        )
        .meta({
          description: 'The list of tags that the dashboard administrator has privileges on',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationsOrganizationIdAdminsAdminId = os
  .route({
    method: 'DELETE',
    path: '/organizations/{organizationId}/admins/{adminId}',
    tags: ['Admins'],
    summary: 'Revoke all access for a dashboard administrator within this organization',
    description: 'Revoke all access for a dashboard administrator within this organization',
    successStatus: 204,
    successDescription: 'Successful operation',
  })
  .input(z.object({ organizationId: z.string(), adminId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationIdApiRequests = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationId}/apiRequests',
    tags: ['API usage'],
    summary: 'List the API requests made by an organization',
    description: 'List the API requests made by an organization',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      organizationId: z.string(),
      t0: z.string().exactOptional(),
      t1: z.string().exactOptional(),
      timespan: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
      perPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      startingAfter: z.string().exactOptional(),
      endingBefore: z.string().exactOptional(),
      adminId: z.string().exactOptional(),
      path: z.string().exactOptional(),
      method: z.string().exactOptional(),
      responseCode: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      sourceIp: z.string().exactOptional(),
    }),
  )
  .output(z.array(z.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationIdApiRequestsOverview = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationId}/apiRequests/overview',
    tags: ['API usage'],
    summary: 'Return an aggregated overview of API requests data',
    description: 'Return an aggregated overview of API requests data',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      organizationId: z.string(),
      t0: z.string().exactOptional(),
      t1: z.string().exactOptional(),
      timespan: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsOrganizationIdClaim = os
  .route({
    method: 'POST',
    path: '/organizations/{organizationId}/claim',
    tags: ['Organizations'],
    summary: 'Claim a list of devices, licenses, and/or orders into an organization',
    description:
      "Claim a list of devices, licenses, and/or orders into an organization. When claiming by order, all devices and licenses in the order will be claimed; licenses will be added to the organization and devices will be placed in the organization's inventory.",
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      organizationId: z.string(),
      licenses: z
        .array(
          z.object({
            key: z.string().meta({ description: 'The key of the license' }),
            mode: z
              .enum(['addDevices', 'renew'])
              .meta({
                description:
                  "Either 'renew' or 'addDevices'. 'addDevices' will increase the license limit, while 'renew' will extend the amount of time until expiration. Defaults to 'addDevices'. All licenses must be claimed with the same mode, and at most one renewal can be claimed at a time. This parameter is legacy and does not apply to organizations with per-device licensing enabled.",
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'The licenses that should be claimed' })
        .exactOptional(),
      orders: z
        .array(z.string())
        .meta({ description: 'The numbers of the orders that should be claimed' })
        .exactOptional(),
      serials: z
        .array(z.string())
        .meta({ description: 'The serials of the devices that should be claimed' })
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsOrganizationIdClone = os
  .route({
    method: 'POST',
    path: '/organizations/{organizationId}/clone',
    tags: ['Organizations'],
    summary: 'Create a new organization by cloning the addressed organization',
    description: 'Create a new organization by cloning the addressed organization',
    successStatus: 201,
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      organizationId: z.string(),
      name: z.string().meta({ description: 'The name of the new organization' }),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationIdConfigTemplates = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationId}/configTemplates',
    tags: ['Config templates'],
    summary: 'List the configuration templates for this organization',
    description: 'List the configuration templates for this organization',
    successDescription: 'Successful operation',
  })
  .input(z.object({ organizationId: z.string() }))
  .output(z.array(z.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationsOrganizationIdConfigTemplatesConfigTemplateId = os
  .route({
    method: 'DELETE',
    path: '/organizations/{organizationId}/configTemplates/{configTemplateId}',
    tags: ['Config templates'],
    summary: 'Remove a configuration template',
    description: 'Remove a configuration template',
    successStatus: 204,
    successDescription: 'Successful operation',
  })
  .input(z.object({ organizationId: z.string(), configTemplateId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationIdConfigTemplatesConfigTemplateIdSwitchProfiles = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationId}/configTemplates/{configTemplateId}/switchProfiles',
    tags: ['Switch profiles'],
    summary: 'List the switch profiles for your switch template configuration',
    description: 'List the switch profiles for your switch template configuration',
    successDescription: 'Successful operation',
  })
  .input(z.object({ organizationId: z.string(), configTemplateId: z.string() }))
  .output(z.array(z.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationIdConfigurationChanges = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationId}/configurationChanges',
    tags: ['Change log'],
    summary: 'View the Change Log for your organization',
    description: 'View the Change Log for your organization',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      organizationId: z.string(),
      t0: z.string().exactOptional(),
      t1: z.string().exactOptional(),
      timespan: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
      perPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      startingAfter: z.string().exactOptional(),
      endingBefore: z.string().exactOptional(),
      networkId: z.string().exactOptional(),
      adminId: z.string().exactOptional(),
    }),
  )
  .output(z.array(z.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationIdDeviceStatuses = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationId}/deviceStatuses',
    tags: ['Organizations'],
    summary: 'List the status of every Meraki device in the organization',
    description: 'List the status of every Meraki device in the organization',
    successDescription: 'Successful operation',
  })
  .input(z.object({ organizationId: z.string() }))
  .output(z.array(z.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationIdDevices = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationId}/devices',
    tags: ['Devices'],
    summary: 'List the devices in an organization',
    description: 'List the devices in an organization',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      organizationId: z.string(),
      perPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      startingAfter: z.string().exactOptional(),
      endingBefore: z.string().exactOptional(),
      configurationUpdatedAfter: z.string().exactOptional(),
    }),
  )
  .output(z.array(z.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationIdInsightMonitoredMediaServers = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationId}/insight/monitoredMediaServers',
    tags: ['Monitored media servers'],
    summary: 'List the monitored media servers for this organization',
    description:
      'List the monitored media servers for this organization. Only valid for organizations with Meraki Insight.',
    successDescription: 'Successful operation',
  })
  .input(z.object({ organizationId: z.string() }))
  .output(z.array(z.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsOrganizationIdInsightMonitoredMediaServers = os
  .route({
    method: 'POST',
    path: '/organizations/{organizationId}/insight/monitoredMediaServers',
    tags: ['Monitored media servers'],
    summary: 'Add a media server to be monitored for this organization',
    description:
      'Add a media server to be monitored for this organization. Only valid for organizations with Meraki Insight.',
    successStatus: 201,
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      organizationId: z.string(),
      address: z
        .string()
        .meta({
          description: 'The IP address (IPv4 only) or hostname of the media server to monitor',
        }),
      name: z.string().meta({ description: 'The name of the VoIP provider' }),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerId = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationId}/insight/monitoredMediaServers/{monitoredMediaServerId}',
    tags: ['Monitored media servers'],
    summary: 'Return a monitored media server for this organization',
    description:
      'Return a monitored media server for this organization. Only valid for organizations with Meraki Insight.',
    successDescription: 'Successful operation',
  })
  .input(z.object({ organizationId: z.string(), monitoredMediaServerId: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerId = os
  .route({
    method: 'PUT',
    path: '/organizations/{organizationId}/insight/monitoredMediaServers/{monitoredMediaServerId}',
    tags: ['Monitored media servers'],
    summary: 'Update a monitored media server for this organization',
    description:
      'Update a monitored media server for this organization. Only valid for organizations with Meraki Insight.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      organizationId: z.string(),
      monitoredMediaServerId: z.string(),
      address: z
        .string()
        .meta({
          description: 'The IP address (IPv4 only) or hostname of the media server to monitor',
        })
        .exactOptional(),
      name: z.string().meta({ description: 'The name of the VoIP provider' }).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerId =
  os
    .route({
      method: 'DELETE',
      path: '/organizations/{organizationId}/insight/monitoredMediaServers/{monitoredMediaServerId}',
      tags: ['Monitored media servers'],
      summary: 'Delete a monitored media server from this organization',
      description:
        'Delete a monitored media server from this organization. Only valid for organizations with Meraki Insight.',
      successStatus: 204,
      successDescription: 'Successful operation',
    })
    .input(z.object({ organizationId: z.string(), monitoredMediaServerId: z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationIdInventory = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationId}/inventory',
    tags: ['Organizations'],
    summary: 'Return the inventory for an organization',
    description: 'Return the inventory for an organization',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({ organizationId: z.string(), includeLicenseInfo: z.stringbool().exactOptional() }),
  )
  .output(z.array(z.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationIdLicenseState = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationId}/licenseState',
    tags: ['Licenses'],
    summary: 'Return an overview of the license state for an organization',
    description: 'Return an overview of the license state for an organization',
    successDescription: 'Successful operation',
  })
  .input(z.object({ organizationId: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationIdLicenses = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationId}/licenses',
    tags: ['Licenses'],
    summary: 'List the licenses for an organization',
    description: 'List the licenses for an organization',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      organizationId: z.string(),
      perPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      startingAfter: z.string().exactOptional(),
      endingBefore: z.string().exactOptional(),
      deviceSerial: z.string().exactOptional(),
      networkId: z.string().exactOptional(),
      state: z
        .enum(['active', 'expired', 'expiring', 'recentlyQueued', 'unused', 'unusedActive'])
        .exactOptional(),
    }),
  )
  .output(z.array(z.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsOrganizationIdLicensesAssignSeats = os
  .route({
    method: 'POST',
    path: '/organizations/{organizationId}/licenses/assignSeats',
    tags: ['Licenses'],
    summary: 'Assign SM seats to a network',
    description:
      'Assign SM seats to a network. This will increase the managed SM device limit of the network',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      organizationId: z.string(),
      licenseId: z.string().meta({ description: 'The ID of the SM license to assign seats from' }),
      networkId: z
        .string()
        .meta({ description: 'The ID of the SM network to assign the seats to' }),
      seatCount: z
        .int()
        .meta({
          description:
            'The number of seats to assign to the SM network. Must be less than or equal to the total number of seats of the license',
        }),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsOrganizationIdLicensesMoveSeats = os
  .route({
    method: 'POST',
    path: '/organizations/{organizationId}/licenses/moveSeats',
    tags: ['Licenses'],
    summary: 'Move SM seats to another organization',
    description: 'Move SM seats to another organization',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      organizationId: z.string(),
      destOrganizationId: z
        .string()
        .meta({ description: 'The ID of the organization to move the SM seats to' }),
      licenseId: z
        .string()
        .meta({ description: 'The ID of the SM license to move the seats from' }),
      seatCount: z
        .int()
        .meta({
          description:
            'The number of seats to move to the new organization. Must be less than or equal to the total number of seats of the license',
        }),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsOrganizationIdLicensesRenewSeats = os
  .route({
    method: 'POST',
    path: '/organizations/{organizationId}/licenses/renewSeats',
    tags: ['Licenses'],
    summary: 'Renew SM seats of a license',
    description:
      'Renew SM seats of a license. This will extend the license expiration date of managed SM devices covered by this license',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      organizationId: z.string(),
      licenseIdToRenew: z
        .string()
        .meta({
          description:
            'The ID of the SM license to renew. This license must already be assigned to an SM network',
        }),
      unusedLicenseId: z
        .string()
        .meta({
          description:
            "The SM license to use to renew the seats on 'licenseIdToRenew'. This license must have at least as many seats available as there are seats on 'licenseIdToRenew'",
        }),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationIdLicensesLicenseId = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationId}/licenses/{licenseId}',
    tags: ['Licenses'],
    summary: 'Display a license',
    description: 'Display a license',
    successDescription: 'Successful operation',
  })
  .input(z.object({ organizationId: z.string(), licenseId: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationIdNetworks = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationId}/networks',
    tags: ['Networks'],
    summary: 'List the networks in an organization',
    description: 'List the networks in an organization',
    successDescription: 'Successful operation',
  })
  .input(z.object({ organizationId: z.string(), configTemplateId: z.string().exactOptional() }))
  .output(z.array(z.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsOrganizationIdNetworks = os
  .route({
    method: 'POST',
    path: '/organizations/{organizationId}/networks',
    tags: ['Networks'],
    summary: 'Create a network',
    description: 'Create a network',
    successStatus: 201,
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      organizationId: z.string(),
      copyFromNetworkId: z
        .string()
        .meta({
          description:
            "The ID of the network to copy configuration from. Other provided parameters will override the copied configuration, except type which must match this network's type exactly.",
        })
        .exactOptional(),
      disableMyMerakiCom: z
        .boolean()
        .meta({
          description:
            "Disables the local device status pages (<a target='_blank' href='http://my.meraki.com/'>my.meraki.com, </a><a target='_blank' href='http://ap.meraki.com/'>ap.meraki.com, </a><a target='_blank' href='http://switch.meraki.com/'>switch.meraki.com, </a><a target='_blank' href='http://wired.meraki.com/'>wired.meraki.com</a>). Optional (defaults to false)",
        })
        .exactOptional(),
      disableRemoteStatusPage: z
        .boolean()
        .meta({
          description:
            "Disables access to the device status page (<a target='_blank'>http://[device's LAN IP])</a>. Optional. Can only be set if disableMyMerakiCom is set to false",
        })
        .exactOptional(),
      name: z.string().meta({ description: 'The name of the new network' }),
      tags: z
        .string()
        .meta({ description: 'A space-separated list of tags to be applied to the network' })
        .exactOptional(),
      timeZone: z
        .string()
        .meta({
          description:
            "The timezone of the network. For a list of allowed timezones, please see the 'TZ' column in the table in <a target='_blank' href='https://en.wikipedia.org/wiki/List_of_tz_database_time_zones'>this article.</a>",
        })
        .exactOptional(),
      type: z
        .string()
        .meta({
          description:
            'The type of the new network. Valid types are wireless, appliance, switch, systemsManager, camera, cellularGateway, environmental, or a space-separated list of those for a combined network.',
        }),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsOrganizationIdNetworksCombine = os
  .route({
    method: 'POST',
    path: '/organizations/{organizationId}/networks/combine',
    tags: ['Networks'],
    summary: 'Combine multiple networks into a single network',
    description: 'Combine multiple networks into a single network',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      organizationId: z.string(),
      enrollmentString: z
        .string()
        .meta({
          description:
            "A unique identifier which can be used for device enrollment or easy access through the Meraki SM Registration page or the Self Service Portal. Please note that changing this field may cause existing bookmarks to break. All networks that are part of this combined network will have their enrollment string appended by '-network_type'. If left empty, all exisitng enrollment strings will be deleted.",
        })
        .exactOptional(),
      name: z.string().meta({ description: 'The name of the combined network' }),
      networkIds: z
        .array(z.string())
        .meta({
          description:
            'A list of the network IDs that will be combined. If an ID of a combined network is included in this list, the other networks in the list will be grouped into that network',
        }),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationIdOpenapiSpec = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationId}/openapiSpec',
    tags: ['OpenAPI Spec'],
    summary: "Return the OpenAPI 2.0 Specification of the organization's API documentation in JSON",
    description:
      "Return the OpenAPI 2.0 Specification of the organization's API documentation in JSON",
    successDescription: 'Successful operation',
  })
  .input(z.object({ organizationId: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationIdSamlRoles = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationId}/samlRoles',
    tags: ['SAML roles'],
    summary: 'List the SAML roles for this organization',
    description: 'List the SAML roles for this organization',
    successDescription: 'Successful operation',
  })
  .input(z.object({ organizationId: z.string() }))
  .output(z.array(z.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsOrganizationIdSamlRoles = os
  .route({
    method: 'POST',
    path: '/organizations/{organizationId}/samlRoles',
    tags: ['SAML roles'],
    summary: 'Create a SAML role',
    description: 'Create a SAML role',
    successStatus: 201,
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      organizationId: z.string(),
      networks: z
        .array(
          z.object({
            access: z
              .string()
              .meta({ description: 'The privilege of the SAML administrator on the network' }),
            id: z.string().meta({ description: 'The network ID' }),
          }),
        )
        .meta({ description: 'The list of networks that the SAML administrator has privileges on' })
        .exactOptional(),
      orgAccess: z
        .string()
        .meta({ description: 'The privilege of the SAML administrator on the organization' }),
      role: z.string().meta({ description: 'The role of the SAML administrator' }),
      tags: z
        .array(
          z.object({
            access: z
              .string()
              .meta({ description: 'The privilege of the SAML administrator on the tag' }),
            tag: z.string().meta({ description: 'The name of the tag' }),
          }),
        )
        .meta({ description: 'The list of tags that the SAML administrator has privleges on' })
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationIdSamlRolesSamlRoleId = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationId}/samlRoles/{samlRoleId}',
    tags: ['SAML roles'],
    summary: 'Return a SAML role',
    description: 'Return a SAML role',
    successDescription: 'Successful operation',
  })
  .input(z.object({ organizationId: z.string(), samlRoleId: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationsOrganizationIdSamlRolesSamlRoleId = os
  .route({
    method: 'PUT',
    path: '/organizations/{organizationId}/samlRoles/{samlRoleId}',
    tags: ['SAML roles'],
    summary: 'Update a SAML role',
    description: 'Update a SAML role',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      organizationId: z.string(),
      samlRoleId: z.string(),
      networks: z
        .array(
          z.object({
            access: z
              .string()
              .meta({ description: 'The privilege of the SAML administrator on the network' }),
            id: z.string().meta({ description: 'The network ID' }),
          }),
        )
        .meta({ description: 'The list of networks that the SAML administrator has privileges on' })
        .exactOptional(),
      orgAccess: z
        .string()
        .meta({ description: 'The privilege of the SAML administrator on the organization' })
        .exactOptional(),
      role: z.string().meta({ description: 'The role of the SAML administrator' }).exactOptional(),
      tags: z
        .array(
          z.object({
            access: z
              .string()
              .meta({ description: 'The privilege of the SAML administrator on the tag' }),
            tag: z.string().meta({ description: 'The name of the tag' }),
          }),
        )
        .meta({ description: 'The list of tags that the SAML administrator has privleges on' })
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationIdSecurityIntrusionSettings = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationId}/security/intrusionSettings',
    tags: ['Intrusion settings'],
    summary: 'Returns all supported intrusion settings for an organization',
    description: 'Returns all supported intrusion settings for an organization',
    successDescription: 'Successful operation',
  })
  .input(z.object({ organizationId: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationsOrganizationIdSecurityIntrusionSettings = os
  .route({
    method: 'PUT',
    path: '/organizations/{organizationId}/security/intrusionSettings',
    tags: ['Intrusion settings'],
    summary: 'Sets supported intrusion settings for an organization',
    description: 'Sets supported intrusion settings for an organization',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      organizationId: z.string(),
      whitelistedRules: z
        .array(
          z.object({
            message: z
              .string()
              .meta({
                description:
                  'Message is optional and is ignored on a PUT call. It is allowed in order for PUT to be compatible with GET',
              })
              .exactOptional(),
            ruleId: z
              .string()
              .meta({
                description:
                  'A rule identifier of the format meraki:intrusion/snort/GID/<gid>/SID/<sid>. gid and sid can be obtained from either https://www.snort.org/rule-docs or as ruleIds from the security events in /organization/[orgId]/securityEvents',
              }),
          }),
        )
        .meta({ description: 'Sets a list of specific SNORT signatures to allow' }),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationIdSecurityEvents = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationId}/securityEvents',
    tags: ['Security events'],
    summary: 'List the security events (intrusion detection only) for an organization',
    description: 'List the security events (intrusion detection only) for an organization',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      organizationId: z.string(),
      t0: z.string().exactOptional(),
      t1: z.string().exactOptional(),
      timespan: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
      perPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      startingAfter: z.string().exactOptional(),
      endingBefore: z.string().exactOptional(),
    }),
  )
  .output(z.array(z.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationIdSnmp = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationId}/snmp',
    tags: ['SNMP settings'],
    summary: 'Return the SNMP settings for an organization',
    description: 'Return the SNMP settings for an organization',
    successDescription: 'Successful operation',
  })
  .input(z.object({ organizationId: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationIdThirdPartyVPNPeers = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationId}/thirdPartyVPNPeers',
    tags: ['Organizations'],
    summary: 'Return the third party VPN peers for an organization',
    description: 'Return the third party VPN peers for an organization',
    successDescription: 'Successful operation',
  })
  .input(z.object({ organizationId: z.string() }))
  .output(z.array(z.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationsOrganizationIdThirdPartyVPNPeers = os
  .route({
    method: 'PUT',
    path: '/organizations/{organizationId}/thirdPartyVPNPeers',
    tags: ['Organizations'],
    summary: 'Update the third party VPN peers for an organization',
    description: 'Update the third party VPN peers for an organization',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      organizationId: z.string(),
      peers: z
        .array(
          z.object({
            ikeVersion: z
              .enum(['1', '2'])
              .default('1')
              .meta({
                description:
                  "[optional] The IKE version to be used for the IPsec VPN peer configuration. Defaults to '1' when omitted.",
              })
              .exactOptional(),
            ipsecPolicies: z
              .object({
                childAuthAlgo: z
                  .array(z.string())
                  .meta({
                    description:
                      "This is the authentication algorithms to be used in Phase 2. The value should be an array with one of the following algorithms: 'sha256', 'sha1', 'md5'",
                  })
                  .exactOptional(),
                childCipherAlgo: z
                  .array(z.string())
                  .meta({
                    description:
                      "This is the cipher algorithms to be used in Phase 2. The value should be an array with one or more of the following algorithms: 'aes256', 'aes192', 'aes128', 'tripledes', 'des', 'null'",
                  })
                  .exactOptional(),
                childLifetime: z
                  .int()
                  .meta({ description: 'The lifetime of the Phase 2 SA in seconds.' })
                  .exactOptional(),
                childPfsGroup: z
                  .array(z.string())
                  .meta({
                    description:
                      "This is the Diffie-Hellman group to be used for Perfect Forward Secrecy in Phase 2. The value should be an array with one of the following values: 'disabled','group14', 'group5', 'group2', 'group1'",
                  })
                  .exactOptional(),
                ikeAuthAlgo: z
                  .array(z.string())
                  .meta({
                    description:
                      "This is the authentication algorithm to be used in Phase 1. The value should be an array with one of the following algorithms: 'sha256', 'sha1', 'md5'",
                  })
                  .exactOptional(),
                ikeCipherAlgo: z
                  .array(z.string())
                  .meta({
                    description:
                      "This is the cipher algorithm to be used in Phase 1. The value should be an array with one of the following algorithms: 'aes256', 'aes192', 'aes128', 'tripledes', 'des'",
                  })
                  .exactOptional(),
                ikeDiffieHellmanGroup: z
                  .array(z.string())
                  .meta({
                    description:
                      "This is the Diffie-Hellman group to be used in Phase 1. The value should be an array with one of the following algorithms: 'group14', 'group5', 'group2', 'group1'",
                  })
                  .exactOptional(),
                ikeLifetime: z
                  .int()
                  .meta({ description: 'The lifetime of the Phase 1 SA in seconds.' })
                  .exactOptional(),
                ikePrfAlgo: z
                  .array(z.enum(['default', 'prfmd5', 'prfsha1', 'prfsha256']))
                  .meta({
                    description:
                      "[optional] This is the pseudo-random function to be used in IKE_SA. The value should be an array with one of the following algorithms: 'prfsha256', 'prfsha1', 'prfmd5', 'default'. The 'default' option can be used to default to the Authentication algorithm.",
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Custom IPSec policies for the VPN peer. If not included and a preset has not been chosen, the default preset for IPSec policies will be used.',
              })
              .exactOptional(),
            ipsecPoliciesPreset: z
              .string()
              .meta({
                description:
                  "One of the following available presets: 'default', 'aws', 'azure'. If this is provided, the 'ipsecPolicies' parameter is ignored.",
              })
              .exactOptional(),
            name: z.string().meta({ description: 'The name of the VPN peer' }),
            networkTags: z
              .array(z.string())
              .meta({
                description:
                  "A list of network tags that will connect with this peer. Use ['all'] for all networks. Use ['none'] for no networks. If not included, the default is ['all'].",
              })
              .exactOptional(),
            privateSubnets: z
              .array(z.string())
              .meta({ description: 'The list of the private subnets of the VPN peer' }),
            publicIp: z.string().meta({ description: 'The public IP of the VPN peer' }),
            remoteId: z
              .string()
              .meta({
                description:
                  '[optional] The remote ID is used to identify the connecting VPN peer. This can either be a valid IPv4 Address, FQDN or User FQDN.',
              })
              .exactOptional(),
            secret: z.string().meta({ description: 'The shared secret with the VPN peer' }),
          }),
        )
        .meta({ description: 'The list of VPN peers' }),
    }),
  )
  .output(z.array(z.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationIdUplinksLossAndLatency = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationId}/uplinksLossAndLatency',
    tags: ['Organizations'],
    summary:
      'Return the uplink loss and latency for every MX in the organization from at latest 2 minutes ago',
    description:
      'Return the uplink loss and latency for every MX in the organization from at latest 2 minutes ago',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      organizationId: z.string(),
      t0: z.string().exactOptional(),
      t1: z.string().exactOptional(),
      timespan: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
      uplink: z.enum(['cellular', 'wan1', 'wan2']).exactOptional(),
      ip: z.string().exactOptional(),
    }),
  )
  .output(z.array(z.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationIdVpnFirewallRules = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationId}/vpnFirewallRules',
    tags: ['MX VPN firewall'],
    summary: "Return the firewall rules for an organization's site-to-site VPN",
    description: "Return the firewall rules for an organization's site-to-site VPN",
    successDescription: 'Successful operation',
  })
  .input(z.object({ organizationId: z.string() }))
  .output(z.array(z.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationsOrganizationIdVpnFirewallRules = os
  .route({
    method: 'PUT',
    path: '/organizations/{organizationId}/vpnFirewallRules',
    tags: ['MX VPN firewall'],
    summary: "Update the firewall rules of an organization's site-to-site VPN",
    description: "Update the firewall rules of an organization's site-to-site VPN",
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      organizationId: z.string(),
      rules: z
        .array(
          z.object({
            comment: z
              .string()
              .meta({ description: 'Description of the rule (optional)' })
              .exactOptional(),
            destCidr: z
              .string()
              .meta({
                description:
                  "Comma-separated list of destination IP address(es) (in IP or CIDR notation) or 'any' (FQDN not supported)",
              }),
            destPort: z
              .string()
              .meta({
                description:
                  "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
              })
              .exactOptional(),
            policy: z
              .enum(['allow', 'deny'])
              .meta({ description: "'allow' or 'deny' traffic specified by this rule" }),
            protocol: z
              .enum(['any', 'icmp', 'icmp6', 'tcp', 'udp'])
              .meta({
                description:
                  "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
              }),
            srcCidr: z
              .string()
              .meta({
                description:
                  "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (FQDN not supported)",
              }),
            srcPort: z
              .string()
              .meta({
                description:
                  "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
              })
              .exactOptional(),
            syslogEnabled: z
              .boolean()
              .meta({
                description:
                  'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
              })
              .exactOptional(),
          }),
        )
        .meta({
          description: 'An ordered array of the firewall rules (not including the default rule)',
        })
        .exactOptional(),
      syslogDefaultRule: z
        .boolean()
        .meta({
          description:
            "Log the special default rule (boolean value - enable only if you've configured a syslog server) (optional)",
        })
        .exactOptional(),
    }),
  )
  .output(z.array(z.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
