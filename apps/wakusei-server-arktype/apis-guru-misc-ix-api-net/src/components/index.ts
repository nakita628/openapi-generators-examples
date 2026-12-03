import { type } from 'arktype'

export const AddressPartialSchema = type({
  'country?': type('string')
    .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'))
    .describe('ISO 3166-1 alpha-2 country code, for example DE'),
  'locality?': type('string')
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe('The locality/city. For example, Mountain View.'),
  'post_office_box_number?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'),
    ),
  )
    .or('null')
    .describe('The post office box number for PO box addresses.'),
  'postal_code?': type('string')
    .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'))
    .describe('A postal code. For example, 9404'),
  'region?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'),
    ),
  )
    .or('null')
    .describe('The region. For example, CA'),
  'street_address?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('The street address. For example, 1600 Amphitheatre Pkwy.'),
}).describe('')

export type AddressPartialSchema = typeof AddressPartialSchema.infer

export const AddressSchema = type(AddressPartialSchema).and(
  type({
    country: 'unknown',
    locality: 'unknown',
    postal_code: 'unknown',
    street_address: 'unknown',
  }),
)

export type AddressSchema = typeof AddressSchema.infer

export const BillingInformationPartialSchema = type({
  'address?': AddressSchema,
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('Name of the organisation receiving invoices.\n'),
  'vat_number?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
      .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
  )
    .or('null')
    .describe('Value-added tax number, required for\neuropean reverse charge system.\n'),
}).describe(
  'Optional information required for issuing invoices.\nOnly accounts with `billing_information` present can be used\nas a `billing_account`.',
)

export type BillingInformationPartialSchema = typeof BillingInformationPartialSchema.infer

export const BillingInformationSchema = type(BillingInformationPartialSchema).and(
  type({ name: 'unknown', address: 'unknown' }),
)

export type BillingInformationSchema = typeof BillingInformationSchema.infer

export const StatusPartialSchema = type({
  'attrs?': type({}),
  'message?': 'string',
  'severity?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 7',
  ).describe(
    'We are using syslog severity levels: 0 = Emergency,\n1 = Alert, 2 = Critical, 3 = Error, 4 = Warning,\n5 = Notice, 6 = Informational, 7 = Debug.\n',
  ),
  'tag?': 'string',
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe('Status Message')

export type StatusPartialSchema = typeof StatusPartialSchema.infer

export const StatusSchema = type(StatusPartialSchema).and(
  type({
    severity: 'unknown',
    tag: 'unknown',
    message: 'unknown',
    attrs: 'unknown',
    timestamp: 'unknown',
  }),
)

export type StatusSchema = typeof StatusSchema.infer

export const AccountPartialSchema = type({
  'address?': AddressSchema,
  'billing_information?': BillingInformationSchema,
  'discoverable?': type('boolean').describe(
    'The account will be included for all members of the\nix in the list of accounts.\n\nOnly `id`, `name` and `present_in_metro_area_networks`\nare provided to other members.',
  ),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'id?': type('string').narrow(
    (data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'),
  ),
  'legal_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'),
    ),
  )
    .or('null')
    .describe(
      "Legal name of the organisation.\nOnly required when it's different from the account name.\n",
    ),
  'managing_account?': type('string | null').describe(
    'The `id` of a managing account. Can be used for creating\na customer hierachy.\n',
  ),
  'metro_area_network_presence?': type('string[]').describe(
    'Informal list of `MetroAreaNetwork` ids, indicating the\npresence to other accounts.\nThe list is maintained by the account and can be empty.\n',
  ),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('Name of the account, how it gets represented\nin e.g. a "customers list".\n'),
  'state?':
    "'requested' | 'allocated' | 'testing' | 'production' | 'production_change_pending' | 'decommission_requested' | 'decommissioned' | 'archived' | 'error' | 'operator' | 'scheduled'",
  'status?': type(StatusSchema).array(),
}).describe('Account')

export type AccountPartialSchema = typeof AccountPartialSchema.infer

export const AccountSchema = type(AccountPartialSchema).and(
  type({
    state: 'unknown',
    name: 'unknown',
    metro_area_network_presence: 'unknown',
    id: 'unknown',
  }),
)

export type AccountSchema = typeof AccountSchema.infer

export const AccountRequestPartialSchema = type({
  'address?': AddressSchema,
  'billing_information?': BillingInformationSchema,
  'discoverable?': type('boolean').describe(
    'The account will be included for all members of the\nix in the list of accounts.\n\nOnly `id`, `name` and `present_in_metro_area_networks`\nare provided to other members.',
  ),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'legal_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'),
    ),
  )
    .or('null')
    .describe(
      "Legal name of the organisation.\nOnly required when it's different from the account name.\n",
    ),
  'managing_account?': type('string | null').describe(
    'The `id` of a managing account. Can be used for creating\na customer hierachy.\n',
  ),
  'metro_area_network_presence?': type('string[]').describe(
    'Informal list of `MetroAreaNetwork` ids, indicating the\npresence to other accounts.\nThe list is maintained by the account and can be empty.\n',
  ),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('Name of the account, how it gets represented\nin e.g. a "customers list".\n'),
}).describe('Account Request')

export type AccountRequestPartialSchema = typeof AccountRequestPartialSchema.infer

export const AccountRequestSchema = type(AccountRequestPartialSchema).and(
  type({ name: 'unknown', address: 'unknown' }),
)

export type AccountRequestSchema = typeof AccountRequestSchema.infer

export const AccountUpdatePartialSchema = type({
  'address?': AddressSchema,
  'billing_information?': BillingInformationSchema,
  'discoverable?': type('boolean').describe(
    'The account will be included for all members of the\nix in the list of accounts.\n\nOnly `id`, `name` and `present_in_metro_area_networks`\nare provided to other members.',
  ),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'legal_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'),
    ),
  )
    .or('null')
    .describe(
      "Legal name of the organisation.\nOnly required when it's different from the account name.\n",
    ),
  'managing_account?': type('string | null').describe(
    'The `id` of a managing account. Can be used for creating\na customer hierachy.\n',
  ),
  'metro_area_network_presence?': type('string[]').describe(
    'Informal list of `MetroAreaNetwork` ids, indicating the\npresence to other accounts.\nThe list is maintained by the account and can be empty.\n',
  ),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('Name of the account, how it gets represented\nin e.g. a "customers list".\n'),
}).describe('Account Update Request')

export type AccountUpdatePartialSchema = typeof AccountUpdatePartialSchema.infer

export const AccountUpdateSchema = type(AccountUpdatePartialSchema).and(
  type({ name: 'unknown', metro_area_network_presence: 'unknown', address: 'unknown' }),
)

export type AccountUpdateSchema = typeof AccountUpdateSchema.infer

export const AllowMemberJoiningRulePartialSchema = type({
  'capacity_max?': type('number.integer >= 1 | null').describe(
    'An optional rate limit which has precedence over\nthe capacity set in the network service config.',
  ),
  'capacity_min?': type('number.integer >= 1 | null').describe(
    'Require an optional minimum capacity to join\nthe network service.',
  ),
  'consuming_account?': type('string').describe(
    'The `id` of the account to which access to the\nnetwork service should be granted or denied.\n',
  ),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'id?': 'string',
  'managing_account?': type('string').describe(
    'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
  ),
  'network_service?': 'string',
  type: 'string',
}).describe('A rule for members joining a private vlan')

export type AllowMemberJoiningRulePartialSchema = typeof AllowMemberJoiningRulePartialSchema.infer

export const AllowMemberJoiningRuleSchema = type(AllowMemberJoiningRulePartialSchema).and(
  type({
    managing_account: 'unknown',
    consuming_account: 'unknown',
    id: 'unknown',
    network_service: 'unknown',
    type: 'unknown',
  }),
)

export type AllowMemberJoiningRuleSchema = typeof AllowMemberJoiningRuleSchema.infer

export const AllowMemberJoiningRuleRequestPartialSchema = type({
  'capacity_max?': type('number.integer >= 1 | null').describe(
    'An optional rate limit which has precedence over\nthe capacity set in the network service config.',
  ),
  'capacity_min?': type('number.integer >= 1 | null').describe(
    'Require an optional minimum capacity to join\nthe network service.',
  ),
  'consuming_account?': type('string').describe(
    'The `id` of the account to which access to the\nnetwork service should be granted or denied.\n',
  ),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'managing_account?': type('string').describe(
    'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
  ),
  'network_service?': 'string',
  type: 'string',
}).describe('A new vlan member joining rule')

export type AllowMemberJoiningRuleRequestPartialSchema =
  typeof AllowMemberJoiningRuleRequestPartialSchema.infer

export const AllowMemberJoiningRuleRequestSchema = type(
  AllowMemberJoiningRuleRequestPartialSchema,
).and(
  type({
    managing_account: 'unknown',
    consuming_account: 'unknown',
    network_service: 'unknown',
    type: 'unknown',
  }),
)

export type AllowMemberJoiningRuleRequestSchema = typeof AllowMemberJoiningRuleRequestSchema.infer

export const AllowMemberJoiningRuleUpdatePartialSchema = type({
  'capacity_max?': type('number.integer >= 1 | null').describe(
    'An optional rate limit which has precedence over\nthe capacity set in the network service config.',
  ),
  'capacity_min?': type('number.integer >= 1 | null').describe(
    'Require an optional minimum capacity to join\nthe network service.',
  ),
  'consuming_account?': type('string').describe(
    'The `id` of the account to which access to the\nnetwork service should be granted or denied.\n',
  ),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'managing_account?': type('string').describe(
    'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
  ),
  type: 'string',
}).describe('A vlan member joining rule update')

export type AllowMemberJoiningRuleUpdatePartialSchema =
  typeof AllowMemberJoiningRuleUpdatePartialSchema.infer

export const AllowMemberJoiningRuleUpdateSchema = type(
  AllowMemberJoiningRuleUpdatePartialSchema,
).and(type({ managing_account: 'unknown', consuming_account: 'unknown', type: 'unknown' }))

export type AllowMemberJoiningRuleUpdateSchema = typeof AllowMemberJoiningRuleUpdateSchema.infer

export const AuthTokenPartialSchema = type({
  'access_token?': 'string',
  'refresh_token?': 'string',
}).describe('AuthToken')

export type AuthTokenPartialSchema = typeof AuthTokenPartialSchema.infer

export const AuthTokenSchema = type(AuthTokenPartialSchema).and(
  type({ access_token: 'unknown', refresh_token: 'unknown' }),
)

export type AuthTokenSchema = typeof AuthTokenSchema.infer

export const AuthTokenRequestPartialSchema = type({
  'api_key?': type('string').narrow(
    (data, ctx) => [...data].length === 16 || ctx.mustBe('exactly 16 characters'),
  ),
  'api_secret?': type('string').narrow(
    (data, ctx) => [...data].length === 86 || ctx.mustBe('exactly 86 characters'),
  ),
}).describe('AuthTokenRequest')

export type AuthTokenRequestPartialSchema = typeof AuthTokenRequestPartialSchema.infer

export const AuthTokenRequestSchema = type(AuthTokenRequestPartialSchema).and(
  type({ api_key: 'unknown', api_secret: 'unknown' }),
)

export type AuthTokenRequestSchema = typeof AuthTokenRequestSchema.infer

export const CancelablePartialSchema = type({
  'charged_until?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
  ),
  'decommission_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
  ),
}).describe('Service or config can be canceled')

export type CancelablePartialSchema = typeof CancelablePartialSchema.infer

export const CancelableSchema = type(CancelablePartialSchema).and(type({}))

export type CancelableSchema = typeof CancelableSchema.infer

export const CancellationPolicyPartialSchema = type({
  'charged_until?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.',
  ),
  'decommission_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('This field denotes the first possible cancellation\ndate of the service.'),
}).describe('Cancellation Policy')

export type CancellationPolicyPartialSchema = typeof CancellationPolicyPartialSchema.infer

export const CancellationPolicySchema = type(CancellationPolicyPartialSchema).and(
  type({ decommission_at: 'unknown', charged_until: 'unknown' }),
)

export type CancellationPolicySchema = typeof CancellationPolicySchema.infer

export const CancellationRequestPartialSchema = type({
  'decommission_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('An optional date for scheduling the cancellation\nand service decommissioning.'),
}).describe('Service Cancellation Request')

export type CancellationRequestPartialSchema = typeof CancellationRequestPartialSchema.infer

export const CancellationRequestSchema = type(CancellationRequestPartialSchema).and(type({}))

export type CancellationRequestSchema = typeof CancellationRequestSchema.infer

export const CloudNetworkProductOfferingPartialSchema = type({
  'bandwidth_max?': type('number.integer >= 0 | null').describe(
    'When not `null`, this value enforces a mandatory\nrate limit for all network service configs.',
  ),
  'bandwidth_min?': type('number.integer >= 0 | null').describe(
    'When configuring access to the network service, at least\nthis `capacity` must be provided.',
  ),
  'delivery_method?': type("'dedicated' | 'shared'").describe(
    'The exchange delivers the service over a `shared` or `dedicated` NNI.',
  ),
  'display_name?': type('string').narrow(
    (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
  ),
  'diversity?': type('number.integer >= 1').describe(
    'The service can be delivered over multiple handovers from\nthe exchange to the `service_provider`.\nThe `diversity` denotes the number of handovers between the\nexchange and the service provider. A value of two signals a\nredundant service.\n\nOnly one network service configuration for each `handover` and\n`cloud_vlan` can be created.',
  ),
  'downgrade_allowed?': type('boolean').describe(
    'Indicates if the service can be migrated to\na lower bandwidth.',
  ),
  'handover_metro_area?': type('string').describe(
    'Id of the `MetroArea`. The network service will be\naccessed from this metro area.\n',
  ),
  'handover_metro_area_network?': type('string').describe(
    'Id of the `MetroAreaNetwork`. The service will be accessed\nthrough the handover metro area network.\n',
  ),
  'id?': type('string').narrow(
    (data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'),
  ),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 160 || ctx.mustBe('at most 160 characters'))
    .describe('Name of the product'),
  'physical_port_speed?': type('number.integer >= 0 | null').describe(
    'If the service is dependent on the speed of\nthe physical port this field denotes the speed.',
  ),
  'provider_vlans?': type("'single' | 'multi'").describe(
    'The `NetworkService` provides `single` or `multi`ple vlans.',
  ),
  'resource_type?': type(
    "'connection' | 'demarc' | 'network_service' | 'network_service_config'",
  ).describe('The resource type refers to an ix-api resource.\n'),
  'service_metro_area?': type('string').describe(
    'Id of the `MetroArea`. The service is delivered\nin this metro area.\n',
  ),
  'service_metro_area_network?': type('string').describe(
    'Id of the `MetroAreaNetwork`.\nThe service is directly provided on the metro area network.\n',
  ),
  'service_provider?': type('string').describe('The name of the provider providing the service.\n'),
  'service_provider_pop?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'),
    ),
  )
    .or('null')
    .describe('The datacenter description of the partner NNI to the\nservice provider.\n'),
  'service_provider_region?': type('string | null').describe(
    'The service provider offers the network service for a\nspecific region.\n',
  ),
  'service_provider_workflow?': type("'exchange_first' | 'provider_first'").describe(
    'When the workflow is `provider_first` the subscriber creates\na circuit with the cloud provider and provides a `cloud_key` for filtering\nthe product-offerings.\n\nIf the workflow is `exchange_first` the IX will create\nthe cloud circuit on the provider side.\n',
  ),
  type: 'string',
  'upgrade_allowed?': type('boolean').describe(
    'Indicates if the service can be migrated to\na higher bandwidth.',
  ),
}).describe('Cloud Network Product Offering')

export type CloudNetworkProductOfferingPartialSchema =
  typeof CloudNetworkProductOfferingPartialSchema.infer

export const CloudNetworkProductOfferingSchema = type(CloudNetworkProductOfferingPartialSchema).and(
  type({
    id: 'unknown',
    name: 'unknown',
    display_name: 'unknown',
    provider_vlans: 'unknown',
    resource_type: 'unknown',
    handover_metro_area_network: 'unknown',
    handover_metro_area: 'unknown',
    service_metro_area_network: 'unknown',
    service_metro_area: 'unknown',
    bandwidth_min: 'unknown',
    bandwidth_max: 'unknown',
    physical_port_speed: 'unknown',
    service_provider: 'unknown',
    downgrade_allowed: 'unknown',
    upgrade_allowed: 'unknown',
    service_provider_region: 'unknown',
    service_provider_pop: 'unknown',
    service_provider_workflow: 'unknown',
    delivery_method: 'unknown',
    diversity: 'unknown',
    type: 'unknown',
  }),
)

export type CloudNetworkProductOfferingSchema = typeof CloudNetworkProductOfferingSchema.infer

export const CloudNetworkServicePartialSchema = type({
  'billing_account?': type('string').describe(
    'An account requires billing_information to be used as a `billing_account`.',
  ),
  'capacity?': type('number.integer >= 1 | null').describe(
    'The capacity of the service in Mbps. When null,\nthe maximum capacity will be used.',
  ),
  'charged_until?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
  ),
  'cloud_key?': 'string',
  'consuming_account?': type('string').describe(
    'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
  ),
  'contract_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe(
      'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
    ),
  'decommission_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
  ),
  'diversity?': type('number.integer >= 1').describe(
    'Same value as the corresponding `ProductOffering`.\n\nThe service can be delivered over multiple handovers from\nthe exchange to the `service_provider`.\n\nThe `diversity` denotes the number of handovers between the\nexchange and the service provider. A value of two signals a\nredundant service.\n\nOnly one network service configuration for each `handover` and\n`cloud_vlan` can be created.',
  ),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'id?': 'string',
  'managing_account?': type('string').describe(
    'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
  ),
  'nsc_required_contact_roles?': type('string[]').describe(
    'The configuration will require at least one of each of the\nspecified roles assigned to contacts.\n\nThe `RoleAssignment` is associated through the\n`role_assignments` list property of the network service configuration.',
  ),
  'product_offering?': 'string',
  'provider_ref?': type('string | null').describe(
    'For a cloud network service with the exchange first\nworkflow, the `provider_ref` will be a reference\nto a resource of the cloud provider. (E.g. the UUID of\na virtual circuit.)\n\nThe `provider_ref` is managed by the exchange and its\nmeaning may vary between different cloud services.\n',
  ),
  'purchase_order?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('Purchase Order ID which will be displayed on the invoice.\n'),
  'state?':
    "'requested' | 'allocated' | 'testing' | 'production' | 'production_change_pending' | 'decommission_requested' | 'decommissioned' | 'archived' | 'error' | 'operator' | 'scheduled'",
  'status?': type(StatusSchema).array(),
  type: 'string',
}).describe('Cloud Network Service')

