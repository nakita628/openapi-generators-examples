import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const organizationsRouter = t.router({
  getOrganizations: t.procedure.output(v.array(v.object({}))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrganizationsOrganizationId: t.procedure
    .input(v.object({ organizationId: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdActionBatches: t.procedure
    .input(
      v.object({
        organizationId: v.string(),
        status: v.optional(v.picklist(['completed', 'failed', 'pending'])),
      }),
    )
    .output(v.array(v.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdActionBatches: t.procedure
    .input(
      v.object({
        organizationId: v.string(),
        actions: v.pipe(
          v.array(
            v.object({
              body: v.pipe(
                v.optional(v.partial(v.object({})), {}),
                v.description('The body of the action'),
              ),
              operation: v.pipe(v.string(), v.description('The operation to be used')),
              resource: v.pipe(
                v.string(),
                v.description('Unique identifier for the resource to be acted on'),
              ),
            }),
          ),
          v.description(
            "A set of changes to make as part of this action (<a href='https://developer.cisco.com/meraki/api/#/rest/guides/action-batches/'>more details</a>)",
          ),
        ),
        confirmed: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to true for immediate execution. Set to false if the action should be previewed before executing. This property cannot be unset once it is true. Defaults to false.',
            ),
          ),
        ),
        synchronous: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to true to force the batch to run synchronous. There can be at most 20 actions in synchronous batch. Defaults to false.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsOrganizationIdActionBatchesActionBatchId: t.procedure
    .input(
      v.object({
        organizationId: v.string(),
        actionBatchId: v.string(),
        confirmed: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A boolean representing whether or not the batch has been confirmed. This property cannot be unset once it is true.',
            ),
          ),
        ),
        synchronous: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to true to force the batch to run synchronous. There can be at most 20 actions in synchronous batch.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationIdActionBatchesActionBatchId: t.procedure
    .input(v.object({ organizationId: v.string(), actionBatchId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdAdmins: t.procedure
    .input(v.object({ organizationId: v.string() }))
    .output(v.array(v.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdAdmins: t.procedure
    .input(
      v.object({
        organizationId: v.string(),
        authenticationMethod: v.optional(
          v.pipe(
            v.picklist(['Cisco SecureX Sign-On', 'Email']),
            v.description(
              "The method of authentication the user will use to sign in to the Meraki dashboard. Can be one of 'Email' or 'Cisco SecureX Sign-On'. The default is Email authentication",
            ),
          ),
        ),
        email: v.pipe(
          v.string(),
          v.description(
            'The email of the dashboard administrator. This attribute can not be updated.',
          ),
        ),
        name: v.pipe(v.string(), v.description('The name of the dashboard administrator')),
        networks: v.optional(
          v.pipe(
            v.array(
              v.object({
                access: v.pipe(
                  v.string(),
                  v.description('The privilege of the dashboard administrator on the network'),
                ),
                id: v.pipe(v.string(), v.description('The network ID')),
              }),
            ),
            v.description(
              'The list of networks that the dashboard administrator has privileges on',
            ),
          ),
        ),
        orgAccess: v.pipe(
          v.picklist(['enterprise', 'full', 'none', 'read-only']),
          v.description(
            "The privilege of the dashboard administrator on the organization. Can be one of 'full', 'read-only', 'enterprise' or 'none'",
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(
              v.object({
                access: v.pipe(
                  v.string(),
                  v.description('The privilege of the dashboard administrator on the tag'),
                ),
                tag: v.pipe(v.string(), v.description('The name of the tag')),
              }),
            ),
            v.description('The list of tags that the dashboard administrator has privileges on'),
          ),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsOrganizationIdAdminsAdminId: t.procedure
    .input(
      v.object({
        organizationId: v.string(),
        adminId: v.string(),
        name: v.optional(
          v.pipe(v.string(), v.description('The name of the dashboard administrator')),
        ),
        networks: v.optional(
          v.pipe(
            v.array(
              v.object({
                access: v.pipe(
                  v.string(),
                  v.description('The privilege of the dashboard administrator on the network'),
                ),
                id: v.pipe(v.string(), v.description('The network ID')),
              }),
            ),
            v.description(
              'The list of networks that the dashboard administrator has privileges on',
            ),
          ),
        ),
        orgAccess: v.optional(
          v.pipe(
            v.picklist(['enterprise', 'full', 'none', 'read-only']),
            v.description(
              "The privilege of the dashboard administrator on the organization. Can be one of 'full', 'read-only', 'enterprise' or 'none'",
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(
              v.object({
                access: v.pipe(
                  v.string(),
                  v.description('The privilege of the dashboard administrator on the tag'),
                ),
                tag: v.pipe(v.string(), v.description('The name of the tag')),
              }),
            ),
            v.description('The list of tags that the dashboard administrator has privileges on'),
          ),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationIdAdminsAdminId: t.procedure
    .input(v.object({ organizationId: v.string(), adminId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdApiRequests: t.procedure
    .input(
      v.object({
        organizationId: v.string(),
        t0: v.optional(v.string()),
        t1: v.optional(v.string()),
        timespan: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        perPage: v.optional(v.pipe(v.number(), v.integer())),
        startingAfter: v.optional(v.string()),
        endingBefore: v.optional(v.string()),
        adminId: v.optional(v.string()),
        path: v.optional(v.string()),
        method: v.optional(v.string()),
        responseCode: v.optional(v.pipe(v.number(), v.integer())),
        sourceIp: v.optional(v.string()),
      }),
    )
    .output(v.array(v.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdApiRequestsOverview: t.procedure
    .input(
      v.object({
        organizationId: v.string(),
        t0: v.optional(v.string()),
        t1: v.optional(v.string()),
        timespan: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdClaim: t.procedure
    .input(
      v.object({
        organizationId: v.string(),
        licenses: v.optional(
          v.pipe(
            v.array(
              v.object({
                key: v.pipe(v.string(), v.description('The key of the license')),
                mode: v.optional(
                  v.pipe(
                    v.picklist(['addDevices', 'renew']),
                    v.description(
                      "Either 'renew' or 'addDevices'. 'addDevices' will increase the license limit, while 'renew' will extend the amount of time until expiration. Defaults to 'addDevices'. All licenses must be claimed with the same mode, and at most one renewal can be claimed at a time. This parameter is legacy and does not apply to organizations with per-device licensing enabled.",
                    ),
                  ),
                ),
              }),
            ),
            v.description('The licenses that should be claimed'),
          ),
        ),
        orders: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The numbers of the orders that should be claimed'),
          ),
        ),
        serials: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The serials of the devices that should be claimed'),
          ),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdClone: t.procedure
    .input(
      v.object({
        organizationId: v.string(),
        name: v.pipe(v.string(), v.description('The name of the new organization')),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdConfigTemplates: t.procedure
    .input(v.object({ organizationId: v.string() }))
    .output(v.array(v.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationIdConfigTemplatesConfigTemplateId: t.procedure
    .input(v.object({ organizationId: v.string(), configTemplateId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdConfigTemplatesConfigTemplateIdSwitchProfiles: t.procedure
    .input(v.object({ organizationId: v.string(), configTemplateId: v.string() }))
    .output(v.array(v.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdConfigurationChanges: t.procedure
    .input(
      v.object({
        organizationId: v.string(),
        t0: v.optional(v.string()),
        t1: v.optional(v.string()),
        timespan: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        perPage: v.optional(v.pipe(v.number(), v.integer())),
        startingAfter: v.optional(v.string()),
        endingBefore: v.optional(v.string()),
        networkId: v.optional(v.string()),
        adminId: v.optional(v.string()),
      }),
    )
    .output(v.array(v.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdDeviceStatuses: t.procedure
    .input(v.object({ organizationId: v.string() }))
    .output(v.array(v.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdDevices: t.procedure
    .input(
      v.object({
        organizationId: v.string(),
        perPage: v.optional(v.pipe(v.number(), v.integer())),
        startingAfter: v.optional(v.string()),
        endingBefore: v.optional(v.string()),
        configurationUpdatedAfter: v.optional(v.string()),
      }),
    )
    .output(v.array(v.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdInsightMonitoredMediaServers: t.procedure
    .input(v.object({ organizationId: v.string() }))
    .output(v.array(v.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdInsightMonitoredMediaServers: t.procedure
    .input(
      v.object({
        organizationId: v.string(),
        address: v.pipe(
          v.string(),
          v.description('The IP address (IPv4 only) or hostname of the media server to monitor'),
        ),
        name: v.pipe(v.string(), v.description('The name of the VoIP provider')),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerId: t.procedure
    .input(v.object({ organizationId: v.string(), monitoredMediaServerId: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerId: t.procedure
    .input(
      v.object({
        organizationId: v.string(),
        monitoredMediaServerId: v.string(),
        address: v.optional(
          v.pipe(
            v.string(),
            v.description('The IP address (IPv4 only) or hostname of the media server to monitor'),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('The name of the VoIP provider'))),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerId: t.procedure
    .input(v.object({ organizationId: v.string(), monitoredMediaServerId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdInventory: t.procedure
    .input(v.object({ organizationId: v.string(), includeLicenseInfo: v.optional(v.boolean()) }))
    .output(v.array(v.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdLicenseState: t.procedure
    .input(v.object({ organizationId: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdLicenses: t.procedure
    .input(
      v.object({
        organizationId: v.string(),
        perPage: v.optional(v.pipe(v.number(), v.integer())),
        startingAfter: v.optional(v.string()),
        endingBefore: v.optional(v.string()),
        deviceSerial: v.optional(v.string()),
        networkId: v.optional(v.string()),
        state: v.optional(
          v.picklist(['active', 'expired', 'expiring', 'recentlyQueued', 'unused', 'unusedActive']),
        ),
      }),
    )
    .output(v.array(v.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdLicensesAssignSeats: t.procedure
    .input(
      v.object({
        organizationId: v.string(),
        licenseId: v.pipe(
          v.string(),
          v.description('The ID of the SM license to assign seats from'),
        ),
        networkId: v.pipe(
          v.string(),
          v.description('The ID of the SM network to assign the seats to'),
        ),
        seatCount: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The number of seats to assign to the SM network. Must be less than or equal to the total number of seats of the license',
          ),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdLicensesMoveSeats: t.procedure
    .input(
      v.object({
        organizationId: v.string(),
        destOrganizationId: v.pipe(
          v.string(),
          v.description('The ID of the organization to move the SM seats to'),
        ),
        licenseId: v.pipe(
          v.string(),
          v.description('The ID of the SM license to move the seats from'),
        ),
        seatCount: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The number of seats to move to the new organization. Must be less than or equal to the total number of seats of the license',
          ),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdLicensesRenewSeats: t.procedure
    .input(
      v.object({
        organizationId: v.string(),
        licenseIdToRenew: v.pipe(
          v.string(),
          v.description(
            'The ID of the SM license to renew. This license must already be assigned to an SM network',
          ),
        ),
        unusedLicenseId: v.pipe(
          v.string(),
          v.description(
            "The SM license to use to renew the seats on 'licenseIdToRenew'. This license must have at least as many seats available as there are seats on 'licenseIdToRenew'",
          ),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdLicensesLicenseId: t.procedure
    .input(v.object({ organizationId: v.string(), licenseId: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdNetworks: t.procedure
    .input(v.object({ organizationId: v.string(), configTemplateId: v.optional(v.string()) }))
    .output(v.array(v.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdNetworks: t.procedure
    .input(
      v.object({
        organizationId: v.string(),
        copyFromNetworkId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The ID of the network to copy configuration from. Other provided parameters will override the copied configuration, except type which must match this network's type exactly.",
            ),
          ),
        ),
        disableMyMerakiCom: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Disables the local device status pages (<a target='_blank' href='http://my.meraki.com/'>my.meraki.com, </a><a target='_blank' href='http://ap.meraki.com/'>ap.meraki.com, </a><a target='_blank' href='http://switch.meraki.com/'>switch.meraki.com, </a><a target='_blank' href='http://wired.meraki.com/'>wired.meraki.com</a>). Optional (defaults to false)",
            ),
          ),
        ),
        disableRemoteStatusPage: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Disables access to the device status page (<a target='_blank'>http://[device's LAN IP])</a>. Optional. Can only be set if disableMyMerakiCom is set to false",
            ),
          ),
        ),
        name: v.pipe(v.string(), v.description('The name of the new network')),
        tags: v.optional(
          v.pipe(
            v.string(),
            v.description('A space-separated list of tags to be applied to the network'),
          ),
        ),
        timeZone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The timezone of the network. For a list of allowed timezones, please see the 'TZ' column in the table in <a target='_blank' href='https://en.wikipedia.org/wiki/List_of_tz_database_time_zones'>this article.</a>",
            ),
          ),
        ),
        type: v.pipe(
          v.string(),
          v.description(
            'The type of the new network. Valid types are wireless, appliance, switch, systemsManager, camera, cellularGateway, environmental, or a space-separated list of those for a combined network.',
          ),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdNetworksCombine: t.procedure
    .input(
      v.object({
        organizationId: v.string(),
        enrollmentString: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "A unique identifier which can be used for device enrollment or easy access through the Meraki SM Registration page or the Self Service Portal. Please note that changing this field may cause existing bookmarks to break. All networks that are part of this combined network will have their enrollment string appended by '-network_type'. If left empty, all exisitng enrollment strings will be deleted.",
            ),
          ),
        ),
        name: v.pipe(v.string(), v.description('The name of the combined network')),
        networkIds: v.pipe(
          v.array(v.string()),
          v.description(
            'A list of the network IDs that will be combined. If an ID of a combined network is included in this list, the other networks in the list will be grouped into that network',
          ),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdOpenapiSpec: t.procedure
    .input(v.object({ organizationId: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdSamlRoles: t.procedure
    .input(v.object({ organizationId: v.string() }))
    .output(v.array(v.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdSamlRoles: t.procedure
    .input(
      v.object({
        organizationId: v.string(),
        networks: v.optional(
          v.pipe(
            v.array(
              v.object({
                access: v.pipe(
                  v.string(),
                  v.description('The privilege of the SAML administrator on the network'),
                ),
                id: v.pipe(v.string(), v.description('The network ID')),
              }),
            ),
            v.description('The list of networks that the SAML administrator has privileges on'),
          ),
        ),
        orgAccess: v.pipe(
          v.string(),
          v.description('The privilege of the SAML administrator on the organization'),
        ),
        role: v.pipe(v.string(), v.description('The role of the SAML administrator')),
        tags: v.optional(
          v.pipe(
            v.array(
              v.object({
                access: v.pipe(
                  v.string(),
                  v.description('The privilege of the SAML administrator on the tag'),
                ),
                tag: v.pipe(v.string(), v.description('The name of the tag')),
              }),
            ),
            v.description('The list of tags that the SAML administrator has privleges on'),
          ),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdSamlRolesSamlRoleId: t.procedure
    .input(v.object({ organizationId: v.string(), samlRoleId: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsOrganizationIdSamlRolesSamlRoleId: t.procedure
    .input(
      v.object({
        organizationId: v.string(),
        samlRoleId: v.string(),
        networks: v.optional(
          v.pipe(
            v.array(
              v.object({
                access: v.pipe(
                  v.string(),
                  v.description('The privilege of the SAML administrator on the network'),
                ),
                id: v.pipe(v.string(), v.description('The network ID')),
              }),
            ),
            v.description('The list of networks that the SAML administrator has privileges on'),
          ),
        ),
        orgAccess: v.optional(
          v.pipe(
            v.string(),
            v.description('The privilege of the SAML administrator on the organization'),
          ),
        ),
        role: v.optional(v.pipe(v.string(), v.description('The role of the SAML administrator'))),
        tags: v.optional(
          v.pipe(
            v.array(
              v.object({
                access: v.pipe(
                  v.string(),
                  v.description('The privilege of the SAML administrator on the tag'),
                ),
                tag: v.pipe(v.string(), v.description('The name of the tag')),
              }),
            ),
            v.description('The list of tags that the SAML administrator has privleges on'),
          ),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdSecurityIntrusionSettings: t.procedure
    .input(v.object({ organizationId: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsOrganizationIdSecurityIntrusionSettings: t.procedure
    .input(
      v.object({
        organizationId: v.string(),
        whitelistedRules: v.pipe(
          v.array(
            v.object({
              message: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Message is optional and is ignored on a PUT call. It is allowed in order for PUT to be compatible with GET',
                  ),
                ),
              ),
              ruleId: v.pipe(
                v.string(),
                v.description(
                  'A rule identifier of the format meraki:intrusion/snort/GID/<gid>/SID/<sid>. gid and sid can be obtained from either https://www.snort.org/rule-docs or as ruleIds from the security events in /organization/[orgId]/securityEvents',
                ),
              ),
            }),
          ),
          v.description('Sets a list of specific SNORT signatures to allow'),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdSecurityEvents: t.procedure
    .input(
      v.object({
        organizationId: v.string(),
        t0: v.optional(v.string()),
        t1: v.optional(v.string()),
        timespan: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        perPage: v.optional(v.pipe(v.number(), v.integer())),
        startingAfter: v.optional(v.string()),
        endingBefore: v.optional(v.string()),
      }),
    )
    .output(v.array(v.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdSnmp: t.procedure
    .input(v.object({ organizationId: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdThirdPartyVPNPeers: t.procedure
    .input(v.object({ organizationId: v.string() }))
    .output(v.array(v.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsOrganizationIdThirdPartyVPNPeers: t.procedure
    .input(
      v.object({
        organizationId: v.string(),
        peers: v.pipe(
          v.array(
            v.object({
              ikeVersion: v.pipe(
                v.optional(v.picklist(['1', '2']), '1'),
                v.description(
                  "[optional] The IKE version to be used for the IPsec VPN peer configuration. Defaults to '1' when omitted.",
                ),
              ),
              ipsecPolicies: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      childAuthAlgo: v.pipe(
                        v.array(v.string()),
                        v.description(
                          "This is the authentication algorithms to be used in Phase 2. The value should be an array with one of the following algorithms: 'sha256', 'sha1', 'md5'",
                        ),
                      ),
                      childCipherAlgo: v.pipe(
                        v.array(v.string()),
                        v.description(
                          "This is the cipher algorithms to be used in Phase 2. The value should be an array with one or more of the following algorithms: 'aes256', 'aes192', 'aes128', 'tripledes', 'des', 'null'",
                        ),
                      ),
                      childLifetime: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The lifetime of the Phase 2 SA in seconds.'),
                      ),
                      childPfsGroup: v.pipe(
                        v.array(v.string()),
                        v.description(
                          "This is the Diffie-Hellman group to be used for Perfect Forward Secrecy in Phase 2. The value should be an array with one of the following values: 'disabled','group14', 'group5', 'group2', 'group1'",
                        ),
                      ),
                      ikeAuthAlgo: v.pipe(
                        v.array(v.string()),
                        v.description(
                          "This is the authentication algorithm to be used in Phase 1. The value should be an array with one of the following algorithms: 'sha256', 'sha1', 'md5'",
                        ),
                      ),
                      ikeCipherAlgo: v.pipe(
                        v.array(v.string()),
                        v.description(
                          "This is the cipher algorithm to be used in Phase 1. The value should be an array with one of the following algorithms: 'aes256', 'aes192', 'aes128', 'tripledes', 'des'",
                        ),
                      ),
                      ikeDiffieHellmanGroup: v.pipe(
                        v.array(v.string()),
                        v.description(
                          "This is the Diffie-Hellman group to be used in Phase 1. The value should be an array with one of the following algorithms: 'group14', 'group5', 'group2', 'group1'",
                        ),
                      ),
                      ikeLifetime: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The lifetime of the Phase 1 SA in seconds.'),
                      ),
                      ikePrfAlgo: v.pipe(
                        v.array(v.picklist(['default', 'prfmd5', 'prfsha1', 'prfsha256'])),
                        v.description(
                          "[optional] This is the pseudo-random function to be used in IKE_SA. The value should be an array with one of the following algorithms: 'prfsha256', 'prfsha1', 'prfmd5', 'default'. The 'default' option can be used to default to the Authentication algorithm.",
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'Custom IPSec policies for the VPN peer. If not included and a preset has not been chosen, the default preset for IPSec policies will be used.',
                  ),
                ),
              ),
              ipsecPoliciesPreset: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "One of the following available presets: 'default', 'aws', 'azure'. If this is provided, the 'ipsecPolicies' parameter is ignored.",
                  ),
                ),
              ),
              name: v.pipe(v.string(), v.description('The name of the VPN peer')),
              networkTags: v.optional(
                v.pipe(
                  v.array(v.string()),
                  v.description(
                    "A list of network tags that will connect with this peer. Use ['all'] for all networks. Use ['none'] for no networks. If not included, the default is ['all'].",
                  ),
                ),
              ),
              privateSubnets: v.pipe(
                v.array(v.string()),
                v.description('The list of the private subnets of the VPN peer'),
              ),
              publicIp: v.pipe(v.string(), v.description('The public IP of the VPN peer')),
              remoteId: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    '[optional] The remote ID is used to identify the connecting VPN peer. This can either be a valid IPv4 Address, FQDN or User FQDN.',
                  ),
                ),
              ),
              secret: v.pipe(v.string(), v.description('The shared secret with the VPN peer')),
            }),
          ),
          v.description('The list of VPN peers'),
        ),
      }),
    )
    .output(v.array(v.object({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdUplinksLossAndLatency: t.procedure
    .input(
      v.object({
        organizationId: v.string(),
        t0: v.optional(v.string()),
        t1: v.optional(v.string()),
        timespan: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        uplink: v.optional(v.picklist(['cellular', 'wan1', 'wan2'])),
        ip: v.optional(v.string()),
      }),
    )
    .output(v.array(v.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdVpnFirewallRules: t.procedure
    .input(v.object({ organizationId: v.string() }))
    .output(v.array(v.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsOrganizationIdVpnFirewallRules: t.procedure
    .input(
      v.object({
        organizationId: v.string(),
        rules: v.optional(
          v.pipe(
            v.array(
              v.object({
                comment: v.optional(
                  v.pipe(v.string(), v.description('Description of the rule (optional)')),
                ),
                destCidr: v.pipe(
                  v.string(),
                  v.description(
                    "Comma-separated list of destination IP address(es) (in IP or CIDR notation) or 'any' (FQDN not supported)",
                  ),
                ),
                destPort: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
                    ),
                  ),
                ),
                policy: v.pipe(
                  v.picklist(['allow', 'deny']),
                  v.description("'allow' or 'deny' traffic specified by this rule"),
                ),
                protocol: v.pipe(
                  v.picklist(['any', 'icmp', 'icmp6', 'tcp', 'udp']),
                  v.description(
                    "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
                  ),
                ),
                srcCidr: v.pipe(
                  v.string(),
                  v.description(
                    "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (FQDN not supported)",
                  ),
                ),
                srcPort: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
                    ),
                  ),
                ),
                syslogEnabled: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
                    ),
                  ),
                ),
              }),
            ),
            v.description(
              'An ordered array of the firewall rules (not including the default rule)',
            ),
          ),
        ),
        syslogDefaultRule: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Log the special default rule (boolean value - enable only if you've configured a syslog server) (optional)",
            ),
          ),
        ),
      }),
    )
    .output(v.array(v.object({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
