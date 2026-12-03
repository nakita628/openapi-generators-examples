import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AccountRequestSchema,
  AccountSchema,
  AuthTokenRequestSchema,
  AuthTokenSchema,
  CancellationPolicySchema,
  ConnectionSchema,
  ContactRequestSchema,
  ContactSchema,
  DeviceSchema,
  FacilitySchema,
  HealthResponseSchema,
  ImplementationResponseSchema,
  IpAddressRequestSchema,
  IpAddressSchema,
  MacAddressRequestSchema,
  MacAddressSchema,
  MemberJoiningRuleRequestSchema,
  MemberJoiningRuleSchema,
  MetroAreaNetworkSchema,
  MetroAreaSchema,
  NetworkFeatureConfigRequestSchema,
  NetworkFeatureConfigSchema,
  NetworkFeatureSchema,
  NetworkServiceChangeRequestSchema,
  NetworkServiceConfigRequestSchema,
  NetworkServiceConfigSchema,
  NetworkServiceRequestSchema,
  NetworkServiceSchema,
  PointOfPresenceSchema,
  PortSchema,
  ProductOfferingPartialSchema,
  ProductOfferingSchema,
  RefreshTokenRequestSchema,
  RoleAssignmentRequestSchema,
  RoleAssignmentSchema,
  RoleSchema,
} from './components'