export type CloudNetworkServicePartialSchema = typeof CloudNetworkServicePartialSchema.infer

export const CloudNetworkServiceSchema = type(CloudNetworkServicePartialSchema).and(
  type({
    state: 'unknown',
    id: 'unknown',
    product_offering: 'unknown',
    managing_account: 'unknown',
    consuming_account: 'unknown',
    billing_account: 'unknown',
    cloud_key: 'unknown',
    diversity: 'unknown',
    provider_ref: 'unknown',
    type: 'unknown',
  }),
)

export type CloudNetworkServiceSchema = typeof CloudNetworkServiceSchema.infer

export const VLanConfigDot1QPartialSchema = type({
  'vlan?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 4094',
  ).describe('A VLAN tag\n'),
  'vlan_ethertype?': type("'0x8100' | '0x88a8' | '0x9100'").describe(
    'The ethertype of the vlan in hexadecimal notation.',
  ),
  vlan_type: 'string',
}).describe('A Dot1Q vlan configuration')

export type VLanConfigDot1QPartialSchema = typeof VLanConfigDot1QPartialSchema.infer

export const VLanConfigDot1QSchema = type(VLanConfigDot1QPartialSchema).and(
  type({ vlan: 'unknown', vlan_type: 'unknown' }),
)

export type VLanConfigDot1QSchema = typeof VLanConfigDot1QSchema.infer

export const VLanConfigQinQPartialSchema = type({
  'inner_vlan?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 4094',
  ).describe('The inner VLAN id.\n'),
  'outer_vlan?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 4094',
  ).describe('The outer VLAN id.\n'),
  'outer_vlan_ethertype?': type("'0x8100' | '0x88a8' | '0x9100'").describe(
    'The ethertype of the outer tag in hexadecimal notation.',
  ),
  vlan_type: 'string',
}).describe('A QinQ vlan configuration')

export type VLanConfigQinQPartialSchema = typeof VLanConfigQinQPartialSchema.infer

export const VLanConfigQinQSchema = type(VLanConfigQinQPartialSchema).and(
  type({ outer_vlan: 'unknown', inner_vlan: 'unknown', vlan_type: 'unknown' }),
)

export type VLanConfigQinQSchema = typeof VLanConfigQinQSchema.infer

export const VLanConfigPortPartialSchema = type({ vlan_type: 'string' }).describe(
  'A Port vlan configuration',
)

export type VLanConfigPortPartialSchema = typeof VLanConfigPortPartialSchema.infer

export const VLanConfigPortSchema = type(VLanConfigPortPartialSchema).and(
  type({ vlan_type: 'unknown' }),
)

export type VLanConfigPortSchema = typeof VLanConfigPortSchema.infer

export const VlanConfigSchema = type(
  type(type(VLanConfigDot1QSchema).and({ vlan_type: "'dot1q'" })).or(
    type(VLanConfigQinQSchema).and({ vlan_type: "'qinq'" }),
  ),
)
  .or(type(VLanConfigPortSchema).and({ vlan_type: "'port'" }))
  .describe('The vlan configuration defines how the service\nis made available on the connection.')

export type VlanConfigSchema = typeof VlanConfigSchema.infer

export const CloudNetworkServiceConfigPartialSchema = type({
  'billing_account?': type('string').describe(
    'An account requires billing_information to be used as a `billing_account`.',
  ),
  'charged_until?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
  ),
  'cloud_vlan?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 4094 | null',
  ).describe(
    'If the `provider_vlans` property of the `ProductOffering` is\n`multi`, a numeric value refers to a specific vlan on the service\nprovider side.\n\nOtherwise, if set to `null`, it refers to all unmatched\nvlan ids on the service provider side. (All vlan ids from the\nservice provider side are presented as tags within any vlans specified\nin `vlan_config`.)\n\nIf the `provider_vlans` property of the `ProductOffering` is `single`,\nthe `cloud_vlan` MUST be `null` or MUST NOT be provided.',
  ),
  'connection?': type('string').describe(
    'The id of the connection to use for this `NetworkServiceConfig`.',
  ),
  'consuming_account?': type('string').describe(
    'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
  ),
  'contract_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe(
      'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
    ),
  'decommission_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
  ),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'handover?': type('number.integer >= 1').describe(
    'The handover enumerates the connection and is\nrequired for checking diversity constraints.\n\nIt must be within `1 <= x <= network_service.diversity`.\n',
  ),
  'id?': type('string').narrow(
    (data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'),
  ),
  'managing_account?': type('string').describe(
    'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
  ),
  'network_feature_configs?': type('string[]').describe(
    'A list of ids of `NetworkFeatureConfig`s.\n',
  ),
  'network_service?': type('string').describe('The id of the configured network service.'),
  'purchase_order?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('Purchase Order ID which will be displayed on the invoice.\n'),
  'role_assignments?': type('string[]').describe(
    'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
  ),
  'state?':
    "'requested' | 'allocated' | 'testing' | 'production' | 'production_change_pending' | 'decommission_requested' | 'decommissioned' | 'archived' | 'error' | 'operator' | 'scheduled'",
  'status?': type(StatusSchema).array(),
  type: 'string',
  'vlan_config?': VlanConfigSchema,
}).describe('Cloud Network Service Config')

export type CloudNetworkServiceConfigPartialSchema =
  typeof CloudNetworkServiceConfigPartialSchema.infer

export const CloudNetworkServiceConfigSchema = type(CloudNetworkServiceConfigPartialSchema).and(
  type({
    state: 'unknown',
    id: 'unknown',
    network_service: 'unknown',
    managing_account: 'unknown',
    consuming_account: 'unknown',
    billing_account: 'unknown',
    role_assignments: 'unknown',
    connection: 'unknown',
    vlan_config: 'unknown',
    handover: 'unknown',
    cloud_vlan: 'unknown',
    type: 'unknown',
  }),
)

export type CloudNetworkServiceConfigSchema = typeof CloudNetworkServiceConfigSchema.infer

export const CloudNetworkServiceConfigRequestPartialSchema = type({
  'billing_account?': type('string').describe(
    'An account requires billing_information to be used as a `billing_account`.',
  ),
  'cloud_vlan?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 4094 | null',
  ).describe(
    'If the `provider_vlans` property of the `ProductOffering` is\n`multi`, a numeric value refers to a specific vlan on the service\nprovider side.\n\nOtherwise, if set to `null`, it refers to all unmatched\nvlan ids on the service provider side. (All vlan ids from the\nservice provider side are presented as tags within any vlans specified\nin `vlan_config`.)\n\nIf the `provider_vlans` property of the `ProductOffering` is `single`,\nthe `cloud_vlan` MUST be `null` or MUST NOT be provided.',
  ),
  'connection?': type('string').describe(
    'The id of the connection to use for this `NetworkServiceConfig`.',
  ),
  'consuming_account?': type('string').describe(
    'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
  ),
  'contract_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe(
      'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
    ),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'handover?': type('number.integer >= 1').describe(
    'The handover enumerates the connection and is\nrequired for checking diversity constraints.\n\nIt must be within `1 <= x <= network_service.diversity`.\n',
  ),
  'managing_account?': type('string').describe(
    'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
  ),
  'network_feature_configs?': type('string[]').describe(
    'A list of ids of `NetworkFeatureConfig`s.\n',
  ),
  'network_service?': type('string').describe('The id of the `NetworkService` to configure.'),
  'purchase_order?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('Purchase Order ID which will be displayed on the invoice.\n'),
  'role_assignments?': type('string[]').describe(
    'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
  ),
  type: 'string',
  'vlan_config?': VlanConfigSchema,
}).describe('Cloud Network Service Config Request')

export type CloudNetworkServiceConfigRequestPartialSchema =
  typeof CloudNetworkServiceConfigRequestPartialSchema.infer

export const CloudNetworkServiceConfigRequestSchema = type(
  CloudNetworkServiceConfigRequestPartialSchema,
).and(
  type({
    managing_account: 'unknown',
    consuming_account: 'unknown',
    network_service: 'unknown',
    billing_account: 'unknown',
    role_assignments: 'unknown',
    connection: 'unknown',
    vlan_config: 'unknown',
    handover: 'unknown',
    cloud_vlan: 'unknown',
    type: 'unknown',
  }),
)

export type CloudNetworkServiceConfigRequestSchema =
  typeof CloudNetworkServiceConfigRequestSchema.infer

export const CloudNetworkServiceConfigUpdatePartialSchema = type({
  'billing_account?': type('string').describe(
    'An account requires billing_information to be used as a `billing_account`.',
  ),
  'cloud_vlan?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 4094 | null',
  ).describe(
    'If the `provider_vlans` property of the `ProductOffering` is\n`multi`, a numeric value refers to a specific vlan on the service\nprovider side.\n\nOtherwise, if set to `null`, it refers to all unmatched\nvlan ids on the service provider side. (All vlan ids from the\nservice provider side are presented as tags within any vlans specified\nin `vlan_config`.)\n\nIf the `provider_vlans` property of the `ProductOffering` is `single`,\nthe `cloud_vlan` MUST be `null` or MUST NOT be provided.',
  ),
  'connection?': type('string').describe(
    'The id of the connection to use for this `NetworkServiceConfig`.',
  ),
  'consuming_account?': type('string').describe(
    'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
  ),
  'contract_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe(
      'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
    ),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'handover?': type('number.integer >= 1').describe(
    'The handover enumerates the connection and is\nrequired for checking diversity constraints.\n\nIt must be within `1 <= x <= network_service.diversity`.\n',
  ),
  'managing_account?': type('string').describe(
    'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
  ),
  'network_feature_configs?': type('string[]').describe(
    'A list of ids of `NetworkFeatureConfig`s.\n',
  ),
  'purchase_order?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('Purchase Order ID which will be displayed on the invoice.\n'),
  'role_assignments?': type('string[]').describe(
    'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
  ),
  type: 'string',
  'vlan_config?': VlanConfigSchema,
}).describe('Cloud Network Service Config Update')

export type CloudNetworkServiceConfigUpdatePartialSchema =
  typeof CloudNetworkServiceConfigUpdatePartialSchema.infer

export const CloudNetworkServiceConfigUpdateSchema = type(
  CloudNetworkServiceConfigUpdatePartialSchema,
).and(
  type({
    managing_account: 'unknown',
    consuming_account: 'unknown',
    vlan_config: 'unknown',
    billing_account: 'unknown',
    role_assignments: 'unknown',
    connection: 'unknown',
    handover: 'unknown',
    cloud_vlan: 'unknown',
    type: 'unknown',
  }),
)

export type CloudNetworkServiceConfigUpdateSchema =
  typeof CloudNetworkServiceConfigUpdateSchema.infer

export const CloudNetworkServiceRequestPartialSchema = type({
  'billing_account?': type('string').describe(
    'An account requires billing_information to be used as a `billing_account`.',
  ),
  'capacity?': type('number.integer >= 1 | null').describe(
    'The capacity of the service in Mbps. When null,\nthe maximum capacity will be used.',
  ),
  'cloud_key?': 'string',
  'consuming_account?': type('string').describe(
    'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
  ),
  'contract_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe(
      'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
    ),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'managing_account?': type('string').describe(
    'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
  ),
  'product_offering?': 'string',
  'purchase_order?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('Purchase Order ID which will be displayed on the invoice.\n'),
  type: 'string',
}).describe('Cloud Network Service Request')

export type CloudNetworkServiceRequestPartialSchema =
  typeof CloudNetworkServiceRequestPartialSchema.infer

export const CloudNetworkServiceRequestSchema = type(CloudNetworkServiceRequestPartialSchema).and(
  type({
    product_offering: 'unknown',
    managing_account: 'unknown',
    consuming_account: 'unknown',
    billing_account: 'unknown',
    cloud_key: 'unknown',
    type: 'unknown',
  }),
)

export type CloudNetworkServiceRequestSchema = typeof CloudNetworkServiceRequestSchema.infer

export const ConnectionPartialSchema = type({
  'billing_account?': type('string').describe(
    'An account requires billing_information to be used as a `billing_account`.',
  ),
  'consuming_account?': type('string').describe(
    'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
  ),
  'contract_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe(
      'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
    ),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'id?': type('string').narrow(
    (data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'),
  ),
  'lacp_timeout?': type("'slow' | 'fast' | null").describe(
    'This sets the LACP Timeout mode. Both ends of the connections need\nto be configured the same.\n',
  ),
  'managing_account?': type('string').describe(
    'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
  ),
  'mode?': type("'lag_lacp' | 'lag_static' | 'flex_ethernet' | 'standalone'").describe(
    'Sets the mode of the connection. The mode can be:\n\n- `lag_lacp`: connection is build as a LAG with LACP enabled\n- `lag_static`: connection is build as LAG with static configuration\n- `flex_ethernet`: connect is build as a FlexEthernet channel\n- `standalone`: only one port is allowed in this connection without\nany bundling.\n',
  ),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'),
  ),
  'outer_vlan_ethertypes?': type("'0x8100' | '0x88a8' | '0x9100'")
    .array()
    .describe('The ethertype of the outer tag in hexadecimal notation.\n'),
  'ports?': type('string[]').describe(
    'References to the port belonging to this connection. Typically\nall ports within one connection are distributed over the same\ndevice.\n',
  ),
  'purchase_order?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('Purchase Order ID which will be displayed on the invoice.\n'),
  'role_assignments?': type('string[]').describe(
    'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
  ),
  'speed?': type('number.integer >= 0 | null').describe(
    'Shows the total bandwidth of the connection in Mbit/s.\n',
  ),
  'state?':
    "'requested' | 'allocated' | 'testing' | 'production' | 'production_change_pending' | 'decommission_requested' | 'decommissioned' | 'archived' | 'error' | 'operator' | 'scheduled'",
  'status?': type(StatusSchema).array(),
  'vlan_types?': type("'port' | 'dot1q' | 'qinq'")
    .array()
    .describe('A list of vlan config types you can configure using\nthis connection.'),
}).describe('Connection')

export type ConnectionPartialSchema = typeof ConnectionPartialSchema.infer

export const ConnectionSchema = type(ConnectionPartialSchema).and(
  type({
    state: 'unknown',
    managing_account: 'unknown',
    consuming_account: 'unknown',
    billing_account: 'unknown',
    role_assignments: 'unknown',
    mode: 'unknown',
    id: 'unknown',
    name: 'unknown',
    vlan_types: 'unknown',
    outer_vlan_ethertypes: 'unknown',
  }),
)

export type ConnectionSchema = typeof ConnectionSchema.infer

export const ConnectionRequestPartialSchema = type({
  'billing_account?': type('string').describe(
    'An account requires billing_information to be used as a `billing_account`.',
  ),
  'consuming_account?': type('string').describe(
    'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
  ),
  'contract_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe(
      'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
    ),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'lacp_timeout?': type("'slow' | 'fast' | null").describe(
    'This sets the LACP Timeout mode. Both ends of the connections need\nto be configured the same.\n',
  ),
  'managing_account?': type('string').describe(
    'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
  ),
  'mode?': type("'lag_lacp' | 'lag_static' | 'flex_ethernet' | 'standalone'").describe(
    'Sets the mode of the connection. The mode can be:\n\n- `lag_lacp`: connection is build as a LAG with LACP enabled\n- `lag_static`: connection is build as LAG with static configuration\n- `flex_ethernet`: connect is build as a FlexEthernet channel\n- `standalone`: only one port is allowed in this connection without\nany bundling.\n',
  ),
  'purchase_order?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('Purchase Order ID which will be displayed on the invoice.\n'),
  'role_assignments?': type('string[]').describe(
    'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
  ),
  'speed?': type('number.integer >= 0 | null').describe(
    'Shows the total bandwidth of the connection in Mbit/s.\n',
  ),
}).describe('Connection Request')

export type ConnectionRequestPartialSchema = typeof ConnectionRequestPartialSchema.infer

export const ConnectionRequestSchema = type(ConnectionRequestPartialSchema).and(
  type({
    managing_account: 'unknown',
    consuming_account: 'unknown',
    billing_account: 'unknown',
    role_assignments: 'unknown',
    mode: 'unknown',
  }),
)

export type ConnectionRequestSchema = typeof ConnectionRequestSchema.infer

export const ConnectionUpdatePartialSchema = type({
  'billing_account?': type('string').describe(
    'An account requires billing_information to be used as a `billing_account`.',
  ),
  'consuming_account?': type('string').describe(
    'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
  ),
  'contract_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe(
      'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
    ),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'lacp_timeout?': type("'slow' | 'fast' | null").describe(
    'This sets the LACP Timeout mode. Both ends of the connections need\nto be configured the same.\n',
  ),
  'managing_account?': type('string').describe(
    'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
  ),
  'mode?': type("'lag_lacp' | 'lag_static' | 'flex_ethernet' | 'standalone'").describe(
    'Sets the mode of the connection. The mode can be:\n\n- `lag_lacp`: connection is build as a LAG with LACP enabled\n- `lag_static`: connection is build as LAG with static configuration\n- `flex_ethernet`: connect is build as a FlexEthernet channel\n- `standalone`: only one port is allowed in this connection without\nany bundling.\n',
  ),
  'purchase_order?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('Purchase Order ID which will be displayed on the invoice.\n'),
  'role_assignments?': type('string[]').describe(
    'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
  ),
  'speed?': type('number.integer >= 0 | null').describe(
    'Shows the total bandwidth of the connection in Mbit/s.\n',
  ),
}).describe('Connection Update')

export type ConnectionUpdatePartialSchema = typeof ConnectionUpdatePartialSchema.infer

export const ConnectionUpdateSchema = type(ConnectionUpdatePartialSchema).and(
  type({
    managing_account: 'unknown',
    consuming_account: 'unknown',
    billing_account: 'unknown',
    role_assignments: 'unknown',
    mode: 'unknown',
  }),
)

export type ConnectionUpdateSchema = typeof ConnectionUpdateSchema.infer

export const ConsumablePartialSchema = type({
  'consuming_account?': type('string').describe(
    'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
  ),
}).describe('Consumable')

export type ConsumablePartialSchema = typeof ConsumablePartialSchema.infer

export const ConsumableSchema = type(ConsumablePartialSchema).and(
  type({ consuming_account: 'unknown' }),
)

export type ConsumableSchema = typeof ConsumableSchema.infer

export const ContactPartialSchema = type({
  'consuming_account?': type('string').describe(
    'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
  ),
  'email?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'),
    ),
  )
    .or('null')
    .describe('The email of the legal company entity.\n'),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'id?': 'string',
  'managing_account?': type('string').describe(
    'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
  ),
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('A name of a person or an organisation'),
  'telephone?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
    ),
  )
    .or('null')
    .describe('The telephone number in E.164 Phone Number Formatting'),
}).describe('Contact')

export type ContactPartialSchema = typeof ContactPartialSchema.infer

