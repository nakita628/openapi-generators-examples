import * as z from 'zod'

export const AddressPartialSchema = z
  .object({
    country: z
      .string()
      .max(2)
      .meta({ description: 'ISO 3166-1 alpha-2 country code, for example DE', examples: ['US'] })
      .exactOptional(),
    locality: z
      .string()
      .max(40)
      .meta({
        description: 'The locality/city. For example, Mountain View.',
        examples: ['Mountain View'],
      })
      .exactOptional(),
    post_office_box_number: z
      .string()
      .max(80)
      .nullable()
      .meta({
        description: 'The post office box number for PO box addresses.',
        examples: ['2335232'],
      })
      .exactOptional(),
    postal_code: z
      .string()
      .max(24)
      .meta({ description: 'A postal code. For example, 9404', examples: ['9409'] })
      .exactOptional(),
    region: z
      .string()
      .max(80)
      .nullable()
      .meta({ description: 'The region. For example, CA', examples: ['CA'] })
      .exactOptional(),
    street_address: z
      .string()
      .max(80)
      .meta({
        description: 'The street address. For example, 1600 Amphitheatre Pkwy.',
        examples: ['1600 Amphitheatre Pkwy.'],
      })
      .exactOptional(),
  })
  .meta({ description: '' })

export type AddressPartialSchema = z.infer<typeof AddressPartialSchema>

export const AddressSchema = z.intersection(
  AddressPartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      ['country', 'locality', 'postal_code', 'street_address'].every((key) => key in val),
    ),
)

export type AddressSchema = z.infer<typeof AddressSchema>