export const contract = {
  getAccounts: oc
    .route({
      method: 'GET',
      path: '/accounts',
      tags: ['accounts'],
      description:
        'Retrieve a list of `Account`s.\n\nThis includes all accounts the currently authorized account\nis managing and the current account itself.',
      successDescription: 'List of: Account',
    })
    .input(
      v.object({
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: ['id1,id2,id3'] }),
          ),
        ),
        state: v.optional(v.string()),
        state__is_not: v.optional(v.string()),
        managing_account: v.optional(v.string()),
        billable: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        external_ref: v.optional(v.string()),
        name: v.optional(v.string()),
      }),
    )
    .output(v.array(AccountSchema)),
  postAccounts: oc
    .route({
      method: 'POST',
      path: '/accounts',
      tags: ['accounts'],
      description: 'Create a new account.',
      successStatus: 201,
      successDescription: 'Account',
    })
    .input(AccountRequestSchema)
    .output(AccountSchema),
  getAccountsId: oc
    .route({
      method: 'GET',
      path: '/accounts/{id}',
      tags: ['accounts'],
      description: 'Get a single account.',
      successDescription: 'Account',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(AccountSchema),
  putAccountsId: oc
    .route({
      method: 'PUT',
      path: '/accounts/{id}',
      tags: ['accounts'],
      description: 'Update the entire account.',
      successStatus: 202,
      successDescription: 'Account',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(AccountSchema),
  deleteAccountsId: oc
    .route({
      method: 'DELETE',
      path: '/accounts/{id}',
      tags: ['accounts'],
      description:
        'Accounts can be deleted, when all services and configs\nare decommissioned or the account is not longer referenced\ne.g. as a `managing_account` or `billing_account`.\n\nDeleting an account will cascade to `contacts` and\n`role-assignments`.\n\nThe request will immediately fail, if the above preconditions\nare not met.',
      successDescription: 'Account',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(AccountSchema),
  patchAccountsId: oc
    .route({
      method: 'PATCH',
      path: '/accounts/{id}',
      tags: ['accounts'],
      description: 'Update parts of an account.',
      successStatus: 202,
      successDescription: 'Account',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(AccountSchema),
  postAuthRefresh: oc
    .route({
      method: 'POST',
      path: '/auth/refresh',
      tags: ['auth'],
      description:
        'Reauthenticate the API user, issue a new `access_token`\nand `refresh_token` pair by providing the `refresh_token`\nin the request body.',
      successStatus: 201,
      successDescription: 'AuthToken',
    })
    .input(RefreshTokenRequestSchema)
    .output(AuthTokenSchema),
  postAuthToken: oc
    .route({
      method: 'POST',
      path: '/auth/token',
      tags: ['auth'],
      description: 'Authenticate an API user identified by `api_key` and\n`api_secret`.',
      successStatus: 201,
      successDescription: 'AuthToken',
    })
    .input(AuthTokenRequestSchema)
    .output(AuthTokenSchema),
  getConnections: oc
    .route({
      method: 'GET',
      path: '/connections',
      tags: ['connections'],
      description: 'List all `connection`s.',
      successDescription: 'List of: Connection',
    })
    .input(
      v.object({
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: ['id1,id2,id3'] }),
          ),
        ),
        state: v.optional(v.string()),
        state__is_not: v.optional(v.string()),
        mode: v.optional(v.string()),
        mode__is_not: v.optional(v.string()),
        name: v.optional(v.string()),
        metro_area_network: v.optional(v.string()),
        pop: v.optional(v.string()),
        facility: v.optional(v.string()),
        external_ref: v.optional(v.string()),
      }),
    )
    .output(v.array(ConnectionSchema)),
  getConnectionsId: oc
    .route({
      method: 'GET',
      path: '/connections/{id}',
      tags: ['connections'],
      description: 'Read a `connection`.',
      successDescription: 'Connection',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(ConnectionSchema),
  getContacts: oc
    .route({
      method: 'GET',
      path: '/contacts',
      tags: ['contacts'],
      description: 'List available contacts managed by the authorized account.',
      successDescription: 'List of: Contact',
    })
    .input(
      v.object({
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: ['id1,id2,id3'] }),
          ),
        ),
        managing_account: v.optional(v.string()),
        consuming_account: v.optional(v.string()),
        external_ref: v.optional(v.string()),
      }),
    )
    .output(v.array(ContactSchema)),
  postContacts: oc
    .route({
      method: 'POST',
      path: '/contacts',
      tags: ['contacts'],
      description: 'Create a new contact.',
      successStatus: 201,
      successDescription: 'Contact',
    })
    .input(ContactRequestSchema)
    .output(ContactSchema),
  getContactsId: oc
    .route({
      method: 'GET',
      path: '/contacts/{id}',
      tags: ['contacts'],
      description: "Get a contact by it's id",
      successDescription: 'Contact',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(ContactSchema),
  putContactsId: oc
    .route({
      method: 'PUT',
      path: '/contacts/{id}',
      tags: ['contacts'],
      description: 'Update a contact',
      successDescription: 'Contact',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(ContactSchema),
  deleteContactsId: oc
    .route({
      method: 'DELETE',
      path: '/contacts/{id}',
      tags: ['contacts'],
      description:
        'Remove a contact.\n\nPlease note, that a contact can only be removed if\nit is not longer in use in a network service or config\nthrough a role assignment.',
      successDescription: 'Contact',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(ContactSchema),
  patchContactsId: oc
    .route({
      method: 'PATCH',
      path: '/contacts/{id}',
      tags: ['contacts'],
      description: 'Update parts of a contact',
      successDescription: 'Contact',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(ContactSchema),
  getDevices: oc
    .route({
      method: 'GET',
      path: '/devices',
      tags: ['devices'],
      description: 'List available devices',
      successDescription: 'List of: Device',
    })
    .input(
      v.object({
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: ['id1,id2,id3'] }),
          ),
        ),
        name: v.optional(v.string()),
        capability_media_type: v.optional(v.string()),
        capability_speed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        capability_speed__lt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        capability_speed__lte: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        capability_speed__gt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        capability_speed__gte: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        facility: v.optional(v.string()),
        pop: v.optional(v.string()),
        metro_area_network: v.optional(v.string()),
      }),
    )
    .output(v.array(DeviceSchema)),
  getDevicesId: oc
    .route({
      method: 'GET',
      path: '/devices/{id}',
      tags: ['devices'],
      description: 'Get a specific device identified by id',
      successDescription: 'Device',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(DeviceSchema),
  getFacilities: oc
    .route({
      method: 'GET',
      path: '/facilities',
      tags: ['facilities'],
      description: 'Get a (filtered) list of `facilities`.',
      successDescription: 'List of: Facility',
    })
    .input(
      v.object({
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: ['id1,id2,id3'] }),
          ),
        ),
        capability_media_type: v.optional(v.string()),
        capability_speed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        capability_speed__lt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        capability_speed__lte: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        capability_speed__gt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        capability_speed__gte: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        organisation_name: v.optional(v.string()),
        metro_area: v.optional(v.string()),
        metro_area_network: v.optional(v.string()),
        address_country: v.optional(v.string()),
        address_locality: v.optional(v.string()),
        postal_code: v.optional(v.string()),
      }),
    )
    .output(v.array(FacilitySchema)),
  getFacilitiesId: oc
    .route({
      method: 'GET',
      path: '/facilities/{id}',
      tags: ['facilities'],
      description: 'Retrieve a facility by id',
      successDescription: 'List of: Facility',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(v.array(FacilitySchema)),
  getHealth: oc
    .route({
      method: 'GET',
      path: '/health',
      tags: ['health'],
      description: 'Get the IX-API service health status.',
      successDescription: 'Health Status Response',
    })
    .output(HealthResponseSchema),
  getImplementation: oc
    .route({
      method: 'GET',
      path: '/implementation',
      tags: ['implementation'],
      description: 'Get the API implementation details.',
      successDescription: 'API Implementation',
    })
    .output(ImplementationResponseSchema),
  getIps: oc
    .route({
      method: 'GET',
      path: '/ips',
      tags: ['ips'],
      description: 'List all ip addresses (and prefixes).',
      successDescription: 'List of: IP-Address',
    })
    .input(
      v.object({
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: ['id1,id2,id3'] }),
          ),
        ),
        managing_account: v.optional(v.string()),
        consuming_account: v.optional(v.string()),
        external_ref: v.optional(v.string()),
        network_service: v.optional(v.string()),
        network_service_config: v.optional(v.string()),
        network_feature: v.optional(v.string()),
        network_feature_config: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        fqdn: v.optional(v.string()),
        prefix_length: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        valid_not_before: v.optional(v.string()),
        valid_not_after: v.optional(v.string()),
      }),
    )
    .output(v.array(IpAddressSchema)),
  postIps: oc
    .route({
      method: 'POST',
      path: '/ips',
      tags: ['ips'],
      description: 'Add an ip host address or network prefix.',
      successStatus: 201,
      successDescription: 'IP-Address',
    })
    .input(IpAddressRequestSchema)
    .output(IpAddressSchema),
  getIpsId: oc
    .route({
      method: 'GET',
      path: '/ips/{id}',
      tags: ['ips'],
      description: "Get a single ip addresses by it's id.",
      successDescription: 'IP-Address',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(IpAddressSchema),
  putIpsId: oc
    .route({
      method: 'PUT',
      path: '/ips/{id}',
      tags: ['ips'],
      description:
        'Update an ip address object.\n\nYou can only update\nIP addresses within your current scope. Not all\naddresses you can read you can update.\n\nIf the ip address was allocated for you, you might\nnot be able to change anything but the `fqdn`.',
      successDescription: 'IP-Address',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(IpAddressSchema),
  patchIpsId: oc
    .route({
      method: 'PATCH',
      path: '/ips/{id}',
      tags: ['ips'],
      description:
        "Update parts of an ip address.\n\n\nAs with the `PUT` opertaion, IP addresses, where you\ndon't have update rights, will yield a `resource access denied`\nerror when attempting an update.\n\nIf the ip address was allocated for you, you might\nnot be able to change anything but the `fqdn`.",
      successDescription: 'IP-Address',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(IpAddressSchema),
  getMacs: oc
    .route({
      method: 'GET',
      path: '/macs',
      tags: ['macs'],
      description: 'List all mac addresses managed by the authorized customer.',
      successDescription: 'List of: MAC-Address',
    })
    .input(
      v.object({
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: ['id1,id2,id3'] }),
          ),
        ),
        managing_account: v.optional(v.string()),
        consuming_account: v.optional(v.string()),
        external_ref: v.optional(v.string()),
        network_service_config: v.optional(v.string()),
        address: v.optional(v.string()),
        assigned_at: v.optional(v.string()),
        valid_not_before: v.optional(v.string()),
        valid_not_after: v.optional(v.string()),
      }),
    )
    .output(v.array(MacAddressSchema)),
  postMacs: oc
    .route({
      method: 'POST',
      path: '/macs',
      tags: ['macs'],
      description: 'Register a mac address.',
      successStatus: 201,
      successDescription: 'MAC-Address',
    })
    .input(MacAddressRequestSchema)
    .output(MacAddressSchema),
  getMacsId: oc
    .route({
      method: 'GET',
      path: '/macs/{id}',
      tags: ['macs'],
      description: "Get a single mac address by it's id.",
      successDescription: 'MAC-Address',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(MacAddressSchema),
  deleteMacsId: oc
    .route({
      method: 'DELETE',
      path: '/macs/{id}',
      tags: ['macs'],
      description: 'Remove a mac address.',
      successDescription: 'MAC-Address',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(MacAddressSchema),
  getMemberJoiningRules: oc
    .route({
      method: 'GET',
      path: '/member-joining-rules',
      tags: ['member-joining-rules'],
      description: 'Get a list of joining rules',
      successDescription: 'List of: Polymorphic Member Joining Rule',
    })
    .input(
      v.object({
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: ['id1,id2,id3'] }),
          ),
        ),
        network_service: v.optional(v.string()),
      }),
    )
    .output(v.array(MemberJoiningRuleSchema)),
  postMemberJoiningRules: oc
    .route({
      method: 'POST',
      path: '/member-joining-rules',
      tags: ['member-joining-rules'],
      description: 'Create a member joining rule',
      successStatus: 201,
      successDescription: 'Polymorphic Member Joining Rule',
    })
    .input(MemberJoiningRuleRequestSchema)
    .output(MemberJoiningRuleSchema),
  getMemberJoiningRulesId: oc
    .route({
      method: 'GET',
      path: '/member-joining-rules/{id}',
      tags: ['member-joining-rules'],
      description: 'Get a single rule',
      successDescription: 'Polymorphic Member Joining Rule',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(MemberJoiningRuleSchema),
  putMemberJoiningRulesId: oc
    .route({
      method: 'PUT',
      path: '/member-joining-rules/{id}',
      tags: ['member-joining-rules'],
      description: 'Update a joining rule',
      successDescription: 'Polymorphic Member Joining Rule',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(MemberJoiningRuleSchema),
  deleteMemberJoiningRulesId: oc
    .route({
      method: 'DELETE',
      path: '/member-joining-rules/{id}',
      tags: ['member-joining-rules'],
      description: 'Delete a joining rule',
      successDescription: 'Polymorphic Member Joining Rule',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(MemberJoiningRuleSchema),
  patchMemberJoiningRulesId: oc
    .route({
      method: 'PATCH',
      path: '/member-joining-rules/{id}',
      tags: ['member-joining-rules'],
      description: 'Partially update a joining rule',
      successDescription: 'Polymorphic Member Joining Rule',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(MemberJoiningRuleSchema),
  getMetroAreaNetworks: oc
    .route({
      method: 'GET',
      path: '/metro-area-networks',
      tags: ['metro-area-networks'],
      description: 'List all MetroAreaNetworks',
      successDescription: 'List of: MetroAreaNetwork',
    })
    .input(
      v.object({
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: ['id1,id2,id3'] }),
          ),
        ),
        name: v.optional(v.string()),
        metro_area: v.optional(v.string()),
        service_provider: v.optional(v.string()),
      }),
    )
    .output(v.array(MetroAreaNetworkSchema)),
  getMetroAreaNetworksId: oc
    .route({
      method: 'GET',
      path: '/metro-area-networks/{id}',
      tags: ['metro-area-networks'],
      description: 'Retrieve a MetroAreaNetwork',
      successDescription: 'MetroAreaNetwork',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(MetroAreaNetworkSchema),
  getMetroAreas: oc
    .route({
      method: 'GET',
      path: '/metro-areas',
      tags: ['metro-areas'],
      description: 'List all MetroAreas',
      successDescription: 'List of: MetroArea',
    })
    .input(
      v.object({
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: ['id1,id2,id3'] }),
          ),
        ),
      }),
    )
    .output(v.array(MetroAreaSchema)),
  getMetroAreasId: oc
    .route({
      method: 'GET',
      path: '/metro-areas/{id}',
      tags: ['metro-areas'],
      description: 'Get a single MetroArea',
      successDescription: 'List of: MetroArea',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(v.array(MetroAreaSchema)),
  getNetworkFeatureConfigs: oc
    .route({
      method: 'GET',
      path: '/network-feature-configs',
      tags: ['network-feature-configs'],
      description: 'Get all network feature configs.',
      successDescription: 'List of: Polymorphic Network Feature Config',
    })
    .input(
      v.object({
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: ['id1,id2,id3'] }),
          ),
        ),
        state: v.optional(v.string()),
        state__is_not: v.optional(v.string()),
        managing_account: v.optional(v.string()),
        consuming_account: v.optional(v.string()),
        external_ref: v.optional(v.string()),
        type: v.optional(v.literal('route_server')),
        service_config: v.optional(v.string()),
        network_feature: v.optional(v.string()),
      }),
    )
    .output(v.array(NetworkFeatureConfigSchema)),
  postNetworkFeatureConfigs: oc
    .route({
      method: 'POST',
      path: '/network-feature-configs',
      tags: ['network-feature-configs'],
      description:
        'Create a configuration for a `NetworkFeature`\ndefined in the `NetworkFeature`s collection.',
      successStatus: 201,
      successDescription: 'Polymorphic Network Feature Config',
    })
    .input(NetworkFeatureConfigRequestSchema)
    .output(NetworkFeatureConfigSchema),
  getNetworkFeatureConfigsId: oc
    .route({
      method: 'GET',
      path: '/network-feature-configs/{id}',
      tags: ['network-feature-configs'],
      description: 'Get a single network feature config.',
      successDescription: 'Polymorphic Network Feature Config',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(NetworkFeatureConfigSchema),
  putNetworkFeatureConfigsId: oc
    .route({
      method: 'PUT',
      path: '/network-feature-configs/{id}',
      tags: ['network-feature-configs'],
      description: 'Update a network feature configuration',
      successStatus: 202,
      successDescription: 'Polymorphic Network Feature Config',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(NetworkFeatureConfigSchema),
  deleteNetworkFeatureConfigsId: oc
    .route({
      method: 'DELETE',
      path: '/network-feature-configs/{id}',
      tags: ['network-feature-configs'],
      description:
        'Remove a network feature config.\n\nThe network feature config will be marked as\n`decommission_requested`.\nDecommissioning a network feature config will not\ncascade to related services or service configs.',
      successStatus: 202,
      successDescription: 'Polymorphic Network Feature Config',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(NetworkFeatureConfigSchema),
  patchNetworkFeatureConfigsId: oc
    .route({
      method: 'PATCH',
      path: '/network-feature-configs/{id}',
      tags: ['network-feature-configs'],
      description: 'Update parts of a network feature configuration',
      successStatus: 202,
      successDescription: 'Polymorphic Network Feature Config',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(NetworkFeatureConfigSchema),
  getNetworkFeatures: oc
    .route({
      method: 'GET',
      path: '/network-features',
      tags: ['network-features'],
      description: 'List available network features.',
      successDescription: 'List of: Polymorphic Network Feature',
    })
    .input(
      v.object({
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: ['id1,id2,id3'] }),
          ),
        ),
        type: v.optional(v.literal('route_server')),
        required: v.optional(v.string()),
        network_service: v.optional(v.string()),
        name: v.optional(v.string()),
      }),
    )
    .output(v.array(NetworkFeatureSchema)),
  getNetworkFeaturesId: oc
    .route({
      method: 'GET',
      path: '/network-features/{id}',
      tags: ['network-features'],
      description: "Get a single network feature by it's id.",
      successDescription: 'Polymorphic Network Feature',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(NetworkFeatureSchema),
  getNetworkServiceConfigs: oc
    .route({
      method: 'GET',
      path: '/network-service-configs',
      tags: ['network-service-configs'],
      description: 'Get all `network-service-config`s.',
      successDescription: 'List of: Polymorphic Network Service Config',
    })
    .input(
      v.object({
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: ['id1,id2,id3'] }),
          ),
        ),
        state: v.optional(v.string()),
        state__is_not: v.optional(v.string()),
        managing_account: v.optional(v.string()),
        consuming_account: v.optional(v.string()),
        external_ref: v.optional(v.string()),
        type: v.optional(v.picklist(['exchange_lan', 'p2p_vc', 'p2mp_vc', 'mp2mp_vc', 'cloud_vc'])),
        inner_vlan: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        outer_vlan: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        capacity: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        network_service: v.optional(v.string()),
        connection: v.optional(v.string()),
        product_offering: v.optional(v.string()),
      }),
    )
    .output(v.array(NetworkServiceConfigSchema)),
  postNetworkServiceConfigs: oc
    .route({
      method: 'POST',
      path: '/network-service-configs',
      tags: ['network-service-configs'],
      description: 'Create a `network-service-config`.',
      successStatus: 201,
      successDescription: 'Polymorphic Network Service Config',
    })
    .input(NetworkServiceConfigRequestSchema)
    .output(NetworkServiceConfigSchema),
  getNetworkServiceConfigsId: oc
    .route({
      method: 'GET',
      path: '/network-service-configs/{id}',
      tags: ['network-service-configs'],
      description: 'Get a `network-service-config`',
      successDescription: 'Polymorphic Network Service Config',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(NetworkServiceConfigSchema),
  putNetworkServiceConfigsId: oc
    .route({
      method: 'PUT',
      path: '/network-service-configs/{id}',
      tags: ['network-service-configs'],
      description: 'Update an exisiting `network-service-config`',
      successStatus: 202,
      successDescription: 'Polymorphic Network Service Config',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(NetworkServiceConfigSchema),
  deleteNetworkServiceConfigsId: oc
    .route({
      method: 'DELETE',
      path: '/network-service-configs/{id}',
      tags: ['network-service-configs'],
      description:
        'Request decommissioning the network service configuration.\n\nThe network service config will assume the state\n`decommission_requested`.\nThis will cascade to related resources like\n`network-feature-configs`.',
      successStatus: 202,
      successDescription: 'Polymorphic Network Service Config',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(NetworkServiceConfigSchema),
  patchNetworkServiceConfigsId: oc
    .route({
      method: 'PATCH',
      path: '/network-service-configs/{id}',
      tags: ['network-service-configs'],
      description: 'Update parts of an exisiting `network-service-config`.',
      successStatus: 202,
      successDescription: 'Polymorphic Network Service Config',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(NetworkServiceConfigSchema),
  getNetworkServiceConfigsIdCancellationPolicy: oc
    .route({
      method: 'GET',
      path: '/network-service-configs/{id}/cancellation-policy',
      tags: ['network-service-configs'],
      description:
        'The cancellation-policy can be queried to answer\nthe questions:\n\nIf I cancel my subscription, *when will it be technically\ndecommissioned*?\nIf I cancel my subscription, *until what date will I be charged*?\n\nWhen the query parameter `decommision_at` is not provided\nit will provide the first possible cancellation date\nand charge period if cancelled at above date.\n\nThe granularity of the date field is a day, the start and end\nof which are to be interpreted by the IXP (some may use UTC,\nsome may use their local time zone).',
      successDescription: 'Cancellation Policy',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        decommission_at: v.optional(v.string()),
      }),
    )
    .output(CancellationPolicySchema),
  getNetworkServices: oc
    .route({
      method: 'GET',
      path: '/network-services',
      tags: ['network-services'],
      description: 'List available `NetworkService`s.',
      successDescription: 'List of: Polymorphic Network Services',
    })
    .input(
      v.object({
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: ['id1,id2,id3'] }),
          ),
        ),
        state: v.optional(v.string()),
        state__is_not: v.optional(v.string()),
        managing_account: v.optional(v.string()),
        consuming_account: v.optional(v.string()),
        external_ref: v.optional(v.string()),
        type: v.optional(v.picklist(['exchange_lan', 'p2p_vc', 'p2mp_vc', 'mp2mp_vc', 'cloud_vc'])),
        pop: v.optional(v.string()),
        product_offering: v.optional(v.string()),
      }),
    )
    .output(v.array(NetworkServiceSchema)),
  postNetworkServices: oc
    .route({
      method: 'POST',
      path: '/network-services',
      tags: ['network-services'],
      description: 'Create a new network service',
      successStatus: 201,
      successDescription: 'Polymorphic Network Services',
    })
    .input(NetworkServiceRequestSchema)
    .output(NetworkServiceSchema),
  getNetworkServicesId: oc
    .route({
      method: 'GET',
      path: '/network-services/{id}',
      tags: ['network-services'],
      description: 'Get a specific `network-service` by id.',
      successDescription: 'Polymorphic Network Services',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(NetworkServiceSchema),
  putNetworkServicesId: oc
    .route({
      method: 'PUT',
      path: '/network-services/{id}',
      tags: ['network-services'],
      description: 'Update a network service',
      successStatus: 202,
      successDescription: 'Polymorphic Network Services',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(NetworkServiceSchema),
  deleteNetworkServicesId: oc
    .route({
      method: 'DELETE',
      path: '/network-services/{id}',
      tags: ['network-services'],
      description:
        'Request decomissioning of the network service.\n\nThe network service will enter the state of\n`decommission_requested`. The request will\ncascade to related network service and feature\nconfigs.\n\nAn *optional request body* can be provided to request\na specific service termination date.\n\nIf no date is given in the request body, it is assumed to\nbe the earliest possible date.\n\nPossible values for `decommission_at` can be queried\nthrough the `network_service_cancellation_policy_read`\noperation.\n\nThe response will contain the dates on which the\nchanges will be effected.',
      successStatus: 202,
      successDescription: 'Polymorphic Network Services',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(NetworkServiceSchema),
  patchNetworkServicesId: oc
    .route({
      method: 'PATCH',
      path: '/network-services/{id}',
      tags: ['network-services'],
      description: 'Partially update a network service',
      successStatus: 202,
      successDescription: 'Polymorphic Network Services',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(NetworkServiceSchema),
  getNetworkServicesIdCancellationPolicy: oc
    .route({
      method: 'GET',
      path: '/network-services/{id}/cancellation-policy',
      tags: ['network-services'],
      description:
        'The cancellation-policy can be queried to answer\nthe questions:\n\nIf I cancel my service, *when will it be technically\ndecommissioned*?\nIf I cancel my service, *until what date will I be charged*?\n\nWhen the query parameter `decommision_at` is not provided\nit will provide the first possible cancellation date\nand charge period if cancelled at above date.\n\nThe granularity of the date field is a day, the start and end\nof which are to be interpreted by the IXP (some may use UTC,\nsome may use their local time zone).',
      successDescription: 'Cancellation Policy',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        decommission_at: v.optional(v.string()),
      }),
    )
    .output(CancellationPolicySchema),
  getNetworkServicesIdChangeRequest: oc
    .route({
      method: 'GET',
      path: '/network-services/{id}/change-request',
      tags: ['network-services'],
      description: 'Get the change request.',
      successStatus: 202,
      successDescription: 'NetworkServiceChangeRequest',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(NetworkServiceChangeRequestSchema),
  postNetworkServicesIdChangeRequest: oc
    .route({
      method: 'POST',
      path: '/network-services/{id}/change-request',
      tags: ['network-services'],
      description:
        "Request a change to the network service.\n\nA participant in a network service of type\n`p2p_vc` can issue a change request, expressing a\ndesired change in the capacity.\nThe change is accepted when all sides have configured\nthe network service configs with the new bandwidth.\nThese changes can sometimes require a change of the\nproduct offering.\nThe product offering may only differ in regards to\nbandwidth.\n\nThe network service will change it's state from `production`\ninto `production_change_pending`.\n\nOnly one change request may be issued at a time.",
      successStatus: 202,
      successDescription: 'NetworkServiceChangeRequest',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(NetworkServiceChangeRequestSchema),
  deleteNetworkServicesIdChangeRequest: oc
    .route({
      method: 'DELETE',
      path: '/network-services/{id}/change-request',
      tags: ['network-services'],
      description: 'Retract or reject a change to the network service.',
      successStatus: 202,
      successDescription: 'NetworkServiceChangeRequest',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(NetworkServiceChangeRequestSchema),
  getPops: oc
    .route({
      method: 'GET',
      path: '/pops',
      tags: ['pops'],
      description: 'List all PoPs',
      successDescription: 'List of: Point Of Presence',
    })
    .input(
      v.object({
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: ['id1,id2,id3'] }),
          ),
        ),
        facility: v.optional(v.string()),
        metro_area_network: v.optional(v.string()),
        capability_media_type: v.optional(v.string()),
        capability_speed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        capability_speed__lt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        capability_speed__lte: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        capability_speed__gt: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        capability_speed__gte: v.optional(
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
    .output(v.array(PointOfPresenceSchema)),
  getPopsId: oc
    .route({
      method: 'GET',
      path: '/pops/{id}',
      tags: ['pops'],
      description: 'Get a single point of presence',
      successDescription: 'Point Of Presence',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(PointOfPresenceSchema),
  getPorts: oc
    .route({
      method: 'GET',
      path: '/ports',
      tags: ['ports'],
      description: 'List all ports.',
      successDescription: 'List of: Port',
    })
    .input(
      v.object({
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: ['id1,id2,id3'] }),
          ),
        ),
        state: v.optional(v.string()),
        state__is_not: v.optional(v.string()),
        media_type: v.optional(v.string()),
        pop: v.optional(v.string()),
        name: v.optional(v.string()),
        external_ref: v.optional(v.string()),
        device: v.optional(v.string()),
        speed: v.optional(v.string()),
        connection: v.optional(v.string()),
      }),
    )
    .output(v.array(PortSchema)),
  getPortsId: oc
    .route({
      method: 'GET',
      path: '/ports/{id}',
      tags: ['ports'],
      description: 'Retrieve a port.',
      successDescription: 'Port',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(PortSchema),
  getProductOfferings: oc
    .route({
      method: 'GET',
      path: '/product-offerings',
      tags: ['product-offerings'],
      description: 'List all (filtered) products-offerings available on the platform',
      successDescription: 'List of: Polymorphic Product Offering',
    })
    .input(
      v.object({
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: ['id1,id2,id3'] }),
          ),
        ),
        type: v.optional(v.picklist(['exchange_lan', 'p2p_vc', 'mp2mp_vc', 'p2mp_vc', 'cloud_vc'])),
        name: v.optional(v.string()),
        handover_metro_area: v.optional(v.string()),
        handover_metro_area_network: v.optional(v.string()),
        service_metro_area: v.optional(v.string()),
        service_metro_area_network: v.optional(v.string()),
        service_provider: v.optional(v.string()),
        downgrade_allowed: v.optional(v.picklist(['true', 'true'])),
        upgrade_allowed: v.optional(v.picklist(['true', 'false'])),
        bandwidth: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        physical_port_speed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        service_provider_region: v.optional(v.string()),
        service_provider_pop: v.optional(v.string()),
        delivery_method: v.optional(v.picklist(['dedicated', 'shared'])),
        cloud_key: v.optional(v.string()),
        fields: v.optional(v.string()),
      }),
    )
    .output(v.array(ProductOfferingPartialSchema)),
  getProductOfferingsId: oc
    .route({
      method: 'GET',
      path: '/product-offerings/{id}',
      tags: ['product-offerings'],
      description: 'Get a single products-offering by id.',
      successDescription: 'Polymorphic Product Offering',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(ProductOfferingSchema),
  getRoleAssignments: oc
    .route({
      method: 'GET',
      path: '/role-assignments',
      tags: ['role-assignments'],
      description: 'List all role assignments for a contact.',
      successDescription: 'List of: A role assignment for a contact',
    })
    .input(
      v.object({
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: ['id1,id2,id3'] }),
          ),
        ),
        contact: v.optional(v.string()),
        role: v.optional(v.string()),
      }),
    )
    .output(v.array(RoleAssignmentSchema)),
  postRoleAssignments: oc
    .route({
      method: 'POST',
      path: '/role-assignments',
      tags: ['role-assignments'],
      description:
        'Assign a `Role` to a `Contact`.\n\nThe contact needs to have all fields filled, which the\nrole requires. If this is not the case a `400`\n`UnableToFulfill` will be returned.',
      successStatus: 201,
      successDescription: 'A role assignment for a contact',
    })
    .input(RoleAssignmentRequestSchema)
    .output(RoleAssignmentSchema),
  getRoleAssignmentsAssignmentId: oc
    .route({
      method: 'GET',
      path: '/role-assignments/{assignment_id}',
      tags: ['role-assignments'],
      description: 'Get a role assignment for a contact.',
      successDescription: 'A role assignment for a contact',
    })
    .input(v.object({ assignment_id: v.pipe(v.string(), v.description('')) }))
    .output(RoleAssignmentSchema),
  deleteRoleAssignmentsAssignmentId: oc
    .route({
      method: 'DELETE',
      path: '/role-assignments/{assignment_id}',
      tags: ['role-assignments'],
      description:
        'Remove a role assignment from a contact.\n\nIf the contact is still in use with a given role required,\nthis will yield an `UnableToFulfill` error.',
      successDescription: 'A role assignment for a contact',
    })
    .input(v.object({ assignment_id: v.pipe(v.string(), v.description('')) }))
    .output(RoleAssignmentSchema),
  getRoles: oc
    .route({
      method: 'GET',
      path: '/roles',
      tags: ['roles'],
      description: 'List all roles available.',
      successDescription: 'List of: A role for a contact',
    })
    .input(
      v.object({
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: ['id1,id2,id3'] }),
          ),
        ),
        name: v.optional(v.string()),
        contact: v.optional(v.string()),
      }),
    )
    .output(v.array(RoleSchema)),
  getRolesId: oc
    .route({
      method: 'GET',
      path: '/roles/{id}',
      tags: ['roles'],
      description: 'Get a single `Role`.',
      successDescription: 'A role for a contact',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('')), name: v.optional(v.string()) }))
    .output(RoleSchema),
}