export const ContactSchema = type(ContactPartialSchema).and(
  type({ managing_account: 'unknown', consuming_account: 'unknown', id: 'unknown' }),
)

export type ContactSchema = typeof ContactSchema.infer

export const ContactRequestPartialSchema = type({
  'consuming_account?': type('string').describe(
    'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
  ),
  'email?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'),
    ),
  )
    .or('null')
    .describe('The email of the legal company entity.\n'),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'managing_account?': type('string').describe(
    'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
  ),
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('A name of a person or an organisation'),
  'telephone?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
    ),
  )
    .or('null')
    .describe('The telephone number in E.164 Phone Number Formatting'),
}).describe('A contact creation request')

export type ContactRequestPartialSchema = typeof ContactRequestPartialSchema.infer

export const ContactRequestSchema = type(ContactRequestPartialSchema).and(
  type({ managing_account: 'unknown', consuming_account: 'unknown' }),
)

export type ContactRequestSchema = typeof ContactRequestSchema.infer

export const ContactUpdatePartialSchema = type({
  'consuming_account?': type('string').describe(
    'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
  ),
  'email?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'),
    ),
  )
    .or('null')
    .describe('The email of the legal company entity.\n'),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'managing_account?': type('string').describe(
    'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
  ),
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('A name of a person or an organisation'),
  'telephone?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
    ),
  )
    .or('null')
    .describe('The telephone number in E.164 Phone Number Formatting'),
}).describe('A contact update')

export type ContactUpdatePartialSchema = typeof ContactUpdatePartialSchema.infer

export const ContactUpdateSchema = type(ContactUpdatePartialSchema).and(
  type({ managing_account: 'unknown', consuming_account: 'unknown' }),
)

export type ContactUpdateSchema = typeof ContactUpdateSchema.infer

export const ContactablePartialSchema = type({
  'role_assignments?': type('string[]').describe(
    'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
  ),
}).describe('Contactable')

export type ContactablePartialSchema = typeof ContactablePartialSchema.infer

export const ContactableSchema = type(ContactablePartialSchema).and(
  type({ role_assignments: 'unknown' }),
)

export type ContactableSchema = typeof ContactableSchema.infer

export const DenyMemberJoiningRulePartialSchema = type({
  'consuming_account?': type('string').describe(
    'The `id` of the account to which access to the\nnetwork service should be granted or denied.\n',
  ),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'id?': 'string',
  'managing_account?': type('string').describe(
    'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
  ),
  'network_service?': 'string',
  type: 'string',
}).describe('A rule for members joining a private vlan')

export type DenyMemberJoiningRulePartialSchema = typeof DenyMemberJoiningRulePartialSchema.infer

export const DenyMemberJoiningRuleSchema = type(DenyMemberJoiningRulePartialSchema).and(
  type({
    managing_account: 'unknown',
    consuming_account: 'unknown',
    id: 'unknown',
    network_service: 'unknown',
    type: 'unknown',
  }),
)

export type DenyMemberJoiningRuleSchema = typeof DenyMemberJoiningRuleSchema.infer

export const DenyMemberJoiningRuleRequestPartialSchema = type({
  'consuming_account?': type('string').describe(
    'The `id` of the account to which access to the\nnetwork service should be granted or denied.\n',
  ),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'managing_account?': type('string').describe(
    'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
  ),
  'network_service?': 'string',
  type: 'string',
}).describe('A new vlan member joining rule')

export type DenyMemberJoiningRuleRequestPartialSchema =
  typeof DenyMemberJoiningRuleRequestPartialSchema.infer

export const DenyMemberJoiningRuleRequestSchema = type(
  DenyMemberJoiningRuleRequestPartialSchema,
).and(
  type({
    managing_account: 'unknown',
    consuming_account: 'unknown',
    network_service: 'unknown',
    type: 'unknown',
  }),
)

export type DenyMemberJoiningRuleRequestSchema = typeof DenyMemberJoiningRuleRequestSchema.infer

export const DenyMemberJoiningRuleUpdatePartialSchema = type({
  'consuming_account?': type('string').describe(
    'The `id` of the account to which access to the\nnetwork service should be granted or denied.\n',
  ),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'managing_account?': type('string').describe(
    'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
  ),
  type: 'string',
}).describe('A vlan member joining rule update')

export type DenyMemberJoiningRuleUpdatePartialSchema =
  typeof DenyMemberJoiningRuleUpdatePartialSchema.infer

export const DenyMemberJoiningRuleUpdateSchema = type(DenyMemberJoiningRuleUpdatePartialSchema).and(
  type({ managing_account: 'unknown', consuming_account: 'unknown', type: 'unknown' }),
)

export type DenyMemberJoiningRuleUpdateSchema = typeof DenyMemberJoiningRuleUpdateSchema.infer

export const DeviceCapabilityPartialSchema = type({
  'availability?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
  ).describe('Count of available ports on device\n'),
  'max_lag?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 32767',
  ).describe('Maximum count of ports which can be bundled to a max_lag'),
  'media_type?': type('string')
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe('The media type of the port (e.g. 1000BASE-LX, 10GBASE-LR, ...)\n'),
  'speed?': type('number.integer').describe('Speed of port in Mbit/s\n'),
}).describe('Device Capability')

export type DeviceCapabilityPartialSchema = typeof DeviceCapabilityPartialSchema.infer

export const DeviceCapabilitySchema = type(DeviceCapabilityPartialSchema).and(type({}))

export type DeviceCapabilitySchema = typeof DeviceCapabilitySchema.infer

export const DevicePartialSchema = type({
  'capabilities?': type(DeviceCapabilitySchema).array(),
  'facility?': type('string').describe(
    'Identifier of the facility where the device\nis physically based.',
  ),
  'id?': type('string').narrow(
    (data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'),
  ),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 180 || ctx.mustBe('at most 180 characters'))
    .describe('Name of the device\n'),
  'pop?': type('string').describe('The `PointOfPresence` the device is in.'),
}).describe('Device')

export type DevicePartialSchema = typeof DevicePartialSchema.infer

export const DeviceSchema = type(DevicePartialSchema).and(
  type({ name: 'unknown', pop: 'unknown', id: 'unknown' }),
)

export type DeviceSchema = typeof DeviceSchema.infer

export const DeviceConnectionPartialSchema = type({
  'capacity_max?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
  'connected_device?': 'string',
  'device?': 'string',
  'id?': type('string').narrow(
    (data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'),
  ),
}).describe('Device Connection')

export type DeviceConnectionPartialSchema = typeof DeviceConnectionPartialSchema.infer

export const DeviceConnectionSchema = type(DeviceConnectionPartialSchema).and(
  type({ capacity_max: 'unknown', device: 'unknown', connected_device: 'unknown', id: 'unknown' }),
)

export type DeviceConnectionSchema = typeof DeviceConnectionSchema.infer

export const EventPartialSchema = type({
  'account?': 'string',
  'payload?': type({}),
  'serial?': 'number.integer',
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'type?': 'string',
}).describe('Event')

export type EventPartialSchema = typeof EventPartialSchema.infer

export const EventSchema = type(EventPartialSchema).and(
  type({ serial: 'unknown', type: 'unknown', payload: 'unknown', timestamp: 'unknown' }),
)

export type EventSchema = typeof EventSchema.infer

export const ExchangeLanNetworkProductOfferingPartialSchema = type({
  'bandwidth_max?': type('number.integer >= 0 | null').describe(
    'When not `null`, this value enforces a mandatory\nrate limit for all network service configs.',
  ),
  'bandwidth_min?': type('number.integer >= 0 | null').describe(
    'When configuring access to the network service, at least\nthis `capacity` must be provided.',
  ),
  'display_name?': type('string').narrow(
    (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
  ),
  'downgrade_allowed?': type('boolean').describe(
    'Indicates if the service can be migrated to\na lower bandwidth.',
  ),
  'exchange_lan_network_service?': type('string').describe(
    'The id of the exchange lan network service.',
  ),
  'handover_metro_area?': type('string').describe(
    'Id of the `MetroArea`. The network service will be\naccessed from this metro area.\n',
  ),
  'handover_metro_area_network?': type('string').describe(
    'Id of the `MetroAreaNetwork`. The service will be accessed\nthrough the handover metro area network.\n',
  ),
  'id?': type('string').narrow(
    (data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'),
  ),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 160 || ctx.mustBe('at most 160 characters'))
    .describe('Name of the product'),
  'physical_port_speed?': type('number.integer >= 0 | null').describe(
    'If the service is dependent on the speed of\nthe physical port this field denotes the speed.',
  ),
  'provider_vlans?': type("'single' | 'multi'").describe(
    'The `NetworkService` provides `single` or `multi`ple vlans.',
  ),
  'resource_type?': type(
    "'connection' | 'demarc' | 'network_service' | 'network_service_config'",
  ).describe('The resource type refers to an ix-api resource.\n'),
  'service_metro_area?': type('string').describe(
    'Id of the `MetroArea`. The service is delivered\nin this metro area.\n',
  ),
  'service_metro_area_network?': type('string').describe(
    'Id of the `MetroAreaNetwork`.\nThe service is directly provided on the metro area network.\n',
  ),
  'service_provider?': type('string').describe('The name of the provider providing the service.\n'),
  type: 'string',
  'upgrade_allowed?': type('boolean').describe(
    'Indicates if the service can be migrated to\na higher bandwidth.',
  ),
}).describe('Exchange Lan Network Product Offering')

export type ExchangeLanNetworkProductOfferingPartialSchema =
  typeof ExchangeLanNetworkProductOfferingPartialSchema.infer

export const ExchangeLanNetworkProductOfferingSchema = type(
  ExchangeLanNetworkProductOfferingPartialSchema,
).and(
  type({
    id: 'unknown',
    name: 'unknown',
    display_name: 'unknown',
    provider_vlans: 'unknown',
    resource_type: 'unknown',
    handover_metro_area_network: 'unknown',
    handover_metro_area: 'unknown',
    service_metro_area_network: 'unknown',
    service_metro_area: 'unknown',
    bandwidth_min: 'unknown',
    bandwidth_max: 'unknown',
    physical_port_speed: 'unknown',
    service_provider: 'unknown',
    downgrade_allowed: 'unknown',
    upgrade_allowed: 'unknown',
    exchange_lan_network_service: 'unknown',
    type: 'unknown',
  }),
)

export type ExchangeLanNetworkProductOfferingSchema =
  typeof ExchangeLanNetworkProductOfferingSchema.infer

export const ExchangeLanNetworkServicePartialSchema = type({
  'consuming_account?': type('string').describe(
    'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
  ),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'id?': 'string',
  'ixfdb_ixid?': type('number.integer | null').describe('id of ixfdb'),
  'managing_account?': type('string').describe(
    'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
  ),
  'metro_area_network?': type('string').describe(
    'Id of the `MetroAreaNetwork` where\nthe exchange lan network service is directly provided.\n\nSame as `service_metro_area_network` on the related\n`ProductOffering`.\n',
  ),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe('Exchange-dependent service name, will be shown on the invoice.'),
  'network_features?': 'string[]',
  'nsc_required_contact_roles?': type('string[]').describe(
    'The configuration will require at least one of each of the\nspecified roles assigned to contacts.\n\nThe `RoleAssignment` is associated through the\n`role_assignments` list property of the network service configuration.',
  ),
  'peeringdb_ixid?': type('number.integer | null').describe('PeeringDB ixid'),
  'product_offering?': type('string').describe('*deprecation notice*'),
  'state?':
    "'requested' | 'allocated' | 'testing' | 'production' | 'production_change_pending' | 'decommission_requested' | 'decommissioned' | 'archived' | 'error' | 'operator' | 'scheduled'",
  'status?': type(StatusSchema).array(),
  'subnet_v4?': type('string').describe(
    'IPv4 subnet in [dot-decimal notation](https://en.wikipedia.org/wiki/Dot-decimal_notation)\nCIDR notation.\n',
  ),
  'subnet_v6?': type('string').describe(
    'IPv6 subnet in hexadecimal colon separated CIDR notation.\n',
  ),
  type: 'string',
}).describe('Exchange Lan Network Service')

export type ExchangeLanNetworkServicePartialSchema =
  typeof ExchangeLanNetworkServicePartialSchema.infer

export const ExchangeLanNetworkServiceSchema = type(ExchangeLanNetworkServicePartialSchema).and(
  type({
    state: 'unknown',
    id: 'unknown',
    managing_account: 'unknown',
    consuming_account: 'unknown',
    name: 'unknown',
    metro_area_network: 'unknown',
    network_features: 'unknown',
    subnet_v4: 'unknown',
    subnet_v6: 'unknown',
    type: 'unknown',
  }),
)

export type ExchangeLanNetworkServiceSchema = typeof ExchangeLanNetworkServiceSchema.infer

export const ExchangeLanNetworkServiceConfigPartialSchema = type({
  'asns?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
      .narrow((data, ctx) => data <= 4294967295n || ctx.mustBe('at most 4294967295')),
  ).array(),
  'billing_account?': type('string').describe(
    'An account requires billing_information to be used as a `billing_account`.',
  ),
  'capacity?': type('number.integer >= 1 | null').describe(
    'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
  ),
  'charged_until?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
  ),
  'connection?': type('string').describe(
    'The id of the connection to use for this `NetworkServiceConfig`.',
  ),
  'consuming_account?': type('string').describe(
    'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
  ),
  'contract_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe(
      'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
    ),
  'decommission_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
  ),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'id?': type('string').narrow(
    (data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'),
  ),
  'ips?': type('string[]').describe(
    'A list of ip-address IDs.\n\nAllocation of IP Addresses might be deferred depending on\nthe IXP implementation. No assumption should be made.',
  ),
  'listed?': type('boolean').describe('The customer wants to be featured on the member list'),
  'macs?': type('string[]').describe('A list of mac-address IDs.'),
  'managing_account?': type('string').describe(
    'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
  ),
  'network_feature_configs?': type('string[]').describe(
    'A list of ids of `NetworkFeatureConfig`s.\n',
  ),
  'network_service?': type('string').describe('The id of the configured network service.'),
  'product_offering?': type('string').describe(
    'The product offering must match the type `exchange_lan`\nand must refer to the related network service through\nthe `exchange_lan_network_service` property.',
  ),
  'purchase_order?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('Purchase Order ID which will be displayed on the invoice.\n'),
  'role_assignments?': type('string[]').describe(
    'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
  ),
  'state?':
    "'requested' | 'allocated' | 'testing' | 'production' | 'production_change_pending' | 'decommission_requested' | 'decommissioned' | 'archived' | 'error' | 'operator' | 'scheduled'",
  'status?': type(StatusSchema).array(),
  type: 'string',
  'vlan_config?': VlanConfigSchema,
}).describe('Exchange Lan Network Service Config')

export type ExchangeLanNetworkServiceConfigPartialSchema =
  typeof ExchangeLanNetworkServiceConfigPartialSchema.infer

export const ExchangeLanNetworkServiceConfigSchema = type(
  ExchangeLanNetworkServiceConfigPartialSchema,
).and(
  type({
    state: 'unknown',
    id: 'unknown',
    network_service: 'unknown',
    managing_account: 'unknown',
    consuming_account: 'unknown',
    billing_account: 'unknown',
    role_assignments: 'unknown',
    connection: 'unknown',
    vlan_config: 'unknown',
    asns: 'unknown',
    listed: 'unknown',
    product_offering: 'unknown',
    type: 'unknown',
  }),
)

export type ExchangeLanNetworkServiceConfigSchema =
  typeof ExchangeLanNetworkServiceConfigSchema.infer

export const ExchangeLanNetworkServiceConfigRequestPartialSchema = type({
  'asns?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
      .narrow((data, ctx) => data <= 4294967295n || ctx.mustBe('at most 4294967295')),
  ).array(),
  'billing_account?': type('string').describe(
    'An account requires billing_information to be used as a `billing_account`.',
  ),
  'capacity?': type('number.integer >= 1 | null').describe(
    'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
  ),
  'connection?': type('string').describe(
    'The id of the connection to use for this `NetworkServiceConfig`.',
  ),
  'consuming_account?': type('string').describe(
    'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
  ),
  'contract_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe(
      'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
    ),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'ips?': type('string[]').describe(
    'A list of ip-address IDs.\n\nAllocation of IP Addresses might be deferred depending on\nthe IXP implementation. No assumption should be made.',
  ),
  'listed?': type('boolean').describe('The customer wants to be featured on the member list'),
  'macs?': type('string[]').describe('A list of mac-address IDs.'),
  'managing_account?': type('string').describe(
    'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
  ),
  'network_feature_configs?': type('string[]').describe(
    'A list of ids of `NetworkFeatureConfig`s.\n',
  ),
  'network_service?': type('string').describe('The id of the `NetworkService` to configure.'),
  'product_offering?': type('string').describe(
    'The product offering must match the type `exchange_lan`\nand must refer to the related network service through\nthe `exchange_lan_network_service` property.',
  ),
  'purchase_order?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('Purchase Order ID which will be displayed on the invoice.\n'),
  'role_assignments?': type('string[]').describe(
    'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
  ),
  type: 'string',
  'vlan_config?': VlanConfigSchema,
}).describe('Exchange Lan Network Service Config Request')

export type ExchangeLanNetworkServiceConfigRequestPartialSchema =
  typeof ExchangeLanNetworkServiceConfigRequestPartialSchema.infer

export const ExchangeLanNetworkServiceConfigRequestSchema = type(
  ExchangeLanNetworkServiceConfigRequestPartialSchema,
).and(
  type({
    managing_account: 'unknown',
    consuming_account: 'unknown',
    network_service: 'unknown',
    billing_account: 'unknown',
    role_assignments: 'unknown',
    connection: 'unknown',
    vlan_config: 'unknown',
    asns: 'unknown',
    listed: 'unknown',
    product_offering: 'unknown',
    type: 'unknown',
  }),
)

export type ExchangeLanNetworkServiceConfigRequestSchema =
  typeof ExchangeLanNetworkServiceConfigRequestSchema.infer

export const ExchangeLanNetworkServiceConfigUpdatePartialSchema = type({
  'asns?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
      .narrow((data, ctx) => data <= 4294967295n || ctx.mustBe('at most 4294967295')),
  ).array(),
  'billing_account?': type('string').describe(
    'An account requires billing_information to be used as a `billing_account`.',
  ),
  'capacity?': type('number.integer >= 1 | null').describe(
    'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
  ),
  'connection?': type('string').describe(
    'The id of the connection to use for this `NetworkServiceConfig`.',
  ),
  'consuming_account?': type('string').describe(
    'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
  ),
  'contract_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe(
      'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
    ),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'ips?': type('string[]').describe(
    'A list of ip-address IDs.\n\nAllocation of IP Addresses might be deferred depending on\nthe IXP implementation. No assumption should be made.',
  ),
  'listed?': type('boolean').describe('The customer wants to be featured on the member list'),
  'macs?': type('string[]').describe('A list of mac-address IDs.'),
  'managing_account?': type('string').describe(
    'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
  ),
  'network_feature_configs?': type('string[]').describe(
    'A list of ids of `NetworkFeatureConfig`s.\n',
  ),
  'purchase_order?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('Purchase Order ID which will be displayed on the invoice.\n'),
  'role_assignments?': type('string[]').describe(
    'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
  ),
  type: 'string',
  'vlan_config?': VlanConfigSchema,
}).describe('Exchange Lan Network Service Config Update')

