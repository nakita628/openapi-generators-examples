import { os } from '@orpc/server'
import { type } from 'arktype'

export const getOrganizations = os
  .route({
    method: 'GET',
    path: '/organizations',
    tags: ['Organizations'],
    summary: 'List the organizations that the user has privileges on',
    description: 'List the organizations that the user has privileges on',
    successDescription: 'Successful operation',
  })
  .output(type(type({})).array())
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
  .input(type({ organizationId: type('string') }))
  .output(type({}))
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
    type({ organizationId: type('string'), 'status?': type("'completed' | 'failed' | 'pending'") }),
  )
  .output(type(type({})).array())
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
    type({
      organizationId: type('string'),
      actions: type(
        type({
          'body?': type({}).describe('The body of the action'),
          operation: type('string').describe('The operation to be used'),
          resource: type('string').describe('Unique identifier for the resource to be acted on'),
        }),
      )
        .array()
        .describe(
          "A set of changes to make as part of this action (<a href='https://developer.cisco.com/meraki/api/#/rest/guides/action-batches/'>more details</a>)",
        ),
      'confirmed?': type('boolean').describe(
        'Set to true for immediate execution. Set to false if the action should be previewed before executing. This property cannot be unset once it is true. Defaults to false.',
      ),
      'synchronous?': type('boolean').describe(
        'Set to true to force the batch to run synchronous. There can be at most 20 actions in synchronous batch. Defaults to false.',
      ),
    }),
  )
  .output(type({}))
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
    type({
      organizationId: type('string'),
      actionBatchId: type('string'),
      'confirmed?': type('boolean').describe(
        'A boolean representing whether or not the batch has been confirmed. This property cannot be unset once it is true.',
      ),
      'synchronous?': type('boolean').describe(
        'Set to true to force the batch to run synchronous. There can be at most 20 actions in synchronous batch.',
      ),
    }),
  )
  .output(type({}))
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
  .input(type({ organizationId: type('string'), actionBatchId: type('string') }))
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
  .input(type({ organizationId: type('string') }))
  .output(type(type({})).array())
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
    type({
      organizationId: type('string'),
      'authenticationMethod?': type("'Cisco SecureX Sign-On' | 'Email'").describe(
        "The method of authentication the user will use to sign in to the Meraki dashboard. Can be one of 'Email' or 'Cisco SecureX Sign-On'. The default is Email authentication",
      ),
      email: type('string').describe(
        'The email of the dashboard administrator. This attribute can not be updated.',
      ),
      name: type('string').describe('The name of the dashboard administrator'),
      'networks?': type(
        type({
          access: type('string').describe(
            'The privilege of the dashboard administrator on the network',
          ),
          id: type('string').describe('The network ID'),
        }),
      )
        .array()
        .describe('The list of networks that the dashboard administrator has privileges on'),
      orgAccess: type("'enterprise' | 'full' | 'none' | 'read-only'").describe(
        "The privilege of the dashboard administrator on the organization. Can be one of 'full', 'read-only', 'enterprise' or 'none'",
      ),
      'tags?': type(
        type({
          access: type('string').describe(
            'The privilege of the dashboard administrator on the tag',
          ),
          tag: type('string').describe('The name of the tag'),
        }),
      )
        .array()
        .describe('The list of tags that the dashboard administrator has privileges on'),
    }),
  )
  .output(type({}))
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
    type({
      organizationId: type('string'),
      adminId: type('string'),
      'name?': type('string').describe('The name of the dashboard administrator'),
      'networks?': type(
        type({
          access: type('string').describe(
            'The privilege of the dashboard administrator on the network',
          ),
          id: type('string').describe('The network ID'),
        }),
      )
        .array()
        .describe('The list of networks that the dashboard administrator has privileges on'),
      'orgAccess?': type("'enterprise' | 'full' | 'none' | 'read-only'").describe(
        "The privilege of the dashboard administrator on the organization. Can be one of 'full', 'read-only', 'enterprise' or 'none'",
      ),
      'tags?': type(
        type({
          access: type('string').describe(
            'The privilege of the dashboard administrator on the tag',
          ),
          tag: type('string').describe('The name of the tag'),
        }),
      )
        .array()
        .describe('The list of tags that the dashboard administrator has privileges on'),
    }),
  )
  .output(type({}))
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
  .input(type({ organizationId: type('string'), adminId: type('string') }))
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
    type({
      organizationId: type('string'),
      't0?': type('string'),
      't1?': type('string'),
      'timespan?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'perPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startingAfter?': type('string'),
      'endingBefore?': type('string'),
      'adminId?': type('string'),
      'path?': type('string'),
      'method?': type('string'),
      'responseCode?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sourceIp?': type('string'),
    }),
  )
  .output(type(type({})).array())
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
    type({
      organizationId: type('string'),
      't0?': type('string'),
      't1?': type('string'),
      'timespan?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
    }),
  )
  .output(type({}))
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
    type({
      organizationId: type('string'),
      'licenses?': type(
        type({
          key: type('string').describe('The key of the license'),
          'mode?': type("'addDevices' | 'renew'").describe(
            "Either 'renew' or 'addDevices'. 'addDevices' will increase the license limit, while 'renew' will extend the amount of time until expiration. Defaults to 'addDevices'. All licenses must be claimed with the same mode, and at most one renewal can be claimed at a time. This parameter is legacy and does not apply to organizations with per-device licensing enabled.",
          ),
        }),
      )
        .array()
        .describe('The licenses that should be claimed'),
      'orders?': type('string[]').describe('The numbers of the orders that should be claimed'),
      'serials?': type('string[]').describe('The serials of the devices that should be claimed'),
    }),
  )
  .output(type({}))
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
    type({
      organizationId: type('string'),
      name: type('string').describe('The name of the new organization'),
    }),
  )
  .output(type({}))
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
  .input(type({ organizationId: type('string') }))
  .output(type(type({})).array())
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
  .input(type({ organizationId: type('string'), configTemplateId: type('string') }))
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
  .input(type({ organizationId: type('string'), configTemplateId: type('string') }))
  .output(type(type({})).array())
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
    type({
      organizationId: type('string'),
      't0?': type('string'),
      't1?': type('string'),
      'timespan?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'perPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startingAfter?': type('string'),
      'endingBefore?': type('string'),
      'networkId?': type('string'),
      'adminId?': type('string'),
    }),
  )
  .output(type(type({})).array())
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
  .input(type({ organizationId: type('string') }))
  .output(type(type({})).array())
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
    type({
      organizationId: type('string'),
      'perPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startingAfter?': type('string'),
      'endingBefore?': type('string'),
      'configurationUpdatedAfter?': type('string'),
    }),
  )
  .output(type(type({})).array())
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
  .input(type({ organizationId: type('string') }))
  .output(type(type({})).array())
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
    type({
      organizationId: type('string'),
      address: type('string').describe(
        'The IP address (IPv4 only) or hostname of the media server to monitor',
      ),
      name: type('string').describe('The name of the VoIP provider'),
    }),
  )
  .output(type({}))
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
  .input(type({ organizationId: type('string'), monitoredMediaServerId: type('string') }))
  .output(type({}))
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
    type({
      organizationId: type('string'),
      monitoredMediaServerId: type('string'),
      'address?': type('string').describe(
        'The IP address (IPv4 only) or hostname of the media server to monitor',
      ),
      'name?': type('string').describe('The name of the VoIP provider'),
    }),
  )
  .output(type({}))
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
    .input(type({ organizationId: type('string'), monitoredMediaServerId: type('string') }))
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
    type({
      organizationId: type('string'),
      'includeLicenseInfo?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(type({})).array())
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
  .input(type({ organizationId: type('string') }))
  .output(type({}))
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
    type({
      organizationId: type('string'),
      'perPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startingAfter?': type('string'),
      'endingBefore?': type('string'),
      'deviceSerial?': type('string'),
      'networkId?': type('string'),
      'state?': type(
        "'active' | 'expired' | 'expiring' | 'recentlyQueued' | 'unused' | 'unusedActive'",
      ),
    }),
  )
  .output(type(type({})).array())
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
    type({
      organizationId: type('string'),
      licenseId: type('string').describe('The ID of the SM license to assign seats from'),
      networkId: type('string').describe('The ID of the SM network to assign the seats to'),
      seatCount: type('number.integer').describe(
        'The number of seats to assign to the SM network. Must be less than or equal to the total number of seats of the license',
      ),
    }),
  )
  .output(type({}))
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
    type({
      organizationId: type('string'),
      destOrganizationId: type('string').describe(
        'The ID of the organization to move the SM seats to',
      ),
      licenseId: type('string').describe('The ID of the SM license to move the seats from'),
      seatCount: type('number.integer').describe(
        'The number of seats to move to the new organization. Must be less than or equal to the total number of seats of the license',
      ),
    }),
  )
  .output(type({}))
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
    type({
      organizationId: type('string'),
      licenseIdToRenew: type('string').describe(
        'The ID of the SM license to renew. This license must already be assigned to an SM network',
      ),
      unusedLicenseId: type('string').describe(
        "The SM license to use to renew the seats on 'licenseIdToRenew'. This license must have at least as many seats available as there are seats on 'licenseIdToRenew'",
      ),
    }),
  )
  .output(type({}))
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
  .input(type({ organizationId: type('string'), licenseId: type('string') }))
  .output(type({}))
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
  .input(type({ organizationId: type('string'), 'configTemplateId?': type('string') }))
  .output(type(type({})).array())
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
    type({
      organizationId: type('string'),
      'copyFromNetworkId?': type('string').describe(
        "The ID of the network to copy configuration from. Other provided parameters will override the copied configuration, except type which must match this network's type exactly.",
      ),
      'disableMyMerakiCom?': type('boolean').describe(
        "Disables the local device status pages (<a target='_blank' href='http://my.meraki.com/'>my.meraki.com, </a><a target='_blank' href='http://ap.meraki.com/'>ap.meraki.com, </a><a target='_blank' href='http://switch.meraki.com/'>switch.meraki.com, </a><a target='_blank' href='http://wired.meraki.com/'>wired.meraki.com</a>). Optional (defaults to false)",
      ),
      'disableRemoteStatusPage?': type('boolean').describe(
        "Disables access to the device status page (<a target='_blank'>http://[device's LAN IP])</a>. Optional. Can only be set if disableMyMerakiCom is set to false",
      ),
      name: type('string').describe('The name of the new network'),
      'tags?': type('string').describe(
        'A space-separated list of tags to be applied to the network',
      ),
      'timeZone?': type('string').describe(
        "The timezone of the network. For a list of allowed timezones, please see the 'TZ' column in the table in <a target='_blank' href='https://en.wikipedia.org/wiki/List_of_tz_database_time_zones'>this article.</a>",
      ),
      type: type('string').describe(
        'The type of the new network. Valid types are wireless, appliance, switch, systemsManager, camera, cellularGateway, environmental, or a space-separated list of those for a combined network.',
      ),
    }),
  )
  .output(type({}))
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
    type({
      organizationId: type('string'),
      'enrollmentString?': type('string').describe(
        "A unique identifier which can be used for device enrollment or easy access through the Meraki SM Registration page or the Self Service Portal. Please note that changing this field may cause existing bookmarks to break. All networks that are part of this combined network will have their enrollment string appended by '-network_type'. If left empty, all exisitng enrollment strings will be deleted.",
      ),
      name: type('string').describe('The name of the combined network'),
      networkIds: type('string[]').describe(
        'A list of the network IDs that will be combined. If an ID of a combined network is included in this list, the other networks in the list will be grouped into that network',
      ),
    }),
  )
  .output(type({}))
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
  .input(type({ organizationId: type('string') }))
  .output(type({}))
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
  .input(type({ organizationId: type('string') }))
  .output(type(type({})).array())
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
    type({
      organizationId: type('string'),
      'networks?': type(
        type({
          access: type('string').describe('The privilege of the SAML administrator on the network'),
          id: type('string').describe('The network ID'),
        }),
      )
        .array()
        .describe('The list of networks that the SAML administrator has privileges on'),
      orgAccess: type('string').describe(
        'The privilege of the SAML administrator on the organization',
      ),
      role: type('string').describe('The role of the SAML administrator'),
      'tags?': type(
        type({
          access: type('string').describe('The privilege of the SAML administrator on the tag'),
          tag: type('string').describe('The name of the tag'),
        }),
      )
        .array()
        .describe('The list of tags that the SAML administrator has privleges on'),
    }),
  )
  .output(type({}))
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
  .input(type({ organizationId: type('string'), samlRoleId: type('string') }))
  .output(type({}))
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
    type({
      organizationId: type('string'),
      samlRoleId: type('string'),
      'networks?': type(
        type({
          access: type('string').describe('The privilege of the SAML administrator on the network'),
          id: type('string').describe('The network ID'),
        }),
      )
        .array()
        .describe('The list of networks that the SAML administrator has privileges on'),
      'orgAccess?': type('string').describe(
        'The privilege of the SAML administrator on the organization',
      ),
      'role?': type('string').describe('The role of the SAML administrator'),
      'tags?': type(
        type({
          access: type('string').describe('The privilege of the SAML administrator on the tag'),
          tag: type('string').describe('The name of the tag'),
        }),
      )
        .array()
        .describe('The list of tags that the SAML administrator has privleges on'),
    }),
  )
  .output(type({}))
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
  .input(type({ organizationId: type('string') }))
  .output(type({}))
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
    type({
      organizationId: type('string'),
      whitelistedRules: type(
        type({
          'message?': type('string').describe(
            'Message is optional and is ignored on a PUT call. It is allowed in order for PUT to be compatible with GET',
          ),
          ruleId: type('string').describe(
            'A rule identifier of the format meraki:intrusion/snort/GID/<gid>/SID/<sid>. gid and sid can be obtained from either https://www.snort.org/rule-docs or as ruleIds from the security events in /organization/[orgId]/securityEvents',
          ),
        }),
      )
        .array()
        .describe('Sets a list of specific SNORT signatures to allow'),
    }),
  )
  .output(type({}))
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
    type({
      organizationId: type('string'),
      't0?': type('string'),
      't1?': type('string'),
      'timespan?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'perPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startingAfter?': type('string'),
      'endingBefore?': type('string'),
    }),
  )
  .output(type(type({})).array())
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
  .input(type({ organizationId: type('string') }))
  .output(type({}))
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
  .input(type({ organizationId: type('string') }))
  .output(type(type({})).array())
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
    type({
      organizationId: type('string'),
      peers: type(
        type({
          'ikeVersion?': type("'1' | '2'").describe(
            "[optional] The IKE version to be used for the IPsec VPN peer configuration. Defaults to '1' when omitted.",
          ),
          'ipsecPolicies?': type({
            'childAuthAlgo?': type('string[]').describe(
              "This is the authentication algorithms to be used in Phase 2. The value should be an array with one of the following algorithms: 'sha256', 'sha1', 'md5'",
            ),
            'childCipherAlgo?': type('string[]').describe(
              "This is the cipher algorithms to be used in Phase 2. The value should be an array with one or more of the following algorithms: 'aes256', 'aes192', 'aes128', 'tripledes', 'des', 'null'",
            ),
            'childLifetime?': type('number.integer').describe(
              'The lifetime of the Phase 2 SA in seconds.',
            ),
            'childPfsGroup?': type('string[]').describe(
              "This is the Diffie-Hellman group to be used for Perfect Forward Secrecy in Phase 2. The value should be an array with one of the following values: 'disabled','group14', 'group5', 'group2', 'group1'",
            ),
            'ikeAuthAlgo?': type('string[]').describe(
              "This is the authentication algorithm to be used in Phase 1. The value should be an array with one of the following algorithms: 'sha256', 'sha1', 'md5'",
            ),
            'ikeCipherAlgo?': type('string[]').describe(
              "This is the cipher algorithm to be used in Phase 1. The value should be an array with one of the following algorithms: 'aes256', 'aes192', 'aes128', 'tripledes', 'des'",
            ),
            'ikeDiffieHellmanGroup?': type('string[]').describe(
              "This is the Diffie-Hellman group to be used in Phase 1. The value should be an array with one of the following algorithms: 'group14', 'group5', 'group2', 'group1'",
            ),
            'ikeLifetime?': type('number.integer').describe(
              'The lifetime of the Phase 1 SA in seconds.',
            ),
            'ikePrfAlgo?': type("'default' | 'prfmd5' | 'prfsha1' | 'prfsha256'")
              .array()
              .describe(
                "[optional] This is the pseudo-random function to be used in IKE_SA. The value should be an array with one of the following algorithms: 'prfsha256', 'prfsha1', 'prfmd5', 'default'. The 'default' option can be used to default to the Authentication algorithm.",
              ),
          }).describe(
            'Custom IPSec policies for the VPN peer. If not included and a preset has not been chosen, the default preset for IPSec policies will be used.',
          ),
          'ipsecPoliciesPreset?': type('string').describe(
            "One of the following available presets: 'default', 'aws', 'azure'. If this is provided, the 'ipsecPolicies' parameter is ignored.",
          ),
          name: type('string').describe('The name of the VPN peer'),
          'networkTags?': type('string[]').describe(
            "A list of network tags that will connect with this peer. Use ['all'] for all networks. Use ['none'] for no networks. If not included, the default is ['all'].",
          ),
          privateSubnets: type('string[]').describe(
            'The list of the private subnets of the VPN peer',
          ),
          publicIp: type('string').describe('The public IP of the VPN peer'),
          'remoteId?': type('string').describe(
            '[optional] The remote ID is used to identify the connecting VPN peer. This can either be a valid IPv4 Address, FQDN or User FQDN.',
          ),
          secret: type('string').describe('The shared secret with the VPN peer'),
        }),
      )
        .array()
        .describe('The list of VPN peers'),
    }),
  )
  .output(type(type({})).array())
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
    type({
      organizationId: type('string'),
      't0?': type('string'),
      't1?': type('string'),
      'timespan?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'uplink?': type("'cellular' | 'wan1' | 'wan2'"),
      'ip?': type('string'),
    }),
  )
  .output(type(type({})).array())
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
  .input(type({ organizationId: type('string') }))
  .output(type(type({})).array())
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
    type({
      organizationId: type('string'),
      'rules?': type(
        type({
          'comment?': type('string').describe('Description of the rule (optional)'),
          destCidr: type('string').describe(
            "Comma-separated list of destination IP address(es) (in IP or CIDR notation) or 'any' (FQDN not supported)",
          ),
          'destPort?': type('string').describe(
            "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
          ),
          policy: type("'allow' | 'deny'").describe(
            "'allow' or 'deny' traffic specified by this rule",
          ),
          protocol: type("'any' | 'icmp' | 'icmp6' | 'tcp' | 'udp'").describe(
            "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
          ),
          srcCidr: type('string').describe(
            "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (FQDN not supported)",
          ),
          'srcPort?': type('string').describe(
            "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
          ),
          'syslogEnabled?': type('boolean').describe(
            'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
          ),
        }),
      )
        .array()
        .describe('An ordered array of the firewall rules (not including the default rule)'),
      'syslogDefaultRule?': type('boolean').describe(
        "Log the special default rule (boolean value - enable only if you've configured a syslog server) (optional)",
      ),
    }),
  )
  .output(type(type({})).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