export const BillingInformationPartialSchema = z
  .object({
    address: AddressSchema.exactOptional(),
    name: z
      .string()
      .max(80)
      .meta({
        description: 'Name of the organisation receiving invoices.\n',
        examples: ['Moonoc Network Services LLS.'],
      })
      .exactOptional(),
    vat_number: z
      .string()
      .min(2)
      .max(20)
      .nullable()
      .meta({
        description: 'Value-added tax number, required for\neuropean reverse charge system.\n',
        examples: ['UK2300000042'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Optional information required for issuing invoices.\nOnly accounts with `billing_information` present can be used\nas a `billing_account`.',
  })

export type BillingInformationPartialSchema = z.infer<typeof BillingInformationPartialSchema>

export const BillingInformationSchema = z.intersection(
  BillingInformationPartialSchema,
  z.looseObject({}).refine((val) => ['name', 'address'].every((key) => key in val)),
)

export type BillingInformationSchema = z.infer<typeof BillingInformationSchema>

export const StatusPartialSchema = z
  .object({
    attrs: z.object({}).exactOptional(),
    message: z.string().exactOptional(),
    severity: z
      .int32()
      .min(0)
      .max(7)
      .meta({
        description:
          'We are using syslog severity levels: 0 = Emergency,\n1 = Alert, 2 = Critical, 3 = Error, 4 = Warning,\n5 = Notice, 6 = Informational, 7 = Debug.\n',
        examples: [2],
      })
      .exactOptional(),
    tag: z.string().exactOptional(),
    timestamp: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ description: 'Status Message' })

export type StatusPartialSchema = z.infer<typeof StatusPartialSchema>

export const StatusSchema = z.intersection(
  StatusPartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      ['severity', 'tag', 'message', 'attrs', 'timestamp'].every((key) => key in val),
    ),
)

export type StatusSchema = z.infer<typeof StatusSchema>

export const AccountPartialSchema = z
  .object({
    address: AddressSchema.exactOptional(),
    billing_information: BillingInformationSchema.exactOptional(),
    discoverable: z
      .boolean()
      .default(false)
      .meta({
        description:
          'The account will be included for all members of the\nix in the list of accounts.\n\nOnly `id`, `name` and `present_in_metro_area_networks`\nare provided to other members.',
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(80)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    id: z.string().max(80).exactOptional(),
    legal_name: z
      .string()
      .max(80)
      .nullable()
      .meta({
        description:
          "Legal name of the organisation.\nOnly required when it's different from the account name.\n",
        examples: ['Moon Network Services LLS.'],
      })
      .exactOptional(),
    managing_account: z
      .string()
      .nullable()
      .meta({
        description:
          'The `id` of a managing account. Can be used for creating\na customer hierachy.\n',
        examples: ['IX:Account:231'],
      })
      .exactOptional(),
    metro_area_network_presence: z
      .array(z.string())
      .meta({
        description:
          'Informal list of `MetroAreaNetwork` ids, indicating the\npresence to other accounts.\nThe list is maintained by the account and can be empty.\n',
        examples: [['14021', '12939']],
      })
      .exactOptional(),
    name: z
      .string()
      .max(80)
      .meta({
        description: 'Name of the account, how it gets represented\nin e.g. a "customers list".\n',
        examples: ['Moonpeer Inc.'],
      })
      .exactOptional(),
    state: z
      .enum([
        'requested',
        'allocated',
        'testing',
        'production',
        'production_change_pending',
        'decommission_requested',
        'decommissioned',
        'archived',
        'error',
        'operator',
        'scheduled',
      ])
      .exactOptional(),
    status: z.array(StatusSchema).exactOptional(),
  })
  .meta({ description: 'Account' })

export type AccountPartialSchema = z.infer<typeof AccountPartialSchema>

export const AccountSchema = z.intersection(
  AccountPartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      ['state', 'name', 'metro_area_network_presence', 'id'].every((key) => key in val),
    ),
)

export type AccountSchema = z.infer<typeof AccountSchema>

export const AccountRequestPartialSchema = z
  .object({
    address: AddressSchema.exactOptional(),
    billing_information: BillingInformationSchema.exactOptional(),
    discoverable: z
      .boolean()
      .default(false)
      .meta({
        description:
          'The account will be included for all members of the\nix in the list of accounts.\n\nOnly `id`, `name` and `present_in_metro_area_networks`\nare provided to other members.',
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(80)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    legal_name: z
      .string()
      .max(80)
      .nullable()
      .meta({
        description:
          "Legal name of the organisation.\nOnly required when it's different from the account name.\n",
        examples: ['Moon Network Services LLS.'],
      })
      .exactOptional(),
    managing_account: z
      .string()
      .nullable()
      .meta({
        description:
          'The `id` of a managing account. Can be used for creating\na customer hierachy.\n',
        examples: ['IX:Account:231'],
      })
      .exactOptional(),
    metro_area_network_presence: z
      .array(z.string())
      .default([])
      .meta({
        description:
          'Informal list of `MetroAreaNetwork` ids, indicating the\npresence to other accounts.\nThe list is maintained by the account and can be empty.\n',
        examples: [['14021', '12939']],
      })
      .exactOptional(),
    name: z
      .string()
      .max(80)
      .meta({
        description: 'Name of the account, how it gets represented\nin e.g. a "customers list".\n',
        examples: ['Moonpeer Inc.'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Account Request' })

export type AccountRequestPartialSchema = z.infer<typeof AccountRequestPartialSchema>

export const AccountRequestSchema = z.intersection(
  AccountRequestPartialSchema,
  z.looseObject({}).refine((val) => ['name', 'address'].every((key) => key in val)),
)

export type AccountRequestSchema = z.infer<typeof AccountRequestSchema>

export const AccountUpdatePartialSchema = z
  .object({
    address: AddressSchema.exactOptional(),
    billing_information: BillingInformationSchema.exactOptional(),
    discoverable: z
      .boolean()
      .default(false)
      .meta({
        description:
          'The account will be included for all members of the\nix in the list of accounts.\n\nOnly `id`, `name` and `present_in_metro_area_networks`\nare provided to other members.',
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(80)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    legal_name: z
      .string()
      .max(80)
      .nullable()
      .meta({
        description:
          "Legal name of the organisation.\nOnly required when it's different from the account name.\n",
        examples: ['Moon Network Services LLS.'],
      })
      .exactOptional(),
    managing_account: z
      .string()
      .nullable()
      .meta({
        description:
          'The `id` of a managing account. Can be used for creating\na customer hierachy.\n',
        examples: ['IX:Account:231'],
      })
      .exactOptional(),
    metro_area_network_presence: z
      .array(z.string())
      .meta({
        description:
          'Informal list of `MetroAreaNetwork` ids, indicating the\npresence to other accounts.\nThe list is maintained by the account and can be empty.\n',
        examples: [['14021', '12939']],
      })
      .exactOptional(),
    name: z
      .string()
      .max(80)
      .meta({
        description: 'Name of the account, how it gets represented\nin e.g. a "customers list".\n',
        examples: ['Moonpeer Inc.'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Account Update Request' })

export type AccountUpdatePartialSchema = z.infer<typeof AccountUpdatePartialSchema>

export const AccountUpdateSchema = z.intersection(
  AccountUpdatePartialSchema,
  z
    .looseObject({})
    .refine((val) => ['name', 'metro_area_network_presence', 'address'].every((key) => key in val)),
)

export type AccountUpdateSchema = z.infer<typeof AccountUpdateSchema>

export const AllowMemberJoiningRulePartialSchema = z
  .object({
    capacity_max: z
      .int()
      .min(1)
      .nullable()
      .meta({
        description:
          'An optional rate limit which has precedence over\nthe capacity set in the network service config.',
      })
      .exactOptional(),
    capacity_min: z
      .int()
      .min(1)
      .nullable()
      .meta({ description: 'Require an optional minimum capacity to join\nthe network service.' })
      .exactOptional(),
    consuming_account: z
      .string()
      .meta({
        description:
          'The `id` of the account to which access to the\nnetwork service should be granted or denied.\n',
        examples: ['2381982'],
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    id: z.string().exactOptional(),
    managing_account: z
      .string()
      .meta({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      })
      .exactOptional(),
    network_service: z.string().exactOptional(),
    type: z.string().meta({ examples: ['allow'] }),
  })
  .meta({ description: 'A rule for members joining a private vlan' })

export type AllowMemberJoiningRulePartialSchema = z.infer<
  typeof AllowMemberJoiningRulePartialSchema
>

export const AllowMemberJoiningRuleSchema = z.intersection(
  AllowMemberJoiningRulePartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      ['managing_account', 'consuming_account', 'id', 'network_service', 'type'].every(
        (key) => key in val,
      ),
    ),
)

export type AllowMemberJoiningRuleSchema = z.infer<typeof AllowMemberJoiningRuleSchema>

export const AllowMemberJoiningRuleRequestPartialSchema = z
  .object({
    capacity_max: z
      .int()
      .min(1)
      .nullable()
      .meta({
        description:
          'An optional rate limit which has precedence over\nthe capacity set in the network service config.',
      })
      .exactOptional(),
    capacity_min: z
      .int()
      .min(1)
      .nullable()
      .meta({ description: 'Require an optional minimum capacity to join\nthe network service.' })
      .exactOptional(),
    consuming_account: z
      .string()
      .meta({
        description:
          'The `id` of the account to which access to the\nnetwork service should be granted or denied.\n',
        examples: ['2381982'],
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    managing_account: z
      .string()
      .meta({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      })
      .exactOptional(),
    network_service: z.string().exactOptional(),
    type: z.string().meta({ examples: ['allow'] }),
  })
  .meta({ description: 'A new vlan member joining rule' })

export type AllowMemberJoiningRuleRequestPartialSchema = z.infer<
  typeof AllowMemberJoiningRuleRequestPartialSchema
>

export const AllowMemberJoiningRuleRequestSchema = z.intersection(
  AllowMemberJoiningRuleRequestPartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      ['managing_account', 'consuming_account', 'network_service', 'type'].every(
        (key) => key in val,
      ),
    ),
)

export type AllowMemberJoiningRuleRequestSchema = z.infer<
  typeof AllowMemberJoiningRuleRequestSchema
>

export const AllowMemberJoiningRuleUpdatePartialSchema = z
  .object({
    capacity_max: z
      .int()
      .min(1)
      .nullable()
      .meta({
        description:
          'An optional rate limit which has precedence over\nthe capacity set in the network service config.',
      })
      .exactOptional(),
    capacity_min: z
      .int()
      .min(1)
      .nullable()
      .meta({ description: 'Require an optional minimum capacity to join\nthe network service.' })
      .exactOptional(),
    consuming_account: z
      .string()
      .meta({
        description:
          'The `id` of the account to which access to the\nnetwork service should be granted or denied.\n',
        examples: ['2381982'],
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    managing_account: z
      .string()
      .meta({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      })
      .exactOptional(),
    type: z.string().meta({ examples: ['allow'] }),
  })
  .meta({ description: 'A vlan member joining rule update' })

export type AllowMemberJoiningRuleUpdatePartialSchema = z.infer<
  typeof AllowMemberJoiningRuleUpdatePartialSchema
>

export const AllowMemberJoiningRuleUpdateSchema = z.intersection(
  AllowMemberJoiningRuleUpdatePartialSchema,
  z
    .looseObject({})
    .refine((val) => ['managing_account', 'consuming_account', 'type'].every((key) => key in val)),
)

export type AllowMemberJoiningRuleUpdateSchema = z.infer<typeof AllowMemberJoiningRuleUpdateSchema>

export const AuthTokenPartialSchema = z
  .object({ access_token: z.string().exactOptional(), refresh_token: z.string().exactOptional() })
  .meta({ description: 'AuthToken' })

export type AuthTokenPartialSchema = z.infer<typeof AuthTokenPartialSchema>

export const AuthTokenSchema = z.intersection(
  AuthTokenPartialSchema,
  z.looseObject({}).refine((val) => ['access_token', 'refresh_token'].every((key) => key in val)),
)

export type AuthTokenSchema = z.infer<typeof AuthTokenSchema>

export const AuthTokenRequestPartialSchema = z
  .object({
    api_key: z.string().length(16).exactOptional(),
    api_secret: z.string().length(86).exactOptional(),
  })
  .meta({ description: 'AuthTokenRequest' })

export type AuthTokenRequestPartialSchema = z.infer<typeof AuthTokenRequestPartialSchema>

export const AuthTokenRequestSchema = z.intersection(
  AuthTokenRequestPartialSchema,
  z.looseObject({}).refine((val) => ['api_key', 'api_secret'].every((key) => key in val)),
)

export type AuthTokenRequestSchema = z.infer<typeof AuthTokenRequestSchema>

export const CancelablePartialSchema = z
  .object({
    charged_until: z.iso
      .date()
      .meta({
        description:
          'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      })
      .exactOptional(),
    decommission_at: z.iso
      .date()
      .meta({
        description:
          'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Service or config can be canceled' })

export type CancelablePartialSchema = z.infer<typeof CancelablePartialSchema>

export const CancelableSchema = z.intersection(CancelablePartialSchema, z.object({}))

export type CancelableSchema = z.infer<typeof CancelableSchema>

export const CancellationPolicyPartialSchema = z
  .object({
    charged_until: z.iso
      .date()
      .meta({
        description:
          'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.',
      })
      .exactOptional(),
    decommission_at: z.iso
      .date()
      .meta({
        description: 'This field denotes the first possible cancellation\ndate of the service.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Cancellation Policy' })

export type CancellationPolicyPartialSchema = z.infer<typeof CancellationPolicyPartialSchema>

export const CancellationPolicySchema = z.intersection(
  CancellationPolicyPartialSchema,
  z
    .looseObject({})
    .refine((val) => ['decommission_at', 'charged_until'].every((key) => key in val)),
)

export type CancellationPolicySchema = z.infer<typeof CancellationPolicySchema>

export const CancellationRequestPartialSchema = z
  .object({
    decommission_at: z.iso
      .date()
      .meta({
        description:
          'An optional date for scheduling the cancellation\nand service decommissioning.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Service Cancellation Request' })

export type CancellationRequestPartialSchema = z.infer<typeof CancellationRequestPartialSchema>

export const CancellationRequestSchema = z.intersection(
  CancellationRequestPartialSchema,
  z.object({}),
)

export type CancellationRequestSchema = z.infer<typeof CancellationRequestSchema>

export const CloudNetworkProductOfferingPartialSchema = z
  .object({
    bandwidth_max: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description:
          'When not `null`, this value enforces a mandatory\nrate limit for all network service configs.',
      })
      .exactOptional(),
    bandwidth_min: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description:
          'When configuring access to the network service, at least\nthis `capacity` must be provided.',
      })
      .exactOptional(),
    delivery_method: z
      .enum(['dedicated', 'shared'])
      .meta({
        description: 'The exchange delivers the service over a `shared` or `dedicated` NNI.',
      })
      .exactOptional(),
    display_name: z.string().max(256).exactOptional(),
    diversity: z
      .int()
      .min(1)
      .meta({
        description:
          'The service can be delivered over multiple handovers from\nthe exchange to the `service_provider`.\nThe `diversity` denotes the number of handovers between the\nexchange and the service provider. A value of two signals a\nredundant service.\n\nOnly one network service configuration for each `handover` and\n`cloud_vlan` can be created.',
      })
      .exactOptional(),
    downgrade_allowed: z
      .boolean()
      .meta({ description: 'Indicates if the service can be migrated to\na lower bandwidth.' })
      .exactOptional(),
    handover_metro_area: z
      .string()
      .meta({
        description:
          'Id of the `MetroArea`. The network service will be\naccessed from this metro area.\n',
        examples: ['met:29381993:NYC'],
      })
      .exactOptional(),
    handover_metro_area_network: z
      .string()
      .meta({
        description:
          'Id of the `MetroAreaNetwork`. The service will be accessed\nthrough the handover metro area network.\n',
        examples: ['191239810'],
      })
      .exactOptional(),
    id: z.string().max(80).exactOptional(),
    name: z.string().max(160).meta({ description: 'Name of the product' }).exactOptional(),
    physical_port_speed: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description:
          'If the service is dependent on the speed of\nthe physical port this field denotes the speed.',
      })
      .exactOptional(),
    provider_vlans: z
      .enum(['single', 'multi'])
      .meta({ description: 'The `NetworkService` provides `single` or `multi`ple vlans.' })
      .exactOptional(),
    resource_type: z
      .enum(['connection', 'demarc', 'network_service', 'network_service_config'])
      .meta({
        description: 'The resource type refers to an ix-api resource.\n',
        examples: ['network_service'],
      })
      .exactOptional(),
    service_metro_area: z
      .string()
      .meta({
        description: 'Id of the `MetroArea`. The service is delivered\nin this metro area.\n',
        examples: ['met:213913485:LON'],
      })
      .exactOptional(),
    service_metro_area_network: z
      .string()
      .meta({
        description:
          'Id of the `MetroAreaNetwork`.\nThe service is directly provided on the metro area network.\n',
        examples: ['9123843'],
      })
      .exactOptional(),
    service_provider: z
      .string()
      .meta({ description: 'The name of the provider providing the service.\n', examples: ['AWS'] })
      .exactOptional(),
    service_provider_pop: z
      .string()
      .max(16)
      .nullable()
      .meta({
        description: 'The datacenter description of the partner NNI to the\nservice provider.\n',
        examples: ['INX6'],
      })
      .exactOptional(),
    service_provider_region: z
      .string()
      .nullable()
      .meta({
        description: 'The service provider offers the network service for a\nspecific region.\n',
        examples: ['eu-central-1'],
      })
      .exactOptional(),
    service_provider_workflow: z
      .enum(['exchange_first', 'provider_first'])
      .meta({
        description:
          'When the workflow is `provider_first` the subscriber creates\na circuit with the cloud provider and provides a `cloud_key` for filtering\nthe product-offerings.\n\nIf the workflow is `exchange_first` the IX will create\nthe cloud circuit on the provider side.\n',
        examples: ['exchange_first'],
      })
      .exactOptional(),
    type: z.string().meta({ examples: ['cloud_vc'] }),
    upgrade_allowed: z
      .boolean()
      .meta({ description: 'Indicates if the service can be migrated to\na higher bandwidth.' })
      .exactOptional(),
  })
  .meta({ description: 'Cloud Network Product Offering' })

export type CloudNetworkProductOfferingPartialSchema = z.infer<
  typeof CloudNetworkProductOfferingPartialSchema
>

export const CloudNetworkProductOfferingSchema = z.intersection(
  CloudNetworkProductOfferingPartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      [
        'id',
        'name',
        'display_name',
        'provider_vlans',
        'resource_type',
        'handover_metro_area_network',
        'handover_metro_area',
        'service_metro_area_network',
        'service_metro_area',
        'bandwidth_min',
        'bandwidth_max',
        'physical_port_speed',
        'service_provider',
        'downgrade_allowed',
        'upgrade_allowed',
        'service_provider_region',
        'service_provider_pop',
        'service_provider_workflow',
        'delivery_method',
        'diversity',
        'type',
      ].every((key) => key in val),
    ),
)

export type CloudNetworkProductOfferingSchema = z.infer<typeof CloudNetworkProductOfferingSchema>

export const CloudNetworkServicePartialSchema = z
  .object({
    billing_account: z
      .string()
      .meta({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      })
      .exactOptional(),
    capacity: z
      .int()
      .min(1)
      .nullable()
      .meta({
        description:
          'The capacity of the service in Mbps. When null,\nthe maximum capacity will be used.',
      })
      .exactOptional(),
    charged_until: z.iso
      .date()
      .meta({
        description:
          'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      })
      .exactOptional(),
    cloud_key: z.string().exactOptional(),
    consuming_account: z
      .string()
      .meta({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      })
      .exactOptional(),
    contract_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description:
          'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        examples: ['contract:31824'],
      })
      .exactOptional(),
    decommission_at: z.iso
      .date()
      .meta({
        description:
          'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      })
      .exactOptional(),
    diversity: z
      .int()
      .min(1)
      .meta({
        description:
          'Same value as the corresponding `ProductOffering`.\n\nThe service can be delivered over multiple handovers from\nthe exchange to the `service_provider`.\n\nThe `diversity` denotes the number of handovers between the\nexchange and the service provider. A value of two signals a\nredundant service.\n\nOnly one network service configuration for each `handover` and\n`cloud_vlan` can be created.',
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    id: z.string().exactOptional(),
    managing_account: z
      .string()
      .meta({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      })
      .exactOptional(),
    nsc_required_contact_roles: z
      .array(z.string())
      .meta({
        description:
          'The configuration will require at least one of each of the\nspecified roles assigned to contacts.\n\nThe `RoleAssignment` is associated through the\n`role_assignments` list property of the network service configuration.',
        readOnly: true,
      })
      .exactOptional(),
    product_offering: z.string().exactOptional(),
    provider_ref: z
      .string()
      .nullable()
      .meta({
        description:
          'For a cloud network service with the exchange first\nworkflow, the `provider_ref` will be a reference\nto a resource of the cloud provider. (E.g. the UUID of\na virtual circuit.)\n\nThe `provider_ref` is managed by the exchange and its\nmeaning may vary between different cloud services.\n',
        examples: ['331050d5-76fb-498b-b72a-248520278fbd'],
      })
      .exactOptional(),
    purchase_order: z
      .string()
      .max(80)
      .default('')
      .meta({
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
      })
      .exactOptional(),
    state: z
      .enum([
        'requested',
        'allocated',
        'testing',
        'production',
        'production_change_pending',
        'decommission_requested',
        'decommissioned',
        'archived',
        'error',
        'operator',
        'scheduled',
      ])
      .exactOptional(),
    status: z.array(StatusSchema).exactOptional(),
    type: z.string().meta({ examples: ['cloud_vc'] }),
  })
  .meta({ description: 'Cloud Network Service' })

export type CloudNetworkServicePartialSchema = z.infer<typeof CloudNetworkServicePartialSchema>

export const CloudNetworkServiceSchema = z.intersection(
  CloudNetworkServicePartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      [
        'state',
        'id',
        'product_offering',
        'managing_account',
        'consuming_account',
        'billing_account',
        'cloud_key',
        'diversity',
        'provider_ref',
        'type',
      ].every((key) => key in val),
    ),
)

export type CloudNetworkServiceSchema = z.infer<typeof CloudNetworkServiceSchema>

export const VLanConfigDot1QPartialSchema = z
  .object({
    vlan: z
      .int32()
      .min(1)
      .max(4094)
      .meta({ description: 'A VLAN tag\n', examples: [23] })
      .exactOptional(),
    vlan_ethertype: z
      .enum(['0x8100', '0x88a8', '0x9100'])
      .default('0x8100')
      .meta({ description: 'The ethertype of the vlan in hexadecimal notation.' })
      .exactOptional(),
    vlan_type: z.string().meta({ examples: ['dot1q'] }),
  })
  .meta({ description: 'A Dot1Q vlan configuration' })

export type VLanConfigDot1QPartialSchema = z.infer<typeof VLanConfigDot1QPartialSchema>

export const VLanConfigDot1QSchema = z.intersection(
  VLanConfigDot1QPartialSchema,
  z.looseObject({}).refine((val) => ['vlan', 'vlan_type'].every((key) => key in val)),
)

export type VLanConfigDot1QSchema = z.infer<typeof VLanConfigDot1QSchema>

export const VLanConfigQinQPartialSchema = z
  .object({
    inner_vlan: z
      .int32()
      .min(1)
      .max(4094)
      .meta({ description: 'The inner VLAN id.\n', examples: [200] })
      .exactOptional(),
    outer_vlan: z
      .int32()
      .min(1)
      .max(4094)
      .meta({ description: 'The outer VLAN id.\n', examples: [200] })
      .exactOptional(),
    outer_vlan_ethertype: z
      .enum(['0x8100', '0x88a8', '0x9100'])
      .default('0x8100')
      .meta({ description: 'The ethertype of the outer tag in hexadecimal notation.' })
      .exactOptional(),
    vlan_type: z.string().meta({ examples: ['dot1q'] }),
  })
  .meta({ description: 'A QinQ vlan configuration' })

export type VLanConfigQinQPartialSchema = z.infer<typeof VLanConfigQinQPartialSchema>

export const VLanConfigQinQSchema = z.intersection(
  VLanConfigQinQPartialSchema,
  z
    .looseObject({})
    .refine((val) => ['outer_vlan', 'inner_vlan', 'vlan_type'].every((key) => key in val)),
)

export type VLanConfigQinQSchema = z.infer<typeof VLanConfigQinQSchema>

export const VLanConfigPortPartialSchema = z
  .object({ vlan_type: z.string().meta({ examples: ['port'] }) })
  .meta({ description: 'A Port vlan configuration' })

export type VLanConfigPortPartialSchema = z.infer<typeof VLanConfigPortPartialSchema>

export const VLanConfigPortSchema = z.intersection(
  VLanConfigPortPartialSchema,
  z.looseObject({}).refine((val) => ['vlan_type'].every((key) => key in val)),
)

export type VLanConfigPortSchema = z.infer<typeof VLanConfigPortSchema>

export const VlanConfigSchema = z
  .xor([
    z.intersection(VLanConfigDot1QSchema, z.object({ vlan_type: z.literal('dot1q') })),
    z.intersection(VLanConfigQinQSchema, z.object({ vlan_type: z.literal('qinq') })),
    z.intersection(VLanConfigPortSchema, z.object({ vlan_type: z.literal('port') })),
  ])
  .meta({
    description:
      'The vlan configuration defines how the service\nis made available on the connection.',
  })

export type VlanConfigSchema = z.infer<typeof VlanConfigSchema>

export const CloudNetworkServiceConfigPartialSchema = z
  .object({
    billing_account: z
      .string()
      .meta({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      })
      .exactOptional(),
    charged_until: z.iso
      .date()
      .meta({
        description:
          'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      })
      .exactOptional(),
    cloud_vlan: z
      .int32()
      .min(1)
      .max(4094)
      .nullable()
      .meta({
        description:
          'If the `provider_vlans` property of the `ProductOffering` is\n`multi`, a numeric value refers to a specific vlan on the service\nprovider side.\n\nOtherwise, if set to `null`, it refers to all unmatched\nvlan ids on the service provider side. (All vlan ids from the\nservice provider side are presented as tags within any vlans specified\nin `vlan_config`.)\n\nIf the `provider_vlans` property of the `ProductOffering` is `single`,\nthe `cloud_vlan` MUST be `null` or MUST NOT be provided.',
      })
      .exactOptional(),
    connection: z
      .string()
      .meta({ description: 'The id of the connection to use for this `NetworkServiceConfig`.' })
      .exactOptional(),
    consuming_account: z
      .string()
      .meta({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      })
      .exactOptional(),
    contract_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description:
          'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        examples: ['contract:31824'],
      })
      .exactOptional(),
    decommission_at: z.iso
      .date()
      .meta({
        description:
          'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    handover: z
      .int()
      .min(1)
      .meta({
        description:
          'The handover enumerates the connection and is\nrequired for checking diversity constraints.\n\nIt must be within `1 <= x <= network_service.diversity`.\n',
        examples: [1],
      })
      .exactOptional(),
    id: z.string().max(80).exactOptional(),
    managing_account: z
      .string()
      .meta({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      })
      .exactOptional(),
    network_feature_configs: z
      .array(z.string())
      .meta({
        description: 'A list of ids of `NetworkFeatureConfig`s.\n',
        examples: [['12356', '43829']],
        readOnly: true,
      })
      .exactOptional(),
    network_service: z
      .string()
      .meta({ description: 'The id of the configured network service.' })
      .exactOptional(),
    purchase_order: z
      .string()
      .max(80)
      .default('')
      .meta({
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
      })
      .exactOptional(),
    role_assignments: z
      .array(z.string())
      .meta({
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
        examples: [['c-impl:123', 'c-noc:331']],
      })
      .exactOptional(),
    state: z
      .enum([
        'requested',
        'allocated',
        'testing',
        'production',
        'production_change_pending',
        'decommission_requested',
        'decommissioned',
        'archived',
        'error',
        'operator',
        'scheduled',
      ])
      .exactOptional(),
    status: z.array(StatusSchema).exactOptional(),
    type: z.string().meta({ examples: ['cloud_vc'] }),
    vlan_config: VlanConfigSchema.exactOptional(),
  })
  .meta({ description: 'Cloud Network Service Config' })

export type CloudNetworkServiceConfigPartialSchema = z.infer<
  typeof CloudNetworkServiceConfigPartialSchema
>

export const CloudNetworkServiceConfigSchema = z.intersection(
  CloudNetworkServiceConfigPartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      [
        'state',
        'id',
        'network_service',
        'managing_account',
        'consuming_account',
        'billing_account',
        'role_assignments',
        'connection',
        'vlan_config',
        'handover',
        'cloud_vlan',
        'type',
      ].every((key) => key in val),
    ),
)

export type CloudNetworkServiceConfigSchema = z.infer<typeof CloudNetworkServiceConfigSchema>

export const CloudNetworkServiceConfigRequestPartialSchema = z
  .object({
    billing_account: z
      .string()
      .meta({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      })
      .exactOptional(),
    cloud_vlan: z
      .int32()
      .min(1)
      .max(4094)
      .nullable()
      .meta({
        description:
          'If the `provider_vlans` property of the `ProductOffering` is\n`multi`, a numeric value refers to a specific vlan on the service\nprovider side.\n\nOtherwise, if set to `null`, it refers to all unmatched\nvlan ids on the service provider side. (All vlan ids from the\nservice provider side are presented as tags within any vlans specified\nin `vlan_config`.)\n\nIf the `provider_vlans` property of the `ProductOffering` is `single`,\nthe `cloud_vlan` MUST be `null` or MUST NOT be provided.',
      })
      .exactOptional(),
    connection: z
      .string()
      .meta({ description: 'The id of the connection to use for this `NetworkServiceConfig`.' })
      .exactOptional(),
    consuming_account: z
      .string()
      .meta({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      })
      .exactOptional(),
    contract_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description:
          'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        examples: ['contract:31824'],
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    handover: z
      .int()
      .min(1)
      .meta({
        description:
          'The handover enumerates the connection and is\nrequired for checking diversity constraints.\n\nIt must be within `1 <= x <= network_service.diversity`.\n',
        examples: [1],
      })
      .exactOptional(),
    managing_account: z
      .string()
      .meta({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      })
      .exactOptional(),
    network_feature_configs: z
      .array(z.string())
      .meta({
        description: 'A list of ids of `NetworkFeatureConfig`s.\n',
        examples: [['12356', '43829']],
        readOnly: true,
      })
      .exactOptional(),
    network_service: z
      .string()
      .meta({ description: 'The id of the `NetworkService` to configure.' })
      .exactOptional(),
    purchase_order: z
      .string()
      .max(80)
      .default('')
      .meta({
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
      })
      .exactOptional(),
    role_assignments: z
      .array(z.string())
      .meta({
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
        examples: [['c-impl:123', 'c-noc:331']],
      })
      .exactOptional(),
    type: z.string().meta({ examples: ['cloud_vc'] }),
    vlan_config: VlanConfigSchema.exactOptional(),
  })
  .meta({ description: 'Cloud Network Service Config Request' })

export type CloudNetworkServiceConfigRequestPartialSchema = z.infer<
  typeof CloudNetworkServiceConfigRequestPartialSchema
>

export const CloudNetworkServiceConfigRequestSchema = z.intersection(
  CloudNetworkServiceConfigRequestPartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      [
        'managing_account',
        'consuming_account',
        'network_service',
        'billing_account',
        'role_assignments',
        'connection',
        'vlan_config',
        'handover',
        'cloud_vlan',
        'type',
      ].every((key) => key in val),
    ),
)

export type CloudNetworkServiceConfigRequestSchema = z.infer<
  typeof CloudNetworkServiceConfigRequestSchema
>

export const CloudNetworkServiceConfigUpdatePartialSchema = z
  .object({
    billing_account: z
      .string()
      .meta({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      })
      .exactOptional(),
    cloud_vlan: z
      .int32()
      .min(1)
      .max(4094)
      .nullable()
      .meta({
        description:
          'If the `provider_vlans` property of the `ProductOffering` is\n`multi`, a numeric value refers to a specific vlan on the service\nprovider side.\n\nOtherwise, if set to `null`, it refers to all unmatched\nvlan ids on the service provider side. (All vlan ids from the\nservice provider side are presented as tags within any vlans specified\nin `vlan_config`.)\n\nIf the `provider_vlans` property of the `ProductOffering` is `single`,\nthe `cloud_vlan` MUST be `null` or MUST NOT be provided.',
      })
      .exactOptional(),
    connection: z
      .string()
      .meta({ description: 'The id of the connection to use for this `NetworkServiceConfig`.' })
      .exactOptional(),
    consuming_account: z
      .string()
      .meta({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      })
      .exactOptional(),
    contract_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description:
          'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        examples: ['contract:31824'],
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    handover: z
      .int()
      .min(1)
      .meta({
        description:
          'The handover enumerates the connection and is\nrequired for checking diversity constraints.\n\nIt must be within `1 <= x <= network_service.diversity`.\n',
        examples: [1],
      })
      .exactOptional(),
    managing_account: z
      .string()
      .meta({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      })
      .exactOptional(),
    network_feature_configs: z
      .array(z.string())
      .meta({
        description: 'A list of ids of `NetworkFeatureConfig`s.\n',
        examples: [['12356', '43829']],
        readOnly: true,
      })
      .exactOptional(),
    purchase_order: z
      .string()
      .max(80)
      .default('')
      .meta({
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
      })
      .exactOptional(),
    role_assignments: z
      .array(z.string())
      .meta({
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
        examples: [['c-impl:123', 'c-noc:331']],
      })
      .exactOptional(),
    type: z.string().meta({ examples: ['cloud_vc'] }),
    vlan_config: VlanConfigSchema.exactOptional(),
  })
  .meta({ description: 'Cloud Network Service Config Update' })

export type CloudNetworkServiceConfigUpdatePartialSchema = z.infer<
  typeof CloudNetworkServiceConfigUpdatePartialSchema
>

export const CloudNetworkServiceConfigUpdateSchema = z.intersection(
  CloudNetworkServiceConfigUpdatePartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      [
        'managing_account',
        'consuming_account',
        'vlan_config',
        'billing_account',
        'role_assignments',
        'connection',
        'handover',
        'cloud_vlan',
        'type',
      ].every((key) => key in val),
    ),
)

export type CloudNetworkServiceConfigUpdateSchema = z.infer<
  typeof CloudNetworkServiceConfigUpdateSchema
>

export const CloudNetworkServiceRequestPartialSchema = z
  .object({
    billing_account: z
      .string()
      .meta({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      })
      .exactOptional(),
    capacity: z
      .int()
      .min(1)
      .nullable()
      .meta({
        description:
          'The capacity of the service in Mbps. When null,\nthe maximum capacity will be used.',
      })
      .exactOptional(),
    cloud_key: z.string().exactOptional(),
    consuming_account: z
      .string()
      .meta({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      })
      .exactOptional(),
    contract_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description:
          'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        examples: ['contract:31824'],
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    managing_account: z
      .string()
      .meta({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      })
      .exactOptional(),
    product_offering: z.string().exactOptional(),
    purchase_order: z
      .string()
      .max(80)
      .default('')
      .meta({
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
      })
      .exactOptional(),
    type: z.string().meta({ examples: ['cloud_vc'] }),
  })
  .meta({ description: 'Cloud Network Service Request' })

export type CloudNetworkServiceRequestPartialSchema = z.infer<
  typeof CloudNetworkServiceRequestPartialSchema
>

export const CloudNetworkServiceRequestSchema = z.intersection(
  CloudNetworkServiceRequestPartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      [
        'product_offering',
        'managing_account',
        'consuming_account',
        'billing_account',
        'cloud_key',
        'type',
      ].every((key) => key in val),
    ),
)

export type CloudNetworkServiceRequestSchema = z.infer<typeof CloudNetworkServiceRequestSchema>

export const ConnectionPartialSchema = z
  .object({
    billing_account: z
      .string()
      .meta({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      })
      .exactOptional(),
    consuming_account: z
      .string()
      .meta({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      })
      .exactOptional(),
    contract_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description:
          'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        examples: ['contract:31824'],
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    id: z.string().max(80).exactOptional(),
    lacp_timeout: z
      .enum(['slow', 'fast'])
      .nullable()
      .meta({
        description:
          'This sets the LACP Timeout mode. Both ends of the connections need\nto be configured the same.\n',
        examples: ['slow'],
      })
      .exactOptional(),
    managing_account: z
      .string()
      .meta({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      })
      .exactOptional(),
    mode: z
      .enum(['lag_lacp', 'lag_static', 'flex_ethernet', 'standalone'])
      .meta({
        description:
          'Sets the mode of the connection. The mode can be:\n\n- `lag_lacp`: connection is build as a LAG with LACP enabled\n- `lag_static`: connection is build as LAG with static configuration\n- `flex_ethernet`: connect is build as a FlexEthernet channel\n- `standalone`: only one port is allowed in this connection without\nany bundling.\n',
        examples: ['lag_lacp'],
      })
      .exactOptional(),
    name: z.string().max(80).exactOptional(),
    outer_vlan_ethertypes: z
      .array(z.enum(['0x8100', '0x88a8', '0x9100']).default('0x8100'))
      .meta({
        description: 'The ethertype of the outer tag in hexadecimal notation.\n',
        examples: [['0x8100']],
      })
      .exactOptional(),
    ports: z
      .array(z.string())
      .meta({
        description:
          'References to the port belonging to this connection. Typically\nall ports within one connection are distributed over the same\ndevice.\n',
        examples: [['ID23', '42', '5']],
      })
      .exactOptional(),
    purchase_order: z
      .string()
      .max(80)
      .default('')
      .meta({
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
      })
      .exactOptional(),
    role_assignments: z
      .array(z.string())
      .meta({
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
        examples: [['c-impl:123', 'c-noc:331']],
      })
      .exactOptional(),
    speed: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description: 'Shows the total bandwidth of the connection in Mbit/s.\n',
        examples: [20000],
      })
      .exactOptional(),
    state: z
      .enum([
        'requested',
        'allocated',
        'testing',
        'production',
        'production_change_pending',
        'decommission_requested',
        'decommissioned',
        'archived',
        'error',
        'operator',
        'scheduled',
      ])
      .exactOptional(),
    status: z.array(StatusSchema).exactOptional(),
    vlan_types: z
      .array(z.enum(['port', 'dot1q', 'qinq']))
      .meta({
        description: 'A list of vlan config types you can configure using\nthis connection.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Connection' })

export type ConnectionPartialSchema = z.infer<typeof ConnectionPartialSchema>

export const ConnectionSchema = z.intersection(
  ConnectionPartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      [
        'state',
        'managing_account',
        'consuming_account',
        'billing_account',
        'role_assignments',
        'mode',
        'id',
        'name',
        'vlan_types',
        'outer_vlan_ethertypes',
      ].every((key) => key in val),
    ),
)

export type ConnectionSchema = z.infer<typeof ConnectionSchema>

export const ConnectionRequestPartialSchema = z
  .object({
    billing_account: z
      .string()
      .meta({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      })
      .exactOptional(),
    consuming_account: z
      .string()
      .meta({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      })
      .exactOptional(),
    contract_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description:
          'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        examples: ['contract:31824'],
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    lacp_timeout: z
      .enum(['slow', 'fast'])
      .nullable()
      .meta({
        description:
          'This sets the LACP Timeout mode. Both ends of the connections need\nto be configured the same.\n',
        examples: ['slow'],
      })
      .exactOptional(),
    managing_account: z
      .string()
      .meta({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      })
      .exactOptional(),
    mode: z
      .enum(['lag_lacp', 'lag_static', 'flex_ethernet', 'standalone'])
      .meta({
        description:
          'Sets the mode of the connection. The mode can be:\n\n- `lag_lacp`: connection is build as a LAG with LACP enabled\n- `lag_static`: connection is build as LAG with static configuration\n- `flex_ethernet`: connect is build as a FlexEthernet channel\n- `standalone`: only one port is allowed in this connection without\nany bundling.\n',
        examples: ['lag_lacp'],
      })
      .exactOptional(),
    purchase_order: z
      .string()
      .max(80)
      .default('')
      .meta({
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
      })
      .exactOptional(),
    role_assignments: z
      .array(z.string())
      .meta({
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
        examples: [['c-impl:123', 'c-noc:331']],
      })
      .exactOptional(),
    speed: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description: 'Shows the total bandwidth of the connection in Mbit/s.\n',
        examples: [20000],
      })
      .exactOptional(),
  })
  .meta({ description: 'Connection Request' })

export type ConnectionRequestPartialSchema = z.infer<typeof ConnectionRequestPartialSchema>

export const ConnectionRequestSchema = z.intersection(
  ConnectionRequestPartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      [
        'managing_account',
        'consuming_account',
        'billing_account',
        'role_assignments',
        'mode',
      ].every((key) => key in val),
    ),
)

export type ConnectionRequestSchema = z.infer<typeof ConnectionRequestSchema>

export const ConnectionUpdatePartialSchema = z
  .object({
    billing_account: z
      .string()
      .meta({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      })
      .exactOptional(),
    consuming_account: z
      .string()
      .meta({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      })
      .exactOptional(),
    contract_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description:
          'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        examples: ['contract:31824'],
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    lacp_timeout: z
      .enum(['slow', 'fast'])
      .nullable()
      .meta({
        description:
          'This sets the LACP Timeout mode. Both ends of the connections need\nto be configured the same.\n',
        examples: ['slow'],
      })
      .exactOptional(),
    managing_account: z
      .string()
      .meta({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      })
      .exactOptional(),
    mode: z
      .enum(['lag_lacp', 'lag_static', 'flex_ethernet', 'standalone'])
      .meta({
        description:
          'Sets the mode of the connection. The mode can be:\n\n- `lag_lacp`: connection is build as a LAG with LACP enabled\n- `lag_static`: connection is build as LAG with static configuration\n- `flex_ethernet`: connect is build as a FlexEthernet channel\n- `standalone`: only one port is allowed in this connection without\nany bundling.\n',
        examples: ['lag_lacp'],
      })
      .exactOptional(),
    purchase_order: z
      .string()
      .max(80)
      .default('')
      .meta({
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
      })
      .exactOptional(),
    role_assignments: z
      .array(z.string())
      .meta({
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
        examples: [['c-impl:123', 'c-noc:331']],
      })
      .exactOptional(),
    speed: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description: 'Shows the total bandwidth of the connection in Mbit/s.\n',
        examples: [20000],
      })
      .exactOptional(),
  })
  .meta({ description: 'Connection Update' })

export type ConnectionUpdatePartialSchema = z.infer<typeof ConnectionUpdatePartialSchema>

export const ConnectionUpdateSchema = z.intersection(
  ConnectionUpdatePartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      [
        'managing_account',
        'consuming_account',
        'billing_account',
        'role_assignments',
        'mode',
      ].every((key) => key in val),
    ),
)

export type ConnectionUpdateSchema = z.infer<typeof ConnectionUpdateSchema>

export const ConsumablePartialSchema = z
  .object({
    consuming_account: z
      .string()
      .meta({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Consumable' })

export type ConsumablePartialSchema = z.infer<typeof ConsumablePartialSchema>

export const ConsumableSchema = z.intersection(
  ConsumablePartialSchema,
  z.looseObject({}).refine((val) => ['consuming_account'].every((key) => key in val)),
)

export type ConsumableSchema = z.infer<typeof ConsumableSchema>

export const ContactPartialSchema = z
  .object({
    consuming_account: z
      .string()
      .meta({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      })
      .exactOptional(),
    email: z
      .string()
      .max(80)
      .nullable()
      .meta({
        description: 'The email of the legal company entity.\n',
        examples: ['info@moon-peer.net'],
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    id: z.string().exactOptional(),
    managing_account: z
      .string()
      .meta({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      })
      .exactOptional(),
    name: z
      .string()
      .max(128)
      .nullable()
      .meta({ description: 'A name of a person or an organisation', examples: ['Some A. Name'] })
      .exactOptional(),
    telephone: z
      .string()
      .max(40)
      .nullable()
      .meta({
        description: 'The telephone number in E.164 Phone Number Formatting',
        examples: ['+442071838750'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Contact' })

export type ContactPartialSchema = z.infer<typeof ContactPartialSchema>

export const ContactSchema = z.intersection(
  ContactPartialSchema,
  z
    .looseObject({})
    .refine((val) => ['managing_account', 'consuming_account', 'id'].every((key) => key in val)),
)

export type ContactSchema = z.infer<typeof ContactSchema>

export const ContactRequestPartialSchema = z
  .object({
    consuming_account: z
      .string()
      .meta({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      })
      .exactOptional(),
    email: z
      .string()
      .max(80)
      .nullable()
      .meta({
        description: 'The email of the legal company entity.\n',
        examples: ['info@moon-peer.net'],
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    managing_account: z
      .string()
      .meta({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      })
      .exactOptional(),
    name: z
      .string()
      .max(128)
      .nullable()
      .meta({ description: 'A name of a person or an organisation', examples: ['Some A. Name'] })
      .exactOptional(),
    telephone: z
      .string()
      .max(40)
      .nullable()
      .meta({
        description: 'The telephone number in E.164 Phone Number Formatting',
        examples: ['+442071838750'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A contact creation request' })

export type ContactRequestPartialSchema = z.infer<typeof ContactRequestPartialSchema>

export const ContactRequestSchema = z.intersection(
  ContactRequestPartialSchema,
  z
    .looseObject({})
    .refine((val) => ['managing_account', 'consuming_account'].every((key) => key in val)),
)

export type ContactRequestSchema = z.infer<typeof ContactRequestSchema>

export const ContactUpdatePartialSchema = z
  .object({
    consuming_account: z
      .string()
      .meta({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      })
      .exactOptional(),
    email: z
      .string()
      .max(80)
      .nullable()
      .meta({
        description: 'The email of the legal company entity.\n',
        examples: ['info@moon-peer.net'],
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    managing_account: z
      .string()
      .meta({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      })
      .exactOptional(),
    name: z
      .string()
      .max(128)
      .nullable()
      .meta({ description: 'A name of a person or an organisation', examples: ['Some A. Name'] })
      .exactOptional(),
    telephone: z
      .string()
      .max(40)
      .nullable()
      .meta({
        description: 'The telephone number in E.164 Phone Number Formatting',
        examples: ['+442071838750'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A contact update' })

export type ContactUpdatePartialSchema = z.infer<typeof ContactUpdatePartialSchema>

export const ContactUpdateSchema = z.intersection(
  ContactUpdatePartialSchema,
  z
    .looseObject({})
    .refine((val) => ['managing_account', 'consuming_account'].every((key) => key in val)),
)

export type ContactUpdateSchema = z.infer<typeof ContactUpdateSchema>

export const ContactablePartialSchema = z
  .object({
    role_assignments: z
      .array(z.string())
      .meta({
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
        examples: [['c-impl:123', 'c-noc:331']],
      })
      .exactOptional(),
  })
  .meta({ description: 'Contactable' })

export type ContactablePartialSchema = z.infer<typeof ContactablePartialSchema>

export const ContactableSchema = z.intersection(
  ContactablePartialSchema,
  z.looseObject({}).refine((val) => ['role_assignments'].every((key) => key in val)),
)

export type ContactableSchema = z.infer<typeof ContactableSchema>

export const DenyMemberJoiningRulePartialSchema = z
  .object({
    consuming_account: z
      .string()
      .meta({
        description:
          'The `id` of the account to which access to the\nnetwork service should be granted or denied.\n',
        examples: ['2381982'],
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    id: z.string().exactOptional(),
    managing_account: z
      .string()
      .meta({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      })
      .exactOptional(),
    network_service: z.string().exactOptional(),
    type: z.string().meta({ examples: ['deny'] }),
  })
  .meta({ description: 'A rule for members joining a private vlan' })

export type DenyMemberJoiningRulePartialSchema = z.infer<typeof DenyMemberJoiningRulePartialSchema>

export const DenyMemberJoiningRuleSchema = z.intersection(
  DenyMemberJoiningRulePartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      ['managing_account', 'consuming_account', 'id', 'network_service', 'type'].every(
        (key) => key in val,
      ),
    ),
)

export type DenyMemberJoiningRuleSchema = z.infer<typeof DenyMemberJoiningRuleSchema>

export const DenyMemberJoiningRuleRequestPartialSchema = z
  .object({
    consuming_account: z
      .string()
      .meta({
        description:
          'The `id` of the account to which access to the\nnetwork service should be granted or denied.\n',
        examples: ['2381982'],
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    managing_account: z
      .string()
      .meta({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      })
      .exactOptional(),
    network_service: z.string().exactOptional(),
    type: z.string().meta({ examples: ['deny'] }),
  })
  .meta({ description: 'A new vlan member joining rule' })

export type DenyMemberJoiningRuleRequestPartialSchema = z.infer<
  typeof DenyMemberJoiningRuleRequestPartialSchema
>

export const DenyMemberJoiningRuleRequestSchema = z.intersection(
  DenyMemberJoiningRuleRequestPartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      ['managing_account', 'consuming_account', 'network_service', 'type'].every(
        (key) => key in val,
      ),
    ),
)

export type DenyMemberJoiningRuleRequestSchema = z.infer<typeof DenyMemberJoiningRuleRequestSchema>

export const DenyMemberJoiningRuleUpdatePartialSchema = z
  .object({
    consuming_account: z
      .string()
      .meta({
        description:
          'The `id` of the account to which access to the\nnetwork service should be granted or denied.\n',
        examples: ['2381982'],
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    managing_account: z
      .string()
      .meta({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      })
      .exactOptional(),
    type: z.string().meta({ examples: ['deny'] }),
  })
  .meta({ description: 'A vlan member joining rule update' })

export type DenyMemberJoiningRuleUpdatePartialSchema = z.infer<
  typeof DenyMemberJoiningRuleUpdatePartialSchema
>

export const DenyMemberJoiningRuleUpdateSchema = z.intersection(
  DenyMemberJoiningRuleUpdatePartialSchema,
  z
    .looseObject({})
    .refine((val) => ['managing_account', 'consuming_account', 'type'].every((key) => key in val)),
)

export type DenyMemberJoiningRuleUpdateSchema = z.infer<typeof DenyMemberJoiningRuleUpdateSchema>

export const DeviceCapabilityPartialSchema = z
  .object({
    availability: z
      .int32()
      .min(0)
      .max(2147483647)
      .meta({ description: 'Count of available ports on device\n', examples: [23], readOnly: true })
      .exactOptional(),
    max_lag: z
      .int32()
      .min(0)
      .max(32767)
      .meta({
        description: 'Maximum count of ports which can be bundled to a max_lag',
        examples: [8],
        readOnly: true,
      })
      .exactOptional(),
    media_type: z
      .string()
      .max(20)
      .meta({
        description: 'The media type of the port (e.g. 1000BASE-LX, 10GBASE-LR, ...)\n',
        examples: ['1000BASE-LX'],
        readOnly: true,
      })
      .exactOptional(),
    speed: z
      .int()
      .meta({ description: 'Speed of port in Mbit/s\n', examples: [1000], readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Device Capability' })

export type DeviceCapabilityPartialSchema = z.infer<typeof DeviceCapabilityPartialSchema>

export const DeviceCapabilitySchema = z.intersection(DeviceCapabilityPartialSchema, z.object({}))

export type DeviceCapabilitySchema = z.infer<typeof DeviceCapabilitySchema>

export const DevicePartialSchema = z
  .object({
    capabilities: z.array(DeviceCapabilitySchema).exactOptional(),
    facility: z
      .string()
      .meta({
        description: 'Identifier of the facility where the device\nis physically based.',
        readOnly: true,
      })
      .exactOptional(),
    id: z.string().max(80).exactOptional(),
    name: z
      .string()
      .max(180)
      .meta({ description: 'Name of the device\n', examples: ['edge2.moon.space-ix.net'] })
      .exactOptional(),
    pop: z
      .string()
      .meta({ description: 'The `PointOfPresence` the device is in.' })
      .exactOptional(),
  })
  .meta({ description: 'Device' })

export type DevicePartialSchema = z.infer<typeof DevicePartialSchema>

export const DeviceSchema = z.intersection(
  DevicePartialSchema,
  z.looseObject({}).refine((val) => ['name', 'pop', 'id'].every((key) => key in val)),
)

export type DeviceSchema = z.infer<typeof DeviceSchema>

export const DeviceConnectionPartialSchema = z
  .object({
    capacity_max: z.int32().min(0).max(2147483647).exactOptional(),
    connected_device: z.string().exactOptional(),
    device: z.string().exactOptional(),
    id: z.string().max(80).exactOptional(),
  })
  .meta({ description: 'Device Connection' })

export type DeviceConnectionPartialSchema = z.infer<typeof DeviceConnectionPartialSchema>

export const DeviceConnectionSchema = z.intersection(
  DeviceConnectionPartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      ['capacity_max', 'device', 'connected_device', 'id'].every((key) => key in val),
    ),
)

export type DeviceConnectionSchema = z.infer<typeof DeviceConnectionSchema>

export const EventPartialSchema = z
  .object({
    account: z.string().meta({ readOnly: true }).exactOptional(),
    payload: z.object({}).exactOptional(),
    serial: z.int().exactOptional(),
    timestamp: z.iso.datetime({ offset: true }).exactOptional(),
    type: z.string().exactOptional(),
  })
  .meta({ description: 'Event' })

export type EventPartialSchema = z.infer<typeof EventPartialSchema>

export const EventSchema = z.intersection(
  EventPartialSchema,
  z
    .looseObject({})
    .refine((val) => ['serial', 'type', 'payload', 'timestamp'].every((key) => key in val)),
)

export type EventSchema = z.infer<typeof EventSchema>

export const ExchangeLanNetworkProductOfferingPartialSchema = z
  .object({
    bandwidth_max: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description:
          'When not `null`, this value enforces a mandatory\nrate limit for all network service configs.',
      })
      .exactOptional(),
    bandwidth_min: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description:
          'When configuring access to the network service, at least\nthis `capacity` must be provided.',
      })
      .exactOptional(),
    display_name: z.string().max(256).exactOptional(),
    downgrade_allowed: z
      .boolean()
      .meta({ description: 'Indicates if the service can be migrated to\na lower bandwidth.' })
      .exactOptional(),
    exchange_lan_network_service: z
      .string()
      .meta({ description: 'The id of the exchange lan network service.' })
      .exactOptional(),
    handover_metro_area: z
      .string()
      .meta({
        description:
          'Id of the `MetroArea`. The network service will be\naccessed from this metro area.\n',
        examples: ['met:29381993:NYC'],
      })
      .exactOptional(),
    handover_metro_area_network: z
      .string()
      .meta({
        description:
          'Id of the `MetroAreaNetwork`. The service will be accessed\nthrough the handover metro area network.\n',
        examples: ['191239810'],
      })
      .exactOptional(),
    id: z.string().max(80).exactOptional(),
    name: z.string().max(160).meta({ description: 'Name of the product' }).exactOptional(),
    physical_port_speed: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description:
          'If the service is dependent on the speed of\nthe physical port this field denotes the speed.',
      })
      .exactOptional(),
    provider_vlans: z
      .enum(['single', 'multi'])
      .meta({ description: 'The `NetworkService` provides `single` or `multi`ple vlans.' })
      .exactOptional(),
    resource_type: z
      .enum(['connection', 'demarc', 'network_service', 'network_service_config'])
      .meta({
        description: 'The resource type refers to an ix-api resource.\n',
        examples: ['network_service'],
      })
      .exactOptional(),
    service_metro_area: z
      .string()
      .meta({
        description: 'Id of the `MetroArea`. The service is delivered\nin this metro area.\n',
        examples: ['met:213913485:LON'],
      })
      .exactOptional(),
    service_metro_area_network: z
      .string()
      .meta({
        description:
          'Id of the `MetroAreaNetwork`.\nThe service is directly provided on the metro area network.\n',
        examples: ['9123843'],
      })
      .exactOptional(),
    service_provider: z
      .string()
      .meta({ description: 'The name of the provider providing the service.\n', examples: ['AWS'] })
      .exactOptional(),
    type: z.string().meta({ examples: ['exchange_lan'] }),
    upgrade_allowed: z
      .boolean()
      .meta({ description: 'Indicates if the service can be migrated to\na higher bandwidth.' })
      .exactOptional(),
  })
  .meta({ description: 'Exchange Lan Network Product Offering' })

export type ExchangeLanNetworkProductOfferingPartialSchema = z.infer<
  typeof ExchangeLanNetworkProductOfferingPartialSchema
>

export const ExchangeLanNetworkProductOfferingSchema = z.intersection(
  ExchangeLanNetworkProductOfferingPartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      [
        'id',
        'name',
        'display_name',
        'provider_vlans',
        'resource_type',
        'handover_metro_area_network',
        'handover_metro_area',
        'service_metro_area_network',
        'service_metro_area',
        'bandwidth_min',
        'bandwidth_max',
        'physical_port_speed',
        'service_provider',
        'downgrade_allowed',
        'upgrade_allowed',
        'exchange_lan_network_service',
        'type',
      ].every((key) => key in val),
    ),
)

export type ExchangeLanNetworkProductOfferingSchema = z.infer<
  typeof ExchangeLanNetworkProductOfferingSchema
>

export const ExchangeLanNetworkServicePartialSchema = z
  .object({
    consuming_account: z
      .string()
      .meta({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    id: z.string().exactOptional(),
    ixfdb_ixid: z.int().nullable().meta({ description: 'id of ixfdb' }).exactOptional(),
    managing_account: z
      .string()
      .meta({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      })
      .exactOptional(),
    metro_area_network: z
      .string()
      .meta({
        description:
          'Id of the `MetroAreaNetwork` where\nthe exchange lan network service is directly provided.\n\nSame as `service_metro_area_network` on the related\n`ProductOffering`.\n',
        examples: ['man:293225:LON2'],
      })
      .exactOptional(),
    name: z
      .string()
      .max(40)
      .meta({ description: 'Exchange-dependent service name, will be shown on the invoice.' })
      .exactOptional(),
    network_features: z.array(z.string()).exactOptional(),
    nsc_required_contact_roles: z
      .array(z.string())
      .meta({
        description:
          'The configuration will require at least one of each of the\nspecified roles assigned to contacts.\n\nThe `RoleAssignment` is associated through the\n`role_assignments` list property of the network service configuration.',
        readOnly: true,
      })
      .exactOptional(),
    peeringdb_ixid: z.int().nullable().meta({ description: 'PeeringDB ixid' }).exactOptional(),
    product_offering: z.string().meta({ description: '*deprecation notice*' }).exactOptional(),
    state: z
      .enum([
        'requested',
        'allocated',
        'testing',
        'production',
        'production_change_pending',
        'decommission_requested',
        'decommissioned',
        'archived',
        'error',
        'operator',
        'scheduled',
      ])
      .exactOptional(),
    status: z.array(StatusSchema).exactOptional(),
    subnet_v4: z
      .string()
      .meta({
        description:
          'IPv4 subnet in [dot-decimal notation](https://en.wikipedia.org/wiki/Dot-decimal_notation)\nCIDR notation.\n',
        examples: ['23.142.52.0/21'],
      })
      .exactOptional(),
    subnet_v6: z
      .string()
      .meta({
        description: 'IPv6 subnet in hexadecimal colon separated CIDR notation.\n',
        examples: ['2001:23:42::/48'],
      })
      .exactOptional(),
    type: z.string().meta({ examples: ['exchange_lan'] }),
  })
  .meta({ description: 'Exchange Lan Network Service' })

export type ExchangeLanNetworkServicePartialSchema = z.infer<
  typeof ExchangeLanNetworkServicePartialSchema
>

export const ExchangeLanNetworkServiceSchema = z.intersection(
  ExchangeLanNetworkServicePartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      [
        'state',
        'id',
        'managing_account',
        'consuming_account',
        'name',
        'metro_area_network',
        'network_features',
        'subnet_v4',
        'subnet_v6',
        'type',
      ].every((key) => key in val),
    ),
)

export type ExchangeLanNetworkServiceSchema = z.infer<typeof ExchangeLanNetworkServiceSchema>

export const ExchangeLanNetworkServiceConfigPartialSchema = z
  .object({
    asns: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(4294967295n)),
      )
      .exactOptional(),
    billing_account: z
      .string()
      .meta({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      })
      .exactOptional(),
    capacity: z
      .int()
      .min(1)
      .nullable()
      .meta({
        description:
          'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
      })
      .exactOptional(),
    charged_until: z.iso
      .date()
      .meta({
        description:
          'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      })
      .exactOptional(),
    connection: z
      .string()
      .meta({ description: 'The id of the connection to use for this `NetworkServiceConfig`.' })
      .exactOptional(),
    consuming_account: z
      .string()
      .meta({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      })
      .exactOptional(),
    contract_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description:
          'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        examples: ['contract:31824'],
      })
      .exactOptional(),
    decommission_at: z.iso
      .date()
      .meta({
        description:
          'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    id: z.string().max(80).exactOptional(),
    ips: z
      .array(z.string())
      .meta({
        description:
          'A list of ip-address IDs.\n\nAllocation of IP Addresses might be deferred depending on\nthe IXP implementation. No assumption should be made.',
        readOnly: true,
      })
      .exactOptional(),
    listed: z
      .boolean()
      .meta({ description: 'The customer wants to be featured on the member list' })
      .exactOptional(),
    macs: z.array(z.string()).meta({ description: 'A list of mac-address IDs.' }).exactOptional(),
    managing_account: z
      .string()
      .meta({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      })
      .exactOptional(),
    network_feature_configs: z
      .array(z.string())
      .meta({
        description: 'A list of ids of `NetworkFeatureConfig`s.\n',
        examples: [['12356', '43829']],
        readOnly: true,
      })
      .exactOptional(),
    network_service: z
      .string()
      .meta({ description: 'The id of the configured network service.' })
      .exactOptional(),
    product_offering: z
      .string()
      .meta({
        description:
          'The product offering must match the type `exchange_lan`\nand must refer to the related network service through\nthe `exchange_lan_network_service` property.',
      })
      .exactOptional(),
    purchase_order: z
      .string()
      .max(80)
      .default('')
      .meta({
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
      })
      .exactOptional(),
    role_assignments: z
      .array(z.string())
      .meta({
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
        examples: [['c-impl:123', 'c-noc:331']],
      })
      .exactOptional(),
    state: z
      .enum([
        'requested',
        'allocated',
        'testing',
        'production',
        'production_change_pending',
        'decommission_requested',
        'decommissioned',
        'archived',
        'error',
        'operator',
        'scheduled',
      ])
      .exactOptional(),
    status: z.array(StatusSchema).exactOptional(),
    type: z.string().meta({ examples: ['exchange_lan'] }),
    vlan_config: VlanConfigSchema.exactOptional(),
  })
  .meta({ description: 'Exchange Lan Network Service Config' })

export type ExchangeLanNetworkServiceConfigPartialSchema = z.infer<
  typeof ExchangeLanNetworkServiceConfigPartialSchema
>

export const ExchangeLanNetworkServiceConfigSchema = z.intersection(
  ExchangeLanNetworkServiceConfigPartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      [
        'state',
        'id',
        'network_service',
        'managing_account',
        'consuming_account',
        'billing_account',
        'role_assignments',
        'connection',
        'vlan_config',
        'asns',
        'listed',
        'product_offering',
        'type',
      ].every((key) => key in val),
    ),
)

export type ExchangeLanNetworkServiceConfigSchema = z.infer<
  typeof ExchangeLanNetworkServiceConfigSchema
>

export const ExchangeLanNetworkServiceConfigRequestPartialSchema = z
  .object({
    asns: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(4294967295n)),
      )
      .exactOptional(),
    billing_account: z
      .string()
      .meta({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      })
      .exactOptional(),
    capacity: z
      .int()
      .min(1)
      .nullable()
      .meta({
        description:
          'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
      })
      .exactOptional(),
    connection: z
      .string()
      .meta({ description: 'The id of the connection to use for this `NetworkServiceConfig`.' })
      .exactOptional(),
    consuming_account: z
      .string()
      .meta({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      })
      .exactOptional(),
    contract_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description:
          'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        examples: ['contract:31824'],
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    ips: z
      .array(z.string())
      .meta({
        description:
          'A list of ip-address IDs.\n\nAllocation of IP Addresses might be deferred depending on\nthe IXP implementation. No assumption should be made.',
        readOnly: true,
      })
      .exactOptional(),
    listed: z
      .boolean()
      .meta({ description: 'The customer wants to be featured on the member list' })
      .exactOptional(),
    macs: z.array(z.string()).meta({ description: 'A list of mac-address IDs.' }).exactOptional(),
    managing_account: z
      .string()
      .meta({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      })
      .exactOptional(),
    network_feature_configs: z
      .array(z.string())
      .meta({
        description: 'A list of ids of `NetworkFeatureConfig`s.\n',
        examples: [['12356', '43829']],
        readOnly: true,
      })
      .exactOptional(),
    network_service: z
      .string()
      .meta({ description: 'The id of the `NetworkService` to configure.' })
      .exactOptional(),
    product_offering: z
      .string()
      .meta({
        description:
          'The product offering must match the type `exchange_lan`\nand must refer to the related network service through\nthe `exchange_lan_network_service` property.',
      })
      .exactOptional(),
    purchase_order: z
      .string()
      .max(80)
      .default('')
      .meta({
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
      })
      .exactOptional(),
    role_assignments: z
      .array(z.string())
      .meta({
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
        examples: [['c-impl:123', 'c-noc:331']],
      })
      .exactOptional(),
    type: z.string().meta({ examples: ['exchange_lan'] }),
    vlan_config: VlanConfigSchema.exactOptional(),
  })
  .meta({ description: 'Exchange Lan Network Service Config Request' })

export type ExchangeLanNetworkServiceConfigRequestPartialSchema = z.infer<
  typeof ExchangeLanNetworkServiceConfigRequestPartialSchema
>

export const ExchangeLanNetworkServiceConfigRequestSchema = z.intersection(
  ExchangeLanNetworkServiceConfigRequestPartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      [
        'managing_account',
        'consuming_account',
        'network_service',
        'billing_account',
        'role_assignments',
        'connection',
        'vlan_config',
        'asns',
        'listed',
        'product_offering',
        'type',
      ].every((key) => key in val),
    ),
)

export type ExchangeLanNetworkServiceConfigRequestSchema = z.infer<
  typeof ExchangeLanNetworkServiceConfigRequestSchema
>

export const ExchangeLanNetworkServiceConfigUpdatePartialSchema = z
  .object({
    asns: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(4294967295n)),
      )
      .exactOptional(),
    billing_account: z
      .string()
      .meta({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      })
      .exactOptional(),
    capacity: z
      .int()
      .min(1)
      .nullable()
      .meta({
        description:
          'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
      })
      .exactOptional(),
    connection: z
      .string()
      .meta({ description: 'The id of the connection to use for this `NetworkServiceConfig`.' })
      .exactOptional(),
    consuming_account: z
      .string()
      .meta({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      })
      .exactOptional(),
    contract_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description:
          'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        examples: ['contract:31824'],
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    ips: z
      .array(z.string())
      .meta({
        description:
          'A list of ip-address IDs.\n\nAllocation of IP Addresses might be deferred depending on\nthe IXP implementation. No assumption should be made.',
        readOnly: true,
      })
      .exactOptional(),
    listed: z
      .boolean()
      .meta({ description: 'The customer wants to be featured on the member list' })
      .exactOptional(),
    macs: z.array(z.string()).meta({ description: 'A list of mac-address IDs.' }).exactOptional(),
    managing_account: z
      .string()
      .meta({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      })
      .exactOptional(),
    network_feature_configs: z
      .array(z.string())
      .meta({
        description: 'A list of ids of `NetworkFeatureConfig`s.\n',
        examples: [['12356', '43829']],
        readOnly: true,
      })
      .exactOptional(),
    purchase_order: z
      .string()
      .max(80)
      .default('')
      .meta({
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
      })
      .exactOptional(),
    role_assignments: z
      .array(z.string())
      .meta({
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
        examples: [['c-impl:123', 'c-noc:331']],
      })
      .exactOptional(),
    type: z.string().meta({ examples: ['exchange_lan'] }),
    vlan_config: VlanConfigSchema.exactOptional(),
  })
  .meta({ description: 'Exchange Lan Network Service Config Update' })

export type ExchangeLanNetworkServiceConfigUpdatePartialSchema = z.infer<
  typeof ExchangeLanNetworkServiceConfigUpdatePartialSchema
>

export const ExchangeLanNetworkServiceConfigUpdateSchema = z.intersection(
  ExchangeLanNetworkServiceConfigUpdatePartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      [
        'managing_account',
        'consuming_account',
        'vlan_config',
        'billing_account',
        'role_assignments',
        'connection',
        'asns',
        'listed',
        'type',
      ].every((key) => key in val),
    ),
)

export type ExchangeLanNetworkServiceConfigUpdateSchema = z.infer<
  typeof ExchangeLanNetworkServiceConfigUpdateSchema
>

export const ExternalReferencePartialSchema = z
  .object({
    external_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
  })
  .meta({ description: 'External Reference' })

export type ExternalReferencePartialSchema = z.infer<typeof ExternalReferencePartialSchema>

export const ExternalReferenceSchema = z.intersection(ExternalReferencePartialSchema, z.object({}))

export type ExternalReferenceSchema = z.infer<typeof ExternalReferenceSchema>

export const FacilityPartialSchema = z
  .object({
    address_country: z
      .string()
      .max(2)
      .meta({ description: 'ISO 3166-1 alpha-2 country code, for example DE\n', examples: ['US'] })
      .exactOptional(),
    address_locality: z
      .string()
      .max(80)
      .meta({
        description: 'The locality/city. For example, Mountain View.',
        examples: ['Mountain View'],
      })
      .exactOptional(),
    address_region: z
      .string()
      .max(80)
      .meta({ description: 'The region. For example, CA', examples: ['CA'] })
      .exactOptional(),
    id: z.string().max(80).exactOptional(),
    metro_area: z
      .string()
      .meta({
        description: 'Id of the `MetroArea` the DC is located in.\n',
        examples: ['met:93214980:BER'],
      })
      .exactOptional(),
    name: z
      .string()
      .max(80)
      .meta({
        description: 'Name of the Datacenter as called by the operator\n',
        examples: ['Crater DC Moon 1'],
      })
      .exactOptional(),
    organisation_name: z
      .string()
      .max(80)
      .meta({ description: 'Name of Datacenter operator\n', examples: ['Moon Datacenters'] })
      .exactOptional(),
    peeringdb_facility_id: z
      .int32()
      .min(0)
      .max(2147483647)
      .nullable()
      .meta({
        description:
          '[PeeringDB](https://www.peeringdb.com) facitlity ID,\ncan be extracted from the url https://www.peeringdb.com/fac/$id\n',
        examples: [103],
      })
      .exactOptional(),
    pops: z
      .array(z.string())
      .meta({ description: 'List of pops in the `Facility`.' })
      .exactOptional(),
    postal_code: z
      .string()
      .max(18)
      .meta({ description: 'A postal code. For example, 9404', examples: ['9409'] })
      .exactOptional(),
    street_address: z
      .string()
      .max(80)
      .meta({
        description: 'The street address. For example, 1600 Amphitheatre Pkwy.',
        examples: ['1600 Amphitheatre Pkwy.'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Facility' })

export type FacilityPartialSchema = z.infer<typeof FacilityPartialSchema>

export const FacilitySchema = z.intersection(
  FacilityPartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      [
        'name',
        'metro_area',
        'address_country',
        'address_locality',
        'address_region',
        'postal_code',
        'street_address',
        'organisation_name',
        'pops',
        'id',
      ].every((key) => key in val),
    ),
)

export type FacilitySchema = z.infer<typeof FacilitySchema>

export const HealthResponsePartialSchema = z
  .object({
    checks: z
      .record(z.string(), z.record(z.string(), z.string()))
      .meta({
        description:
          'The "checks" object MAY have a number of unique keys,\none for each logical downstream dependency or sub-component.\n\nSince each sub-component may be backed by several nodes\nwith varying health statuses, these keys point to arrays\nof objects. In case of a single-node sub-component\n(or if presence of nodes is not relevant), a single-element\narray SHOULD be used as the value, for consistency.\n\nPlease see\nhttps://tools.ietf.org/id/draft-inadarei-api-health-check-04.html#the-checks-object\nfor details.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'A human-friendly description of the service.' })
      .exactOptional(),
    links: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Is an object containing link relations and URIs [RFC3986]\nfor external links that MAY contain more information about\nthe health of the endpoint.',
      })
      .exactOptional(),
    notes: z
      .array(z.string())
      .meta({ description: 'Array of notes relevant to current state of health.' })
      .exactOptional(),
    output: z
      .string()
      .meta({ description: 'Raw error output, in case of "fail" or "warn" states.' })
      .exactOptional(),
    releaseId: z
      .string()
      .meta({ description: 'Release version of the api implementation.\n', examples: ['1.23.0'] })
      .exactOptional(),
    serviceId: z
      .string()
      .meta({ description: 'A unique identifier of the service, in the application scope.' })
      .exactOptional(),
    status: z
      .enum(['pass', 'fail', 'warn'])
      .meta({ description: 'status indicates whether the service status is\nacceptable or not.' })
      .exactOptional(),
    version: z
      .string()
      .meta({ description: 'Public version of the service.\n', examples: ['1'] })
      .exactOptional(),
  })
  .meta({ description: 'Health Status Response' })

export type HealthResponsePartialSchema = z.infer<typeof HealthResponsePartialSchema>

export const HealthResponseSchema = z.intersection(
  HealthResponsePartialSchema,
  z.looseObject({}).refine((val) => ['status'].every((key) => key in val)),
)

export type HealthResponseSchema = z.infer<typeof HealthResponseSchema>

export const IXPSpecificFeatureFlagPartialSchema = z
  .object({
    description: z
      .string()
      .max(80)
      .meta({
        description: 'The description of the feature flag.\n',
        examples: ['RPKI reject invalid filtering is available'],
      })
      .exactOptional(),
    name: z
      .string()
      .max(20)
      .meta({ description: 'The name of the feature flag.\n', examples: ['RPKI'] })
      .exactOptional(),
  })
  .meta({ description: 'IXP-Specific Feature Flag' })

export type IXPSpecificFeatureFlagPartialSchema = z.infer<
  typeof IXPSpecificFeatureFlagPartialSchema
>

export const IXPSpecificFeatureFlagSchema = z.intersection(
  IXPSpecificFeatureFlagPartialSchema,
  z.looseObject({}).refine((val) => ['name', 'description'].every((key) => key in val)),
)

export type IXPSpecificFeatureFlagSchema = z.infer<typeof IXPSpecificFeatureFlagSchema>

export const ImplementationResponsePartialSchema = z
  .object({
    schema_version: z
      .string()
      .meta({ description: 'Version of the implemented IX-API schema.\n', examples: ['2.0.0'] })
      .exactOptional(),
    service_version: z
      .string()
      .meta({ description: 'Version of the API service.\n', examples: ['1.23.0'] })
      .exactOptional(),
    supported_network_feature_config_types: z
      .array(z.string())
      .meta({
        description: 'Array of supported network feature config types.\n',
        examples: [['route_server']],
      })
      .exactOptional(),
    supported_network_feature_types: z
      .array(z.string())
      .meta({
        description: 'Array of supported network feature types.\n',
        examples: [['route_server']],
      })
      .exactOptional(),
    supported_network_service_config_types: z
      .array(z.string())
      .meta({
        description: 'Array of supported network service config types.\n',
        examples: [['exchange_lan', 'p2p_vc', 'cloud_vc']],
      })
      .exactOptional(),
    supported_network_service_types: z
      .array(z.string())
      .meta({
        description: 'Array of network service types, supported by the IX.\n',
        examples: [['exchange_lan', 'p2p_vc', 'cloud_vc']],
      })
      .exactOptional(),
    supported_operations: z
      .array(z.string())
      .meta({
        description: 'Array of implemented operations of the ix-api schema.\n',
        examples: [['connections_list', 'connections_read', 'network_service_configs_create']],
      })
      .exactOptional(),
  })
  .meta({ description: 'API Implementation' })

export type ImplementationResponsePartialSchema = z.infer<
  typeof ImplementationResponsePartialSchema
>

export const ImplementationResponseSchema = z.intersection(
  ImplementationResponsePartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      [
        'schema_version',
        'supported_network_service_types',
        'supported_network_service_config_types',
        'supported_network_feature_types',
        'supported_network_feature_config_types',
        'supported_operations',
      ].every((key) => key in val),
    ),
)

export type ImplementationResponseSchema = z.infer<typeof ImplementationResponseSchema>

export const InvoiceablePartialSchema = z
  .object({
    billing_account: z
      .string()
      .meta({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      })
      .exactOptional(),
    contract_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description:
          'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        examples: ['contract:31824'],
      })
      .exactOptional(),
    purchase_order: z
      .string()
      .max(80)
      .default('')
      .meta({
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Invoiceable' })

export type InvoiceablePartialSchema = z.infer<typeof InvoiceablePartialSchema>

export const InvoiceableSchema = z.intersection(
  InvoiceablePartialSchema,
  z.looseObject({}).refine((val) => ['billing_account'].every((key) => key in val)),
)

export type InvoiceableSchema = z.infer<typeof InvoiceableSchema>

export const IpAddressPartialSchema = z
  .object({
    address: z
      .string()
      .meta({
        description:
          'IPv4 or IPv6 Address in the following format:\n- IPv4: [dot-decimal notation](https://en.wikipedia.org/wiki/Dot-decimal_notation)\n- IPv6: hexadecimal colon separated notation\n',
        examples: ['23.142.52.0'],
      })
      .exactOptional(),
    consuming_account: z
      .string()
      .meta({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    fqdn: z.string().max(100).nullable().exactOptional(),
    id: z.string().max(80).exactOptional(),
    managing_account: z
      .string()
      .meta({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      })
      .exactOptional(),
    prefix_length: z
      .int32()
      .min(0)
      .max(128)
      .meta({ description: 'The CIDR ip prefix length\n', examples: [23] })
      .exactOptional(),
    valid_not_after: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    valid_not_before: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    version: z
      .int()
      .meta({ description: 'The version of the internet protocol.\n', examples: [4] })
      .exactOptional(),
  })
  .meta({ description: 'IP-Address' })

export type IpAddressPartialSchema = z.infer<typeof IpAddressPartialSchema>

export const IpAddressSchema = z.intersection(
  IpAddressPartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      ['managing_account', 'consuming_account', 'version', 'address', 'prefix_length', 'id'].every(
        (key) => key in val,
      ),
    ),
)

export type IpAddressSchema = z.infer<typeof IpAddressSchema>

export const IpAddressRequestPartialSchema = z
  .object({
    address: z
      .string()
      .meta({
        description:
          'IPv4 or IPv6 Address in the following format:\n- IPv4: [dot-decimal notation](https://en.wikipedia.org/wiki/Dot-decimal_notation)\n- IPv6: hexadecimal colon separated notation\n',
        examples: ['23.142.52.0'],
      })
      .exactOptional(),
    consuming_account: z
      .string()
      .meta({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    fqdn: z.string().max(100).nullable().exactOptional(),
    managing_account: z
      .string()
      .meta({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      })
      .exactOptional(),
    prefix_length: z
      .int32()
      .min(0)
      .max(128)
      .meta({ description: 'The CIDR ip prefix length\n', examples: [23] })
      .exactOptional(),
    valid_not_after: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    valid_not_before: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    version: z
      .int()
      .meta({ description: 'The version of the internet protocol.\n', examples: [4] })
      .exactOptional(),
  })
  .meta({ description: 'IP-Address / Prefix allocation Request' })

export type IpAddressRequestPartialSchema = z.infer<typeof IpAddressRequestPartialSchema>

export const IpAddressRequestSchema = z.intersection(
  IpAddressRequestPartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      ['managing_account', 'consuming_account', 'version', 'address', 'prefix_length'].every(
        (key) => key in val,
      ),
    ),
)

export type IpAddressRequestSchema = z.infer<typeof IpAddressRequestSchema>

export const IpAddressUpdatePartialSchema = z
  .object({
    address: z
      .string()
      .meta({
        description:
          'IPv4 or IPv6 Address in the following format:\n- IPv4: [dot-decimal notation](https://en.wikipedia.org/wiki/Dot-decimal_notation)\n- IPv6: hexadecimal colon separated notation\n',
        examples: ['23.142.52.0'],
      })
      .exactOptional(),
    consuming_account: z
      .string()
      .meta({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    fqdn: z.string().max(100).nullable().exactOptional(),
    managing_account: z
      .string()
      .meta({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      })
      .exactOptional(),
    prefix_length: z
      .int32()
      .min(0)
      .max(128)
      .meta({ description: 'The CIDR ip prefix length\n', examples: [23] })
      .exactOptional(),
    valid_not_after: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    valid_not_before: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    version: z
      .int()
      .meta({ description: 'The version of the internet protocol.\n', examples: [4] })
      .exactOptional(),
  })
  .meta({ description: 'IP-Address Update' })

export type IpAddressUpdatePartialSchema = z.infer<typeof IpAddressUpdatePartialSchema>

export const IpAddressUpdateSchema = z.intersection(
  IpAddressUpdatePartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      ['managing_account', 'consuming_account', 'version', 'address', 'prefix_length'].every(
        (key) => key in val,
      ),
    ),
)

export type IpAddressUpdateSchema = z.infer<typeof IpAddressUpdateSchema>

export const MP2MPNetworkProductOfferingPartialSchema = z
  .object({
    bandwidth_max: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description:
          'When not `null`, this value enforces a mandatory\nrate limit for all network service configs.',
      })
      .exactOptional(),
    bandwidth_min: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description:
          'When configuring access to the network service, at least\nthis `capacity` must be provided.',
      })
      .exactOptional(),
    display_name: z.string().max(256).exactOptional(),
    downgrade_allowed: z
      .boolean()
      .meta({ description: 'Indicates if the service can be migrated to\na lower bandwidth.' })
      .exactOptional(),
    handover_metro_area: z
      .string()
      .meta({
        description:
          'Id of the `MetroArea`. The network service will be\naccessed from this metro area.\n',
        examples: ['met:29381993:NYC'],
      })
      .exactOptional(),
    handover_metro_area_network: z
      .string()
      .meta({
        description:
          'Id of the `MetroAreaNetwork`. The service will be accessed\nthrough the handover metro area network.\n',
        examples: ['191239810'],
      })
      .exactOptional(),
    id: z.string().max(80).exactOptional(),
    name: z.string().max(160).meta({ description: 'Name of the product' }).exactOptional(),
    physical_port_speed: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description:
          'If the service is dependent on the speed of\nthe physical port this field denotes the speed.',
      })
      .exactOptional(),
    provider_vlans: z
      .enum(['single', 'multi'])
      .meta({ description: 'The `NetworkService` provides `single` or `multi`ple vlans.' })
      .exactOptional(),
    resource_type: z
      .enum(['connection', 'demarc', 'network_service', 'network_service_config'])
      .meta({
        description: 'The resource type refers to an ix-api resource.\n',
        examples: ['network_service'],
      })
      .exactOptional(),
    service_metro_area: z
      .string()
      .meta({
        description: 'Id of the `MetroArea`. The service is delivered\nin this metro area.\n',
        examples: ['met:213913485:LON'],
      })
      .exactOptional(),
    service_metro_area_network: z
      .string()
      .meta({
        description:
          'Id of the `MetroAreaNetwork`.\nThe service is directly provided on the metro area network.\n',
        examples: ['9123843'],
      })
      .exactOptional(),
    service_provider: z
      .string()
      .meta({ description: 'The name of the provider providing the service.\n', examples: ['AWS'] })
      .exactOptional(),
    type: z.string().meta({ examples: ['mp2mp_vc'] }),
    upgrade_allowed: z
      .boolean()
      .meta({ description: 'Indicates if the service can be migrated to\na higher bandwidth.' })
      .exactOptional(),
  })
  .meta({ description: 'MP2MP Network Product Offering' })

export type MP2MPNetworkProductOfferingPartialSchema = z.infer<
  typeof MP2MPNetworkProductOfferingPartialSchema
>

export const MP2MPNetworkProductOfferingSchema = z.intersection(
  MP2MPNetworkProductOfferingPartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      [
        'id',
        'name',
        'display_name',
        'provider_vlans',
        'resource_type',
        'handover_metro_area_network',
        'handover_metro_area',
        'service_metro_area_network',
        'service_metro_area',
        'bandwidth_min',
        'bandwidth_max',
        'physical_port_speed',
        'service_provider',
        'downgrade_allowed',
        'upgrade_allowed',
        'type',
      ].every((key) => key in val),
    ),
)

export type MP2MPNetworkProductOfferingSchema = z.infer<typeof MP2MPNetworkProductOfferingSchema>

export const MP2MPNetworkServicePartialSchema = z
  .object({
    billing_account: z
      .string()
      .meta({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      })
      .exactOptional(),
    charged_until: z.iso
      .date()
      .meta({
        description:
          'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      })
      .exactOptional(),
    consuming_account: z
      .string()
      .meta({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      })
      .exactOptional(),
    contract_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description:
          'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        examples: ['contract:31824'],
      })
      .exactOptional(),
    decommission_at: z.iso
      .date()
      .meta({
        description:
          'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    id: z.string().exactOptional(),
    managing_account: z
      .string()
      .meta({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      })
      .exactOptional(),
    member_joining_rules: z.array(z.string()).exactOptional(),
    name: z
      .string()
      .max(40)
      .meta({ description: 'Name of the multi-point to multi-point\nvirtual circuit.' })
      .exactOptional(),
    network_features: z.array(z.string()).exactOptional(),
    nsc_required_contact_roles: z
      .array(z.string())
      .meta({
        description:
          'The configuration will require at least one of each of the\nspecified roles assigned to contacts.\n\nThe `RoleAssignment` is associated through the\n`role_assignments` list property of the network service configuration.',
        readOnly: true,
      })
      .exactOptional(),
    product_offering: z.string().exactOptional(),
    public: z
      .boolean()
      .default(false)
      .meta({
        description:
          'A public mp2mp network service can be joined\nby everyone on the exchange unless denied by\na member-joining-rule.\n\nPublic network services are visible to other\nmembers of the IXP, however only `name`, `type`,\n`product_offering`, `consuming_account` and\n`managing_account` are made available.\n\nOther required fields are redacted.',
      })
      .exactOptional(),
    purchase_order: z
      .string()
      .max(80)
      .default('')
      .meta({
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
      })
      .exactOptional(),
    state: z
      .enum([
        'requested',
        'allocated',
        'testing',
        'production',
        'production_change_pending',
        'decommission_requested',
        'decommissioned',
        'archived',
        'error',
        'operator',
        'scheduled',
      ])
      .exactOptional(),
    status: z.array(StatusSchema).exactOptional(),
    type: z.string().meta({ examples: ['mp2mp_vc'] }),
  })
  .meta({ description: 'MP2MP Network Service' })

export type MP2MPNetworkServicePartialSchema = z.infer<typeof MP2MPNetworkServicePartialSchema>

export const MP2MPNetworkServiceSchema = z.intersection(
  MP2MPNetworkServicePartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      [
        'state',
        'id',
        'product_offering',
        'managing_account',
        'consuming_account',
        'billing_account',
        'name',
        'member_joining_rules',
        'network_features',
        'type',
      ].every((key) => key in val),
    ),
)

export type MP2MPNetworkServiceSchema = z.infer<typeof MP2MPNetworkServiceSchema>

export const MP2MPNetworkServiceConfigPartialSchema = z
  .object({
    billing_account: z
      .string()
      .meta({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      })
      .exactOptional(),
    capacity: z
      .int()
      .min(1)
      .nullable()
      .meta({
        description:
          'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
      })
      .exactOptional(),
    charged_until: z.iso
      .date()
      .meta({
        description:
          'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      })
      .exactOptional(),
    connection: z
      .string()
      .meta({ description: 'The id of the connection to use for this `NetworkServiceConfig`.' })
      .exactOptional(),
    consuming_account: z
      .string()
      .meta({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      })
      .exactOptional(),
    contract_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description:
          'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        examples: ['contract:31824'],
      })
      .exactOptional(),
    decommission_at: z.iso
      .date()
      .meta({
        description:
          'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    id: z.string().max(80).exactOptional(),
    macs: z.array(z.string()).exactOptional(),
    managing_account: z
      .string()
      .meta({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      })
      .exactOptional(),
    network_feature_configs: z
      .array(z.string())
      .meta({
        description: 'A list of ids of `NetworkFeatureConfig`s.\n',
        examples: [['12356', '43829']],
        readOnly: true,
      })
      .exactOptional(),
    network_service: z
      .string()
      .meta({ description: 'The id of the configured network service.' })
      .exactOptional(),
    purchase_order: z
      .string()
      .max(80)
      .default('')
      .meta({
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
      })
      .exactOptional(),
    role_assignments: z
      .array(z.string())
      .meta({
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
        examples: [['c-impl:123', 'c-noc:331']],
      })
      .exactOptional(),
    state: z
      .enum([
        'requested',
        'allocated',
        'testing',
        'production',
        'production_change_pending',
        'decommission_requested',
        'decommissioned',
        'archived',
        'error',
        'operator',
        'scheduled',
      ])
      .exactOptional(),
    status: z.array(StatusSchema).exactOptional(),
    type: z.string().meta({ examples: ['mp2mp_vc'] }),
    vlan_config: VlanConfigSchema.exactOptional(),
  })
  .meta({ description: 'MP2MP Network Service Config' })

export type MP2MPNetworkServiceConfigPartialSchema = z.infer<
  typeof MP2MPNetworkServiceConfigPartialSchema
>

export const MP2MPNetworkServiceConfigSchema = z.intersection(
  MP2MPNetworkServiceConfigPartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      [
        'state',
        'id',
        'network_service',
        'managing_account',
        'consuming_account',
        'billing_account',
        'role_assignments',
        'connection',
        'vlan_config',
        'type',
      ].every((key) => key in val),
    ),
)

export type MP2MPNetworkServiceConfigSchema = z.infer<typeof MP2MPNetworkServiceConfigSchema>

export const MP2MPNetworkServiceConfigRequestPartialSchema = z
  .object({
    billing_account: z
      .string()
      .meta({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      })
      .exactOptional(),
    capacity: z
      .int()
      .min(1)
      .nullable()
      .meta({
        description:
          'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
      })
      .exactOptional(),
    connection: z
      .string()
      .meta({ description: 'The id of the connection to use for this `NetworkServiceConfig`.' })
      .exactOptional(),
    consuming_account: z
      .string()
      .meta({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      })
      .exactOptional(),
    contract_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description:
          'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        examples: ['contract:31824'],
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    macs: z.array(z.string()).exactOptional(),
    managing_account: z
      .string()
      .meta({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      })
      .exactOptional(),
    network_feature_configs: z
      .array(z.string())
      .meta({
        description: 'A list of ids of `NetworkFeatureConfig`s.\n',
        examples: [['12356', '43829']],
        readOnly: true,
      })
      .exactOptional(),
    network_service: z
      .string()
      .meta({ description: 'The id of the `NetworkService` to configure.' })
      .exactOptional(),
    purchase_order: z
      .string()
      .max(80)
      .default('')
      .meta({
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
      })
      .exactOptional(),
    role_assignments: z
      .array(z.string())
      .meta({
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
        examples: [['c-impl:123', 'c-noc:331']],
      })
      .exactOptional(),
    type: z.string().meta({ examples: ['mp2mp_vc'] }),
    vlan_config: VlanConfigSchema.exactOptional(),
  })
  .meta({ description: 'MP2MP Network Service Config Request' })

export type MP2MPNetworkServiceConfigRequestPartialSchema = z.infer<
  typeof MP2MPNetworkServiceConfigRequestPartialSchema
>

export const MP2MPNetworkServiceConfigRequestSchema = z.intersection(
  MP2MPNetworkServiceConfigRequestPartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      [
        'managing_account',
        'consuming_account',
        'network_service',
        'billing_account',
        'role_assignments',
        'connection',
        'vlan_config',
        'type',
      ].every((key) => key in val),
    ),
)

export type MP2MPNetworkServiceConfigRequestSchema = z.infer<
  typeof MP2MPNetworkServiceConfigRequestSchema
>

export const MP2MPNetworkServiceConfigUpdatePartialSchema = z
  .object({
    billing_account: z
      .string()
      .meta({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      })
      .exactOptional(),
    capacity: z
      .int()
      .min(1)
      .nullable()
      .meta({
        description:
          'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
      })
      .exactOptional(),
    connection: z
      .string()
      .meta({ description: 'The id of the connection to use for this `NetworkServiceConfig`.' })
      .exactOptional(),
    consuming_account: z
      .string()
      .meta({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      })
      .exactOptional(),
    contract_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description:
          'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        examples: ['contract:31824'],
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    macs: z.array(z.string()).exactOptional(),
    managing_account: z
      .string()
      .meta({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      })
      .exactOptional(),
    network_feature_configs: z
      .array(z.string())
      .meta({
        description: 'A list of ids of `NetworkFeatureConfig`s.\n',
        examples: [['12356', '43829']],
        readOnly: true,
      })
      .exactOptional(),
    purchase_order: z
      .string()
      .max(80)
      .default('')
      .meta({
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
      })
      .exactOptional(),
    role_assignments: z
      .array(z.string())
      .meta({
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
        examples: [['c-impl:123', 'c-noc:331']],
      })
      .exactOptional(),
    type: z.string().meta({ examples: ['mp2mp_vc'] }),
    vlan_config: VlanConfigSchema.exactOptional(),
  })
  .meta({ description: 'MP2MP Network Service Config Update' })

export type MP2MPNetworkServiceConfigUpdatePartialSchema = z.infer<
  typeof MP2MPNetworkServiceConfigUpdatePartialSchema
>

export const MP2MPNetworkServiceConfigUpdateSchema = z.intersection(
  MP2MPNetworkServiceConfigUpdatePartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      [
        'managing_account',
        'consuming_account',
        'vlan_config',
        'billing_account',
        'role_assignments',
        'connection',
        'type',
      ].every((key) => key in val),
    ),
)

export type MP2MPNetworkServiceConfigUpdateSchema = z.infer<
  typeof MP2MPNetworkServiceConfigUpdateSchema
>

export const MP2MPNetworkServiceRequestPartialSchema = z
  .object({
    billing_account: z
      .string()
      .meta({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      })
      .exactOptional(),
    consuming_account: z
      .string()
      .meta({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      })
      .exactOptional(),
    contract_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description:
          'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        examples: ['contract:31824'],
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    managing_account: z
      .string()
      .meta({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      })
      .exactOptional(),
    name: z
      .string()
      .max(40)
      .meta({ description: 'Name of the multi-point to multi-point\nvirtual circuit.' })
      .exactOptional(),
    product_offering: z.string().exactOptional(),
    public: z
      .boolean()
      .default(false)
      .meta({
        description:
          'A public mp2mp network service can be joined\nby everyone on the exchange unless denied by\na member-joining-rule.\n\nPublic network services are visible to other\nmembers of the IXP, however only `name`, `type`,\n`product_offering`, `consuming_account` and\n`managing_account` are made available.\n\nOther required fields are redacted.',
      })
      .exactOptional(),
    purchase_order: z
      .string()
      .max(80)
      .default('')
      .meta({
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
      })
      .exactOptional(),
    type: z.string().meta({ examples: ['mp2mp_vc'] }),
  })
  .meta({ description: 'MP2MP Network Service Request' })

export type MP2MPNetworkServiceRequestPartialSchema = z.infer<
  typeof MP2MPNetworkServiceRequestPartialSchema
>

export const MP2MPNetworkServiceRequestSchema = z.intersection(
  MP2MPNetworkServiceRequestPartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      [
        'product_offering',
        'managing_account',
        'consuming_account',
        'billing_account',
        'name',
        'type',
      ].every((key) => key in val),
    ),
)

export type MP2MPNetworkServiceRequestSchema = z.infer<typeof MP2MPNetworkServiceRequestSchema>

export const MacAddressPartialSchema = z
  .object({
    address: z
      .string()
      .meta({
        description: 'Unicast MAC address, formatted hexadecimal values with colons.\n',
        examples: ['42:23:bc:8e:b8:b0'],
      })
      .exactOptional(),
    consuming_account: z
      .string()
      .meta({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    id: z.string().max(80).exactOptional(),
    managing_account: z
      .string()
      .meta({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      })
      .exactOptional(),
    valid_not_after: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    valid_not_before: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  })
  .meta({ description: 'MAC-Address' })

export type MacAddressPartialSchema = z.infer<typeof MacAddressPartialSchema>

export const MacAddressSchema = z.intersection(
  MacAddressPartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      ['managing_account', 'consuming_account', 'address', 'id'].every((key) => key in val),
    ),
)

export type MacAddressSchema = z.infer<typeof MacAddressSchema>

export const MacAddressRequestPartialSchema = z
  .object({
    address: z
      .string()
      .meta({
        description: 'Unicast MAC address, formatted hexadecimal values with colons.\n',
        examples: ['42:23:bc:8e:b8:b0'],
      })
      .exactOptional(),
    consuming_account: z
      .string()
      .meta({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    managing_account: z
      .string()
      .meta({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      })
      .exactOptional(),
    valid_not_after: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    valid_not_before: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  })
  .meta({ description: 'MAC-Address Request' })

export type MacAddressRequestPartialSchema = z.infer<typeof MacAddressRequestPartialSchema>

export const MacAddressRequestSchema = z.intersection(
  MacAddressRequestPartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      ['managing_account', 'consuming_account', 'address'].every((key) => key in val),
    ),
)

export type MacAddressRequestSchema = z.infer<typeof MacAddressRequestSchema>

export const ManageablePartialSchema = z
  .object({
    managing_account: z
      .string()
      .meta({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Managed' })

export type ManageablePartialSchema = z.infer<typeof ManageablePartialSchema>

export const ManageableSchema = z.intersection(
  ManageablePartialSchema,
  z.looseObject({}).refine((val) => ['managing_account'].every((key) => key in val)),
)

export type ManageableSchema = z.infer<typeof ManageableSchema>

export const MemberJoiningRuleSchema = z
  .xor([
    z.intersection(AllowMemberJoiningRuleSchema, z.object({ type: z.literal('allow') })),
    z.intersection(DenyMemberJoiningRuleSchema, z.object({ type: z.literal('deny') })),
  ])
  .meta({ description: 'Polymorphic Member Joining Rule' })

export type MemberJoiningRuleSchema = z.infer<typeof MemberJoiningRuleSchema>

export const MemberJoiningRulePartialSchema = z
  .xor([
    z.intersection(AllowMemberJoiningRulePartialSchema, z.object({ type: z.literal('allow') })),
    z.intersection(DenyMemberJoiningRulePartialSchema, z.object({ type: z.literal('deny') })),
  ])
  .meta({ description: 'Polymorphic Member Joining Rule' })

export type MemberJoiningRulePartialSchema = z.infer<typeof MemberJoiningRulePartialSchema>

export const MemberJoiningRuleRequestSchema = z
  .xor([
    z.intersection(AllowMemberJoiningRuleRequestSchema, z.object({ type: z.literal('allow') })),
    z.intersection(DenyMemberJoiningRuleRequestSchema, z.object({ type: z.literal('deny') })),
  ])
  .meta({ description: 'Polymorphic Member Joining Rule Request' })

export type MemberJoiningRuleRequestSchema = z.infer<typeof MemberJoiningRuleRequestSchema>

export const MemberJoiningRuleRequestPartialSchema = z
  .xor([
    z.intersection(
      AllowMemberJoiningRuleRequestPartialSchema,
      z.object({ type: z.literal('allow') }),
    ),
    z.intersection(
      DenyMemberJoiningRuleRequestPartialSchema,
      z.object({ type: z.literal('deny') }),
    ),
  ])
  .meta({ description: 'Polymorphic Member Joining Rule Request' })

export type MemberJoiningRuleRequestPartialSchema = z.infer<
  typeof MemberJoiningRuleRequestPartialSchema
>

export const MemberJoiningRuleUpdateSchema = z
  .xor([
    z.intersection(AllowMemberJoiningRuleUpdateSchema, z.object({ type: z.literal('allow') })),
    z.intersection(DenyMemberJoiningRuleUpdateSchema, z.object({ type: z.literal('deny') })),
  ])
  .meta({ description: 'Polymorphic Member Joining Rule Update' })

export type MemberJoiningRuleUpdateSchema = z.infer<typeof MemberJoiningRuleUpdateSchema>

export const MemberJoiningRuleUpdatePartialSchema = z
  .xor([
    z.intersection(
      AllowMemberJoiningRuleUpdatePartialSchema,
      z.object({ type: z.literal('allow') }),
    ),
    z.intersection(DenyMemberJoiningRuleUpdatePartialSchema, z.object({ type: z.literal('deny') })),
  ])
  .meta({ description: 'Polymorphic Member Joining Rule Update' })

export type MemberJoiningRuleUpdatePartialSchema = z.infer<
  typeof MemberJoiningRuleUpdatePartialSchema
>

export const MetroAreaPartialSchema = z
  .object({
    display_name: z
      .string()
      .max(64)
      .meta({
        description: 'The name of the metro area. Likely the same as the IATA code.\n',
        examples: ['FRA'],
      })
      .exactOptional(),
    facilities: z
      .array(z.string())
      .meta({ description: 'List of facilities the metro area network.' })
      .exactOptional(),
    iata_code: z
      .string()
      .max(3)
      .meta({
        description: 'The three letter IATA airport code for identiying the\nmetro area.\n',
        examples: ['FRA'],
      })
      .exactOptional(),
    id: z.string().max(80).exactOptional(),
    metro_area_networks: z
      .array(z.string())
      .meta({ description: 'List of networks in the metro area.' })
      .exactOptional(),
    un_locode: z
      .string()
      .max(6)
      .meta({
        description: 'The UN/LOCODE for identifying the metro area.\n',
        examples: ['DE FRA'],
      })
      .exactOptional(),
  })
  .meta({ description: 'MetroArea' })

export type MetroAreaPartialSchema = z.infer<typeof MetroAreaPartialSchema>

export const MetroAreaSchema = z.intersection(
  MetroAreaPartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      ['id', 'un_locode', 'iata_code', 'display_name', 'facilities', 'metro_area_networks'].every(
        (key) => key in val,
      ),
    ),
)

export type MetroAreaSchema = z.infer<typeof MetroAreaSchema>

export const MetroAreaNetworkPartialSchema = z
  .object({
    id: z.string().max(80).exactOptional(),
    metro_area: z
      .string()
      .meta({ description: 'The id of the metro area.\n', examples: ['met:199399:FRA'] })
      .exactOptional(),
    name: z
      .string()
      .max(32)
      .meta({ description: 'The name of the metro area network.\n', examples: ['MY-IX-FRA1'] })
      .exactOptional(),
    pops: z
      .array(z.string())
      .meta({ description: 'List of pops in the metro area network.' })
      .exactOptional(),
    service_provider: z
      .string()
      .max(128)
      .meta({
        description: 'The service provider is operating the network.\nUsually the exchange.\n',
        examples: ['MY-IX'],
      })
      .exactOptional(),
  })
  .meta({ description: 'MetroAreaNetwork' })

export type MetroAreaNetworkPartialSchema = z.infer<typeof MetroAreaNetworkPartialSchema>

export const MetroAreaNetworkSchema = z.intersection(
  MetroAreaNetworkPartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      ['name', 'metro_area', 'service_provider', 'pops', 'id'].every((key) => key in val),
    ),
)

export type MetroAreaNetworkSchema = z.infer<typeof MetroAreaNetworkSchema>

export const RouteServerNetworkFeaturePartialSchema = z
  .object({
    address_families: z
      .array(z.enum(['af_inet', 'af_inet6']))
      .meta({
        description:
          'When creating a route server feature config, remember\nto specify which address family or families to use:\n\nIf the route server network feature only supports `af_inet`,\nthen the `as_set_v4` in the network feature config is required.\n\nIf only `af_inet6` is supported, then the `as_set_v6` is required.\n\nIf both `af_inet` and `af_inet6` are supported, either\n`as_set_v4` or `as_set_v6` is required, but both can be provided\nin the network service config.\n',
        examples: [['af_inet']],
      })
      .exactOptional(),
    asn: z.int().min(0).exactOptional(),
    available_bgp_session_types: z
      .array(z.enum(['active', 'passive']))
      .meta({
        description: 'The route server provides the following session modes.\n',
        examples: [['passive']],
      })
      .exactOptional(),
    flags: z
      .array(IXPSpecificFeatureFlagSchema)
      .meta({
        description:
          'A list of IXP specific feature flags. This can be used\nto see if e.g. RPKI hard filtering is available.',
      })
      .exactOptional(),
    fqdn: z
      .string()
      .max(80)
      .meta({ description: 'The FQDN of the route server.\n', examples: ['rs1.moon-ix.net'] })
      .exactOptional(),
    id: z.string().exactOptional(),
    ip_v4: z
      .string()
      .meta({
        description:
          'IPv4 address in [dot-decimal notation](https://en.wikipedia.org/wiki/Dot-decimal_notation)\nnotation.\n',
        examples: ['23.42.0.1'],
      })
      .exactOptional(),
    ip_v6: z
      .string()
      .meta({
        description: 'IPv6 address in hexadecimal colon separated notation.\n',
        examples: ['2001:23:42::1'],
      })
      .exactOptional(),
    looking_glass_url: z
      .string()
      .meta({
        description: 'The url of the looking glass.\n',
        examples: ['https://lg.moon-ix.net/rs1'],
      })
      .exactOptional(),
    name: z.string().max(80).exactOptional(),
    network_service: z.string().exactOptional(),
    nfc_required_contact_roles: z
      .array(z.string())
      .meta({
        description:
          'The configuration will require at least one of each of the\nspecified roles assigned to contacts.\n\nThe role assignments is associated with the network feature\nconfig through the `role_assignments` list property.',
        readOnly: true,
      })
      .exactOptional(),
    required: z.boolean().exactOptional(),
    session_mode: z
      .enum(['public', 'collector'])
      .meta({
        description:
          'When creating a route server feature config, remember\nto specify the same session_mode as the route server.\n',
        examples: ['public'],
      })
      .exactOptional(),
    type: z.string().meta({ examples: ['route_server'] }),
  })
  .meta({ description: 'Route Server Network Feature' })

export type RouteServerNetworkFeaturePartialSchema = z.infer<
  typeof RouteServerNetworkFeaturePartialSchema
>

export const RouteServerNetworkFeatureSchema = z.intersection(
  RouteServerNetworkFeaturePartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      [
        'id',
        'name',
        'required',
        'flags',
        'network_service',
        'asn',
        'fqdn',
        'address_families',
        'session_mode',
        'available_bgp_session_types',
        'ip_v4',
        'ip_v6',
        'type',
      ].every((key) => key in val),
    ),
)

export type RouteServerNetworkFeatureSchema = z.infer<typeof RouteServerNetworkFeatureSchema>

export const NetworkFeatureSchema = z
  .xor([
    z.intersection(RouteServerNetworkFeatureSchema, z.object({ type: z.literal('route_server') })),
  ])
  .meta({ description: 'Polymorphic Network Feature' })

export type NetworkFeatureSchema = z.infer<typeof NetworkFeatureSchema>

export const RouteServerNetworkFeatureConfigPartialSchema = z
  .object({
    as_set_v4: z
      .string()
      .max(100)
      .nullable()
      .meta({
        description:
          'AS-SET of the customer for IPv4 prefix filtering.\nThis is used to generate filters on the router servers.\n\nOnly valid referenced prefixes within the AS-SET\nare allowed inbound to the route server. All other routes are\nfiltered.\n\nThis field is *required* if the route server network feature only\nsupports the `af_inet` address family.\nIf multiple address families are supported, it is optional if the\n`as_set_v6` is provided.\n\nImportant: The format has to be: "AS-SET@IRR". IRR is the database\nwhere the AS-SET is registred. Typically used IRR\'s are RADB, RIPE,\nNTTCOM, APNIC, ALTDB, LEVEL3, ARIN, AFRINIC, LACNIC\n',
        examples: ['MOON-AS@RIPE'],
      })
      .exactOptional(),
    as_set_v6: z
      .string()
      .max(100)
      .nullable()
      .meta({
        description:
          'AS-SET of the customer for IPv6. This is used to generate filters\non the router servers. Only valid referenced prefixes within\nthe AS-SET are allowed inbound to the route server.\nAll other routes are filtered.\n\nThis field is *required* if the route server network feature only\nsupports the `af_inet6` address family.\nIf multiple address families are supported, it is optional if the\n`as_set_v4` is provided.\n\nImportant: The format has to be: "AS-SET@IRR". IRR is the database\nwhere the AS-SET is registred. Typically used IRR\'s are RADB, RIPE,\nNTTCOM, APNIC, ALTDB, LEVEL3, ARIN, AFRINIC, LACNIC\n',
        examples: ['MOON-AS@RIPE'],
      })
      .exactOptional(),
    asn: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n).max(4294967295n))
      .meta({ description: 'The ASN of the peer.\n', examples: [4200000023] })
      .exactOptional(),
    bgp_session_type: z
      .enum(['active', 'passive'])
      .meta({
        description:
          'The session type describes which of the both parties will open the\nconnection. If set to passive, the customer router needs to open\nthe connection. If its set to active, the route server will open\nthe connection. The standard behavior on most exchanges is passive.\n',
        examples: ['passive'],
      })
      .exactOptional(),
    billing_account: z
      .string()
      .meta({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      })
      .exactOptional(),
    consuming_account: z
      .string()
      .meta({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      })
      .exactOptional(),
    contract_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description:
          'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        examples: ['contract:31824'],
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    id: z.string().max(80).exactOptional(),
    insert_ixp_asn: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Insert the ASN of the exchange into the AS path. This function is only\nused in special cases. In 99% of all cases, it should be false.\n',
      })
      .exactOptional(),
    ip: z
      .string()
      .meta({
        description:
          'The BGP session will be established from this IP address.\nOnly IPs assigned to the corresponding network service\nconfig can be used.',
      })
      .exactOptional(),
    managing_account: z
      .string()
      .meta({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      })
      .exactOptional(),
    max_prefix_v4: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description:
          'Announcing more than `max_prefix` IPv4 prefixes the bgp\nsession will be droped.\n',
        examples: [5000],
      })
      .exactOptional(),
    max_prefix_v6: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description:
          'Announcing more than `max_prefix` IPv6 prefixes the bgp\nsession will be droped.\n',
        examples: [5000],
      })
      .exactOptional(),
    network_feature: z.string().exactOptional(),
    network_service_config: z.string().exactOptional(),
    password: z
      .string()
      .max(128)
      .default('')
      .meta({
        description: 'The cleartext BGP session password',
        examples: ['bgp-session-test-23'],
      })
      .exactOptional(),
    purchase_order: z
      .string()
      .max(80)
      .default('')
      .meta({
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
      })
      .exactOptional(),
    role_assignments: z
      .array(z.string())
      .meta({
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
        examples: [['c-impl:123', 'c-noc:331']],
      })
      .exactOptional(),
    session_mode: z
      .enum(['public', 'collector'])
      .meta({ description: 'Set the session mode with the routeserver.\n', examples: ['public'] })
      .exactOptional(),
    state: z
      .enum([
        'requested',
        'allocated',
        'testing',
        'production',
        'production_change_pending',
        'decommission_requested',
        'decommissioned',
        'archived',
        'error',
        'operator',
        'scheduled',
      ])
      .exactOptional(),
    status: z.array(StatusSchema).exactOptional(),
    type: z.string().meta({ examples: ['route_server'] }),
  })
  .meta({ description: 'Route Server Network Feature Config' })

export type RouteServerNetworkFeatureConfigPartialSchema = z.infer<
  typeof RouteServerNetworkFeatureConfigPartialSchema
>

export const RouteServerNetworkFeatureConfigSchema = z.intersection(
  RouteServerNetworkFeatureConfigPartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      [
        'state',
        'managing_account',
        'consuming_account',
        'billing_account',
        'role_assignments',
        'network_feature',
        'network_service_config',
        'asn',
        'session_mode',
        'bgp_session_type',
        'ip',
        'id',
        'type',
      ].every((key) => key in val),
    ),
)

export type RouteServerNetworkFeatureConfigSchema = z.infer<
  typeof RouteServerNetworkFeatureConfigSchema
>

export const NetworkFeatureConfigSchema = z
  .xor([
    z.intersection(
      RouteServerNetworkFeatureConfigSchema,
      z.object({ type: z.literal('route_server') }),
    ),
  ])
  .meta({ description: 'Polymorphic Network Feature Config' })

export type NetworkFeatureConfigSchema = z.infer<typeof NetworkFeatureConfigSchema>

export const NetworkFeatureConfigPartialSchema = z
  .xor([
    z.intersection(
      RouteServerNetworkFeatureConfigPartialSchema,
      z.object({ type: z.literal('route_server') }),
    ),
  ])
  .meta({ description: 'Polymorphic Network Feature Config' })

export type NetworkFeatureConfigPartialSchema = z.infer<typeof NetworkFeatureConfigPartialSchema>

export const RouteServerNetworkFeatureConfigRequestPartialSchema = z
  .object({
    as_set_v4: z
      .string()
      .max(100)
      .nullable()
      .meta({
        description:
          'AS-SET of the customer for IPv4 prefix filtering.\nThis is used to generate filters on the router servers.\n\nOnly valid referenced prefixes within the AS-SET\nare allowed inbound to the route server. All other routes are\nfiltered.\n\nThis field is *required* if the route server network feature only\nsupports the `af_inet` address family.\nIf multiple address families are supported, it is optional if the\n`as_set_v6` is provided.\n\nImportant: The format has to be: "AS-SET@IRR". IRR is the database\nwhere the AS-SET is registred. Typically used IRR\'s are RADB, RIPE,\nNTTCOM, APNIC, ALTDB, LEVEL3, ARIN, AFRINIC, LACNIC\n',
        examples: ['MOON-AS@RIPE'],
      })
      .exactOptional(),
    as_set_v6: z
      .string()
      .max(100)
      .nullable()
      .meta({
        description:
          'AS-SET of the customer for IPv6. This is used to generate filters\non the router servers. Only valid referenced prefixes within\nthe AS-SET are allowed inbound to the route server.\nAll other routes are filtered.\n\nThis field is *required* if the route server network feature only\nsupports the `af_inet6` address family.\nIf multiple address families are supported, it is optional if the\n`as_set_v4` is provided.\n\nImportant: The format has to be: "AS-SET@IRR". IRR is the database\nwhere the AS-SET is registred. Typically used IRR\'s are RADB, RIPE,\nNTTCOM, APNIC, ALTDB, LEVEL3, ARIN, AFRINIC, LACNIC\n',
        examples: ['MOON-AS@RIPE'],
      })
      .exactOptional(),
    asn: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n).max(4294967295n))
      .meta({ description: 'The ASN of the peer.\n', examples: [4200000023] })
      .exactOptional(),
    bgp_session_type: z
      .enum(['active', 'passive'])
      .meta({
        description:
          'The session type describes which of the both parties will open the\nconnection. If set to passive, the customer router needs to open\nthe connection. If its set to active, the route server will open\nthe connection. The standard behavior on most exchanges is passive.\n',
        examples: ['passive'],
      })
      .exactOptional(),
    billing_account: z
      .string()
      .meta({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      })
      .exactOptional(),
    consuming_account: z
      .string()
      .meta({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      })
      .exactOptional(),
    contract_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description:
          'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        examples: ['contract:31824'],
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    insert_ixp_asn: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Insert the ASN of the exchange into the AS path. This function is only\nused in special cases. In 99% of all cases, it should be false.\n',
      })
      .exactOptional(),
    ip: z
      .string()
      .meta({
        description:
          'The BGP session will be established from this IP address.\nOnly IPs assigned to the corresponding network service\nconfig can be used.',
      })
      .exactOptional(),
    managing_account: z
      .string()
      .meta({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      })
      .exactOptional(),
    max_prefix_v4: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description:
          'Announcing more than `max_prefix` IPv4 prefixes the bgp\nsession will be droped.\n',
        examples: [5000],
      })
      .exactOptional(),
    max_prefix_v6: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description:
          'Announcing more than `max_prefix` IPv6 prefixes the bgp\nsession will be droped.\n',
        examples: [5000],
      })
      .exactOptional(),
    network_feature: z.string().exactOptional(),
    network_service_config: z.string().exactOptional(),
    password: z
      .string()
      .max(128)
      .default('')
      .meta({
        description: 'The cleartext BGP session password',
        examples: ['bgp-session-test-23'],
      })
      .exactOptional(),
    purchase_order: z
      .string()
      .max(80)
      .default('')
      .meta({
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
      })
      .exactOptional(),
    role_assignments: z
      .array(z.string())
      .meta({
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
        examples: [['c-impl:123', 'c-noc:331']],
      })
      .exactOptional(),
    session_mode: z
      .enum(['public', 'collector'])
      .meta({ description: 'Set the session mode with the routeserver.\n', examples: ['public'] })
      .exactOptional(),
    type: z.string().meta({ examples: ['route_server'] }),
  })
  .meta({ description: 'Route Server Network Feature Config Request' })

export type RouteServerNetworkFeatureConfigRequestPartialSchema = z.infer<
  typeof RouteServerNetworkFeatureConfigRequestPartialSchema
>

export const RouteServerNetworkFeatureConfigRequestSchema = z.intersection(
  RouteServerNetworkFeatureConfigRequestPartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      [
        'managing_account',
        'consuming_account',
        'billing_account',
        'role_assignments',
        'network_feature',
        'network_service_config',
        'asn',
        'session_mode',
        'bgp_session_type',
        'ip',
        'type',
      ].every((key) => key in val),
    ),
)

export type RouteServerNetworkFeatureConfigRequestSchema = z.infer<
  typeof RouteServerNetworkFeatureConfigRequestSchema
>

export const NetworkFeatureConfigRequestSchema = z
  .xor([
    z.intersection(
      RouteServerNetworkFeatureConfigRequestSchema,
      z.object({ type: z.literal('route_server') }),
    ),
  ])
  .meta({ description: 'Polymorphic Network Feature Config Request' })

export type NetworkFeatureConfigRequestSchema = z.infer<typeof NetworkFeatureConfigRequestSchema>

export const NetworkFeatureConfigRequestPartialSchema = z
  .xor([
    z.intersection(
      RouteServerNetworkFeatureConfigRequestPartialSchema,
      z.object({ type: z.literal('route_server') }),
    ),
  ])
  .meta({ description: 'Polymorphic Network Feature Config Request' })

export type NetworkFeatureConfigRequestPartialSchema = z.infer<
  typeof NetworkFeatureConfigRequestPartialSchema
>

export const RouteServerNetworkFeatureConfigUpdatePartialSchema = z
  .object({
    as_set_v4: z
      .string()
      .max(100)
      .nullable()
      .meta({
        description:
          'AS-SET of the customer for IPv4 prefix filtering.\nThis is used to generate filters on the router servers.\n\nOnly valid referenced prefixes within the AS-SET\nare allowed inbound to the route server. All other routes are\nfiltered.\n\nThis field is *required* if the route server network feature only\nsupports the `af_inet` address family.\nIf multiple address families are supported, it is optional if the\n`as_set_v6` is provided.\n\nImportant: The format has to be: "AS-SET@IRR". IRR is the database\nwhere the AS-SET is registred. Typically used IRR\'s are RADB, RIPE,\nNTTCOM, APNIC, ALTDB, LEVEL3, ARIN, AFRINIC, LACNIC\n',
        examples: ['MOON-AS@RIPE'],
      })
      .exactOptional(),
    as_set_v6: z
      .string()
      .max(100)
      .nullable()
      .meta({
        description:
          'AS-SET of the customer for IPv6. This is used to generate filters\non the router servers. Only valid referenced prefixes within\nthe AS-SET are allowed inbound to the route server.\nAll other routes are filtered.\n\nThis field is *required* if the route server network feature only\nsupports the `af_inet6` address family.\nIf multiple address families are supported, it is optional if the\n`as_set_v4` is provided.\n\nImportant: The format has to be: "AS-SET@IRR". IRR is the database\nwhere the AS-SET is registred. Typically used IRR\'s are RADB, RIPE,\nNTTCOM, APNIC, ALTDB, LEVEL3, ARIN, AFRINIC, LACNIC\n',
        examples: ['MOON-AS@RIPE'],
      })
      .exactOptional(),
    asn: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n).max(4294967295n))
      .meta({ description: 'The ASN of the peer.\n', examples: [4200000023] })
      .exactOptional(),
    bgp_session_type: z
      .enum(['active', 'passive'])
      .meta({
        description:
          'The session type describes which of the both parties will open the\nconnection. If set to passive, the customer router needs to open\nthe connection. If its set to active, the route server will open\nthe connection. The standard behavior on most exchanges is passive.\n',
        examples: ['passive'],
      })
      .exactOptional(),
    consuming_account: z
      .string()
      .meta({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    insert_ixp_asn: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Insert the ASN of the exchange into the AS path. This function is only\nused in special cases. In 99% of all cases, it should be false.\n',
      })
      .exactOptional(),
    ip: z
      .string()
      .meta({
        description:
          'The BGP session will be established from this IP address.\nOnly IPs assigned to the corresponding network service\nconfig can be used.',
      })
      .exactOptional(),
    managing_account: z
      .string()
      .meta({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      })
      .exactOptional(),
    max_prefix_v4: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description:
          'Announcing more than `max_prefix` IPv4 prefixes the bgp\nsession will be droped.\n',
        examples: [5000],
      })
      .exactOptional(),
    max_prefix_v6: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description:
          'Announcing more than `max_prefix` IPv6 prefixes the bgp\nsession will be droped.\n',
        examples: [5000],
      })
      .exactOptional(),
    password: z
      .string()
      .max(128)
      .default('')
      .meta({
        description: 'The cleartext BGP session password',
        examples: ['bgp-session-test-23'],
      })
      .exactOptional(),
    session_mode: z
      .enum(['public', 'collector'])
      .meta({ description: 'Set the session mode with the routeserver.\n', examples: ['public'] })
      .exactOptional(),
    type: z.string().meta({ examples: ['route_server'] }),
  })
  .meta({ description: 'Route Server Network Feature Config Update' })

export type RouteServerNetworkFeatureConfigUpdatePartialSchema = z.infer<
  typeof RouteServerNetworkFeatureConfigUpdatePartialSchema
>

export const RouteServerNetworkFeatureConfigUpdateSchema = z.intersection(
  RouteServerNetworkFeatureConfigUpdatePartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      [
        'managing_account',
        'consuming_account',
        'asn',
        'session_mode',
        'bgp_session_type',
        'ip',
        'type',
      ].every((key) => key in val),
    ),
)

export type RouteServerNetworkFeatureConfigUpdateSchema = z.infer<
  typeof RouteServerNetworkFeatureConfigUpdateSchema
>

export const NetworkFeatureConfigUpdateSchema = z
  .xor([
    z.intersection(
      RouteServerNetworkFeatureConfigUpdateSchema,
      z.object({ type: z.literal('route_server') }),
    ),
  ])
  .meta({ description: 'Polymorphic Network Feauture Config Update' })

export type NetworkFeatureConfigUpdateSchema = z.infer<typeof NetworkFeatureConfigUpdateSchema>

export const NetworkFeatureConfigUpdatePartialSchema = z
  .xor([
    z.intersection(
      RouteServerNetworkFeatureConfigUpdatePartialSchema,
      z.object({ type: z.literal('route_server') }),
    ),
  ])
  .meta({ description: 'Polymorphic Network Feauture Config Update' })

export type NetworkFeatureConfigUpdatePartialSchema = z.infer<
  typeof NetworkFeatureConfigUpdatePartialSchema
>

export const NetworkFeaturePartialSchema = z
  .xor([
    z.intersection(
      RouteServerNetworkFeaturePartialSchema,
      z.object({ type: z.literal('route_server') }),
    ),
  ])
  .meta({ description: 'Polymorphic Network Feature' })

export type NetworkFeaturePartialSchema = z.infer<typeof NetworkFeaturePartialSchema>

export const P2PNetworkServicePartialSchema = z
  .object({
    billing_account: z
      .string()
      .meta({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      })
      .exactOptional(),
    capacity: z
      .int()
      .min(1)
      .nullable()
      .meta({
        description:
          'The capacity of the service in Mbps. When null,\nthe maximum capacity will be used.',
      })
      .exactOptional(),
    charged_until: z.iso
      .date()
      .meta({
        description:
          'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      })
      .exactOptional(),
    consuming_account: z
      .string()
      .meta({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      })
      .exactOptional(),
    contract_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description:
          'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        examples: ['contract:31824'],
      })
      .exactOptional(),
    decommission_at: z.iso
      .date()
      .meta({
        description:
          'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    id: z.string().exactOptional(),
    joining_member_account: z
      .string()
      .meta({
        description: 'The account of the B-side member joining the virtual circuit.\n',
        examples: ['231829'],
      })
      .exactOptional(),
    managing_account: z
      .string()
      .meta({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      })
      .exactOptional(),
    nsc_required_contact_roles: z
      .array(z.string())
      .meta({
        description:
          'The configuration will require at least one of each of the\nspecified roles assigned to contacts.\n\nThe `RoleAssignment` is associated through the\n`role_assignments` list property of the network service configuration.',
        readOnly: true,
      })
      .exactOptional(),
    product_offering: z.string().exactOptional(),
    purchase_order: z
      .string()
      .max(80)
      .default('')
      .meta({
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
      })
      .exactOptional(),
    state: z
      .enum([
        'requested',
        'allocated',
        'testing',
        'production',
        'production_change_pending',
        'decommission_requested',
        'decommissioned',
        'archived',
        'error',
        'operator',
        'scheduled',
      ])
      .exactOptional(),
    status: z.array(StatusSchema).exactOptional(),
    type: z.string().meta({ examples: ['p2p_vc'] }),
  })
  .meta({ description: 'P2P Network Service' })

export type P2PNetworkServicePartialSchema = z.infer<typeof P2PNetworkServicePartialSchema>

export const P2PNetworkServiceSchema = z.intersection(
  P2PNetworkServicePartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      [
        'state',
        'id',
        'product_offering',
        'managing_account',
        'consuming_account',
        'billing_account',
        'joining_member_account',
        'type',
      ].every((key) => key in val),
    ),
)

export type P2PNetworkServiceSchema = z.infer<typeof P2PNetworkServiceSchema>

export const P2MPNetworkServicePartialSchema = z
  .object({
    billing_account: z
      .string()
      .meta({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      })
      .exactOptional(),
    charged_until: z.iso
      .date()
      .meta({
        description:
          'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      })
      .exactOptional(),
    consuming_account: z
      .string()
      .meta({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      })
      .exactOptional(),
    contract_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description:
          'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        examples: ['contract:31824'],
      })
      .exactOptional(),
    decommission_at: z.iso
      .date()
      .meta({
        description:
          'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    id: z.string().exactOptional(),
    managing_account: z
      .string()
      .meta({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      })
      .exactOptional(),
    member_joining_rules: z.array(z.string()).exactOptional(),
    name: z
      .string()
      .max(40)
      .meta({ description: 'Name of the point to multi-point virtual circuit.' })
      .exactOptional(),
    network_features: z.array(z.string()).exactOptional(),
    nsc_required_contact_roles: z
      .array(z.string())
      .meta({
        description:
          'The configuration will require at least one of each of the\nspecified roles assigned to contacts.\n\nThe `RoleAssignment` is associated through the\n`role_assignments` list property of the network service configuration.',
        readOnly: true,
      })
      .exactOptional(),
    product_offering: z.string().exactOptional(),
    public: z
      .boolean()
      .default(false)
      .meta({
        description:
          'A public p2mp network service can be joined\nby everyone on the exchange unless denied by\na member-joining-rule.\n\nPublic network services are visible to other\nmembers of the IXP, however only `name`, `type`,\n`product_offering`, `consuming_account` and\n`managing_account` are made\navailable.\n\nOther required fields are redacted.',
      })
      .exactOptional(),
    purchase_order: z
      .string()
      .max(80)
      .default('')
      .meta({
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
      })
      .exactOptional(),
    state: z
      .enum([
        'requested',
        'allocated',
        'testing',
        'production',
        'production_change_pending',
        'decommission_requested',
        'decommissioned',
        'archived',
        'error',
        'operator',
        'scheduled',
      ])
      .exactOptional(),
    status: z.array(StatusSchema).exactOptional(),
    type: z.string().meta({ examples: ['p2mp_vc'] }),
  })
  .meta({ description: 'P2MP Network Service' })

export type P2MPNetworkServicePartialSchema = z.infer<typeof P2MPNetworkServicePartialSchema>

export const P2MPNetworkServiceSchema = z.intersection(
  P2MPNetworkServicePartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      [
        'state',
        'id',
        'product_offering',
        'managing_account',
        'consuming_account',
        'billing_account',
        'name',
        'network_features',
        'member_joining_rules',
        'type',
      ].every((key) => key in val),
    ),
)

export type P2MPNetworkServiceSchema = z.infer<typeof P2MPNetworkServiceSchema>

export const NetworkServiceSchema = z
  .xor([
    z.intersection(ExchangeLanNetworkServiceSchema, z.object({ type: z.literal('exchange_lan') })),
    z.intersection(P2PNetworkServiceSchema, z.object({ type: z.literal('p2p_vc') })),
    z.intersection(P2MPNetworkServiceSchema, z.object({ type: z.literal('p2mp_vc') })),
    z.intersection(MP2MPNetworkServiceSchema, z.object({ type: z.literal('mp2mp_vc') })),
    z.intersection(CloudNetworkServiceSchema, z.object({ type: z.literal('cloud_vc') })),
  ])
  .meta({ description: 'Polymorphic Network Services' })

export type NetworkServiceSchema = z.infer<typeof NetworkServiceSchema>

export const NetworkServiceChangeRequestPartialSchema = z
  .object({
    capacity: z
      .int()
      .min(1)
      .nullable()
      .meta({
        description:
          'The desired capacity of the service in Mbps.\n\nMust be within the range of `bandwidth_min` and\n`bandwidth_max` of the `ProductOffering`.\n\nWhen `null` the maximum capacity wil be used.',
      })
      .exactOptional(),
    product_offering: z
      .string()
      .meta({
        description:
          'Migrate to a diffrent product offering. Please note, that\nthe offering only may differ in bandwidth.',
      })
      .exactOptional(),
  })
  .meta({ description: 'NetworkServiceChangeRequest' })

export type NetworkServiceChangeRequestPartialSchema = z.infer<
  typeof NetworkServiceChangeRequestPartialSchema
>

export const NetworkServiceChangeRequestSchema = z.intersection(
  NetworkServiceChangeRequestPartialSchema,
  z.looseObject({}).refine((val) => ['product_offering'].every((key) => key in val)),
)

export type NetworkServiceChangeRequestSchema = z.infer<typeof NetworkServiceChangeRequestSchema>

export const P2PNetworkServiceConfigPartialSchema = z
  .object({
    billing_account: z
      .string()
      .meta({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      })
      .exactOptional(),
    capacity: z
      .int()
      .min(1)
      .nullable()
      .meta({
        description:
          'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
      })
      .exactOptional(),
    charged_until: z.iso
      .date()
      .meta({
        description:
          'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      })
      .exactOptional(),
    connection: z
      .string()
      .meta({ description: 'The id of the connection to use for this `NetworkServiceConfig`.' })
      .exactOptional(),
    consuming_account: z
      .string()
      .meta({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      })
      .exactOptional(),
    contract_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description:
          'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        examples: ['contract:31824'],
      })
      .exactOptional(),
    decommission_at: z.iso
      .date()
      .meta({
        description:
          'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    id: z.string().max(80).exactOptional(),
    managing_account: z
      .string()
      .meta({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      })
      .exactOptional(),
    network_feature_configs: z
      .array(z.string())
      .meta({
        description: 'A list of ids of `NetworkFeatureConfig`s.\n',
        examples: [['12356', '43829']],
        readOnly: true,
      })
      .exactOptional(),
    network_service: z
      .string()
      .meta({ description: 'The id of the configured network service.' })
      .exactOptional(),
    purchase_order: z
      .string()
      .max(80)
      .default('')
      .meta({
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
      })
      .exactOptional(),
    role_assignments: z
      .array(z.string())
      .meta({
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
        examples: [['c-impl:123', 'c-noc:331']],
      })
      .exactOptional(),
    state: z
      .enum([
        'requested',
        'allocated',
        'testing',
        'production',
        'production_change_pending',
        'decommission_requested',
        'decommissioned',
        'archived',
        'error',
        'operator',
        'scheduled',
      ])
      .exactOptional(),
    status: z.array(StatusSchema).exactOptional(),
    type: z.string().meta({ examples: ['p2p_vc'] }),
    vlan_config: VlanConfigSchema.exactOptional(),
  })
  .meta({ description: 'P2P Network Service Config' })

export type P2PNetworkServiceConfigPartialSchema = z.infer<
  typeof P2PNetworkServiceConfigPartialSchema
>

export const P2PNetworkServiceConfigSchema = z.intersection(
  P2PNetworkServiceConfigPartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      [
        'state',
        'id',
        'network_service',
        'managing_account',
        'consuming_account',
        'billing_account',
        'role_assignments',
        'connection',
        'vlan_config',
        'type',
      ].every((key) => key in val),
    ),
)

export type P2PNetworkServiceConfigSchema = z.infer<typeof P2PNetworkServiceConfigSchema>

export const P2MPNetworkServiceConfigPartialSchema = z
  .object({
    billing_account: z
      .string()
      .meta({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      })
      .exactOptional(),
    capacity: z
      .int()
      .min(1)
      .nullable()
      .meta({
        description:
          'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
      })
      .exactOptional(),
    charged_until: z.iso
      .date()
      .meta({
        description:
          'Your obligation to pay for the service will end on this date.\nTypically `≥ decommission_at`.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      })
      .exactOptional(),
    connection: z
      .string()
      .meta({ description: 'The id of the connection to use for this `NetworkServiceConfig`.' })
      .exactOptional(),
    consuming_account: z
      .string()
      .meta({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      })
      .exactOptional(),
    contract_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description:
          'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        examples: ['contract:31824'],
      })
      .exactOptional(),
    decommission_at: z.iso
      .date()
      .meta({
        description:
          'The service will be decommissioned on this date.\n\nThis field is only used when\nthe state is `DECOMMISSION_REQUESTED` or\n`DECOMMISSIONED`.',
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    id: z.string().max(80).exactOptional(),
    managing_account: z
      .string()
      .meta({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      })
      .exactOptional(),
    network_feature_configs: z
      .array(z.string())
      .meta({
        description: 'A list of ids of `NetworkFeatureConfig`s.\n',
        examples: [['12356', '43829']],
        readOnly: true,
      })
      .exactOptional(),
    network_service: z
      .string()
      .meta({ description: 'The id of the configured network service.' })
      .exactOptional(),
    purchase_order: z
      .string()
      .max(80)
      .default('')
      .meta({
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
      })
      .exactOptional(),
    role: z
      .enum(['root', 'leaf'])
      .default('leaf')
      .meta({
        description:
          'A `leaf` can only reach roots and is\nisolated from other leafs. A `root` can\nreach any other point in the virtual circuit\nincluding other roots.',
      })
      .exactOptional(),
    role_assignments: z
      .array(z.string())
      .meta({
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
        examples: [['c-impl:123', 'c-noc:331']],
      })
      .exactOptional(),
    state: z
      .enum([
        'requested',
        'allocated',
        'testing',
        'production',
        'production_change_pending',
        'decommission_requested',
        'decommissioned',
        'archived',
        'error',
        'operator',
        'scheduled',
      ])
      .exactOptional(),
    status: z.array(StatusSchema).exactOptional(),
    type: z.string().meta({ examples: ['p2mp_vc'] }),
    vlan_config: VlanConfigSchema.exactOptional(),
  })
  .meta({ description: 'P2MP Network Service Config' })

export type P2MPNetworkServiceConfigPartialSchema = z.infer<
  typeof P2MPNetworkServiceConfigPartialSchema
>

export const P2MPNetworkServiceConfigSchema = z.intersection(
  P2MPNetworkServiceConfigPartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      [
        'state',
        'id',
        'network_service',
        'managing_account',
        'consuming_account',
        'billing_account',
        'role_assignments',
        'connection',
        'vlan_config',
        'type',
      ].every((key) => key in val),
    ),
)

export type P2MPNetworkServiceConfigSchema = z.infer<typeof P2MPNetworkServiceConfigSchema>

export const NetworkServiceConfigSchema = z
  .xor([
    z.intersection(
      ExchangeLanNetworkServiceConfigSchema,
      z.object({ type: z.literal('exchange_lan') }),
    ),
    z.intersection(P2PNetworkServiceConfigSchema, z.object({ type: z.literal('p2p_vc') })),
    z.intersection(P2MPNetworkServiceConfigSchema, z.object({ type: z.literal('p2mp_vc') })),
    z.intersection(MP2MPNetworkServiceConfigSchema, z.object({ type: z.literal('mp2mp_vc') })),
    z.intersection(CloudNetworkServiceConfigSchema, z.object({ type: z.literal('cloud_vc') })),
  ])
  .meta({ description: 'Polymorphic Network Service Config' })

export type NetworkServiceConfigSchema = z.infer<typeof NetworkServiceConfigSchema>

export const NetworkServiceConfigPartialSchema = z
  .xor([
    z.intersection(
      ExchangeLanNetworkServiceConfigPartialSchema,
      z.object({ type: z.literal('exchange_lan') }),
    ),
    z.intersection(P2PNetworkServiceConfigPartialSchema, z.object({ type: z.literal('p2p_vc') })),
    z.intersection(P2MPNetworkServiceConfigPartialSchema, z.object({ type: z.literal('p2mp_vc') })),
    z.intersection(
      MP2MPNetworkServiceConfigPartialSchema,
      z.object({ type: z.literal('mp2mp_vc') }),
    ),
    z.intersection(
      CloudNetworkServiceConfigPartialSchema,
      z.object({ type: z.literal('cloud_vc') }),
    ),
  ])
  .meta({ description: 'Polymorphic Network Service Config' })

export type NetworkServiceConfigPartialSchema = z.infer<typeof NetworkServiceConfigPartialSchema>

export const P2PNetworkServiceConfigRequestPartialSchema = z
  .object({
    billing_account: z
      .string()
      .meta({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      })
      .exactOptional(),
    capacity: z
      .int()
      .min(1)
      .nullable()
      .meta({
        description:
          'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
      })
      .exactOptional(),
    connection: z
      .string()
      .meta({ description: 'The id of the connection to use for this `NetworkServiceConfig`.' })
      .exactOptional(),
    consuming_account: z
      .string()
      .meta({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      })
      .exactOptional(),
    contract_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description:
          'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        examples: ['contract:31824'],
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    managing_account: z
      .string()
      .meta({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      })
      .exactOptional(),
    network_feature_configs: z
      .array(z.string())
      .meta({
        description: 'A list of ids of `NetworkFeatureConfig`s.\n',
        examples: [['12356', '43829']],
        readOnly: true,
      })
      .exactOptional(),
    network_service: z
      .string()
      .meta({ description: 'The id of the `NetworkService` to configure.' })
      .exactOptional(),
    purchase_order: z
      .string()
      .max(80)
      .default('')
      .meta({
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
      })
      .exactOptional(),
    role_assignments: z
      .array(z.string())
      .meta({
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
        examples: [['c-impl:123', 'c-noc:331']],
      })
      .exactOptional(),
    type: z.string().meta({ examples: ['p2p_vc'] }),
    vlan_config: VlanConfigSchema.exactOptional(),
  })
  .meta({ description: 'P2P Network Service Config Request' })

export type P2PNetworkServiceConfigRequestPartialSchema = z.infer<
  typeof P2PNetworkServiceConfigRequestPartialSchema
>

export const P2PNetworkServiceConfigRequestSchema = z.intersection(
  P2PNetworkServiceConfigRequestPartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      [
        'managing_account',
        'consuming_account',
        'network_service',
        'billing_account',
        'role_assignments',
        'connection',
        'vlan_config',
        'type',
      ].every((key) => key in val),
    ),
)

export type P2PNetworkServiceConfigRequestSchema = z.infer<
  typeof P2PNetworkServiceConfigRequestSchema
>

export const P2MPNetworkServiceConfigRequestPartialSchema = z
  .object({
    billing_account: z
      .string()
      .meta({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      })
      .exactOptional(),
    capacity: z
      .int()
      .min(1)
      .nullable()
      .meta({
        description:
          'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
      })
      .exactOptional(),
    connection: z
      .string()
      .meta({ description: 'The id of the connection to use for this `NetworkServiceConfig`.' })
      .exactOptional(),
    consuming_account: z
      .string()
      .meta({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      })
      .exactOptional(),
    contract_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description:
          'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        examples: ['contract:31824'],
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    managing_account: z
      .string()
      .meta({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      })
      .exactOptional(),
    network_feature_configs: z
      .array(z.string())
      .meta({
        description: 'A list of ids of `NetworkFeatureConfig`s.\n',
        examples: [['12356', '43829']],
        readOnly: true,
      })
      .exactOptional(),
    network_service: z
      .string()
      .meta({ description: 'The id of the `NetworkService` to configure.' })
      .exactOptional(),
    purchase_order: z
      .string()
      .max(80)
      .default('')
      .meta({
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
      })
      .exactOptional(),
    role: z
      .enum(['root', 'leaf'])
      .default('leaf')
      .meta({
        description:
          'A `leaf` can only reach roots and is\nisolated from other leafs. A `root` can\nreach any other point in the virtual circuit\nincluding other roots.',
      })
      .exactOptional(),
    role_assignments: z
      .array(z.string())
      .meta({
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
        examples: [['c-impl:123', 'c-noc:331']],
      })
      .exactOptional(),
    type: z.string().meta({ examples: ['p2mp_vc'] }),
    vlan_config: VlanConfigSchema.exactOptional(),
  })
  .meta({ description: 'P2MP Network Service Config Request' })

export type P2MPNetworkServiceConfigRequestPartialSchema = z.infer<
  typeof P2MPNetworkServiceConfigRequestPartialSchema
>

export const P2MPNetworkServiceConfigRequestSchema = z.intersection(
  P2MPNetworkServiceConfigRequestPartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      [
        'managing_account',
        'consuming_account',
        'network_service',
        'billing_account',
        'role_assignments',
        'connection',
        'vlan_config',
        'type',
      ].every((key) => key in val),
    ),
)

export type P2MPNetworkServiceConfigRequestSchema = z.infer<
  typeof P2MPNetworkServiceConfigRequestSchema
>

export const NetworkServiceConfigRequestSchema = z
  .xor([
    z.intersection(
      ExchangeLanNetworkServiceConfigRequestSchema,
      z.object({ type: z.literal('exchange_lan') }),
    ),
    z.intersection(P2PNetworkServiceConfigRequestSchema, z.object({ type: z.literal('p2p_vc') })),
    z.intersection(P2MPNetworkServiceConfigRequestSchema, z.object({ type: z.literal('p2mp_vc') })),
    z.intersection(
      MP2MPNetworkServiceConfigRequestSchema,
      z.object({ type: z.literal('mp2mp_vc') }),
    ),
    z.intersection(
      CloudNetworkServiceConfigRequestSchema,
      z.object({ type: z.literal('cloud_vc') }),
    ),
  ])
  .meta({ description: 'Polymorhic Network Service Config Request' })

export type NetworkServiceConfigRequestSchema = z.infer<typeof NetworkServiceConfigRequestSchema>

export const NetworkServiceConfigRequestPartialSchema = z
  .xor([
    z.intersection(
      ExchangeLanNetworkServiceConfigRequestPartialSchema,
      z.object({ type: z.literal('exchange_lan') }),
    ),
    z.intersection(
      P2PNetworkServiceConfigRequestPartialSchema,
      z.object({ type: z.literal('p2p_vc') }),
    ),
    z.intersection(
      P2MPNetworkServiceConfigRequestPartialSchema,
      z.object({ type: z.literal('p2mp_vc') }),
    ),
    z.intersection(
      MP2MPNetworkServiceConfigRequestPartialSchema,
      z.object({ type: z.literal('mp2mp_vc') }),
    ),
    z.intersection(
      CloudNetworkServiceConfigRequestPartialSchema,
      z.object({ type: z.literal('cloud_vc') }),
    ),
  ])
  .meta({ description: 'Polymorhic Network Service Config Request' })

export type NetworkServiceConfigRequestPartialSchema = z.infer<
  typeof NetworkServiceConfigRequestPartialSchema
>

export const P2PNetworkServiceConfigUpdatePartialSchema = z
  .object({
    billing_account: z
      .string()
      .meta({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      })
      .exactOptional(),
    capacity: z
      .int()
      .min(1)
      .nullable()
      .meta({
        description:
          'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
      })
      .exactOptional(),
    connection: z
      .string()
      .meta({ description: 'The id of the connection to use for this `NetworkServiceConfig`.' })
      .exactOptional(),
    consuming_account: z
      .string()
      .meta({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      })
      .exactOptional(),
    contract_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description:
          'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        examples: ['contract:31824'],
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    managing_account: z
      .string()
      .meta({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      })
      .exactOptional(),
    network_feature_configs: z
      .array(z.string())
      .meta({
        description: 'A list of ids of `NetworkFeatureConfig`s.\n',
        examples: [['12356', '43829']],
        readOnly: true,
      })
      .exactOptional(),
    purchase_order: z
      .string()
      .max(80)
      .default('')
      .meta({
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
      })
      .exactOptional(),
    role_assignments: z
      .array(z.string())
      .meta({
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
        examples: [['c-impl:123', 'c-noc:331']],
      })
      .exactOptional(),
    type: z.string().meta({ examples: ['p2p_vc'] }),
    vlan_config: VlanConfigSchema.exactOptional(),
  })
  .meta({ description: 'P2P Network Service Config Update' })

export type P2PNetworkServiceConfigUpdatePartialSchema = z.infer<
  typeof P2PNetworkServiceConfigUpdatePartialSchema
>

export const P2PNetworkServiceConfigUpdateSchema = z.intersection(
  P2PNetworkServiceConfigUpdatePartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      [
        'managing_account',
        'consuming_account',
        'vlan_config',
        'billing_account',
        'role_assignments',
        'connection',
        'type',
      ].every((key) => key in val),
    ),
)

export type P2PNetworkServiceConfigUpdateSchema = z.infer<
  typeof P2PNetworkServiceConfigUpdateSchema
>

export const NetworkServiceConfigUpdateSchema = z
  .xor([
    z.intersection(
      ExchangeLanNetworkServiceConfigUpdateSchema,
      z.object({ type: z.literal('exchange_lan') }),
    ),
    z.intersection(P2PNetworkServiceConfigUpdateSchema, z.object({ type: z.literal('p2p_vc') })),
    z.intersection(P2MPNetworkServiceConfigRequestSchema, z.object({ type: z.literal('p2mp_vc') })),
    z.intersection(
      MP2MPNetworkServiceConfigRequestSchema,
      z.object({ type: z.literal('mp2mp_vc') }),
    ),
    z.intersection(
      CloudNetworkServiceConfigUpdateSchema,
      z.object({ type: z.literal('cloud_vc') }),
    ),
  ])
  .meta({ description: 'Polymorphic Network Service Config' })

export type NetworkServiceConfigUpdateSchema = z.infer<typeof NetworkServiceConfigUpdateSchema>

export const NetworkServiceConfigUpdatePartialSchema = z
  .xor([
    z.intersection(
      ExchangeLanNetworkServiceConfigUpdatePartialSchema,
      z.object({ type: z.literal('exchange_lan') }),
    ),
    z.intersection(
      P2PNetworkServiceConfigUpdatePartialSchema,
      z.object({ type: z.literal('p2p_vc') }),
    ),
    z.intersection(
      P2MPNetworkServiceConfigRequestPartialSchema,
      z.object({ type: z.literal('p2mp_vc') }),
    ),
    z.intersection(
      MP2MPNetworkServiceConfigRequestPartialSchema,
      z.object({ type: z.literal('mp2mp_vc') }),
    ),
    z.intersection(
      CloudNetworkServiceConfigUpdatePartialSchema,
      z.object({ type: z.literal('cloud_vc') }),
    ),
  ])
  .meta({ description: 'Polymorphic Network Service Config' })

export type NetworkServiceConfigUpdatePartialSchema = z.infer<
  typeof NetworkServiceConfigUpdatePartialSchema
>

export const NetworkServiceDeleteResponseSchema = z
  .xor([
    z.intersection(P2PNetworkServiceSchema, z.object({ type: z.literal('p2p_vc') })),
    z.intersection(P2MPNetworkServiceSchema, z.object({ type: z.literal('p2mp_vc') })),
    z.intersection(MP2MPNetworkServiceSchema, z.object({ type: z.literal('mp2mp_vc') })),
    z.intersection(CloudNetworkServiceSchema, z.object({ type: z.literal('cloud_vc') })),
  ])
  .meta({ description: 'Polymorphic Network Service Request' })

export type NetworkServiceDeleteResponseSchema = z.infer<typeof NetworkServiceDeleteResponseSchema>

export const NetworkServiceDeleteResponsePartialSchema = z
  .xor([
    z.intersection(P2PNetworkServicePartialSchema, z.object({ type: z.literal('p2p_vc') })),
    z.intersection(P2MPNetworkServicePartialSchema, z.object({ type: z.literal('p2mp_vc') })),
    z.intersection(MP2MPNetworkServicePartialSchema, z.object({ type: z.literal('mp2mp_vc') })),
    z.intersection(CloudNetworkServicePartialSchema, z.object({ type: z.literal('cloud_vc') })),
  ])
  .meta({ description: 'Polymorphic Network Service Request' })

export type NetworkServiceDeleteResponsePartialSchema = z.infer<
  typeof NetworkServiceDeleteResponsePartialSchema
>

export const NetworkServicePartialSchema = z
  .xor([
    z.intersection(
      ExchangeLanNetworkServicePartialSchema,
      z.object({ type: z.literal('exchange_lan') }),
    ),
    z.intersection(P2PNetworkServicePartialSchema, z.object({ type: z.literal('p2p_vc') })),
    z.intersection(P2MPNetworkServicePartialSchema, z.object({ type: z.literal('p2mp_vc') })),
    z.intersection(MP2MPNetworkServicePartialSchema, z.object({ type: z.literal('mp2mp_vc') })),
    z.intersection(CloudNetworkServicePartialSchema, z.object({ type: z.literal('cloud_vc') })),
  ])
  .meta({ description: 'Polymorphic Network Services' })

export type NetworkServicePartialSchema = z.infer<typeof NetworkServicePartialSchema>

export const P2PNetworkServiceRequestPartialSchema = z
  .object({
    billing_account: z
      .string()
      .meta({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      })
      .exactOptional(),
    consuming_account: z
      .string()
      .meta({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      })
      .exactOptional(),
    contract_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description:
          'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        examples: ['contract:31824'],
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    joining_member_account: z
      .string()
      .meta({
        description: 'The account of the B-side member joining the virtual circuit.\n',
        examples: ['231829'],
      })
      .exactOptional(),
    managing_account: z
      .string()
      .meta({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      })
      .exactOptional(),
    product_offering: z.string().exactOptional(),
    purchase_order: z
      .string()
      .max(80)
      .default('')
      .meta({
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
      })
      .exactOptional(),
    type: z.string().meta({ examples: ['p2p_vc'] }),
  })
  .meta({ description: 'P2P Network Service Request' })

export type P2PNetworkServiceRequestPartialSchema = z.infer<
  typeof P2PNetworkServiceRequestPartialSchema
>

export const P2PNetworkServiceRequestSchema = z.intersection(
  P2PNetworkServiceRequestPartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      [
        'product_offering',
        'managing_account',
        'consuming_account',
        'billing_account',
        'joining_member_account',
        'type',
      ].every((key) => key in val),
    ),
)

export type P2PNetworkServiceRequestSchema = z.infer<typeof P2PNetworkServiceRequestSchema>

export const P2MPNetworkServiceRequestPartialSchema = z
  .object({
    billing_account: z
      .string()
      .meta({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      })
      .exactOptional(),
    consuming_account: z
      .string()
      .meta({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      })
      .exactOptional(),
    contract_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description:
          'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        examples: ['contract:31824'],
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    managing_account: z
      .string()
      .meta({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      })
      .exactOptional(),
    name: z
      .string()
      .max(40)
      .meta({ description: 'Name of the point to multi-point virtual circuit.' })
      .exactOptional(),
    product_offering: z.string().exactOptional(),
    public: z
      .boolean()
      .default(false)
      .meta({
        description:
          'A public p2mp network service can be joined\nby everyone on the exchange unless denied by\na member-joining-rule.\n\nPublic network services are visible to other\nmembers of the IXP, however only `name`, `type`,\n`product_offering`, `consuming_account` and\n`managing_account` are made\navailable.\n\nOther required fields are redacted.',
      })
      .exactOptional(),
    purchase_order: z
      .string()
      .max(80)
      .default('')
      .meta({
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
      })
      .exactOptional(),
    type: z.string().meta({ examples: ['p2mp_vc'] }),
  })
  .meta({ description: 'P2MP Network Service Request' })

export type P2MPNetworkServiceRequestPartialSchema = z.infer<
  typeof P2MPNetworkServiceRequestPartialSchema
>

export const P2MPNetworkServiceRequestSchema = z.intersection(
  P2MPNetworkServiceRequestPartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      [
        'product_offering',
        'managing_account',
        'consuming_account',
        'billing_account',
        'name',
        'type',
      ].every((key) => key in val),
    ),
)

export type P2MPNetworkServiceRequestSchema = z.infer<typeof P2MPNetworkServiceRequestSchema>

export const NetworkServiceRequestSchema = z
  .xor([
    z.intersection(P2PNetworkServiceRequestSchema, z.object({ type: z.literal('p2p_vc') })),
    z.intersection(P2MPNetworkServiceRequestSchema, z.object({ type: z.literal('p2mp_vc') })),
    z.intersection(MP2MPNetworkServiceRequestSchema, z.object({ type: z.literal('mp2mp_vc') })),
    z.intersection(CloudNetworkServiceRequestSchema, z.object({ type: z.literal('cloud_vc') })),
  ])
  .meta({ description: 'Polymorphic Network Service Request' })

export type NetworkServiceRequestSchema = z.infer<typeof NetworkServiceRequestSchema>

export const NetworkServiceRequestPartialSchema = z
  .xor([
    z.intersection(P2PNetworkServiceRequestPartialSchema, z.object({ type: z.literal('p2p_vc') })),
    z.intersection(
      P2MPNetworkServiceRequestPartialSchema,
      z.object({ type: z.literal('p2mp_vc') }),
    ),
    z.intersection(
      MP2MPNetworkServiceRequestPartialSchema,
      z.object({ type: z.literal('mp2mp_vc') }),
    ),
    z.intersection(
      CloudNetworkServiceRequestPartialSchema,
      z.object({ type: z.literal('cloud_vc') }),
    ),
  ])
  .meta({ description: 'Polymorphic Network Service Request' })

export type NetworkServiceRequestPartialSchema = z.infer<typeof NetworkServiceRequestPartialSchema>

export const OwnablePartialSchema = z
  .object({
    consuming_account: z
      .string()
      .meta({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    managing_account: z
      .string()
      .meta({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Ownable' })

export type OwnablePartialSchema = z.infer<typeof OwnablePartialSchema>

export const OwnableSchema = z.intersection(
  OwnablePartialSchema,
  z
    .looseObject({})
    .refine((val) => ['managing_account', 'consuming_account'].every((key) => key in val)),
)

export type OwnableSchema = z.infer<typeof OwnableSchema>

export const P2MPNetworkProductOfferingPartialSchema = z
  .object({
    bandwidth_max: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description:
          'When not `null`, this value enforces a mandatory\nrate limit for all network service configs.',
      })
      .exactOptional(),
    bandwidth_min: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description:
          'When configuring access to the network service, at least\nthis `capacity` must be provided.',
      })
      .exactOptional(),
    display_name: z.string().max(256).exactOptional(),
    downgrade_allowed: z
      .boolean()
      .meta({ description: 'Indicates if the service can be migrated to\na lower bandwidth.' })
      .exactOptional(),
    handover_metro_area: z
      .string()
      .meta({
        description:
          'Id of the `MetroArea`. The network service will be\naccessed from this metro area.\n',
        examples: ['met:29381993:NYC'],
      })
      .exactOptional(),
    handover_metro_area_network: z
      .string()
      .meta({
        description:
          'Id of the `MetroAreaNetwork`. The service will be accessed\nthrough the handover metro area network.\n',
        examples: ['191239810'],
      })
      .exactOptional(),
    id: z.string().max(80).exactOptional(),
    name: z.string().max(160).meta({ description: 'Name of the product' }).exactOptional(),
    physical_port_speed: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description:
          'If the service is dependent on the speed of\nthe physical port this field denotes the speed.',
      })
      .exactOptional(),
    provider_vlans: z
      .enum(['single', 'multi'])
      .meta({ description: 'The `NetworkService` provides `single` or `multi`ple vlans.' })
      .exactOptional(),
    resource_type: z
      .enum(['connection', 'demarc', 'network_service', 'network_service_config'])
      .meta({
        description: 'The resource type refers to an ix-api resource.\n',
        examples: ['network_service'],
      })
      .exactOptional(),
    service_metro_area: z
      .string()
      .meta({
        description: 'Id of the `MetroArea`. The service is delivered\nin this metro area.\n',
        examples: ['met:213913485:LON'],
      })
      .exactOptional(),
    service_metro_area_network: z
      .string()
      .meta({
        description:
          'Id of the `MetroAreaNetwork`.\nThe service is directly provided on the metro area network.\n',
        examples: ['9123843'],
      })
      .exactOptional(),
    service_provider: z
      .string()
      .meta({ description: 'The name of the provider providing the service.\n', examples: ['AWS'] })
      .exactOptional(),
    type: z.string().meta({ examples: ['p2mp_vc'] }),
    upgrade_allowed: z
      .boolean()
      .meta({ description: 'Indicates if the service can be migrated to\na higher bandwidth.' })
      .exactOptional(),
  })
  .meta({ description: 'P2MP Network Product Offering' })

export type P2MPNetworkProductOfferingPartialSchema = z.infer<
  typeof P2MPNetworkProductOfferingPartialSchema
>

export const P2MPNetworkProductOfferingSchema = z.intersection(
  P2MPNetworkProductOfferingPartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      [
        'id',
        'name',
        'display_name',
        'provider_vlans',
        'resource_type',
        'handover_metro_area_network',
        'handover_metro_area',
        'service_metro_area_network',
        'service_metro_area',
        'bandwidth_min',
        'bandwidth_max',
        'physical_port_speed',
        'service_provider',
        'downgrade_allowed',
        'upgrade_allowed',
        'type',
      ].every((key) => key in val),
    ),
)

export type P2MPNetworkProductOfferingSchema = z.infer<typeof P2MPNetworkProductOfferingSchema>

export const P2MPNetworkServiceConfigUpdatePartialSchema = z
  .object({
    billing_account: z
      .string()
      .meta({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      })
      .exactOptional(),
    capacity: z
      .int()
      .min(1)
      .nullable()
      .meta({
        description:
          'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
      })
      .exactOptional(),
    connection: z
      .string()
      .meta({ description: 'The id of the connection to use for this `NetworkServiceConfig`.' })
      .exactOptional(),
    consuming_account: z
      .string()
      .meta({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      })
      .exactOptional(),
    contract_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description:
          'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        examples: ['contract:31824'],
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    managing_account: z
      .string()
      .meta({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      })
      .exactOptional(),
    network_feature_configs: z
      .array(z.string())
      .meta({
        description: 'A list of ids of `NetworkFeatureConfig`s.\n',
        examples: [['12356', '43829']],
        readOnly: true,
      })
      .exactOptional(),
    purchase_order: z
      .string()
      .max(80)
      .default('')
      .meta({
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
      })
      .exactOptional(),
    role: z
      .enum(['root', 'leaf'])
      .default('leaf')
      .meta({
        description:
          'A `leaf` can only reach roots and is\nisolated from other leafs. A `root` can\nreach any other point in the virtual circuit\nincluding other roots.',
      })
      .exactOptional(),
    role_assignments: z
      .array(z.string())
      .meta({
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
        examples: [['c-impl:123', 'c-noc:331']],
      })
      .exactOptional(),
    type: z.string().meta({ examples: ['p2mp_vc'] }),
    vlan_config: VlanConfigSchema.exactOptional(),
  })
  .meta({ description: 'P2MP Network Service Config Update' })

export type P2MPNetworkServiceConfigUpdatePartialSchema = z.infer<
  typeof P2MPNetworkServiceConfigUpdatePartialSchema
>

export const P2MPNetworkServiceConfigUpdateSchema = z.intersection(
  P2MPNetworkServiceConfigUpdatePartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      [
        'managing_account',
        'consuming_account',
        'vlan_config',
        'billing_account',
        'role_assignments',
        'connection',
        'type',
      ].every((key) => key in val),
    ),
)

export type P2MPNetworkServiceConfigUpdateSchema = z.infer<
  typeof P2MPNetworkServiceConfigUpdateSchema
>

export const P2PNetworkProductOfferingPartialSchema = z
  .object({
    bandwidth_max: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description:
          'When not `null`, this value enforces a mandatory\nrate limit for all network service configs.',
      })
      .exactOptional(),
    bandwidth_min: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description:
          'When configuring access to the network service, at least\nthis `capacity` must be provided.',
      })
      .exactOptional(),
    display_name: z.string().max(256).exactOptional(),
    downgrade_allowed: z
      .boolean()
      .meta({ description: 'Indicates if the service can be migrated to\na lower bandwidth.' })
      .exactOptional(),
    handover_metro_area: z
      .string()
      .meta({
        description:
          'Id of the `MetroArea`. The network service will be\naccessed from this metro area.\n',
        examples: ['met:29381993:NYC'],
      })
      .exactOptional(),
    handover_metro_area_network: z
      .string()
      .meta({
        description:
          'Id of the `MetroAreaNetwork`. The service will be accessed\nthrough the handover metro area network.\n',
        examples: ['191239810'],
      })
      .exactOptional(),
    id: z.string().max(80).exactOptional(),
    name: z.string().max(160).meta({ description: 'Name of the product' }).exactOptional(),
    physical_port_speed: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description:
          'If the service is dependent on the speed of\nthe physical port this field denotes the speed.',
      })
      .exactOptional(),
    provider_vlans: z
      .enum(['single', 'multi'])
      .meta({ description: 'The `NetworkService` provides `single` or `multi`ple vlans.' })
      .exactOptional(),
    resource_type: z
      .enum(['connection', 'demarc', 'network_service', 'network_service_config'])
      .meta({
        description: 'The resource type refers to an ix-api resource.\n',
        examples: ['network_service'],
      })
      .exactOptional(),
    service_metro_area: z
      .string()
      .meta({
        description: 'Id of the `MetroArea`. The service is delivered\nin this metro area.\n',
        examples: ['met:213913485:LON'],
      })
      .exactOptional(),
    service_metro_area_network: z
      .string()
      .meta({
        description:
          'Id of the `MetroAreaNetwork`.\nThe service is directly provided on the metro area network.\n',
        examples: ['9123843'],
      })
      .exactOptional(),
    service_provider: z
      .string()
      .meta({ description: 'The name of the provider providing the service.\n', examples: ['AWS'] })
      .exactOptional(),
    type: z.string().meta({ examples: ['p2p_vc'] }),
    upgrade_allowed: z
      .boolean()
      .meta({ description: 'Indicates if the service can be migrated to\na higher bandwidth.' })
      .exactOptional(),
  })
  .meta({ description: 'P2P Network Product Offering' })

export type P2PNetworkProductOfferingPartialSchema = z.infer<
  typeof P2PNetworkProductOfferingPartialSchema
>

export const P2PNetworkProductOfferingSchema = z.intersection(
  P2PNetworkProductOfferingPartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      [
        'id',
        'name',
        'display_name',
        'provider_vlans',
        'resource_type',
        'handover_metro_area_network',
        'handover_metro_area',
        'service_metro_area_network',
        'service_metro_area',
        'bandwidth_min',
        'bandwidth_max',
        'physical_port_speed',
        'service_provider',
        'downgrade_allowed',
        'upgrade_allowed',
        'type',
      ].every((key) => key in val),
    ),
)

export type P2PNetworkProductOfferingSchema = z.infer<typeof P2PNetworkProductOfferingSchema>

export const PointOfPresencePartialSchema = z
  .object({
    devices: z.array(z.string()).exactOptional(),
    facility: z.string().exactOptional(),
    id: z.string().max(80).exactOptional(),
    metro_area_network: z.string().exactOptional(),
    name: z.string().max(40).exactOptional(),
  })
  .meta({ description: 'Point Of Presence' })

export type PointOfPresencePartialSchema = z.infer<typeof PointOfPresencePartialSchema>

export const PointOfPresenceSchema = z.intersection(
  PointOfPresencePartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      ['name', 'facility', 'metro_area_network', 'devices', 'id'].every((key) => key in val),
    ),
)

export type PointOfPresenceSchema = z.infer<typeof PointOfPresenceSchema>

export const PortPartialSchema = z
  .object({
    billing_account: z
      .string()
      .meta({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      })
      .exactOptional(),
    connection: z.string().nullable().exactOptional(),
    consuming_account: z
      .string()
      .meta({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      })
      .exactOptional(),
    contract_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description:
          'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        examples: ['contract:31824'],
      })
      .exactOptional(),
    device: z
      .string()
      .meta({ description: 'The device the port.\n', examples: ['device:29139871'] })
      .exactOptional(),
    external_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    id: z.string().max(80).exactOptional(),
    managing_account: z
      .string()
      .meta({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      })
      .exactOptional(),
    media_type: z
      .string()
      .max(20)
      .meta({
        description:
          "The media type of the port.\nQuery the device's capabilities for available types.\n",
        examples: ['10GBASE-LR'],
      })
      .exactOptional(),
    name: z
      .string()
      .max(80)
      .default('')
      .meta({ description: 'Name of the port (set by the exchange)', readOnly: true })
      .exactOptional(),
    pop: z
      .string()
      .meta({ description: 'Same as the `pop` of the `device`.\n', examples: ['pop:2913'] })
      .exactOptional(),
    purchase_order: z
      .string()
      .max(80)
      .default('')
      .meta({
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
      })
      .exactOptional(),
    role_assignments: z
      .array(z.string())
      .meta({
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
        examples: [['c-impl:123', 'c-noc:331']],
      })
      .exactOptional(),
    speed: z.int().min(0).nullable().meta({ readOnly: true }).exactOptional(),
    state: z
      .enum([
        'requested',
        'allocated',
        'testing',
        'production',
        'production_change_pending',
        'decommission_requested',
        'decommissioned',
        'archived',
        'error',
        'operator',
        'scheduled',
      ])
      .exactOptional(),
    status: z.array(StatusSchema).exactOptional(),
  })
  .meta({ description: 'Port' })