export type ExchangeLanNetworkServiceConfigUpdatePartialSchema =
  typeof ExchangeLanNetworkServiceConfigUpdatePartialSchema.infer

export const ExchangeLanNetworkServiceConfigUpdateSchema = type(
  ExchangeLanNetworkServiceConfigUpdatePartialSchema,
).and(
  type({
    managing_account: 'unknown',
    consuming_account: 'unknown',
    vlan_config: 'unknown',
    billing_account: 'unknown',
    role_assignments: 'unknown',
    connection: 'unknown',
    asns: 'unknown',
    listed: 'unknown',
    type: 'unknown',
  }),
)

export type ExchangeLanNetworkServiceConfigUpdateSchema =
  typeof ExchangeLanNetworkServiceConfigUpdateSchema.infer

export const ExternalReferencePartialSchema = type({
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
}).describe('External Reference')

export type ExternalReferencePartialSchema = typeof ExternalReferencePartialSchema.infer

export const ExternalReferenceSchema = type(ExternalReferencePartialSchema).and(type({}))

export type ExternalReferenceSchema = typeof ExternalReferenceSchema.infer

export const FacilityPartialSchema = type({
  'address_country?': type('string')
    .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'))
    .describe('ISO 3166-1 alpha-2 country code, for example DE\n'),
  'address_locality?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('The locality/city. For example, Mountain View.'),
  'address_region?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('The region. For example, CA'),
  'id?': type('string').narrow(
    (data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'),
  ),
  'metro_area?': type('string').describe('Id of the `MetroArea` the DC is located in.\n'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('Name of the Datacenter as called by the operator\n'),
  'organisation_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('Name of Datacenter operator\n'),
  'peeringdb_facility_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647 | null',
  ).describe(
    '[PeeringDB](https://www.peeringdb.com) facitlity ID,\ncan be extracted from the url https://www.peeringdb.com/fac/$id\n',
  ),
  'pops?': type('string[]').describe('List of pops in the `Facility`.'),
  'postal_code?': type('string')
    .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters'))
    .describe('A postal code. For example, 9404'),
  'street_address?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('The street address. For example, 1600 Amphitheatre Pkwy.'),
}).describe('Facility')

export type FacilityPartialSchema = typeof FacilityPartialSchema.infer

export const FacilitySchema = type(FacilityPartialSchema).and(
  type({
    name: 'unknown',
    metro_area: 'unknown',
    address_country: 'unknown',
    address_locality: 'unknown',
    address_region: 'unknown',
    postal_code: 'unknown',
    street_address: 'unknown',
    organisation_name: 'unknown',
    pops: 'unknown',
    id: 'unknown',
  }),
)

export type FacilitySchema = typeof FacilitySchema.infer

export const HealthResponsePartialSchema = type({
  'checks?': type({ '[string]': type({ '[string]': 'string' }) }).describe(
    'The "checks" object MAY have a number of unique keys,\none for each logical downstream dependency or sub-component.\n\nSince each sub-component may be backed by several nodes\nwith varying health statuses, these keys point to arrays\nof objects. In case of a single-node sub-component\n(or if presence of nodes is not relevant), a single-element\narray SHOULD be used as the value, for consistency.\n\nPlease see\nhttps://tools.ietf.org/id/draft-inadarei-api-health-check-04.html#the-checks-object\nfor details.',
  ),
  'description?': type('string').describe('A human-friendly description of the service.'),
  'links?': type({ '[string]': 'string' }).describe(
    'Is an object containing link relations and URIs [RFC3986]\nfor external links that MAY contain more information about\nthe health of the endpoint.',
  ),
  'notes?': type('string[]').describe('Array of notes relevant to current state of health.'),
  'output?': type('string').describe('Raw error output, in case of "fail" or "warn" states.'),
  'releaseId?': type('string').describe('Release version of the api implementation.\n'),
  'serviceId?': type('string').describe(
    'A unique identifier of the service, in the application scope.',
  ),
  'status?': type("'pass' | 'fail' | 'warn'").describe(
    'status indicates whether the service status is\nacceptable or not.',
  ),
  'version?': type('string').describe('Public version of the service.\n'),
}).describe('Health Status Response')

export type HealthResponsePartialSchema = typeof HealthResponsePartialSchema.infer

export const HealthResponseSchema = type(HealthResponsePartialSchema).and(
  type({ status: 'unknown' }),
)

export type HealthResponseSchema = typeof HealthResponseSchema.infer

export const IXPSpecificFeatureFlagPartialSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('The description of the feature flag.\n'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe('The name of the feature flag.\n'),
}).describe('IXP-Specific Feature Flag')

export type IXPSpecificFeatureFlagPartialSchema = typeof IXPSpecificFeatureFlagPartialSchema.infer

export const IXPSpecificFeatureFlagSchema = type(IXPSpecificFeatureFlagPartialSchema).and(
  type({ name: 'unknown', description: 'unknown' }),
)

export type IXPSpecificFeatureFlagSchema = typeof IXPSpecificFeatureFlagSchema.infer

export const ImplementationResponsePartialSchema = type({
  'schema_version?': type('string').describe('Version of the implemented IX-API schema.\n'),
  'service_version?': type('string').describe('Version of the API service.\n'),
  'supported_network_feature_config_types?': type('string[]').describe(
    'Array of supported network feature config types.\n',
  ),
  'supported_network_feature_types?': type('string[]').describe(
    'Array of supported network feature types.\n',
  ),
  'supported_network_service_config_types?': type('string[]').describe(
    'Array of supported network service config types.\n',
  ),
  'supported_network_service_types?': type('string[]').describe(
    'Array of network service types, supported by the IX.\n',
  ),
  'supported_operations?': type('string[]').describe(
    'Array of implemented operations of the ix-api schema.\n',
  ),
}).describe('API Implementation')

export type ImplementationResponsePartialSchema = typeof ImplementationResponsePartialSchema.infer

export const ImplementationResponseSchema = type(ImplementationResponsePartialSchema).and(
  type({
    schema_version: 'unknown',
    supported_network_service_types: 'unknown',
    supported_network_service_config_types: 'unknown',
    supported_network_feature_types: 'unknown',
    supported_network_feature_config_types: 'unknown',
    supported_operations: 'unknown',
  }),
)

export type ImplementationResponseSchema = typeof ImplementationResponseSchema.infer

export const InvoiceablePartialSchema = type({
  'billing_account?': type('string').describe(
    'An account requires billing_information to be used as a `billing_account`.',
  ),
  'contract_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe(
      'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
    ),
  'purchase_order?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('Purchase Order ID which will be displayed on the invoice.\n'),
}).describe('Invoiceable')

export type InvoiceablePartialSchema = typeof InvoiceablePartialSchema.infer

export const InvoiceableSchema = type(InvoiceablePartialSchema).and(
  type({ billing_account: 'unknown' }),
)

export type InvoiceableSchema = typeof InvoiceableSchema.infer

export const IpAddressPartialSchema = type({
  'address?': type('string').describe(
    'IPv4 or IPv6 Address in the following format:\n- IPv4: [dot-decimal notation](https://en.wikipedia.org/wiki/Dot-decimal_notation)\n- IPv6: hexadecimal colon separated notation\n',
  ),
  'consuming_account?': type('string').describe(
    'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
  ),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'fqdn?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  ).or('null'),
  'id?': type('string').narrow(
    (data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'),
  ),
  'managing_account?': type('string').describe(
    'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
  ),
  'prefix_length?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 128',
  ).describe('The CIDR ip prefix length\n'),
  'valid_not_after?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'valid_not_before?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'version?': type('number.integer').describe('The version of the internet protocol.\n'),
}).describe('IP-Address')

export type IpAddressPartialSchema = typeof IpAddressPartialSchema.infer

export const IpAddressSchema = type(IpAddressPartialSchema).and(
  type({
    managing_account: 'unknown',
    consuming_account: 'unknown',
    version: 'unknown',
    address: 'unknown',
    prefix_length: 'unknown',
    id: 'unknown',
  }),
)

export type IpAddressSchema = typeof IpAddressSchema.infer

export const IpAddressRequestPartialSchema = type({
  'address?': type('string').describe(
    'IPv4 or IPv6 Address in the following format:\n- IPv4: [dot-decimal notation](https://en.wikipedia.org/wiki/Dot-decimal_notation)\n- IPv6: hexadecimal colon separated notation\n',
  ),
  'consuming_account?': type('string').describe(
    'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
  ),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'fqdn?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  ).or('null'),
  'managing_account?': type('string').describe(
    'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
  ),
  'prefix_length?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 128',
  ).describe('The CIDR ip prefix length\n'),
  'valid_not_after?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'valid_not_before?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'version?': type('number.integer').describe('The version of the internet protocol.\n'),
}).describe('IP-Address / Prefix allocation Request')

export type IpAddressRequestPartialSchema = typeof IpAddressRequestPartialSchema.infer

export const IpAddressRequestSchema = type(IpAddressRequestPartialSchema).and(
  type({
    managing_account: 'unknown',
    consuming_account: 'unknown',
    version: 'unknown',
    address: 'unknown',
    prefix_length: 'unknown',
  }),
)

export type IpAddressRequestSchema = typeof IpAddressRequestSchema.infer

export const IpAddressUpdatePartialSchema = type({
  'address?': type('string').describe(
    'IPv4 or IPv6 Address in the following format:\n- IPv4: [dot-decimal notation](https://en.wikipedia.org/wiki/Dot-decimal_notation)\n- IPv6: hexadecimal colon separated notation\n',
  ),
  'consuming_account?': type('string').describe(
    'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
  ),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'fqdn?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  ).or('null'),
  'managing_account?': type('string').describe(
    'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
  ),
  'prefix_length?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 128',
  ).describe('The CIDR ip prefix length\n'),
  'valid_not_after?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'valid_not_before?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'version?': type('number.integer').describe('The version of the internet protocol.\n'),
}).describe('IP-Address Update')

export type IpAddressUpdatePartialSchema = typeof IpAddressUpdatePartialSchema.infer

export const IpAddressUpdateSchema = type(IpAddressUpdatePartialSchema).and(
  type({
    managing_account: 'unknown',
    consuming_account: 'unknown',
    version: 'unknown',
    address: 'unknown',
    prefix_length: 'unknown',
  }),
)

export type IpAddressUpdateSchema = typeof IpAddressUpdateSchema.infer

export const MP2MPNetworkProductOfferingPartialSchema = type({
  'bandwidth_max?': type('number.integer >= 0 | null').describe(
    'When not `null`, this value enforces a mandatory\nrate limit for all network service configs.',
  ),
  'bandwidth_min?': type('number.integer >= 0 | null').describe(
    'When configuring access to the network service, at least\nthis `capacity` must be provided.',
  ),
  'display_name?': type('string').narrow(
    (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
  ),
  'downgrade_allowed?': type('boolean').describe(
    'Indicates if the service can be migrated to\na lower bandwidth.',
  ),
  'handover_metro_area?': type('string').describe(
    'Id of the `MetroArea`. The network service will be\naccessed from this metro area.\n',
  ),
  'handover_metro_area_network?': type('string').describe(
    'Id of the `MetroAreaNetwork`. The service will be accessed\nthrough the handover metro area network.\n',
  ),
  'id?': type('string').narrow(
    (data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'),
  ),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 160 || ctx.mustBe('at most 160 characters'))
    .describe('Name of the product'),
  'physical_port_speed?': type('number.integer >= 0 | null').describe(
    'If the service is dependent on the speed of\nthe physical port this field denotes the speed.',
  ),
  'provider_vlans?': type("'single' | 'multi'").describe(
    'The `NetworkService` provides `single` or `multi`ple vlans.',
  ),
  'resource_type?': type(
    "'connection' | 'demarc' | 'network_service' | 'network_service_config'",
  ).describe('The resource type refers to an ix-api resource.\n'),
  'service_metro_area?': type('string').describe(
    'Id of the `MetroArea`. The service is delivered\nin this metro area.\n',
  ),
  'service_metro_area_network?': type('string').describe(
    'Id of the `MetroAreaNetwork`.\nThe service is directly provided on the metro area network.\n',
  ),
  'service_provider?': type('string').describe('The name of the provider providing the service.\n'),
  type: 'string',
  'upgrade_allowed?': type('boolean').describe(
    'Indicates if the service can be migrated to\na higher bandwidth.',
  ),
}).describe('MP2MP Network Product Offering')

export type MP2MPNetworkProductOfferingPartialSchema =
  typeof MP2MPNetworkProductOfferingPartialSchema.infer

export const MP2MPNetworkProductOfferingSchema = type(MP2MPNetworkProductOfferingPartialSchema).and(
  type({
    id: 'unknown',
    name: 'unknown',
    display_name: 'unknown',
    provider_vlans: 'unknown',
    resource_type: 'unknown',
    handover_metro_area_network: 'unknown',
    handover_metro_area: 'unknown',
    service_metro_area_network: 'unknown',
    service_metro_area: 'unknown',
    bandwidth_min: 'unknown',
    bandwidth_max: 'unknown',
    physical_port_speed: 'unknown',
    service_provider: 'unknown',
    downgrade_allowed: 'unknown',
    upgrade_allowed: 'unknown',
    type: 'unknown',
  }),
)

export type MP2MPNetworkProductOfferingSchema = typeof MP2MPNetworkProductOfferingSchema.infer

export const MP2MPNetworkServicePartialSchema = type({
  'billing_account?': type('string').describe(
    'An account requires billing_information to be used as a `billing_account`.',
  ),
  'charged_until?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
  ),
  'consuming_account?': type('string').describe(
    'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
  ),
  'contract_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe(
      'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
    ),
  'decommission_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
  ),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'id?': 'string',
  'managing_account?': type('string').describe(
    'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
  ),
  'member_joining_rules?': 'string[]',
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe('Name of the multi-point to multi-point\nvirtual circuit.'),
  'network_features?': 'string[]',
  'nsc_required_contact_roles?': type('string[]').describe(
    'The configuration will require at least one of each of the\nspecified roles assigned to contacts.\n\nThe `RoleAssignment` is associated through the\n`role_assignments` list property of the network service configuration.',
  ),
  'product_offering?': 'string',
  'public?': type('boolean').describe(
    'A public mp2mp network service can be joined\nby everyone on the exchange unless denied by\na member-joining-rule.\n\nPublic network services are visible to other\nmembers of the IXP, however only `name`, `type`,\n`product_offering`, `consuming_account` and\n`managing_account` are made available.\n\nOther required fields are redacted.',
  ),
  'purchase_order?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('Purchase Order ID which will be displayed on the invoice.\n'),
  'state?':
    "'requested' | 'allocated' | 'testing' | 'production' | 'production_change_pending' | 'decommission_requested' | 'decommissioned' | 'archived' | 'error' | 'operator' | 'scheduled'",
  'status?': type(StatusSchema).array(),
  type: 'string',
}).describe('MP2MP Network Service')

export type MP2MPNetworkServicePartialSchema = typeof MP2MPNetworkServicePartialSchema.infer

export const MP2MPNetworkServiceSchema = type(MP2MPNetworkServicePartialSchema).and(
  type({
    state: 'unknown',
    id: 'unknown',
    product_offering: 'unknown',
    managing_account: 'unknown',
    consuming_account: 'unknown',
    billing_account: 'unknown',
    name: 'unknown',
    member_joining_rules: 'unknown',
    network_features: 'unknown',
    type: 'unknown',
  }),
)

export type MP2MPNetworkServiceSchema = typeof MP2MPNetworkServiceSchema.infer

export const MP2MPNetworkServiceConfigPartialSchema = type({
  'billing_account?': type('string').describe(
    'An account requires billing_information to be used as a `billing_account`.',
  ),
  'capacity?': type('number.integer >= 1 | null').describe(
    'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
  ),
  'charged_until?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
  ),
  'connection?': type('string').describe(
    'The id of the connection to use for this `NetworkServiceConfig`.',
  ),
  'consuming_account?': type('string').describe(
    'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
  ),
  'contract_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe(
      'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
    ),
  'decommission_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
  ),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'id?': type('string').narrow(
    (data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'),
  ),
  'macs?': 'string[]',
  'managing_account?': type('string').describe(
    'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
  ),
  'network_feature_configs?': type('string[]').describe(
    'A list of ids of `NetworkFeatureConfig`s.\n',
  ),
  'network_service?': type('string').describe('The id of the configured network service.'),
  'purchase_order?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('Purchase Order ID which will be displayed on the invoice.\n'),
  'role_assignments?': type('string[]').describe(
    'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
  ),
  'state?':
    "'requested' | 'allocated' | 'testing' | 'production' | 'production_change_pending' | 'decommission_requested' | 'decommissioned' | 'archived' | 'error' | 'operator' | 'scheduled'",
  'status?': type(StatusSchema).array(),
  type: 'string',
  'vlan_config?': VlanConfigSchema,
}).describe('MP2MP Network Service Config')

export type MP2MPNetworkServiceConfigPartialSchema =
  typeof MP2MPNetworkServiceConfigPartialSchema.infer

export const MP2MPNetworkServiceConfigSchema = type(MP2MPNetworkServiceConfigPartialSchema).and(
  type({
    state: 'unknown',
    id: 'unknown',
    network_service: 'unknown',
    managing_account: 'unknown',
    consuming_account: 'unknown',
    billing_account: 'unknown',
    role_assignments: 'unknown',
    connection: 'unknown',
    vlan_config: 'unknown',
    type: 'unknown',
  }),
)

export type MP2MPNetworkServiceConfigSchema = typeof MP2MPNetworkServiceConfigSchema.infer

