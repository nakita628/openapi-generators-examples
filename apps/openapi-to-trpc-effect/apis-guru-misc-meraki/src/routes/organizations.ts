import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const organizationsRouter = t.router({
  getOrganizations: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdActionBatches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          status: Schema.optionalKey(Schema.Literals(['completed', 'failed', 'pending'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdActionBatches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          actions: Schema.Array(
            Schema.Struct({
              body: Schema.Struct({})
                .pipe(Schema.withDecodingDefault(Effect.succeed({})))
                .annotate({ description: 'The body of the action' }),
              operation: Schema.String.annotate({ description: 'The operation to be used' }),
              resource: Schema.String.annotate({
                description: 'Unique identifier for the resource to be acted on',
              }),
            }),
          ).annotate({
            description:
              "A set of changes to make as part of this action (<a href='https://developer.cisco.com/meraki/api/#/rest/guides/action-batches/'>more details</a>)",
          }),
          confirmed: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set to true for immediate execution. Set to false if the action should be previewed before executing. This property cannot be unset once it is true. Defaults to false.',
            }),
          ),
          synchronous: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set to true to force the batch to run synchronous. There can be at most 20 actions in synchronous batch. Defaults to false.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsOrganizationIdActionBatchesActionBatchId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          actionBatchId: Schema.String,
          confirmed: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'A boolean representing whether or not the batch has been confirmed. This property cannot be unset once it is true.',
            }),
          ),
          synchronous: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set to true to force the batch to run synchronous. There can be at most 20 actions in synchronous batch.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationIdActionBatchesActionBatchId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, actionBatchId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdAdmins: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdAdmins: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          authenticationMethod: Schema.optionalKey(
            Schema.Literals(['Cisco SecureX Sign-On', 'Email']).annotate({
              description:
                "The method of authentication the user will use to sign in to the Meraki dashboard. Can be one of 'Email' or 'Cisco SecureX Sign-On'. The default is Email authentication",
            }),
          ),
          email: Schema.String.annotate({
            description:
              'The email of the dashboard administrator. This attribute can not be updated.',
          }),
          name: Schema.String.annotate({ description: 'The name of the dashboard administrator' }),
          networks: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                access: Schema.String.annotate({
                  description: 'The privilege of the dashboard administrator on the network',
                }),
                id: Schema.String.annotate({ description: 'The network ID' }),
              }),
            ).annotate({
              description:
                'The list of networks that the dashboard administrator has privileges on',
            }),
          ),
          orgAccess: Schema.Literals(['enterprise', 'full', 'none', 'read-only']).annotate({
            description:
              "The privilege of the dashboard administrator on the organization. Can be one of 'full', 'read-only', 'enterprise' or 'none'",
          }),
          tags: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                access: Schema.String.annotate({
                  description: 'The privilege of the dashboard administrator on the tag',
                }),
                tag: Schema.String.annotate({ description: 'The name of the tag' }),
              }),
            ).annotate({
              description: 'The list of tags that the dashboard administrator has privileges on',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsOrganizationIdAdminsAdminId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          adminId: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the dashboard administrator' }),
          ),
          networks: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                access: Schema.String.annotate({
                  description: 'The privilege of the dashboard administrator on the network',
                }),
                id: Schema.String.annotate({ description: 'The network ID' }),
              }),
            ).annotate({
              description:
                'The list of networks that the dashboard administrator has privileges on',
            }),
          ),
          orgAccess: Schema.optionalKey(
            Schema.Literals(['enterprise', 'full', 'none', 'read-only']).annotate({
              description:
                "The privilege of the dashboard administrator on the organization. Can be one of 'full', 'read-only', 'enterprise' or 'none'",
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                access: Schema.String.annotate({
                  description: 'The privilege of the dashboard administrator on the tag',
                }),
                tag: Schema.String.annotate({ description: 'The name of the tag' }),
              }),
            ).annotate({
              description: 'The list of tags that the dashboard administrator has privileges on',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationIdAdminsAdminId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, adminId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdApiRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          perPage: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          adminId: Schema.optionalKey(Schema.String),
          path: Schema.optionalKey(Schema.String),
          method: Schema.optionalKey(Schema.String),
          responseCode: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sourceIp: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdApiRequestsOverview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdClaim: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          licenses: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                key: Schema.String.annotate({ description: 'The key of the license' }),
                mode: Schema.optionalKey(
                  Schema.Literals(['addDevices', 'renew']).annotate({
                    description:
                      "Either 'renew' or 'addDevices'. 'addDevices' will increase the license limit, while 'renew' will extend the amount of time until expiration. Defaults to 'addDevices'. All licenses must be claimed with the same mode, and at most one renewal can be claimed at a time. This parameter is legacy and does not apply to organizations with per-device licensing enabled.",
                  }),
                ),
              }),
            ).annotate({ description: 'The licenses that should be claimed' }),
          ),
          orders: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The numbers of the orders that should be claimed',
            }),
          ),
          serials: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The serials of the devices that should be claimed',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdClone: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          name: Schema.String.annotate({ description: 'The name of the new organization' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdConfigTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationIdConfigTemplatesConfigTemplateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, configTemplateId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdConfigTemplatesConfigTemplateIdSwitchProfiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, configTemplateId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdConfigurationChanges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          perPage: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          networkId: Schema.optionalKey(Schema.String),
          adminId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdDeviceStatuses: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdDevices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          perPage: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          configurationUpdatedAfter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdInsightMonitoredMediaServers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdInsightMonitoredMediaServers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          address: Schema.String.annotate({
            description: 'The IP address (IPv4 only) or hostname of the media server to monitor',
          }),
          name: Schema.String.annotate({ description: 'The name of the VoIP provider' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, monitoredMediaServerId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          monitoredMediaServerId: Schema.String,
          address: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The IP address (IPv4 only) or hostname of the media server to monitor',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the VoIP provider' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, monitoredMediaServerId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdInventory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          includeLicenseInfo: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdLicenseState: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdLicenses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          perPage: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          deviceSerial: Schema.optionalKey(Schema.String),
          networkId: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(
            Schema.Literals([
              'active',
              'expired',
              'expiring',
              'recentlyQueued',
              'unused',
              'unusedActive',
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdLicensesAssignSeats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          licenseId: Schema.String.annotate({
            description: 'The ID of the SM license to assign seats from',
          }),
          networkId: Schema.String.annotate({
            description: 'The ID of the SM network to assign the seats to',
          }),
          seatCount: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The number of seats to assign to the SM network. Must be less than or equal to the total number of seats of the license',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdLicensesMoveSeats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          destOrganizationId: Schema.String.annotate({
            description: 'The ID of the organization to move the SM seats to',
          }),
          licenseId: Schema.String.annotate({
            description: 'The ID of the SM license to move the seats from',
          }),
          seatCount: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The number of seats to move to the new organization. Must be less than or equal to the total number of seats of the license',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdLicensesRenewSeats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          licenseIdToRenew: Schema.String.annotate({
            description:
              'The ID of the SM license to renew. This license must already be assigned to an SM network',
          }),
          unusedLicenseId: Schema.String.annotate({
            description:
              "The SM license to use to renew the seats on 'licenseIdToRenew'. This license must have at least as many seats available as there are seats on 'licenseIdToRenew'",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdLicensesLicenseId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, licenseId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdNetworks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          configTemplateId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdNetworks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          copyFromNetworkId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The ID of the network to copy configuration from. Other provided parameters will override the copied configuration, except type which must match this network's type exactly.",
            }),
          ),
          disableMyMerakiCom: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Disables the local device status pages (<a target='_blank' href='http://my.meraki.com/'>my.meraki.com, </a><a target='_blank' href='http://ap.meraki.com/'>ap.meraki.com, </a><a target='_blank' href='http://switch.meraki.com/'>switch.meraki.com, </a><a target='_blank' href='http://wired.meraki.com/'>wired.meraki.com</a>). Optional (defaults to false)",
            }),
          ),
          disableRemoteStatusPage: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Disables access to the device status page (<a target='_blank'>http://[device's LAN IP])</a>. Optional. Can only be set if disableMyMerakiCom is set to false",
            }),
          ),
          name: Schema.String.annotate({ description: 'The name of the new network' }),
          tags: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A space-separated list of tags to be applied to the network',
            }),
          ),
          timeZone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The timezone of the network. For a list of allowed timezones, please see the 'TZ' column in the table in <a target='_blank' href='https://en.wikipedia.org/wiki/List_of_tz_database_time_zones'>this article.</a>",
            }),
          ),
          type: Schema.String.annotate({
            description:
              'The type of the new network. Valid types are wireless, appliance, switch, systemsManager, camera, cellularGateway, environmental, or a space-separated list of those for a combined network.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdNetworksCombine: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          enrollmentString: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "A unique identifier which can be used for device enrollment or easy access through the Meraki SM Registration page or the Self Service Portal. Please note that changing this field may cause existing bookmarks to break. All networks that are part of this combined network will have their enrollment string appended by '-network_type'. If left empty, all exisitng enrollment strings will be deleted.",
            }),
          ),
          name: Schema.String.annotate({ description: 'The name of the combined network' }),
          networkIds: Schema.Array(Schema.String).annotate({
            description:
              'A list of the network IDs that will be combined. If an ID of a combined network is included in this list, the other networks in the list will be grouped into that network',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdOpenapiSpec: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdSamlRoles: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdSamlRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          networks: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                access: Schema.String.annotate({
                  description: 'The privilege of the SAML administrator on the network',
                }),
                id: Schema.String.annotate({ description: 'The network ID' }),
              }),
            ).annotate({
              description: 'The list of networks that the SAML administrator has privileges on',
            }),
          ),
          orgAccess: Schema.String.annotate({
            description: 'The privilege of the SAML administrator on the organization',
          }),
          role: Schema.String.annotate({ description: 'The role of the SAML administrator' }),
          tags: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                access: Schema.String.annotate({
                  description: 'The privilege of the SAML administrator on the tag',
                }),
                tag: Schema.String.annotate({ description: 'The name of the tag' }),
              }),
            ).annotate({
              description: 'The list of tags that the SAML administrator has privleges on',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdSamlRolesSamlRoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, samlRoleId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsOrganizationIdSamlRolesSamlRoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          samlRoleId: Schema.String,
          networks: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                access: Schema.String.annotate({
                  description: 'The privilege of the SAML administrator on the network',
                }),
                id: Schema.String.annotate({ description: 'The network ID' }),
              }),
            ).annotate({
              description: 'The list of networks that the SAML administrator has privileges on',
            }),
          ),
          orgAccess: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The privilege of the SAML administrator on the organization',
            }),
          ),
          role: Schema.optionalKey(
            Schema.String.annotate({ description: 'The role of the SAML administrator' }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                access: Schema.String.annotate({
                  description: 'The privilege of the SAML administrator on the tag',
                }),
                tag: Schema.String.annotate({ description: 'The name of the tag' }),
              }),
            ).annotate({
              description: 'The list of tags that the SAML administrator has privleges on',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdSecurityIntrusionSettings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsOrganizationIdSecurityIntrusionSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          whitelistedRules: Schema.Array(
            Schema.Struct({
              message: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Message is optional and is ignored on a PUT call. It is allowed in order for PUT to be compatible with GET',
                }),
              ),
              ruleId: Schema.String.annotate({
                description:
                  'A rule identifier of the format meraki:intrusion/snort/GID/<gid>/SID/<sid>. gid and sid can be obtained from either https://www.snort.org/rule-docs or as ruleIds from the security events in /organization/[orgId]/securityEvents',
              }),
            }),
          ).annotate({ description: 'Sets a list of specific SNORT signatures to allow' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdSecurityEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          perPage: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdSnmp: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdThirdPartyVPNPeers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsOrganizationIdThirdPartyVPNPeers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          peers: Schema.Array(
            Schema.Struct({
              ikeVersion: Schema.Literals(['1', '2'])
                .pipe(Schema.withDecodingDefault(Effect.succeed('1')))
                .annotate({
                  description:
                    "[optional] The IKE version to be used for the IPsec VPN peer configuration. Defaults to '1' when omitted.",
                }),
              ipsecPolicies: Schema.optionalKey(
                Schema.Struct({
                  childAuthAlgo: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description:
                        "This is the authentication algorithms to be used in Phase 2. The value should be an array with one of the following algorithms: 'sha256', 'sha1', 'md5'",
                    }),
                  ),
                  childCipherAlgo: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description:
                        "This is the cipher algorithms to be used in Phase 2. The value should be an array with one or more of the following algorithms: 'aes256', 'aes192', 'aes128', 'tripledes', 'des', 'null'",
                    }),
                  ),
                  childLifetime: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The lifetime of the Phase 2 SA in seconds.',
                    }),
                  ),
                  childPfsGroup: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description:
                        "This is the Diffie-Hellman group to be used for Perfect Forward Secrecy in Phase 2. The value should be an array with one of the following values: 'disabled','group14', 'group5', 'group2', 'group1'",
                    }),
                  ),
                  ikeAuthAlgo: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description:
                        "This is the authentication algorithm to be used in Phase 1. The value should be an array with one of the following algorithms: 'sha256', 'sha1', 'md5'",
                    }),
                  ),
                  ikeCipherAlgo: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description:
                        "This is the cipher algorithm to be used in Phase 1. The value should be an array with one of the following algorithms: 'aes256', 'aes192', 'aes128', 'tripledes', 'des'",
                    }),
                  ),
                  ikeDiffieHellmanGroup: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description:
                        "This is the Diffie-Hellman group to be used in Phase 1. The value should be an array with one of the following algorithms: 'group14', 'group5', 'group2', 'group1'",
                    }),
                  ),
                  ikeLifetime: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The lifetime of the Phase 1 SA in seconds.',
                    }),
                  ),
                  ikePrfAlgo: Schema.optionalKey(
                    Schema.Array(
                      Schema.Literals(['default', 'prfmd5', 'prfsha1', 'prfsha256']),
                    ).annotate({
                      description:
                        "[optional] This is the pseudo-random function to be used in IKE_SA. The value should be an array with one of the following algorithms: 'prfsha256', 'prfsha1', 'prfmd5', 'default'. The 'default' option can be used to default to the Authentication algorithm.",
                    }),
                  ),
                }).annotate({
                  description:
                    'Custom IPSec policies for the VPN peer. If not included and a preset has not been chosen, the default preset for IPSec policies will be used.',
                }),
              ),
              ipsecPoliciesPreset: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "One of the following available presets: 'default', 'aws', 'azure'. If this is provided, the 'ipsecPolicies' parameter is ignored.",
                }),
              ),
              name: Schema.String.annotate({ description: 'The name of the VPN peer' }),
              networkTags: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    "A list of network tags that will connect with this peer. Use ['all'] for all networks. Use ['none'] for no networks. If not included, the default is ['all'].",
                }),
              ),
              privateSubnets: Schema.Array(Schema.String).annotate({
                description: 'The list of the private subnets of the VPN peer',
              }),
              publicIp: Schema.String.annotate({ description: 'The public IP of the VPN peer' }),
              remoteId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    '[optional] The remote ID is used to identify the connecting VPN peer. This can either be a valid IPv4 Address, FQDN or User FQDN.',
                }),
              ),
              secret: Schema.String.annotate({
                description: 'The shared secret with the VPN peer',
              }),
            }),
          ).annotate({ description: 'The list of VPN peers' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdUplinksLossAndLatency: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          uplink: Schema.optionalKey(Schema.Literals(['cellular', 'wan1', 'wan2'])),
          ip: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdVpnFirewallRules: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsOrganizationIdVpnFirewallRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          rules: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                comment: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Description of the rule (optional)' }),
                ),
                destCidr: Schema.String.annotate({
                  description:
                    "Comma-separated list of destination IP address(es) (in IP or CIDR notation) or 'any' (FQDN not supported)",
                }),
                destPort: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
                  }),
                ),
                policy: Schema.Literals(['allow', 'deny']).annotate({
                  description: "'allow' or 'deny' traffic specified by this rule",
                }),
                protocol: Schema.Literals(['any', 'icmp', 'icmp6', 'tcp', 'udp']).annotate({
                  description:
                    "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
                }),
                srcCidr: Schema.String.annotate({
                  description:
                    "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (FQDN not supported)",
                }),
                srcPort: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
                  }),
                ),
                syslogEnabled: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
                  }),
                ),
              }),
            ).annotate({
              description:
                'An ordered array of the firewall rules (not including the default rule)',
            }),
          ),
          syslogDefaultRule: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Log the special default rule (boolean value - enable only if you've configured a syslog server) (optional)",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