export type PortPartialSchema = z.infer<typeof PortPartialSchema>

export const PortSchema = z.intersection(
  PortPartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      [
        'state',
        'managing_account',
        'consuming_account',
        'billing_account',
        'role_assignments',
        'id',
        'media_type',
        'device',
        'pop',
      ].every((key) => key in val),
    ),
)

export type PortSchema = z.infer<typeof PortSchema>

export const PortRequestPartialSchema = z
  .object({
    billing_account: z
      .string()
      .meta({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      })
      .exactOptional(),
    connection: z.string().nullable().exactOptional(),
    consuming_account: z
      .string()
      .meta({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      })
      .exactOptional(),
    contract_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description:
          'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        examples: ['contract:31824'],
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    managing_account: z
      .string()
      .meta({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      })
      .exactOptional(),
    media_type: z
      .string()
      .max(20)
      .meta({
        description:
          "The media type of the interface.\nSee the device's capabilities to see what types\nare available.\n",
        examples: ['10GBASE-LR'],
      })
      .exactOptional(),
    pop: z
      .string()
      .meta({ description: 'Same as the `pop` of the `device`.\n', examples: ['pop:2913'] })
      .exactOptional(),
    purchase_order: z
      .string()
      .max(80)
      .default('')
      .meta({
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
      })
      .exactOptional(),
    role_assignments: z
      .array(z.string())
      .meta({
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
        examples: [['c-impl:123', 'c-noc:331']],
      })
      .exactOptional(),
    speed: z.int().min(0).nullable().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ description: 'Port Request' })