export const MP2MPNetworkServiceConfigRequestPartialSchema = type({
  'billing_account?': type('string').describe(
    'An account requires billing_information to be used as a `billing_account`.',
  ),
  'capacity?': type('number.integer >= 1 | null').describe(
    'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
  ),
  'connection?': type('string').describe(
    'The id of the connection to use for this `NetworkServiceConfig`.',
  ),
  'consuming_account?': type('string').describe(
    'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
  ),
  'contract_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe(
      'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
    ),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'macs?': 'string[]',
  'managing_account?': type('string').describe(
    'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
  ),
  'network_feature_configs?': type('string[]').describe(
    'A list of ids of `NetworkFeatureConfig`s.\n',
  ),
  'network_service?': type('string').describe('The id of the `NetworkService` to configure.'),
  'purchase_order?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('Purchase Order ID which will be displayed on the invoice.\n'),
  'role_assignments?': type('string[]').describe(
    'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
  ),
  type: 'string',
  'vlan_config?': VlanConfigSchema,
}).describe('MP2MP Network Service Config Request')

export type MP2MPNetworkServiceConfigRequestPartialSchema =
  typeof MP2MPNetworkServiceConfigRequestPartialSchema.infer

export const MP2MPNetworkServiceConfigRequestSchema = type(
  MP2MPNetworkServiceConfigRequestPartialSchema,
).and(
  type({
    managing_account: 'unknown',
    consuming_account: 'unknown',
    network_service: 'unknown',
    billing_account: 'unknown',
    role_assignments: 'unknown',
    connection: 'unknown',
    vlan_config: 'unknown',
    type: 'unknown',
  }),
)

export type MP2MPNetworkServiceConfigRequestSchema =
  typeof MP2MPNetworkServiceConfigRequestSchema.infer

export const MP2MPNetworkServiceConfigUpdatePartialSchema = type({
  'billing_account?': type('string').describe(
    'An account requires billing_information to be used as a `billing_account`.',
  ),
  'capacity?': type('number.integer >= 1 | null').describe(
    'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
  ),
  'connection?': type('string').describe(
    'The id of the connection to use for this `NetworkServiceConfig`.',
  ),
  'consuming_account?': type('string').describe(
    'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
  ),
  'contract_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe(
      'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
    ),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'macs?': 'string[]',
  'managing_account?': type('string').describe(
    'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
  ),
  'network_feature_configs?': type('string[]').describe(
    'A list of ids of `NetworkFeatureConfig`s.\n',
  ),
  'purchase_order?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('Purchase Order ID which will be displayed on the invoice.\n'),
  'role_assignments?': type('string[]').describe(
    'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
  ),
  type: 'string',
  'vlan_config?': VlanConfigSchema,
}).describe('MP2MP Network Service Config Update')

export type MP2MPNetworkServiceConfigUpdatePartialSchema =
  typeof MP2MPNetworkServiceConfigUpdatePartialSchema.infer

export const MP2MPNetworkServiceConfigUpdateSchema = type(
  MP2MPNetworkServiceConfigUpdatePartialSchema,
).and(
  type({
    managing_account: 'unknown',
    consuming_account: 'unknown',
    vlan_config: 'unknown',
    billing_account: 'unknown',
    role_assignments: 'unknown',
    connection: 'unknown',
    type: 'unknown',
  }),
)

export type MP2MPNetworkServiceConfigUpdateSchema =
  typeof MP2MPNetworkServiceConfigUpdateSchema.infer

export const MP2MPNetworkServiceRequestPartialSchema = type({
  'billing_account?': type('string').describe(
    'An account requires billing_information to be used as a `billing_account`.',
  ),
  'consuming_account?': type('string').describe(
    'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
  ),
  'contract_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe(
      'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
    ),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'managing_account?': type('string').describe(
    'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
  ),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe('Name of the multi-point to multi-point\nvirtual circuit.'),
  'product_offering?': 'string',
  'public?': type('boolean').describe(
    'A public mp2mp network service can be joined\nby everyone on the exchange unless denied by\na member-joining-rule.\n\nPublic network services are visible to other\nmembers of the IXP, however only `name`, `type`,\n`product_offering`, `consuming_account` and\n`managing_account` are made available.\n\nOther required fields are redacted.',
  ),
  'purchase_order?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('Purchase Order ID which will be displayed on the invoice.\n'),
  type: 'string',
}).describe('MP2MP Network Service Request')

export type MP2MPNetworkServiceRequestPartialSchema =
  typeof MP2MPNetworkServiceRequestPartialSchema.infer

export const MP2MPNetworkServiceRequestSchema = type(MP2MPNetworkServiceRequestPartialSchema).and(
  type({
    product_offering: 'unknown',
    managing_account: 'unknown',
    consuming_account: 'unknown',
    billing_account: 'unknown',
    name: 'unknown',
    type: 'unknown',
  }),
)

export type MP2MPNetworkServiceRequestSchema = typeof MP2MPNetworkServiceRequestSchema.infer

export const MacAddressPartialSchema = type({
  'address?': type('string').describe(
    'Unicast MAC address, formatted hexadecimal values with colons.\n',
  ),
  'consuming_account?': type('string').describe(
    'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
  ),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'id?': type('string').narrow(
    (data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'),
  ),
  'managing_account?': type('string').describe(
    'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
  ),
  'valid_not_after?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'valid_not_before?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
}).describe('MAC-Address')

export type MacAddressPartialSchema = typeof MacAddressPartialSchema.infer

export const MacAddressSchema = type(MacAddressPartialSchema).and(
  type({
    managing_account: 'unknown',
    consuming_account: 'unknown',
    address: 'unknown',
    id: 'unknown',
  }),
)

export type MacAddressSchema = typeof MacAddressSchema.infer

export const MacAddressRequestPartialSchema = type({
  'address?': type('string').describe(
    'Unicast MAC address, formatted hexadecimal values with colons.\n',
  ),
  'consuming_account?': type('string').describe(
    'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
  ),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'managing_account?': type('string').describe(
    'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
  ),
  'valid_not_after?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'valid_not_before?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
}).describe('MAC-Address Request')

export type MacAddressRequestPartialSchema = typeof MacAddressRequestPartialSchema.infer

export const MacAddressRequestSchema = type(MacAddressRequestPartialSchema).and(
  type({ managing_account: 'unknown', consuming_account: 'unknown', address: 'unknown' }),
)

export type MacAddressRequestSchema = typeof MacAddressRequestSchema.infer

export const ManageablePartialSchema = type({
  'managing_account?': type('string').describe(
    'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
  ),
}).describe('Managed')

export type ManageablePartialSchema = typeof ManageablePartialSchema.infer

export const ManageableSchema = type(ManageablePartialSchema).and(
  type({ managing_account: 'unknown' }),
)

export type ManageableSchema = typeof ManageableSchema.infer

export const MemberJoiningRuleSchema = type(
  type(AllowMemberJoiningRuleSchema).and({ type: "'allow'" }),
)
  .or(type(DenyMemberJoiningRuleSchema).and({ type: "'deny'" }))
  .describe('Polymorphic Member Joining Rule')

export type MemberJoiningRuleSchema = typeof MemberJoiningRuleSchema.infer

export const MemberJoiningRulePartialSchema = type(
  type(AllowMemberJoiningRulePartialSchema).and({ type: "'allow'" }),
)
  .or(type(DenyMemberJoiningRulePartialSchema).and({ type: "'deny'" }))
  .describe('Polymorphic Member Joining Rule')

export type MemberJoiningRulePartialSchema = typeof MemberJoiningRulePartialSchema.infer

export const MemberJoiningRuleRequestSchema = type(
  type(AllowMemberJoiningRuleRequestSchema).and({ type: "'allow'" }),
)
  .or(type(DenyMemberJoiningRuleRequestSchema).and({ type: "'deny'" }))
  .describe('Polymorphic Member Joining Rule Request')

export type MemberJoiningRuleRequestSchema = typeof MemberJoiningRuleRequestSchema.infer

export const MemberJoiningRuleRequestPartialSchema = type(
  type(AllowMemberJoiningRuleRequestPartialSchema).and({ type: "'allow'" }),
)
  .or(type(DenyMemberJoiningRuleRequestPartialSchema).and({ type: "'deny'" }))
  .describe('Polymorphic Member Joining Rule Request')

export type MemberJoiningRuleRequestPartialSchema =
  typeof MemberJoiningRuleRequestPartialSchema.infer

export const MemberJoiningRuleUpdateSchema = type(
  type(AllowMemberJoiningRuleUpdateSchema).and({ type: "'allow'" }),
)
  .or(type(DenyMemberJoiningRuleUpdateSchema).and({ type: "'deny'" }))
  .describe('Polymorphic Member Joining Rule Update')

export type MemberJoiningRuleUpdateSchema = typeof MemberJoiningRuleUpdateSchema.infer

export const MemberJoiningRuleUpdatePartialSchema = type(
  type(AllowMemberJoiningRuleUpdatePartialSchema).and({ type: "'allow'" }),
)
  .or(type(DenyMemberJoiningRuleUpdatePartialSchema).and({ type: "'deny'" }))
  .describe('Polymorphic Member Joining Rule Update')

export type MemberJoiningRuleUpdatePartialSchema = typeof MemberJoiningRuleUpdatePartialSchema.infer

export const MetroAreaPartialSchema = type({
  'display_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The name of the metro area. Likely the same as the IATA code.\n'),
  'facilities?': type('string[]').describe('List of facilities the metro area network.'),
  'iata_code?': type('string')
    .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))
    .describe('The three letter IATA airport code for identiying the\nmetro area.\n'),
  'id?': type('string').narrow(
    (data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'),
  ),
  'metro_area_networks?': type('string[]').describe('List of networks in the metro area.'),
  'un_locode?': type('string')
    .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters'))
    .describe('The UN/LOCODE for identifying the metro area.\n'),
}).describe('MetroArea')

export type MetroAreaPartialSchema = typeof MetroAreaPartialSchema.infer

export const MetroAreaSchema = type(MetroAreaPartialSchema).and(
  type({
    id: 'unknown',
    un_locode: 'unknown',
    iata_code: 'unknown',
    display_name: 'unknown',
    facilities: 'unknown',
    metro_area_networks: 'unknown',
  }),
)

export type MetroAreaSchema = typeof MetroAreaSchema.infer

export const MetroAreaNetworkPartialSchema = type({
  'id?': type('string').narrow(
    (data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'),
  ),
  'metro_area?': type('string').describe('The id of the metro area.\n'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe('The name of the metro area network.\n'),
  'pops?': type('string[]').describe('List of pops in the metro area network.'),
  'service_provider?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The service provider is operating the network.\nUsually the exchange.\n'),
}).describe('MetroAreaNetwork')

export type MetroAreaNetworkPartialSchema = typeof MetroAreaNetworkPartialSchema.infer

export const MetroAreaNetworkSchema = type(MetroAreaNetworkPartialSchema).and(
  type({
    name: 'unknown',
    metro_area: 'unknown',
    service_provider: 'unknown',
    pops: 'unknown',
    id: 'unknown',
  }),
)

export type MetroAreaNetworkSchema = typeof MetroAreaNetworkSchema.infer

export const RouteServerNetworkFeaturePartialSchema = type({
  'address_families?': type("'af_inet' | 'af_inet6'")
    .array()
    .describe(
      'When creating a route server feature config, remember\nto specify which address family or families to use:\n\nIf the route server network feature only supports `af_inet`,\nthen the `as_set_v4` in the network feature config is required.\n\nIf only `af_inet6` is supported, then the `as_set_v6` is required.\n\nIf both `af_inet` and `af_inet6` are supported, either\n`as_set_v4` or `as_set_v6` is required, but both can be provided\nin the network service config.\n',
    ),
  'asn?': 'number.integer >= 0',
  'available_bgp_session_types?': type("'active' | 'passive'")
    .array()
    .describe('The route server provides the following session modes.\n'),
  'flags?': type(IXPSpecificFeatureFlagSchema)
    .array()
    .describe(
      'A list of IXP specific feature flags. This can be used\nto see if e.g. RPKI hard filtering is available.',
    ),
  'fqdn?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('The FQDN of the route server.\n'),
  'id?': 'string',
  'ip_v4?': type('string').describe(
    'IPv4 address in [dot-decimal notation](https://en.wikipedia.org/wiki/Dot-decimal_notation)\nnotation.\n',
  ),
  'ip_v6?': type('string').describe('IPv6 address in hexadecimal colon separated notation.\n'),
  'looking_glass_url?': type('string').describe('The url of the looking glass.\n'),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'),
  ),
  'network_service?': 'string',
  'nfc_required_contact_roles?': type('string[]').describe(
    'The configuration will require at least one of each of the\nspecified roles assigned to contacts.\n\nThe role assignments is associated with the network feature\nconfig through the `role_assignments` list property.',
  ),
  'required?': 'boolean',
  'session_mode?': type("'public' | 'collector'").describe(
    'When creating a route server feature config, remember\nto specify the same session_mode as the route server.\n',
  ),
  type: 'string',
}).describe('Route Server Network Feature')

export type RouteServerNetworkFeaturePartialSchema =
  typeof RouteServerNetworkFeaturePartialSchema.infer

export const RouteServerNetworkFeatureSchema = type(RouteServerNetworkFeaturePartialSchema).and(
  type({
    id: 'unknown',
    name: 'unknown',
    required: 'unknown',
    flags: 'unknown',
    network_service: 'unknown',
    asn: 'unknown',
    fqdn: 'unknown',
    address_families: 'unknown',
    session_mode: 'unknown',
    available_bgp_session_types: 'unknown',
    ip_v4: 'unknown',
    ip_v6: 'unknown',
    type: 'unknown',
  }),
)

export type RouteServerNetworkFeatureSchema = typeof RouteServerNetworkFeatureSchema.infer

export const NetworkFeatureSchema = type(RouteServerNetworkFeatureSchema)
  .and({ type: "'route_server'" })
  .describe('Polymorphic Network Feature')

export type NetworkFeatureSchema = typeof NetworkFeatureSchema.infer

export const RouteServerNetworkFeatureConfigPartialSchema = type({
  'as_set_v4?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe(
      'AS-SET of the customer for IPv4 prefix filtering.\nThis is used to generate filters on the router servers.\n\nOnly valid referenced prefixes within the AS-SET\nare allowed inbound to the route server. All other routes are\nfiltered.\n\nThis field is *required* if the route server network feature only\nsupports the `af_inet` address family.\nIf multiple address families are supported, it is optional if the\n`as_set_v6` is provided.\n\nImportant: The format has to be: "AS-SET@IRR". IRR is the database\nwhere the AS-SET is registred. Typically used IRR\'s are RADB, RIPE,\nNTTCOM, APNIC, ALTDB, LEVEL3, ARIN, AFRINIC, LACNIC\n',
    ),
  'as_set_v6?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe(
      'AS-SET of the customer for IPv6. This is used to generate filters\non the router servers. Only valid referenced prefixes within\nthe AS-SET are allowed inbound to the route server.\nAll other routes are filtered.\n\nThis field is *required* if the route server network feature only\nsupports the `af_inet6` address family.\nIf multiple address families are supported, it is optional if the\n`as_set_v4` is provided.\n\nImportant: The format has to be: "AS-SET@IRR". IRR is the database\nwhere the AS-SET is registred. Typically used IRR\'s are RADB, RIPE,\nNTTCOM, APNIC, ALTDB, LEVEL3, ARIN, AFRINIC, LACNIC\n',
    ),
  'asn?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .narrow((data, ctx) => data <= 4294967295n || ctx.mustBe('at most 4294967295'))
    .describe('The ASN of the peer.\n'),
  'bgp_session_type?': type("'active' | 'passive'").describe(
    'The session type describes which of the both parties will open the\nconnection. If set to passive, the customer router needs to open\nthe connection. If its set to active, the route server will open\nthe connection. The standard behavior on most exchanges is passive.\n',
  ),
  'billing_account?': type('string').describe(
    'An account requires billing_information to be used as a `billing_account`.',
  ),
  'consuming_account?': type('string').describe(
    'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
  ),
  'contract_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe(
      'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
    ),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'id?': type('string').narrow(
    (data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'),
  ),
  'insert_ixp_asn?': type('boolean').describe(
    'Insert the ASN of the exchange into the AS path. This function is only\nused in special cases. In 99% of all cases, it should be false.\n',
  ),
  'ip?': type('string').describe(
    'The BGP session will be established from this IP address.\nOnly IPs assigned to the corresponding network service\nconfig can be used.',
  ),
  'managing_account?': type('string').describe(
    'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
  ),
  'max_prefix_v4?': type('number.integer >= 0 | null').describe(
    'Announcing more than `max_prefix` IPv4 prefixes the bgp\nsession will be droped.\n',
  ),
  'max_prefix_v6?': type('number.integer >= 0 | null').describe(
    'Announcing more than `max_prefix` IPv6 prefixes the bgp\nsession will be droped.\n',
  ),
  'network_feature?': 'string',
  'network_service_config?': 'string',
  'password?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The cleartext BGP session password'),
  'purchase_order?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('Purchase Order ID which will be displayed on the invoice.\n'),
  'role_assignments?': type('string[]').describe(
    'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
  ),
  'session_mode?': type("'public' | 'collector'").describe(
    'Set the session mode with the routeserver.\n',
  ),
  'state?':
    "'requested' | 'allocated' | 'testing' | 'production' | 'production_change_pending' | 'decommission_requested' | 'decommissioned' | 'archived' | 'error' | 'operator' | 'scheduled'",
  'status?': type(StatusSchema).array(),
  type: 'string',
}).describe('Route Server Network Feature Config')

export type RouteServerNetworkFeatureConfigPartialSchema =
  typeof RouteServerNetworkFeatureConfigPartialSchema.infer

export const RouteServerNetworkFeatureConfigSchema = type(
  RouteServerNetworkFeatureConfigPartialSchema,
).and(
  type({
    state: 'unknown',
    managing_account: 'unknown',
    consuming_account: 'unknown',
    billing_account: 'unknown',
    role_assignments: 'unknown',
    network_feature: 'unknown',
    network_service_config: 'unknown',
    asn: 'unknown',
    session_mode: 'unknown',
    bgp_session_type: 'unknown',
    ip: 'unknown',
    id: 'unknown',
    type: 'unknown',
  }),
)

export type RouteServerNetworkFeatureConfigSchema =
  typeof RouteServerNetworkFeatureConfigSchema.infer

export const NetworkFeatureConfigSchema = type(RouteServerNetworkFeatureConfigSchema)
  .and({ type: "'route_server'" })
  .describe('Polymorphic Network Feature Config')

export type NetworkFeatureConfigSchema = typeof NetworkFeatureConfigSchema.infer

export const NetworkFeatureConfigPartialSchema = type(RouteServerNetworkFeatureConfigPartialSchema)
  .and({ type: "'route_server'" })
  .describe('Polymorphic Network Feature Config')

export type NetworkFeatureConfigPartialSchema = typeof NetworkFeatureConfigPartialSchema.infer