export type PortRequestPartialSchema = z.infer<typeof PortRequestPartialSchema>

export const PortRequestSchema = z.intersection(
  PortRequestPartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      [
        'managing_account',
        'consuming_account',
        'billing_account',
        'role_assignments',
        'pop',
        'media_type',
      ].every((key) => key in val),
    ),
)

export type PortRequestSchema = z.infer<typeof PortRequestSchema>

export const PortUpdatePartialSchema = z
  .object({
    billing_account: z
      .string()
      .meta({
        description: 'An account requires billing_information to be used as a `billing_account`.',
      })
      .exactOptional(),
    connection: z.string().nullable().exactOptional(),
    consuming_account: z
      .string()
      .meta({
        description:
          'The `id` of the account consuming a service.\n\nUsed to be `owning_customer`.\n',
        examples: ['2381982'],
      })
      .exactOptional(),
    contract_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description:
          'A reference to a contract. If no specific contract is used, a default\nMAY be chosen by the implementer.\n',
        examples: ['contract:31824'],
      })
      .exactOptional(),
    external_ref: z
      .string()
      .max(128)
      .nullable()
      .meta({
        description: 'Reference field, free to use for the API user.',
        examples: ['IX:Service:23042'],
      })
      .exactOptional(),
    managing_account: z
      .string()
      .meta({
        description:
          'The `id` of the account responsible for managing the service via\nthe API. A manager can read and update the state of entities.\n',
        examples: ['238189294'],
      })
      .exactOptional(),
    purchase_order: z
      .string()
      .max(80)
      .default('')
      .meta({
        description: 'Purchase Order ID which will be displayed on the invoice.\n',
        examples: ['Project: DC Moon'],
      })
      .exactOptional(),
    role_assignments: z
      .array(z.string())
      .meta({
        description:
          'A set of `RoleAssignment`s. See the documentation\non the specific `required_contact_roles`,\n`nfc_required_contact_roles` or `nsc_required_contact_roles`\non what `RoleAssignment`s to provide.\n',
        examples: [['c-impl:123', 'c-noc:331']],
      })
      .exactOptional(),
    speed: z.int().min(0).nullable().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ description: 'Port Update' })