export const RouteServerNetworkFeatureConfigRequestPartialSchema = type({
  'as_set_v4?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe(
      'AS-SET of the customer for IPv4 prefix filtering.\nThis is used to generate filters on the router servers.\n\nOnly valid referenced prefixes within the AS-SET\nare allowed inbound to the route server. All other routes are\nfiltered.\n\nThis field is *required* if the route server network feature only\nsupports the `af_inet` address family.\nIf multiple address families are supported, it is optional if the\n`as_set_v6` is provided.\n\nImportant: The format has to be: "AS-SET@IRR". IRR is the database\nwhere the AS-SET is registred. Typically used IRR\'s are RADB, RIPE,\nNTTCOM, APNIC, ALTDB, LEVEL3, ARIN, AFRINIC, LACNIC\n',
    ),
  'as_set_v6?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe(
      'AS-SET of the customer for IPv6. This is used to generate filters\non the router servers. Only valid referenced prefixes within\nthe AS-SET are allowed inbound to the route server.\nAll other routes are filtered.\n\nThis field is *required* if the route server network feature only\nsupports the `af_inet6` address family.\nIf multiple address families are supported, it is optional if the\n`as_set_v4` is provided.\n\nImportant: The format has to be: "AS-SET@IRR". IRR is the database\nwhere the AS-SET is registred. Typically used IRR\'s are RADB, RIPE,\nNTTCOM, APNIC, ALTDB, LEVEL3, ARIN, AFRINIC, LACNIC\n',
    ),
  'asn?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .narrow((data, ctx) => data <= 4294967295n || ctx.mustBe('at most 4294967295'))
    .describe('The ASN of the peer.\n'),
  'bgp_session_type?': type("'active' | 'passive'").describe(
    'The session type describes which of the both parties will open the\nconnection. If set to passive, the customer router needs to open\nthe connection. If its set to active, the route server will open\nthe connection. The standard behavior on most exchanges is passive.\n',
  ),
  'billing_account?': type('string').describe(
    'An account requires billing_information to be used as a `billing_account`.',
  ),
  'consuming_account?': type('string').describe(
    'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
  ),
  'contract_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe(
      'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
    ),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'insert_ixp_asn?': type('boolean').describe(
    'Insert the ASN of the exchange into the AS path. This function is only\nused in special cases. In 99% of all cases, it should be false.\n',
  ),
  'ip?': type('string').describe(
    'The BGP session will be established from this IP address.\nOnly IPs assigned to the corresponding network service\nconfig can be used.',
  ),
  'managing_account?': type('string').describe(
    'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
  ),
  'max_prefix_v4?': type('number.integer >= 0 | null').describe(
    'Announcing more than `max_prefix` IPv4 prefixes the bgp\nsession will be droped.\n',
  ),
  'max_prefix_v6?': type('number.integer >= 0 | null').describe(
    'Announcing more than `max_prefix` IPv6 prefixes the bgp\nsession will be droped.\n',
  ),
  'network_feature?': 'string',
  'network_service_config?': 'string',
  'password?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The cleartext BGP session password'),
  'purchase_order?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('Purchase Order ID which will be displayed on the invoice.\n'),
  'role_assignments?': type('string[]').describe(
    'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
  ),
  'session_mode?': type("'public' | 'collector'").describe(
    'Set the session mode with the routeserver.\n',
  ),
  type: 'string',
}).describe('Route Server Network Feature Config Request')

export type RouteServerNetworkFeatureConfigRequestPartialSchema =
  typeof RouteServerNetworkFeatureConfigRequestPartialSchema.infer

export const RouteServerNetworkFeatureConfigRequestSchema = type(
  RouteServerNetworkFeatureConfigRequestPartialSchema,
).and(
  type({
    managing_account: 'unknown',
    consuming_account: 'unknown',
    billing_account: 'unknown',
    role_assignments: 'unknown',
    network_feature: 'unknown',
    network_service_config: 'unknown',
    asn: 'unknown',
    session_mode: 'unknown',
    bgp_session_type: 'unknown',
    ip: 'unknown',
    type: 'unknown',
  }),
)

export type RouteServerNetworkFeatureConfigRequestSchema =
  typeof RouteServerNetworkFeatureConfigRequestSchema.infer

export const NetworkFeatureConfigRequestSchema = type(RouteServerNetworkFeatureConfigRequestSchema)
  .and({ type: "'route_server'" })
  .describe('Polymorphic Network Feature Config Request')

export type NetworkFeatureConfigRequestSchema = typeof NetworkFeatureConfigRequestSchema.infer

export const NetworkFeatureConfigRequestPartialSchema = type(
  RouteServerNetworkFeatureConfigRequestPartialSchema,
)
  .and({ type: "'route_server'" })
  .describe('Polymorphic Network Feature Config Request')

export type NetworkFeatureConfigRequestPartialSchema =
  typeof NetworkFeatureConfigRequestPartialSchema.infer

export const RouteServerNetworkFeatureConfigUpdatePartialSchema = type({
  'as_set_v4?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe(
      'AS-SET of the customer for IPv4 prefix filtering.\nThis is used to generate filters on the router servers.\n\nOnly valid referenced prefixes within the AS-SET\nare allowed inbound to the route server. All other routes are\nfiltered.\n\nThis field is *required* if the route server network feature only\nsupports the `af_inet` address family.\nIf multiple address families are supported, it is optional if the\n`as_set_v6` is provided.\n\nImportant: The format has to be: "AS-SET@IRR". IRR is the database\nwhere the AS-SET is registred. Typically used IRR\'s are RADB, RIPE,\nNTTCOM, APNIC, ALTDB, LEVEL3, ARIN, AFRINIC, LACNIC\n',
    ),
  'as_set_v6?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe(
      'AS-SET of the customer for IPv6. This is used to generate filters\non the router servers. Only valid referenced prefixes within\nthe AS-SET are allowed inbound to the route server.\nAll other routes are filtered.\n\nThis field is *required* if the route server network feature only\nsupports the `af_inet6` address family.\nIf multiple address families are supported, it is optional if the\n`as_set_v4` is provided.\n\nImportant: The format has to be: "AS-SET@IRR". IRR is the database\nwhere the AS-SET is registred. Typically used IRR\'s are RADB, RIPE,\nNTTCOM, APNIC, ALTDB, LEVEL3, ARIN, AFRINIC, LACNIC\n',
    ),
  'asn?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .narrow((data, ctx) => data <= 4294967295n || ctx.mustBe('at most 4294967295'))
    .describe('The ASN of the peer.\n'),
  'bgp_session_type?': type("'active' | 'passive'").describe(
    'The session type describes which of the both parties will open the\nconnection. If set to passive, the customer router needs to open\nthe connection. If its set to active, the route server will open\nthe connection. The standard behavior on most exchanges is passive.\n',
  ),
  'consuming_account?': type('string').describe(
    'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
  ),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'insert_ixp_asn?': type('boolean').describe(
    'Insert the ASN of the exchange into the AS path. This function is only\nused in special cases. In 99% of all cases, it should be false.\n',
  ),
  'ip?': type('string').describe(
    'The BGP session will be established from this IP address.\nOnly IPs assigned to the corresponding network service\nconfig can be used.',
  ),
  'managing_account?': type('string').describe(
    'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
  ),
  'max_prefix_v4?': type('number.integer >= 0 | null').describe(
    'Announcing more than `max_prefix` IPv4 prefixes the bgp\nsession will be droped.\n',
  ),
  'max_prefix_v6?': type('number.integer >= 0 | null').describe(
    'Announcing more than `max_prefix` IPv6 prefixes the bgp\nsession will be droped.\n',
  ),
  'password?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The cleartext BGP session password'),
  'session_mode?': type("'public' | 'collector'").describe(
    'Set the session mode with the routeserver.\n',
  ),
  type: 'string',
}).describe('Route Server Network Feature Config Update')

export type RouteServerNetworkFeatureConfigUpdatePartialSchema =
  typeof RouteServerNetworkFeatureConfigUpdatePartialSchema.infer

export const RouteServerNetworkFeatureConfigUpdateSchema = type(
  RouteServerNetworkFeatureConfigUpdatePartialSchema,
).and(
  type({
    managing_account: 'unknown',
    consuming_account: 'unknown',
    asn: 'unknown',
    session_mode: 'unknown',
    bgp_session_type: 'unknown',
    ip: 'unknown',
    type: 'unknown',
  }),
)

export type RouteServerNetworkFeatureConfigUpdateSchema =
  typeof RouteServerNetworkFeatureConfigUpdateSchema.infer

export const NetworkFeatureConfigUpdateSchema = type(RouteServerNetworkFeatureConfigUpdateSchema)
  .and({ type: "'route_server'" })
  .describe('Polymorphic Network Feauture Config Update')

export type NetworkFeatureConfigUpdateSchema = typeof NetworkFeatureConfigUpdateSchema.infer

export const NetworkFeatureConfigUpdatePartialSchema = type(
  RouteServerNetworkFeatureConfigUpdatePartialSchema,
)
  .and({ type: "'route_server'" })
  .describe('Polymorphic Network Feauture Config Update')

export type NetworkFeatureConfigUpdatePartialSchema =
  typeof NetworkFeatureConfigUpdatePartialSchema.infer

export const NetworkFeaturePartialSchema = type(RouteServerNetworkFeaturePartialSchema)
  .and({ type: "'route_server'" })
  .describe('Polymorphic Network Feature')

export type NetworkFeaturePartialSchema = typeof NetworkFeaturePartialSchema.infer

export const P2PNetworkServicePartialSchema = type({
  'billing_account?': type('string').describe(
    'An account requires billing_information to be used as a `billing_account`.',
  ),
  'capacity?': type('number.integer >= 1 | null').describe(
    'The capacity of the service in Mbps. When null,\nthe maximum capacity will be used.',
  ),
  'charged_until?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
  ),
  'consuming_account?': type('string').describe(
    'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
  ),
  'contract_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe(
      'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
    ),
  'decommission_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
  ),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'id?': 'string',
  'joining_member_account?': type('string').describe(
    'The account of the B-side member joining the virtual circuit.\n',
  ),
  'managing_account?': type('string').describe(
    'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
  ),
  'nsc_required_contact_roles?': type('string[]').describe(
    'The configuration will require at least one of each of the\nspecified roles assigned to contacts.\n\nThe `RoleAssignment` is associated through the\n`role_assignments` list property of the network service configuration.',
  ),
  'product_offering?': 'string',
  'purchase_order?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('Purchase Order ID which will be displayed on the invoice.\n'),
  'state?':
    "'requested' | 'allocated' | 'testing' | 'production' | 'production_change_pending' | 'decommission_requested' | 'decommissioned' | 'archived' | 'error' | 'operator' | 'scheduled'",
  'status?': type(StatusSchema).array(),
  type: 'string',
}).describe('P2P Network Service')

export type P2PNetworkServicePartialSchema = typeof P2PNetworkServicePartialSchema.infer

export const P2PNetworkServiceSchema = type(P2PNetworkServicePartialSchema).and(
  type({
    state: 'unknown',
    id: 'unknown',
    product_offering: 'unknown',
    managing_account: 'unknown',
    consuming_account: 'unknown',
    billing_account: 'unknown',
    joining_member_account: 'unknown',
    type: 'unknown',
  }),
)

export type P2PNetworkServiceSchema = typeof P2PNetworkServiceSchema.infer

export const P2MPNetworkServicePartialSchema = type({
  'billing_account?': type('string').describe(
    'An account requires billing_information to be used as a `billing_account`.',
  ),
  'charged_until?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
  ),
  'consuming_account?': type('string').describe(
    'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
  ),
  'contract_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe(
      'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
    ),
  'decommission_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
  ),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'id?': 'string',
  'managing_account?': type('string').describe(
    'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
  ),
  'member_joining_rules?': 'string[]',
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe('Name of the point to multi-point virtual circuit.'),
  'network_features?': 'string[]',
  'nsc_required_contact_roles?': type('string[]').describe(
    'The configuration will require at least one of each of the\nspecified roles assigned to contacts.\n\nThe `RoleAssignment` is associated through the\n`role_assignments` list property of the network service configuration.',
  ),
  'product_offering?': 'string',
  'public?': type('boolean').describe(
    'A public p2mp network service can be joined\nby everyone on the exchange unless denied by\na member-joining-rule.\n\nPublic network services are visible to other\nmembers of the IXP, however only `name`, `type`,\n`product_offering`, `consuming_account` and\n`managing_account` are made\navailable.\n\nOther required fields are redacted.',
  ),
  'purchase_order?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('Purchase Order ID which will be displayed on the invoice.\n'),
  'state?':
    "'requested' | 'allocated' | 'testing' | 'production' | 'production_change_pending' | 'decommission_requested' | 'decommissioned' | 'archived' | 'error' | 'operator' | 'scheduled'",
  'status?': type(StatusSchema).array(),
  type: 'string',
}).describe('P2MP Network Service')

export type P2MPNetworkServicePartialSchema = typeof P2MPNetworkServicePartialSchema.infer

export const P2MPNetworkServiceSchema = type(P2MPNetworkServicePartialSchema).and(
  type({
    state: 'unknown',
    id: 'unknown',
    product_offering: 'unknown',
    managing_account: 'unknown',
    consuming_account: 'unknown',
    billing_account: 'unknown',
    name: 'unknown',
    network_features: 'unknown',
    member_joining_rules: 'unknown',
    type: 'unknown',
  }),
)

export type P2MPNetworkServiceSchema = typeof P2MPNetworkServiceSchema.infer

export const NetworkServiceSchema = type(
  type(
    type(
      type(type(ExchangeLanNetworkServiceSchema).and({ type: "'exchange_lan'" })).or(
        type(P2PNetworkServiceSchema).and({ type: "'p2p_vc'" }),
      ),
    ).or(type(P2MPNetworkServiceSchema).and({ type: "'p2mp_vc'" })),
  ).or(type(MP2MPNetworkServiceSchema).and({ type: "'mp2mp_vc'" })),
)
  .or(type(CloudNetworkServiceSchema).and({ type: "'cloud_vc'" }))
  .describe('Polymorphic Network Services')

export type NetworkServiceSchema = typeof NetworkServiceSchema.infer

export const NetworkServiceChangeRequestPartialSchema = type({
  'capacity?': type('number.integer >= 1 | null').describe(
    'The desired capacity of the service in Mbps.\n\nMust be within the range of `bandwidth_min` and\n`bandwidth_max` of the `ProductOffering`.\n\nWhen `null` the maximum capacity wil be used.',
  ),
  'product_offering?': type('string').describe(
    'Migrate to a diffrent product offering. Please note, that\nthe offering only may differ in bandwidth.',
  ),
}).describe('NetworkServiceChangeRequest')

export type NetworkServiceChangeRequestPartialSchema =
  typeof NetworkServiceChangeRequestPartialSchema.infer

export const NetworkServiceChangeRequestSchema = type(NetworkServiceChangeRequestPartialSchema).and(
  type({ product_offering: 'unknown' }),
)

export type NetworkServiceChangeRequestSchema = typeof NetworkServiceChangeRequestSchema.infer

export const P2PNetworkServiceConfigPartialSchema = type({
  'billing_account?': type('string').describe(
    'An account requires billing_information to be used as a `billing_account`.',
  ),
  'capacity?': type('number.integer >= 1 | null').describe(
    'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
  ),
  'charged_until?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
  ),
  'connection?': type('string').describe(
    'The id of the connection to use for this `NetworkServiceConfig`.',
  ),
  'consuming_account?': type('string').describe(
    'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
  ),
  'contract_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe(
      'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
    ),
  'decommission_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
  ),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'id?': type('string').narrow(
    (data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'),
  ),
  'managing_account?': type('string').describe(
    'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
  ),
  'network_feature_configs?': type('string[]').describe(
    'A list of ids of `NetworkFeatureConfig`s.\n',
  ),
  'network_service?': type('string').describe('The id of the configured network service.'),
  'purchase_order?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('Purchase Order ID which will be displayed on the invoice.\n'),
  'role_assignments?': type('string[]').describe(
    'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
  ),
  'state?':
    "'requested' | 'allocated' | 'testing' | 'production' | 'production_change_pending' | 'decommission_requested' | 'decommissioned' | 'archived' | 'error' | 'operator' | 'scheduled'",
  'status?': type(StatusSchema).array(),
  type: 'string',
  'vlan_config?': VlanConfigSchema,
}).describe('P2P Network Service Config')

export type P2PNetworkServiceConfigPartialSchema = typeof P2PNetworkServiceConfigPartialSchema.infer

export const P2PNetworkServiceConfigSchema = type(P2PNetworkServiceConfigPartialSchema).and(
  type({
    state: 'unknown',
    id: 'unknown',
    network_service: 'unknown',
    managing_account: 'unknown',
    consuming_account: 'unknown',
    billing_account: 'unknown',
    role_assignments: 'unknown',
    connection: 'unknown',
    vlan_config: 'unknown',
    type: 'unknown',
  }),
)

export type P2PNetworkServiceConfigSchema = typeof P2PNetworkServiceConfigSchema.infer

export const P2MPNetworkServiceConfigPartialSchema = type({
  'billing_account?': type('string').describe(
    'An account requires billing_information to be used as a `billing_account`.',
  ),
  'capacity?': type('number.integer >= 1 | null').describe(
    'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
  ),
  'charged_until?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
  ),
  'connection?': type('string').describe(
    'The id of the connection to use for this `NetworkServiceConfig`.',
  ),
  'consuming_account?': type('string').describe(
    'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
  ),
  'contract_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe(
      'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
    ),
  'decommission_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
  ),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'id?': type('string').narrow(
    (data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'),
  ),
  'managing_account?': type('string').describe(
    'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
  ),
  'network_feature_configs?': type('string[]').describe(
    'A list of ids of `NetworkFeatureConfig`s.\n',
  ),
  'network_service?': type('string').describe('The id of the configured network service.'),
  'purchase_order?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('Purchase Order ID which will be displayed on the invoice.\n'),
  'role?': type("'root' | 'leaf'").describe(
    'A `leaf` can only reach roots and is\nisolated from other leafs. A `root` can\nreach any other point in the virtual circuit\nincluding other roots.',
  ),
  'role_assignments?': type('string[]').describe(
    'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
  ),
  'state?':
    "'requested' | 'allocated' | 'testing' | 'production' | 'production_change_pending' | 'decommission_requested' | 'decommissioned' | 'archived' | 'error' | 'operator' | 'scheduled'",
  'status?': type(StatusSchema).array(),
  type: 'string',
  'vlan_config?': VlanConfigSchema,
}).describe('P2MP Network Service Config')

export type P2MPNetworkServiceConfigPartialSchema =
  typeof P2MPNetworkServiceConfigPartialSchema.infer