export type PortUpdatePartialSchema = z.infer<typeof PortUpdatePartialSchema>

export const PortUpdateSchema = z.intersection(
  PortUpdatePartialSchema,
  z
    .looseObject({})
    .refine((val) =>
      ['managing_account', 'consuming_account', 'billing_account', 'role_assignments'].every(
        (key) => key in val,
      ),
    ),
)

export type PortUpdateSchema = z.infer<typeof PortUpdateSchema>

export const ProblemResponsePartialSchema = z
  .object({
    detail: z
      .string()
      .meta({
        description: 'A human-readable explanation specific to this\noccurrence of the problem.',
      })
      .exactOptional(),
    instance: z
      .string()
      .meta({
        description:
          'A URI reference that identifies the specific\noccurrence of the problem.  It may or may not yield\nfurther information if dereferenced.',
      })
      .exactOptional(),
    status: z
      .int()
      .min(100)
      .meta({
        description:
          'The HTTP status code ([RFC7231], Section 6)\ngenerated by the origin server for this occurrence\nof the problem.',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'A short, human-readable summary of the problem type.\n\nIt SHOULD NOT change from occurrence to\noccurrence of the problem, except for purposes\nof localization (e.g., using proactive content\nnegotiation; see [RFC7231], Section 3.4).\n',
        examples: ['Some fields have validation errors.'],
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'A URI reference (see RFC3986) that identifies the\nproblem type.\n\nThis specification encourages that, when\ndereferenced, it provide human-readable documentation\nfor the problem type (e.g., using HTML\n[W3C.REC-html5-20141028]).\n\nWhen this member is not present, its value is assumed\nto be "about:blank".\n',
        examples: ['about:blank'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Encodes a problem into an appropriate response body.' })

export type ProblemResponsePartialSchema = z.infer<typeof ProblemResponsePartialSchema>

export const ProblemResponseSchema = z.intersection(
  ProblemResponsePartialSchema,
  z.looseObject({}).refine((val) => ['type'].every((key) => key in val)),
)

export type ProblemResponseSchema = z.infer<typeof ProblemResponseSchema>

export const ProductOfferingSchema = z
  .xor([
    z.intersection(
      ExchangeLanNetworkProductOfferingSchema,
      z.object({ type: z.literal('exchange_lan') }),
    ),
    z.intersection(P2PNetworkProductOfferingSchema, z.object({ type: z.literal('p2p_vc') })),
    z.intersection(MP2MPNetworkProductOfferingSchema, z.object({ type: z.literal('mp2mp_vc') })),
    z.intersection(P2MPNetworkProductOfferingSchema, z.object({ type: z.literal('p2mp_vc') })),
    z.intersection(CloudNetworkProductOfferingSchema, z.object({ type: z.literal('cloud_vc') })),
  ])
  .meta({ description: 'Polymorphic Product Offering' })

export type ProductOfferingSchema = z.infer<typeof ProductOfferingSchema>

export const ProductOfferingPartialSchema = z
  .xor([
    z.intersection(
      ExchangeLanNetworkProductOfferingPartialSchema,
      z.object({ type: z.literal('exchange_lan') }),
    ),
    z.intersection(P2PNetworkProductOfferingPartialSchema, z.object({ type: z.literal('p2p_vc') })),
    z.intersection(
      MP2MPNetworkProductOfferingPartialSchema,
      z.object({ type: z.literal('mp2mp_vc') }),
    ),
    z.intersection(
      P2MPNetworkProductOfferingPartialSchema,
      z.object({ type: z.literal('p2mp_vc') }),
    ),
    z.intersection(
      CloudNetworkProductOfferingPartialSchema,
      z.object({ type: z.literal('cloud_vc') }),
    ),
  ])
  .meta({ description: 'Polymorphic Product Offering' })

export type ProductOfferingPartialSchema = z.infer<typeof ProductOfferingPartialSchema>

export const RateLimitedNetworkServiceConfigPartialSchema = z
  .object({
    capacity: z
      .int()
      .min(1)
      .nullable()
      .meta({
        description:
          'The capacity of the service in Mbps. If set to Null,\nthe maximum capacity will be used, i.e. the virtual circuit is\nnot rate-limited.\n\nAn exchange may choose to constrain the available capacity range\nof a `ProductOffering`.\n\nThat means, the service can consume up to the total bandwidth\nof the `Connection`.\n\nTypically the service is charged based on the capacity.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Rate limited network services include a capacity\nproperty.' })

export type RateLimitedNetworkServiceConfigPartialSchema = z.infer<
  typeof RateLimitedNetworkServiceConfigPartialSchema
>

export const RateLimitedNetworkServiceConfigSchema = z.intersection(
  RateLimitedNetworkServiceConfigPartialSchema,
  z.object({}),
)

export type RateLimitedNetworkServiceConfigSchema = z.infer<
  typeof RateLimitedNetworkServiceConfigSchema
>

export const RefreshTokenRequestPartialSchema = z
  .object({ refresh_token: z.string().exactOptional() })
  .meta({ description: 'RefreshTokenRequest' })

export type RefreshTokenRequestPartialSchema = z.infer<typeof RefreshTokenRequestPartialSchema>

export const RefreshTokenRequestSchema = z.intersection(
  RefreshTokenRequestPartialSchema,
  z.looseObject({}).refine((val) => ['refresh_token'].every((key) => key in val)),
)

export type RefreshTokenRequestSchema = z.infer<typeof RefreshTokenRequestSchema>

export const RolePartialSchema = z
  .object({
    id: z.string().exactOptional(),
    name: z
      .string()
      .max(80)
      .meta({ description: 'The name of the role.\n', examples: ['noc'] })
      .exactOptional(),
    required_fields: z
      .array(z.string().max(80))
      .meta({ description: 'A list of required field names.\n', examples: [['name', 'email']] })
      .exactOptional(),
  })
  .meta({ description: 'A role for a contact' })

export type RolePartialSchema = z.infer<typeof RolePartialSchema>

export const RoleSchema = z.intersection(
  RolePartialSchema,
  z.looseObject({}).refine((val) => ['name', 'required_fields', 'id'].every((key) => key in val)),
)

export type RoleSchema = z.infer<typeof RoleSchema>

export const RoleAssignmentPartialSchema = z
  .object({
    contact: z
      .string()
      .meta({
        description: 'The `id` of a contact the role is assigned to.\n',
        examples: ['contact:42b'],
      })
      .exactOptional(),
    id: z.string().exactOptional(),
    role: z
      .string()
      .meta({
        description: 'The `id` of a role the contact is assigned to.\n',
        examples: ['role:23'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A role assignment for a contact' })

export type RoleAssignmentPartialSchema = z.infer<typeof RoleAssignmentPartialSchema>

export const RoleAssignmentSchema = z.intersection(
  RoleAssignmentPartialSchema,
  z.looseObject({}).refine((val) => ['role', 'contact', 'id'].every((key) => key in val)),
)

export type RoleAssignmentSchema = z.infer<typeof RoleAssignmentSchema>

export const RoleAssignmentRequestPartialSchema = z
  .object({
    contact: z
      .string()
      .meta({
        description: 'The `id` of a contact the role is assigned to.\n',
        examples: ['contact:42b'],
      })
      .exactOptional(),
    role: z
      .string()
      .meta({
        description: 'The `id` of a role the contact is assigned to.\n',
        examples: ['role:23'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A role assignment request' })

export type RoleAssignmentRequestPartialSchema = z.infer<typeof RoleAssignmentRequestPartialSchema>

export const RoleAssignmentRequestSchema = z.intersection(
  RoleAssignmentRequestPartialSchema,
  z.looseObject({}).refine((val) => ['role', 'contact'].every((key) => key in val)),
)

export type RoleAssignmentRequestSchema = z.infer<typeof RoleAssignmentRequestSchema>

export const RoleAssignmentUpdatePartialSchema = z
  .object({
    contact: z
      .string()
      .meta({
        description: 'The `id` of a contact the role is assigned to.\n',
        examples: ['contact:42b'],
      })
      .exactOptional(),
    role: z
      .string()
      .meta({
        description: 'The `id` of a role the contact is assigned to.\n',
        examples: ['role:23'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A role assignemnt update' })

export type RoleAssignmentUpdatePartialSchema = z.infer<typeof RoleAssignmentUpdatePartialSchema>

export const RoleAssignmentUpdateSchema = z.intersection(
  RoleAssignmentUpdatePartialSchema,
  z.looseObject({}).refine((val) => ['role', 'contact'].every((key) => key in val)),
)

export type RoleAssignmentUpdateSchema = z.infer<typeof RoleAssignmentUpdateSchema>

export const RoleRequestPartialSchema = z
  .object({
    name: z
      .string()
      .max(80)
      .meta({ description: 'The name of the role.\n', examples: ['noc'] })
      .exactOptional(),
    required_fields: z
      .array(z.string().max(80))
      .meta({ description: 'A list of required field names.\n', examples: [['name', 'email']] })
      .exactOptional(),
  })
  .meta({ description: 'A new role' })

export type RoleRequestPartialSchema = z.infer<typeof RoleRequestPartialSchema>

export const RoleRequestSchema = z.intersection(
  RoleRequestPartialSchema,
  z.looseObject({}).refine((val) => ['name', 'required_fields'].every((key) => key in val)),
)

export type RoleRequestSchema = z.infer<typeof RoleRequestSchema>

export const RoleUpdatePartialSchema = z
  .object({
    name: z
      .string()
      .max(80)
      .meta({ description: 'The name of the role.\n', examples: ['noc'] })
      .exactOptional(),
    required_fields: z
      .array(z.string().max(80))
      .meta({ description: 'A list of required field names.\n', examples: [['name', 'email']] })
      .exactOptional(),
  })
  .meta({ description: 'A role update' })

export type RoleUpdatePartialSchema = z.infer<typeof RoleUpdatePartialSchema>

export const RoleUpdateSchema = z.intersection(
  RoleUpdatePartialSchema,
  z.looseObject({}).refine((val) => ['name', 'required_fields'].every((key) => key in val)),
)

export type RoleUpdateSchema = z.infer<typeof RoleUpdateSchema>

export const StatefulPartialSchema = z
  .object({
    state: z
      .enum([
        'requested',
        'allocated',
        'testing',
        'production',
        'production_change_pending',
        'decommission_requested',
        'decommissioned',
        'archived',
        'error',
        'operator',
        'scheduled',
      ])
      .exactOptional(),
    status: z.array(StatusSchema).exactOptional(),
  })
  .meta({ description: 'A stateful object' })

export type StatefulPartialSchema = z.infer<typeof StatefulPartialSchema>

export const StatefulSchema = z.intersection(
  StatefulPartialSchema,
  z.looseObject({}).refine((val) => ['state'].every((key) => key in val)),
)

export type StatefulSchema = z.infer<typeof StatefulSchema>

export const VlanConfigPartialSchema = z
  .xor([
    z.intersection(VLanConfigDot1QPartialSchema, z.object({ vlan_type: z.literal('dot1q') })),
    z.intersection(VLanConfigQinQPartialSchema, z.object({ vlan_type: z.literal('qinq') })),
    z.intersection(VLanConfigPortPartialSchema, z.object({ vlan_type: z.literal('port') })),
  ])
  .meta({
    description:
      'The vlan configuration defines how the service\nis made available on the connection.',
  })

export type VlanConfigPartialSchema = z.infer<typeof VlanConfigPartialSchema>