export const P2MPNetworkServiceConfigSchema = type(P2MPNetworkServiceConfigPartialSchema).and(
  type({
    state: 'unknown',
    id: 'unknown',
    network_service: 'unknown',
    managing_account: 'unknown',
    consuming_account: 'unknown',
    billing_account: 'unknown',
    role_assignments: 'unknown',
    connection: 'unknown',
    vlan_config: 'unknown',
    type: 'unknown',
  }),
)

export type P2MPNetworkServiceConfigSchema = typeof P2MPNetworkServiceConfigSchema.infer

export const NetworkServiceConfigSchema = type(
  type(
    type(
      type(type(ExchangeLanNetworkServiceConfigSchema).and({ type: "'exchange_lan'" })).or(
        type(P2PNetworkServiceConfigSchema).and({ type: "'p2p_vc'" }),
      ),
    ).or(type(P2MPNetworkServiceConfigSchema).and({ type: "'p2mp_vc'" })),
  ).or(type(MP2MPNetworkServiceConfigSchema).and({ type: "'mp2mp_vc'" })),
)
  .or(type(CloudNetworkServiceConfigSchema).and({ type: "'cloud_vc'" }))
  .describe('Polymorphic Network Service Config')

export type NetworkServiceConfigSchema = typeof NetworkServiceConfigSchema.infer

export const NetworkServiceConfigPartialSchema = type(
  type(
    type(
      type(type(ExchangeLanNetworkServiceConfigPartialSchema).and({ type: "'exchange_lan'" })).or(
        type(P2PNetworkServiceConfigPartialSchema).and({ type: "'p2p_vc'" }),
      ),
    ).or(type(P2MPNetworkServiceConfigPartialSchema).and({ type: "'p2mp_vc'" })),
  ).or(type(MP2MPNetworkServiceConfigPartialSchema).and({ type: "'mp2mp_vc'" })),
)
  .or(type(CloudNetworkServiceConfigPartialSchema).and({ type: "'cloud_vc'" }))
  .describe('Polymorphic Network Service Config')

export type NetworkServiceConfigPartialSchema = typeof NetworkServiceConfigPartialSchema.infer

export const P2PNetworkServiceConfigRequestPartialSchema = type({
  'billing_account?': type('string').describe(
    'An account requires billing_information to be used as a `billing_account`.',
  ),
  'capacity?': type('number.integer >= 1 | null').describe(
    'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
  ),
  'connection?': type('string').describe(
    'The id of the connection to use for this `NetworkServiceConfig`.',
  ),
  'consuming_account?': type('string').describe(
    'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
  ),
  'contract_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe(
      'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
    ),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'managing_account?': type('string').describe(
    'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
  ),
  'network_feature_configs?': type('string[]').describe(
    'A list of ids of `NetworkFeatureConfig`s.\n',
  ),
  'network_service?': type('string').describe('The id of the `NetworkService` to configure.'),
  'purchase_order?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('Purchase Order ID which will be displayed on the invoice.\n'),
  'role_assignments?': type('string[]').describe(
    'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
  ),
  type: 'string',
  'vlan_config?': VlanConfigSchema,
}).describe('P2P Network Service Config Request')

export type P2PNetworkServiceConfigRequestPartialSchema =
  typeof P2PNetworkServiceConfigRequestPartialSchema.infer

export const P2PNetworkServiceConfigRequestSchema = type(
  P2PNetworkServiceConfigRequestPartialSchema,
).and(
  type({
    managing_account: 'unknown',
    consuming_account: 'unknown',
    network_service: 'unknown',
    billing_account: 'unknown',
    role_assignments: 'unknown',
    connection: 'unknown',
    vlan_config: 'unknown',
    type: 'unknown',
  }),
)

export type P2PNetworkServiceConfigRequestSchema = typeof P2PNetworkServiceConfigRequestSchema.infer

export const P2MPNetworkServiceConfigRequestPartialSchema = type({
  'billing_account?': type('string').describe(
    'An account requires billing_information to be used as a `billing_account`.',
  ),
  'capacity?': type('number.integer >= 1 | null').describe(
    'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
  ),
  'connection?': type('string').describe(
    'The id of the connection to use for this `NetworkServiceConfig`.',
  ),
  'consuming_account?': type('string').describe(
    'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
  ),
  'contract_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe(
      'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
    ),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'managing_account?': type('string').describe(
    'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
  ),
  'network_feature_configs?': type('string[]').describe(
    'A list of ids of `NetworkFeatureConfig`s.\n',
  ),
  'network_service?': type('string').describe('The id of the `NetworkService` to configure.'),
  'purchase_order?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('Purchase Order ID which will be displayed on the invoice.\n'),
  'role?': type("'root' | 'leaf'").describe(
    'A `leaf` can only reach roots and is\nisolated from other leafs. A `root` can\nreach any other point in the virtual circuit\nincluding other roots.',
  ),
  'role_assignments?': type('string[]').describe(
    'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
  ),
  type: 'string',
  'vlan_config?': VlanConfigSchema,
}).describe('P2MP Network Service Config Request')

export type P2MPNetworkServiceConfigRequestPartialSchema =
  typeof P2MPNetworkServiceConfigRequestPartialSchema.infer

export const P2MPNetworkServiceConfigRequestSchema = type(
  P2MPNetworkServiceConfigRequestPartialSchema,
).and(
  type({
    managing_account: 'unknown',
    consuming_account: 'unknown',
    network_service: 'unknown',
    billing_account: 'unknown',
    role_assignments: 'unknown',
    connection: 'unknown',
    vlan_config: 'unknown',
    type: 'unknown',
  }),
)

export type P2MPNetworkServiceConfigRequestSchema =
  typeof P2MPNetworkServiceConfigRequestSchema.infer

export const NetworkServiceConfigRequestSchema = type(
  type(
    type(
      type(type(ExchangeLanNetworkServiceConfigRequestSchema).and({ type: "'exchange_lan'" })).or(
        type(P2PNetworkServiceConfigRequestSchema).and({ type: "'p2p_vc'" }),
      ),
    ).or(type(P2MPNetworkServiceConfigRequestSchema).and({ type: "'p2mp_vc'" })),
  ).or(type(MP2MPNetworkServiceConfigRequestSchema).and({ type: "'mp2mp_vc'" })),
)
  .or(type(CloudNetworkServiceConfigRequestSchema).and({ type: "'cloud_vc'" }))
  .describe('Polymorhic Network Service Config Request')

export type NetworkServiceConfigRequestSchema = typeof NetworkServiceConfigRequestSchema.infer

export const NetworkServiceConfigRequestPartialSchema = type(
  type(
    type(
      type(
        type(ExchangeLanNetworkServiceConfigRequestPartialSchema).and({ type: "'exchange_lan'" }),
      ).or(type(P2PNetworkServiceConfigRequestPartialSchema).and({ type: "'p2p_vc'" })),
    ).or(type(P2MPNetworkServiceConfigRequestPartialSchema).and({ type: "'p2mp_vc'" })),
  ).or(type(MP2MPNetworkServiceConfigRequestPartialSchema).and({ type: "'mp2mp_vc'" })),
)
  .or(type(CloudNetworkServiceConfigRequestPartialSchema).and({ type: "'cloud_vc'" }))
  .describe('Polymorhic Network Service Config Request')

export type NetworkServiceConfigRequestPartialSchema =
  typeof NetworkServiceConfigRequestPartialSchema.infer

export const P2PNetworkServiceConfigUpdatePartialSchema = type({
  'billing_account?': type('string').describe(
    'An account requires billing_information to be used as a `billing_account`.',
  ),
  'capacity?': type('number.integer >= 1 | null').describe(
    'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
  ),
  'connection?': type('string').describe(
    'The id of the connection to use for this `NetworkServiceConfig`.',
  ),
  'consuming_account?': type('string').describe(
    'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
  ),
  'contract_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe(
      'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
    ),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'managing_account?': type('string').describe(
    'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
  ),
  'network_feature_configs?': type('string[]').describe(
    'A list of ids of `NetworkFeatureConfig`s.\n',
  ),
  'purchase_order?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('Purchase Order ID which will be displayed on the invoice.\n'),
  'role_assignments?': type('string[]').describe(
    'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
  ),
  type: 'string',
  'vlan_config?': VlanConfigSchema,
}).describe('P2P Network Service Config Update')

export type P2PNetworkServiceConfigUpdatePartialSchema =
  typeof P2PNetworkServiceConfigUpdatePartialSchema.infer

export const P2PNetworkServiceConfigUpdateSchema = type(
  P2PNetworkServiceConfigUpdatePartialSchema,
).and(
  type({
    managing_account: 'unknown',
    consuming_account: 'unknown',
    vlan_config: 'unknown',
    billing_account: 'unknown',
    role_assignments: 'unknown',
    connection: 'unknown',
    type: 'unknown',
  }),
)

export type P2PNetworkServiceConfigUpdateSchema = typeof P2PNetworkServiceConfigUpdateSchema.infer

export const NetworkServiceConfigUpdateSchema = type(
  type(
    type(
      type(type(ExchangeLanNetworkServiceConfigUpdateSchema).and({ type: "'exchange_lan'" })).or(
        type(P2PNetworkServiceConfigUpdateSchema).and({ type: "'p2p_vc'" }),
      ),
    ).or(type(P2MPNetworkServiceConfigRequestSchema).and({ type: "'p2mp_vc'" })),
  ).or(type(MP2MPNetworkServiceConfigRequestSchema).and({ type: "'mp2mp_vc'" })),
)
  .or(type(CloudNetworkServiceConfigUpdateSchema).and({ type: "'cloud_vc'" }))
  .describe('Polymorphic Network Service Config')

export type NetworkServiceConfigUpdateSchema = typeof NetworkServiceConfigUpdateSchema.infer

export const NetworkServiceConfigUpdatePartialSchema = type(
  type(
    type(
      type(
        type(ExchangeLanNetworkServiceConfigUpdatePartialSchema).and({ type: "'exchange_lan'" }),
      ).or(type(P2PNetworkServiceConfigUpdatePartialSchema).and({ type: "'p2p_vc'" })),
    ).or(type(P2MPNetworkServiceConfigRequestPartialSchema).and({ type: "'p2mp_vc'" })),
  ).or(type(MP2MPNetworkServiceConfigRequestPartialSchema).and({ type: "'mp2mp_vc'" })),
)
  .or(type(CloudNetworkServiceConfigUpdatePartialSchema).and({ type: "'cloud_vc'" }))
  .describe('Polymorphic Network Service Config')

export type NetworkServiceConfigUpdatePartialSchema =
  typeof NetworkServiceConfigUpdatePartialSchema.infer

export const NetworkServiceDeleteResponseSchema = type(
  type(
    type(type(P2PNetworkServiceSchema).and({ type: "'p2p_vc'" })).or(
      type(P2MPNetworkServiceSchema).and({ type: "'p2mp_vc'" }),
    ),
  ).or(type(MP2MPNetworkServiceSchema).and({ type: "'mp2mp_vc'" })),
)
  .or(type(CloudNetworkServiceSchema).and({ type: "'cloud_vc'" }))
  .describe('Polymorphic Network Service Request')

export type NetworkServiceDeleteResponseSchema = typeof NetworkServiceDeleteResponseSchema.infer

export const NetworkServiceDeleteResponsePartialSchema = type(
  type(
    type(type(P2PNetworkServicePartialSchema).and({ type: "'p2p_vc'" })).or(
      type(P2MPNetworkServicePartialSchema).and({ type: "'p2mp_vc'" }),
    ),
  ).or(type(MP2MPNetworkServicePartialSchema).and({ type: "'mp2mp_vc'" })),
)
  .or(type(CloudNetworkServicePartialSchema).and({ type: "'cloud_vc'" }))
  .describe('Polymorphic Network Service Request')

export type NetworkServiceDeleteResponsePartialSchema =
  typeof NetworkServiceDeleteResponsePartialSchema.infer

export const NetworkServicePartialSchema = type(
  type(
    type(
      type(type(ExchangeLanNetworkServicePartialSchema).and({ type: "'exchange_lan'" })).or(
        type(P2PNetworkServicePartialSchema).and({ type: "'p2p_vc'" }),
      ),
    ).or(type(P2MPNetworkServicePartialSchema).and({ type: "'p2mp_vc'" })),
  ).or(type(MP2MPNetworkServicePartialSchema).and({ type: "'mp2mp_vc'" })),
)
  .or(type(CloudNetworkServicePartialSchema).and({ type: "'cloud_vc'" }))
  .describe('Polymorphic Network Services')

export type NetworkServicePartialSchema = typeof NetworkServicePartialSchema.infer

export const P2PNetworkServiceRequestPartialSchema = type({
  'billing_account?': type('string').describe(
    'An account requires billing_information to be used as a `billing_account`.',
  ),
  'consuming_account?': type('string').describe(
    'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
  ),
  'contract_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe(
      'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
    ),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'joining_member_account?': type('string').describe(
    'The account of the B-side member joining the virtual circuit.\n',
  ),
  'managing_account?': type('string').describe(
    'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
  ),
  'product_offering?': 'string',
  'purchase_order?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('Purchase Order ID which will be displayed on the invoice.\n'),
  type: 'string',
}).describe('P2P Network Service Request')

export type P2PNetworkServiceRequestPartialSchema =
  typeof P2PNetworkServiceRequestPartialSchema.infer

export const P2PNetworkServiceRequestSchema = type(P2PNetworkServiceRequestPartialSchema).and(
  type({
    product_offering: 'unknown',
    managing_account: 'unknown',
    consuming_account: 'unknown',
    billing_account: 'unknown',
    joining_member_account: 'unknown',
    type: 'unknown',
  }),
)

export type P2PNetworkServiceRequestSchema = typeof P2PNetworkServiceRequestSchema.infer

export const P2MPNetworkServiceRequestPartialSchema = type({
  'billing_account?': type('string').describe(
    'An account requires billing_information to be used as a `billing_account`.',
  ),
  'consuming_account?': type('string').describe(
    'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
  ),
  'contract_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe(
      'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
    ),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'managing_account?': type('string').describe(
    'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
  ),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe('Name of the point to multi-point virtual circuit.'),
  'product_offering?': 'string',
  'public?': type('boolean').describe(
    'A public p2mp network service can be joined\nby everyone on the exchange unless denied by\na member-joining-rule.\n\nPublic network services are visible to other\nmembers of the IXP, however only `name`, `type`,\n`product_offering`, `consuming_account` and\n`managing_account` are made\navailable.\n\nOther required fields are redacted.',
  ),
  'purchase_order?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('Purchase Order ID which will be displayed on the invoice.\n'),
  type: 'string',
}).describe('P2MP Network Service Request')

export type P2MPNetworkServiceRequestPartialSchema =
  typeof P2MPNetworkServiceRequestPartialSchema.infer

export const P2MPNetworkServiceRequestSchema = type(P2MPNetworkServiceRequestPartialSchema).and(
  type({
    product_offering: 'unknown',
    managing_account: 'unknown',
    consuming_account: 'unknown',
    billing_account: 'unknown',
    name: 'unknown',
    type: 'unknown',
  }),
)

export type P2MPNetworkServiceRequestSchema = typeof P2MPNetworkServiceRequestSchema.infer

export const NetworkServiceRequestSchema = type(
  type(
    type(type(P2PNetworkServiceRequestSchema).and({ type: "'p2p_vc'" })).or(
      type(P2MPNetworkServiceRequestSchema).and({ type: "'p2mp_vc'" }),
    ),
  ).or(type(MP2MPNetworkServiceRequestSchema).and({ type: "'mp2mp_vc'" })),
)
  .or(type(CloudNetworkServiceRequestSchema).and({ type: "'cloud_vc'" }))
  .describe('Polymorphic Network Service Request')

export type NetworkServiceRequestSchema = typeof NetworkServiceRequestSchema.infer

export const NetworkServiceRequestPartialSchema = type(
  type(
    type(type(P2PNetworkServiceRequestPartialSchema).and({ type: "'p2p_vc'" })).or(
      type(P2MPNetworkServiceRequestPartialSchema).and({ type: "'p2mp_vc'" }),
    ),
  ).or(type(MP2MPNetworkServiceRequestPartialSchema).and({ type: "'mp2mp_vc'" })),
)
  .or(type(CloudNetworkServiceRequestPartialSchema).and({ type: "'cloud_vc'" }))
  .describe('Polymorphic Network Service Request')

export type NetworkServiceRequestPartialSchema = typeof NetworkServiceRequestPartialSchema.infer

export const OwnablePartialSchema = type({
  'consuming_account?': type('string').describe(
    'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
  ),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'managing_account?': type('string').describe(
    'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
  ),
}).describe('Ownable')

export type OwnablePartialSchema = typeof OwnablePartialSchema.infer

export const OwnableSchema = type(OwnablePartialSchema).and(
  type({ managing_account: 'unknown', consuming_account: 'unknown' }),
)

export type OwnableSchema = typeof OwnableSchema.infer

export const P2MPNetworkProductOfferingPartialSchema = type({
  'bandwidth_max?': type('number.integer >= 0 | null').describe(
    'When not `null`, this value enforces a mandatory\nrate limit for all network service configs.',
  ),
  'bandwidth_min?': type('number.integer >= 0 | null').describe(
    'When configuring access to the network service, at least\nthis `capacity` must be provided.',
  ),
  'display_name?': type('string').narrow(
    (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
  ),
  'downgrade_allowed?': type('boolean').describe(
    'Indicates if the service can be migrated to\na lower bandwidth.',
  ),
  'handover_metro_area?': type('string').describe(
    'Id of the `MetroArea`. The network service will be\naccessed from this metro area.\n',
  ),
  'handover_metro_area_network?': type('string').describe(
    'Id of the `MetroAreaNetwork`. The service will be accessed\nthrough the handover metro area network.\n',
  ),
  'id?': type('string').narrow(
    (data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'),
  ),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 160 || ctx.mustBe('at most 160 characters'))
    .describe('Name of the product'),
  'physical_port_speed?': type('number.integer >= 0 | null').describe(
    'If the service is dependent on the speed of\nthe physical port this field denotes the speed.',
  ),
  'provider_vlans?': type("'single' | 'multi'").describe(
    'The `NetworkService` provides `single` or `multi`ple vlans.',
  ),
  'resource_type?': type(
    "'connection' | 'demarc' | 'network_service' | 'network_service_config'",
  ).describe('The resource type refers to an ix-api resource.\n'),
  'service_metro_area?': type('string').describe(
    'Id of the `MetroArea`. The service is delivered\nin this metro area.\n',
  ),
  'service_metro_area_network?': type('string').describe(
    'Id of the `MetroAreaNetwork`.\nThe service is directly provided on the metro area network.\n',
  ),
  'service_provider?': type('string').describe('The name of the provider providing the service.\n'),
  type: 'string',
  'upgrade_allowed?': type('boolean').describe(
    'Indicates if the service can be migrated to\na higher bandwidth.',
  ),
}).describe('P2MP Network Product Offering')

export type P2MPNetworkProductOfferingPartialSchema =
  typeof P2MPNetworkProductOfferingPartialSchema.infer

export const P2MPNetworkProductOfferingSchema = type(P2MPNetworkProductOfferingPartialSchema).and(
  type({
    id: 'unknown',
    name: 'unknown',
    display_name: 'unknown',
    provider_vlans: 'unknown',
    resource_type: 'unknown',
    handover_metro_area_network: 'unknown',
    handover_metro_area: 'unknown',
    service_metro_area_network: 'unknown',
    service_metro_area: 'unknown',
    bandwidth_min: 'unknown',
    bandwidth_max: 'unknown',
    physical_port_speed: 'unknown',
    service_provider: 'unknown',
    downgrade_allowed: 'unknown',
    upgrade_allowed: 'unknown',
    type: 'unknown',
  }),
)

export type P2MPNetworkProductOfferingSchema = typeof P2MPNetworkProductOfferingSchema.infer

export const P2MPNetworkServiceConfigUpdatePartialSchema = type({
  'billing_account?': type('string').describe(
    'An account requires billing_information to be used as a `billing_account`.',
  ),
  'capacity?': type('number.integer >= 1 | null').describe(
    'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
  ),
  'connection?': type('string').describe(
    'The id of the connection to use for this `NetworkServiceConfig`.',
  ),
  'consuming_account?': type('string').describe(
    'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
  ),
  'contract_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe(
      'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
    ),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'managing_account?': type('string').describe(
    'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
  ),
  'network_feature_configs?': type('string[]').describe(
    'A list of ids of `NetworkFeatureConfig`s.\n',
  ),
  'purchase_order?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('Purchase Order ID which will be displayed on the invoice.\n'),
  'role?': type("'root' | 'leaf'").describe(
    'A `leaf` can only reach roots and is\nisolated from other leafs. A `root` can\nreach any other point in the virtual circuit\nincluding other roots.',
  ),
  'role_assignments?': type('string[]').describe(
    'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
  ),
  type: 'string',
  'vlan_config?': VlanConfigSchema,
}).describe('P2MP Network Service Config Update')

export type P2MPNetworkServiceConfigUpdatePartialSchema =
  typeof P2MPNetworkServiceConfigUpdatePartialSchema.infer

export const P2MPNetworkServiceConfigUpdateSchema = type(
  P2MPNetworkServiceConfigUpdatePartialSchema,
).and(
  type({
    managing_account: 'unknown',
    consuming_account: 'unknown',
    vlan_config: 'unknown',
    billing_account: 'unknown',
    role_assignments: 'unknown',
    connection: 'unknown',
    type: 'unknown',
  }),
)

export type P2MPNetworkServiceConfigUpdateSchema = typeof P2MPNetworkServiceConfigUpdateSchema.infer

export const P2PNetworkProductOfferingPartialSchema = type({
  'bandwidth_max?': type('number.integer >= 0 | null').describe(
    'When not `null`, this value enforces a mandatory\nrate limit for all network service configs.',
  ),
  'bandwidth_min?': type('number.integer >= 0 | null').describe(
    'When configuring access to the network service, at least\nthis `capacity` must be provided.',
  ),
  'display_name?': type('string').narrow(
    (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
  ),
  'downgrade_allowed?': type('boolean').describe(
    'Indicates if the service can be migrated to\na lower bandwidth.',
  ),
  'handover_metro_area?': type('string').describe(
    'Id of the `MetroArea`. The network service will be\naccessed from this metro area.\n',
  ),
  'handover_metro_area_network?': type('string').describe(
    'Id of the `MetroAreaNetwork`. The service will be accessed\nthrough the handover metro area network.\n',
  ),
  'id?': type('string').narrow(
    (data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'),
  ),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 160 || ctx.mustBe('at most 160 characters'))
    .describe('Name of the product'),
  'physical_port_speed?': type('number.integer >= 0 | null').describe(
    'If the service is dependent on the speed of\nthe physical port this field denotes the speed.',
  ),
  'provider_vlans?': type("'single' | 'multi'").describe(
    'The `NetworkService` provides `single` or `multi`ple vlans.',
  ),
  'resource_type?': type(
    "'connection' | 'demarc' | 'network_service' | 'network_service_config'",
  ).describe('The resource type refers to an ix-api resource.\n'),
  'service_metro_area?': type('string').describe(
    'Id of the `MetroArea`. The service is delivered\nin this metro area.\n',
  ),
  'service_metro_area_network?': type('string').describe(
    'Id of the `MetroAreaNetwork`.\nThe service is directly provided on the metro area network.\n',
  ),
  'service_provider?': type('string').describe('The name of the provider providing the service.\n'),
  type: 'string',
  'upgrade_allowed?': type('boolean').describe(
    'Indicates if the service can be migrated to\na higher bandwidth.',
  ),
}).describe('P2P Network Product Offering')

export type P2PNetworkProductOfferingPartialSchema =
  typeof P2PNetworkProductOfferingPartialSchema.infer

export const P2PNetworkProductOfferingSchema = type(P2PNetworkProductOfferingPartialSchema).and(
  type({
    id: 'unknown',
    name: 'unknown',
    display_name: 'unknown',
    provider_vlans: 'unknown',
    resource_type: 'unknown',
    handover_metro_area_network: 'unknown',
    handover_metro_area: 'unknown',
    service_metro_area_network: 'unknown',
    service_metro_area: 'unknown',
    bandwidth_min: 'unknown',
    bandwidth_max: 'unknown',
    physical_port_speed: 'unknown',
    service_provider: 'unknown',
    downgrade_allowed: 'unknown',
    upgrade_allowed: 'unknown',
    type: 'unknown',
  }),
)

export type P2PNetworkProductOfferingSchema = typeof P2PNetworkProductOfferingSchema.infer

export const PointOfPresencePartialSchema = type({
  'devices?': 'string[]',
  'facility?': 'string',
  'id?': type('string').narrow(
    (data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'),
  ),
  'metro_area_network?': 'string',
  'name?': type('string').narrow(
    (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
  ),
}).describe('Point Of Presence')

export type PointOfPresencePartialSchema = typeof PointOfPresencePartialSchema.infer

export const PointOfPresenceSchema = type(PointOfPresencePartialSchema).and(
  type({
    name: 'unknown',
    facility: 'unknown',
    metro_area_network: 'unknown',
    devices: 'unknown',
    id: 'unknown',
  }),
)

export type PointOfPresenceSchema = typeof PointOfPresenceSchema.infer

export const PortPartialSchema = type({
  'billing_account?': type('string').describe(
    'An account requires billing_information to be used as a `billing_account`.',
  ),
  'connection?': 'string | null',
  'consuming_account?': type('string').describe(
    'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
  ),
  'contract_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe(
      'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
    ),
  'device?': type('string').describe('The device the port.\n'),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'id?': type('string').narrow(
    (data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'),
  ),
  'managing_account?': type('string').describe(
    'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
  ),
  'media_type?': type('string')
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe(
      "The media type of the port.\nQuery the device's capabilities for available types.\n",
    ),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('Name of the port (set by the exchange)'),
  'pop?': type('string').describe('Same as the `pop` of the `device`.\n'),
  'purchase_order?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('Purchase Order ID which will be displayed on the invoice.\n'),
  'role_assignments?': type('string[]').describe(
    'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
  ),
  'speed?': 'number.integer >= 0 | null',
  'state?':
    "'requested' | 'allocated' | 'testing' | 'production' | 'production_change_pending' | 'decommission_requested' | 'decommissioned' | 'archived' | 'error' | 'operator' | 'scheduled'",
  'status?': type(StatusSchema).array(),
}).describe('Port')

export type PortPartialSchema = typeof PortPartialSchema.infer

export const PortSchema = type(PortPartialSchema).and(
  type({
    state: 'unknown',
    managing_account: 'unknown',
    consuming_account: 'unknown',
    billing_account: 'unknown',
    role_assignments: 'unknown',
    id: 'unknown',
    media_type: 'unknown',
    device: 'unknown',
    pop: 'unknown',
  }),
)

export type PortSchema = typeof PortSchema.infer

export const PortRequestPartialSchema = type({
  'billing_account?': type('string').describe(
    'An account requires billing_information to be used as a `billing_account`.',
  ),
  'connection?': 'string | null',
  'consuming_account?': type('string').describe(
    'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
  ),
  'contract_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe(
      'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
    ),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'managing_account?': type('string').describe(
    'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
  ),
  'media_type?': type('string')
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe(
      "The media type of the interface.\nSee the device's capabilities to see what types\nare available.\n",
    ),
  'pop?': type('string').describe('Same as the `pop` of the `device`.\n'),
  'purchase_order?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('Purchase Order ID which will be displayed on the invoice.\n'),
  'role_assignments?': type('string[]').describe(
    'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
  ),
  'speed?': 'number.integer >= 0 | null',
}).describe('Port Request')

export type PortRequestPartialSchema = typeof PortRequestPartialSchema.infer

export const PortRequestSchema = type(PortRequestPartialSchema).and(
  type({
    managing_account: 'unknown',
    consuming_account: 'unknown',
    billing_account: 'unknown',
    role_assignments: 'unknown',
    pop: 'unknown',
    media_type: 'unknown',
  }),
)

export type PortRequestSchema = typeof PortRequestSchema.infer

export const PortUpdatePartialSchema = type({
  'billing_account?': type('string').describe(
    'An account requires billing_information to be used as a `billing_account`.',
  ),
  'connection?': 'string | null',
  'consuming_account?': type('string').describe(
    'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
  ),
  'contract_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe(
      'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
    ),
  'external_ref?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
    ),
  )
    .or('null')
    .describe('Reference field, free to use for the API user.'),
  'managing_account?': type('string').describe(
    'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
  ),
  'purchase_order?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('Purchase Order ID which will be displayed on the invoice.\n'),
  'role_assignments?': type('string[]').describe(
    'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
  ),
  'speed?': 'number.integer >= 0 | null',
}).describe('Port Update')

export type PortUpdatePartialSchema = typeof PortUpdatePartialSchema.infer

export const PortUpdateSchema = type(PortUpdatePartialSchema).and(
  type({
    managing_account: 'unknown',
    consuming_account: 'unknown',
    billing_account: 'unknown',
    role_assignments: 'unknown',
  }),
)

export type PortUpdateSchema = typeof PortUpdateSchema.infer

export const ProblemResponsePartialSchema = type({
  'detail?': type('string').describe(
    'A human-readable explanation specific to this\noccurrence of the problem.',
  ),
  'instance?': type('string').describe(
    'A URI reference that identifies the specific\noccurrence of the problem.  It may or may not yield\nfurther information if dereferenced.',
  ),
  'status?': type('number.integer >= 100').describe(
    'The HTTP status code ([RFC7231], Section 6)\ngenerated by the origin server for this occurrence\nof the problem.',
  ),
  'title?': type('string').describe(
    'A short, human-readable summary of the problem type.\n\nIt SHOULD NOT change from occurrence to\noccurrence of the problem, except for purposes\nof localization (e.g., using proactive content\nnegotiation; see [RFC7231], Section 3.4).\n',
  ),
  'type?': type('string').describe(
    'A URI reference (see RFC3986) that identifies the\nproblem type.\n\nThis specification encourages that, when\ndereferenced, it provide human-readable documentation\nfor the problem type (e.g., using HTML\n[W3C.REC-html5-20141028]).\n\nWhen this member is not present, its value is assumed\nto be "about:blank".\n',
  ),
}).describe('Encodes a problem into an appropriate response body.')

export type ProblemResponsePartialSchema = typeof ProblemResponsePartialSchema.infer

export const ProblemResponseSchema = type(ProblemResponsePartialSchema).and(
  type({ type: 'unknown' }),
)

export type ProblemResponseSchema = typeof ProblemResponseSchema.infer

export const ProductOfferingSchema = type(
  type(
    type(
      type(type(ExchangeLanNetworkProductOfferingSchema).and({ type: "'exchange_lan'" })).or(
        type(P2PNetworkProductOfferingSchema).and({ type: "'p2p_vc'" }),
      ),
    ).or(type(MP2MPNetworkProductOfferingSchema).and({ type: "'mp2mp_vc'" })),
  ).or(type(P2MPNetworkProductOfferingSchema).and({ type: "'p2mp_vc'" })),
)
  .or(type(CloudNetworkProductOfferingSchema).and({ type: "'cloud_vc'" }))
  .describe('Polymorphic Product Offering')

export type ProductOfferingSchema = typeof ProductOfferingSchema.infer

export const ProductOfferingPartialSchema = type(
  type(
    type(
      type(type(ExchangeLanNetworkProductOfferingPartialSchema).and({ type: "'exchange_lan'" })).or(
        type(P2PNetworkProductOfferingPartialSchema).and({ type: "'p2p_vc'" }),
      ),
    ).or(type(MP2MPNetworkProductOfferingPartialSchema).and({ type: "'mp2mp_vc'" })),
  ).or(type(P2MPNetworkProductOfferingPartialSchema).and({ type: "'p2mp_vc'" })),
)
  .or(type(CloudNetworkProductOfferingPartialSchema).and({ type: "'cloud_vc'" }))
  .describe('Polymorphic Product Offering')

export type ProductOfferingPartialSchema = typeof ProductOfferingPartialSchema.infer

export const RateLimitedNetworkServiceConfigPartialSchema = type({
  'capacity?': type('number.integer >= 1 | null').describe(
    'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
  ),
}).describe('Rate limited network services include a capacity\nproperty.')

export type RateLimitedNetworkServiceConfigPartialSchema =
  typeof RateLimitedNetworkServiceConfigPartialSchema.infer

export const RateLimitedNetworkServiceConfigSchema = type(
  RateLimitedNetworkServiceConfigPartialSchema,
).and(type({}))

export type RateLimitedNetworkServiceConfigSchema =
  typeof RateLimitedNetworkServiceConfigSchema.infer

export const RefreshTokenRequestPartialSchema = type({ 'refresh_token?': 'string' }).describe(
  'RefreshTokenRequest',
)

export type RefreshTokenRequestPartialSchema = typeof RefreshTokenRequestPartialSchema.infer

export const RefreshTokenRequestSchema = type(RefreshTokenRequestPartialSchema).and(
  type({ refresh_token: 'unknown' }),
)

export type RefreshTokenRequestSchema = typeof RefreshTokenRequestSchema.infer

export const RolePartialSchema = type({
  'id?': 'string',
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('The name of the role.\n'),
  'required_fields?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'),
    ),
  )
    .array()
    .describe('A list of required field names.\n'),
}).describe('A role for a contact')

export type RolePartialSchema = typeof RolePartialSchema.infer

export const RoleSchema = type(RolePartialSchema).and(
  type({ name: 'unknown', required_fields: 'unknown', id: 'unknown' }),
)

export type RoleSchema = typeof RoleSchema.infer

export const RoleAssignmentPartialSchema = type({
  'contact?': type('string').describe('The `id` of a contact the role is assigned to.\n'),
  'id?': 'string',
  'role?': type('string').describe('The `id` of a role the contact is assigned to.\n'),
}).describe('A role assignment for a contact')

export type RoleAssignmentPartialSchema = typeof RoleAssignmentPartialSchema.infer

export const RoleAssignmentSchema = type(RoleAssignmentPartialSchema).and(
  type({ role: 'unknown', contact: 'unknown', id: 'unknown' }),
)

export type RoleAssignmentSchema = typeof RoleAssignmentSchema.infer

export const RoleAssignmentRequestPartialSchema = type({
  'contact?': type('string').describe('The `id` of a contact the role is assigned to.\n'),
  'role?': type('string').describe('The `id` of a role the contact is assigned to.\n'),
}).describe('A role assignment request')

export type RoleAssignmentRequestPartialSchema = typeof RoleAssignmentRequestPartialSchema.infer

export const RoleAssignmentRequestSchema = type(RoleAssignmentRequestPartialSchema).and(
  type({ role: 'unknown', contact: 'unknown' }),
)

export type RoleAssignmentRequestSchema = typeof RoleAssignmentRequestSchema.infer

export const RoleAssignmentUpdatePartialSchema = type({
  'contact?': type('string').describe('The `id` of a contact the role is assigned to.\n'),
  'role?': type('string').describe('The `id` of a role the contact is assigned to.\n'),
}).describe('A role assignemnt update')

export type RoleAssignmentUpdatePartialSchema = typeof RoleAssignmentUpdatePartialSchema.infer

export const RoleAssignmentUpdateSchema = type(RoleAssignmentUpdatePartialSchema).and(
  type({ role: 'unknown', contact: 'unknown' }),
)

export type RoleAssignmentUpdateSchema = typeof RoleAssignmentUpdateSchema.infer

export const RoleRequestPartialSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('The name of the role.\n'),
  'required_fields?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'),
    ),
  )
    .array()
    .describe('A list of required field names.\n'),
}).describe('A new role')

export type RoleRequestPartialSchema = typeof RoleRequestPartialSchema.infer

export const RoleRequestSchema = type(RoleRequestPartialSchema).and(
  type({ name: 'unknown', required_fields: 'unknown' }),
)

export type RoleRequestSchema = typeof RoleRequestSchema.infer

export const RoleUpdatePartialSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('The name of the role.\n'),
  'required_fields?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'),
    ),
  )
    .array()
    .describe('A list of required field names.\n'),
}).describe('A role update')

export type RoleUpdatePartialSchema = typeof RoleUpdatePartialSchema.infer

export const RoleUpdateSchema = type(RoleUpdatePartialSchema).and(
  type({ name: 'unknown', required_fields: 'unknown' }),
)

export type RoleUpdateSchema = typeof RoleUpdateSchema.infer

export const StatefulPartialSchema = type({
  'state?':
    "'requested' | 'allocated' | 'testing' | 'production' | 'production_change_pending' | 'decommission_requested' | 'decommissioned' | 'archived' | 'error' | 'operator' | 'scheduled'",
  'status?': type(StatusSchema).array(),
}).describe('A stateful object')

export type StatefulPartialSchema = typeof StatefulPartialSchema.infer

export const StatefulSchema = type(StatefulPartialSchema).and(type({ state: 'unknown' }))

export type StatefulSchema = typeof StatefulSchema.infer

export const VlanConfigPartialSchema = type(
  type(type(VLanConfigDot1QPartialSchema).and({ vlan_type: "'dot1q'" })).or(
    type(VLanConfigQinQPartialSchema).and({ vlan_type: "'qinq'" }),
  ),
)
  .or(type(VLanConfigPortPartialSchema).and({ vlan_type: "'port'" }))
  .describe('The vlan configuration defines how the service\nis made available on the connection.')

export type VlanConfigPartialSchema = typeof VlanConfigPartialSchema.infer
