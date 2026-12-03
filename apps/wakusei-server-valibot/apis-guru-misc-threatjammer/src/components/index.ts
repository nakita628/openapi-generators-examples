import * as v from 'valibot'

export const AclGroupOriginOutputSchema = v.object({
  created_at: v.pipe(v.number(), v.integer()),
  origin: v.string(),
  self: v.string(),
  status: v.picklist(['INACTIVE', 'ACTIVE', 'EXPIRED']),
  updated_at: v.pipe(v.number(), v.integer()),
})

export type AclGroupOriginOutputSchema = v.InferOutput<typeof AclGroupOriginOutputSchema>

export const AclGroupOriginCollectionOutputSchema = v.object({
  lists: v.array(AclGroupOriginOutputSchema),
  self: v.string(),
})

export type AclGroupOriginCollectionOutputSchema = v.InferOutput<
  typeof AclGroupOriginCollectionOutputSchema
>

export const AclListCollectionOutputSchema = v.object({
  asns: v.optional(v.array(v.string()), []),
  cidrs: v.optional(v.array(v.string()), []),
  continents: v.optional(v.array(v.string()), []),
  countries: v.optional(v.array(v.string()), []),
  datacenters: v.optional(v.array(v.string()), []),
  reported: v.optional(v.array(v.string())),
  self: v.string(),
})

export type AclListCollectionOutputSchema = v.InferOutput<typeof AclListCollectionOutputSchema>

export const V1ModelsTokenSourceOutputSchema = v.object({
  address: v.string(),
  body: v.string(),
  method: v.string(),
  status_code: v.pipe(v.number(), v.integer()),
  ua_string: v.string(),
  uri: v.string(),
})

export type V1ModelsTokenSourceOutputSchema = v.InferOutput<typeof V1ModelsTokenSourceOutputSchema>

export const ActivityOutputSchema = v.object({
  created_at: v.pipe(v.number(), v.integer()),
  data: v.object({}),
  description: v.string(),
  event: v.string(),
  self: v.string(),
  source: V1ModelsTokenSourceOutputSchema,
})

export type ActivityOutputSchema = v.InferOutput<typeof ActivityOutputSchema>

export const ActivityCollectionOutputSchema = v.object({
  activities: v.array(ActivityOutputSchema),
  page: v.pipe(v.number(), v.integer()),
  page_size: v.pipe(v.number(), v.integer()),
  self: v.string(),
})

export type ActivityCollectionOutputSchema = v.InferOutput<typeof ActivityCollectionOutputSchema>

export const AutonomousSystemOutputSchema = v.object({
  country_code: v.picklist([
    'AF',
    'AP',
    'AX',
    'AL',
    'DZ',
    'AS',
    'AD',
    'AO',
    'AI',
    'AQ',
    'AG',
    'AR',
    'AM',
    'AW',
    'AU',
    'AT',
    'AZ',
    'BS',
    'BH',
    'BD',
    'BB',
    'BY',
    'BE',
    'BZ',
    'BJ',
    'BM',
    'BT',
    'BO',
    'BQ',
    'BA',
    'BW',
    'BV',
    'BR',
    'IO',
    'BN',
    'BG',
    'BF',
    'BI',
    'CV',
    'KH',
    'CM',
    'CA',
    'KY',
    'CF',
    'TD',
    'CL',
    'CN',
    'CX',
    'CC',
    'CO',
    'KM',
    'CG',
    'CD',
    'CK',
    'CR',
    'CI',
    'HR',
    'CU',
    'CW',
    'CY',
    'CZ',
    'DK',
    'DJ',
    'DM',
    'DO',
    'EC',
    'EG',
    'SV',
    'GQ',
    'ER',
    'EE',
    'ET',
    'FK',
    'FO',
    'FJ',
    'FI',
    'FR',
    'GF',
    'PF',
    'TF',
    'GA',
    'GM',
    'GE',
    'DE',
    'GH',
    'GI',
    'GR',
    'GL',
    'GD',
    'GP',
    'GU',
    'GT',
    'GG',
    'GN',
    'GW',
    'GY',
    'HT',
    'HM',
    'VA',
    'HN',
    'HK',
    'HU',
    'IS',
    'IN',
    'ID',
    'IR',
    'IQ',
    'IE',
    'IM',
    'IL',
    'IT',
    'JM',
    'JP',
    'JE',
    'JO',
    'KZ',
    'KE',
    'KI',
    'KP',
    'KR',
    'KW',
    'KG',
    'LA',
    'LV',
    'LB',
    'LS',
    'LR',
    'LY',
    'LI',
    'LT',
    'LU',
    'MO',
    'MK',
    'MG',
    'MW',
    'MY',
    'MV',
    'ML',
    'MT',
    'MH',
    'MQ',
    'MR',
    'MU',
    'YT',
    'MX',
    'FM',
    'MD',
    'MC',
    'MN',
    'ME',
    'MS',
    'MA',
    'MZ',
    'MM',
    'NA',
    'NR',
    'NP',
    'NL',
    'NC',
    'NZ',
    'NI',
    'NE',
    'NG',
    'NU',
    'NF',
    'MP',
    'NO',
    'OM',
    'PK',
    'PW',
    'PS',
    'PA',
    'PG',
    'PY',
    'PE',
    'PH',
    'PN',
    'PL',
    'PT',
    'PR',
    'QA',
    'RE',
    'RO',
    'RU',
    'RW',
    'BL',
    'SH',
    'KN',
    'LC',
    'MF',
    'PM',
    'VC',
    'WS',
    'SM',
    'ST',
    'SA',
    'SN',
    'RS',
    'SC',
    'SL',
    'SG',
    'SX',
    'SK',
    'SI',
    'SB',
    'SO',
    'ZA',
    'GS',
    'SS',
    'ES',
    'LK',
    'SD',
    'SR',
    'SJ',
    'SZ',
    'SE',
    'CH',
    'SY',
    'TW',
    'TJ',
    'TZ',
    'TH',
    'TL',
    'TG',
    'TK',
    'TO',
    'TT',
    'TN',
    'TR',
    'TM',
    'TC',
    'TV',
    'UG',
    'UA',
    'AE',
    'GB',
    'US',
    'UM',
    'UY',
    'UZ',
    'VU',
    'VE',
    'VN',
    'VG',
    'VI',
    'WF',
    'EH',
    'YE',
    'ZM',
    'ZW',
    'ZZ',
    'EU',
    'RESERVED BY RFC6793',
  ]),
  description: v.optional(v.string()),
  name: v.string(),
  prefixes: v.string(),
  registry: v.string(),
  registry_date: v.optional(v.pipe(v.string(), v.regex(/^(\d{4})(\d{2})(\d{2})$/))),
  risk: v.optional(v.picklist(['UNKNOWN', 'LOW', 'MEDIUM', 'HIGH'])),
  score: v.optional(v.pipe(v.number(), v.integer())),
  self: v.optional(v.string()),
  status: v.string(),
})

export type AutonomousSystemOutputSchema = v.InferOutput<typeof AutonomousSystemOutputSchema>

export const AutonomousSystemPrefixOutputSchema = v.pipe(
  v.object({
    asn: v.optional(v.string()),
    description: v.string(),
    mantainer: v.string(),
    object_type: v.string(),
    registry_date: v.optional(v.pipe(v.string(), v.regex(/^(\d{4})(\d{2})(\d{2})$/))),
    registry_status: v.optional(v.string()),
    risk: v.optional(v.picklist(['UNKNOWN', 'LOW', 'MEDIUM', 'HIGH'])),
    score: v.optional(v.pipe(v.number(), v.integer())),
    self: v.optional(v.string()),
  }),
  v.description('AutonomousSystemPrefixResponse class to return the information to the user'),
)

export type AutonomousSystemPrefixOutputSchema = v.InferOutput<
  typeof AutonomousSystemPrefixOutputSchema
>

export const AutonomousSystemPrefixesOutputSchema = v.object({
  asn: v.optional(v.string()),
  prefixes_v4: v.array(AutonomousSystemPrefixOutputSchema),
  prefixes_v6: v.array(AutonomousSystemPrefixOutputSchema),
  self: v.string(),
})

export type AutonomousSystemPrefixesOutputSchema = v.InferOutput<
  typeof AutonomousSystemPrefixesOutputSchema
>

export const AutonomousSystemRegistryOutputSchema = v.pipe(
  v.object({ code: v.string(), name: v.string(), self: v.string() }),
  v.description('The Registry information'),
)

export type AutonomousSystemRegistryOutputSchema = v.InferOutput<
  typeof AutonomousSystemRegistryOutputSchema
>

export const AutonomousSystemStatusOutputSchema = v.pipe(
  v.object({ code: v.string(), name: v.string(), self: v.string() }),
  v.description('The Status information'),
)

export type AutonomousSystemStatusOutputSchema = v.InferOutput<
  typeof AutonomousSystemStatusOutputSchema
>

export const BodyAssessIpSetCsvV1AssessIpCsvPostSchema = v.object({
  csv_file: v.pipe(v.file(), v.description('The CSV file with the IP addresses')),
})

export type BodyAssessIpSetCsvV1AssessIpCsvPostSchema = v.InferOutput<
  typeof BodyAssessIpSetCsvV1AssessIpCsvPostSchema
>

export const BodyAssessIpSetCsvV1GeoCsvPostSchema = v.object({
  csv_file: v.pipe(v.file(), v.description('The CSV file with the IP addresses')),
})

export type BodyAssessIpSetCsvV1GeoCsvPostSchema = v.InferOutput<
  typeof BodyAssessIpSetCsvV1GeoCsvPostSchema
>

export const BodyChangeStatusOfTheAllowlistV1AllowlistPublicAllowlistIdPutSchema = v.object({
  status: v.pipe(
    v.picklist(['ACTIVE', 'INACTIVE']),
    v.description('The status of the list. ACTIVE or INACTIVE'),
  ),
})

export type BodyChangeStatusOfTheAllowlistV1AllowlistPublicAllowlistIdPutSchema = v.InferOutput<
  typeof BodyChangeStatusOfTheAllowlistV1AllowlistPublicAllowlistIdPutSchema
>

export const BodyChangeStatusOfTheDenylistV1DenylistPublicDenylistIdPutSchema = v.object({
  status: v.pipe(
    v.picklist(['ACTIVE', 'INACTIVE']),
    v.description('The status of the list. ACTIVE or INACTIVE'),
  ),
})

export type BodyChangeStatusOfTheDenylistV1DenylistPublicDenylistIdPutSchema = v.InferOutput<
  typeof BodyChangeStatusOfTheDenylistV1DenylistPublicDenylistIdPutSchema
>

export const BodyChangeStatusOfTheOriginAllowlistV1AllowlistPrivateAllowlistIdOriginPutSchema =
  v.object({
    origin: v.pipe(
      v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)),
      v.description('The protocol and domain of the origin to change the status'),
    ),
    status: v.pipe(
      v.picklist(['ACTIVE', 'INACTIVE', 'DELETED']),
      v.description('The status of the list. ACTIVE, INACTIVE, DELETED'),
    ),
  })

export type BodyChangeStatusOfTheOriginAllowlistV1AllowlistPrivateAllowlistIdOriginPutSchema =
  v.InferOutput<
    typeof BodyChangeStatusOfTheOriginAllowlistV1AllowlistPrivateAllowlistIdOriginPutSchema
  >

export const BodyChangeStatusOfTheOriginAllowlistV1AllowlistPublicAllowlistIdOriginPutSchema =
  v.object({
    origin: v.pipe(
      v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)),
      v.description('The protocol and domain of the origin to change the status'),
    ),
    status: v.pipe(
      v.picklist(['ACTIVE', 'INACTIVE', 'DELETED']),
      v.description('The status of the list. ACTIVE, INACTIVE, DELETED'),
    ),
  })

export type BodyChangeStatusOfTheOriginAllowlistV1AllowlistPublicAllowlistIdOriginPutSchema =
  v.InferOutput<
    typeof BodyChangeStatusOfTheOriginAllowlistV1AllowlistPublicAllowlistIdOriginPutSchema
  >

export const BodyChangeStatusOfTheOriginDenylistV1DenylistPrivateDenylistIdOriginPutSchema =
  v.object({
    origin: v.pipe(
      v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)),
      v.description('The protocol and domain of the origin to change the status'),
    ),
    status: v.pipe(
      v.picklist(['ACTIVE', 'INACTIVE', 'DELETED']),
      v.description('The status of the list. ACTIVE, INACTIVE, DELETED'),
    ),
  })

export type BodyChangeStatusOfTheOriginDenylistV1DenylistPrivateDenylistIdOriginPutSchema =
  v.InferOutput<
    typeof BodyChangeStatusOfTheOriginDenylistV1DenylistPrivateDenylistIdOriginPutSchema
  >

export const BodyChangeStatusOfTheOriginDenylistV1DenylistPublicDenylistIdOriginPutSchema =
  v.object({
    origin: v.pipe(
      v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)),
      v.description('The protocol and domain of the origin to change the status'),
    ),
    status: v.pipe(
      v.picklist(['ACTIVE', 'INACTIVE', 'DELETED']),
      v.description('The status of the list. ACTIVE, INACTIVE, DELETED'),
    ),
  })

export type BodyChangeStatusOfTheOriginDenylistV1DenylistPublicDenylistIdOriginPutSchema =
  v.InferOutput<typeof BodyChangeStatusOfTheOriginDenylistV1DenylistPublicDenylistIdOriginPutSchema>

export const PrivateAclGroupListInputSchema = v.object({
  description: v.string(),
  name: v.string(),
  resource_type: v.picklist([
    'UNKNOWN',
    'CIDR',
    'COUNTRY',
    'CONTINENT',
    'AS',
    'DATACENTER',
    'USERAGENT',
  ]),
  tags: v.array(v.pipe(v.string(), v.regex(/^[A-Z0-9]+(?:-[A-Z0-9]+)*$/))),
  ttl: v.optional(v.pipe(v.number(), v.integer())),
})

export type PrivateAclGroupListInputSchema = v.InferOutput<typeof PrivateAclGroupListInputSchema>

export const BodyCreatePrivateAllowlistOfTheUserV1AllowlistPrivatePostSchema = v.object({
  payload: v.pipe(
    PrivateAclGroupListInputSchema,
    v.description('The information needed to create a new allowlist'),
  ),
})

export type BodyCreatePrivateAllowlistOfTheUserV1AllowlistPrivatePostSchema = v.InferOutput<
  typeof BodyCreatePrivateAllowlistOfTheUserV1AllowlistPrivatePostSchema
>

export const BodyCreatePrivateDenylistOfTheUserV1DenylistPrivatePostSchema = v.object({
  payload: v.pipe(
    PrivateAclGroupListInputSchema,
    v.description('The information needed to create a new denylist'),
  ),
})

export type BodyCreatePrivateDenylistOfTheUserV1DenylistPrivatePostSchema = v.InferOutput<
  typeof BodyCreatePrivateDenylistOfTheUserV1DenylistPrivatePostSchema
>

export const BodyDeleteTokenV1OriginTokenDeleteSchema = v.object({ origin_token_id: v.string() })

export type BodyDeleteTokenV1OriginTokenDeleteSchema = v.InferOutput<
  typeof BodyDeleteTokenV1OriginTokenDeleteSchema
>

export const BodyDisableOriginTokenV1OriginTokenDisablePutSchema = v.object({
  origin_token_id: v.string(),
})

export type BodyDisableOriginTokenV1OriginTokenDisablePutSchema = v.InferOutput<
  typeof BodyDisableOriginTokenV1OriginTokenDisablePutSchema
>

export const BodyEnableOriginTokenV1OriginTokenEnablePutSchema = v.object({
  origin_token_id: v.string(),
})

export type BodyEnableOriginTokenV1OriginTokenEnablePutSchema = v.InferOutput<
  typeof BodyEnableOriginTokenV1OriginTokenEnablePutSchema
>

export const BodyParseUserAgentsCsvV1UaCsvPostSchema = v.object({
  csv_file: v.pipe(v.file(), v.description('The CSV file with the User Agents to parse')),
})

export type BodyParseUserAgentsCsvV1UaCsvPostSchema = v.InferOutput<
  typeof BodyParseUserAgentsCsvV1UaCsvPostSchema
>

export const BodyQueryAsnPrefixInformationV1AsnPrefixPostSchema = v.object({ prefix: v.string() })

export type BodyQueryAsnPrefixInformationV1AsnPrefixPostSchema = v.InferOutput<
  typeof BodyQueryAsnPrefixInformationV1AsnPrefixPostSchema
>

export const BodyQueryDatacenterPrefixInformationV1DatacenterPrefixPostSchema = v.object({
  prefix: v.string(),
})

export type BodyQueryDatacenterPrefixInformationV1DatacenterPrefixPostSchema = v.InferOutput<
  typeof BodyQueryDatacenterPrefixInformationV1DatacenterPrefixPostSchema
>

export const BodyQueryOriginStatusV1OriginStatusPostSchema = v.partial(
  v.object({
    address: v.pipe(
      v.union([v.pipe(v.string(), v.ipv4()), v.pipe(v.string(), v.ipv6())]),
      v.description('The IP address to query the status'),
    ),
    cookie_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The cookie id to query the status'),
    ),
  }),
)

export type BodyQueryOriginStatusV1OriginStatusPostSchema = v.InferOutput<
  typeof BodyQueryOriginStatusV1OriginStatusPostSchema
>

export const BodyQueryOriginTokenInfoV1OriginTokenPostSchema = v.object({
  origin_token_id: v.string(),
})

export type BodyQueryOriginTokenInfoV1OriginTokenPostSchema = v.InferOutput<
  typeof BodyQueryOriginTokenInfoV1OriginTokenPostSchema
>

export const BodyUpdateConfigurationOriginV1OriginPutSchema = v.object({
  config: v.optional(
    v.pipe(v.object({}), v.description('The configuration information to store in the origin.')),
  ),
  origin: v.pipe(v.string(), v.description('The origin site to modify the configruation')),
})

export type BodyUpdateConfigurationOriginV1OriginPutSchema = v.InferOutput<
  typeof BodyUpdateConfigurationOriginV1OriginPutSchema
>

export const BodyUpdatePrivateAllowlistOfTheUserV1AllowlistPrivateAllowlistIdPutSchema = v.partial(
  v.object({
    description: v.pipe(
      v.string(),
      v.description('The human readable full description of the list'),
    ),
    name: v.pipe(v.string(), v.description('The name of the list')),
    tags: v.pipe(
      v.array(v.pipe(v.string(), v.regex(/^[A-Z0-9]+(?:-[A-Z0-9]+)*$/))),
      v.description('The list of tags to associate with the list'),
    ),
    ttl: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Optional. The Time To Live (TTL) of a resource in the list in seconds.'),
    ),
  }),
)

export type BodyUpdatePrivateAllowlistOfTheUserV1AllowlistPrivateAllowlistIdPutSchema =
  v.InferOutput<typeof BodyUpdatePrivateAllowlistOfTheUserV1AllowlistPrivateAllowlistIdPutSchema>

export const BodyUpdatePrivateContentOfTheAllowlistOfTheUserV1AllowlistPrivateAllowlistIdContentPutSchema =
  v.partial(
    v.object({
      append: v.pipe(
        v.array(v.string()),
        v.description('The name of the resources to append to the allowlist'),
      ),
      remove: v.pipe(
        v.array(v.string()),
        v.description('The name of the resources to remove from the allowlist'),
      ),
    }),
  )

export type BodyUpdatePrivateContentOfTheAllowlistOfTheUserV1AllowlistPrivateAllowlistIdContentPutSchema =
  v.InferOutput<
    typeof BodyUpdatePrivateContentOfTheAllowlistOfTheUserV1AllowlistPrivateAllowlistIdContentPutSchema
  >

export const BodyUpdatePrivateContentOfTheDenylistOfTheUserV1DenylistPrivateDenylistIdContentPutSchema =
  v.partial(
    v.object({
      append: v.pipe(
        v.array(v.string()),
        v.description('The name of the resources to append to the denylist'),
      ),
      remove: v.pipe(
        v.array(v.string()),
        v.description('The name of the resources to remove from the denylist'),
      ),
    }),
  )

export type BodyUpdatePrivateContentOfTheDenylistOfTheUserV1DenylistPrivateDenylistIdContentPutSchema =
  v.InferOutput<
    typeof BodyUpdatePrivateContentOfTheDenylistOfTheUserV1DenylistPrivateDenylistIdContentPutSchema
  >

export const BodyUpdatePrivateDenylistOfTheUserV1DenylistPrivateDenylistIdPutSchema = v.partial(
  v.object({
    description: v.pipe(
      v.string(),
      v.description('The human readable full description of the list'),
    ),
    name: v.pipe(v.string(), v.description('The name of the list')),
    tags: v.pipe(
      v.array(v.pipe(v.string(), v.regex(/^[A-Z0-9]+(?:-[A-Z0-9]+)*$/))),
      v.description('The list of tags to associate with the list'),
    ),
    ttl: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Optional. The Time To Live (TTL) of a resource in the list in seconds.'),
    ),
  }),
)

export type BodyUpdatePrivateDenylistOfTheUserV1DenylistPrivateDenylistIdPutSchema = v.InferOutput<
  typeof BodyUpdatePrivateDenylistOfTheUserV1DenylistPrivateDenylistIdPutSchema
>

export const DatacenterOutputSchema = v.object({
  asn: v.string(),
  description: v.optional(v.string()),
  name: v.string(),
  prefixes: v.string(),
  risk: v.optional(v.picklist(['UNKNOWN', 'LOW', 'MEDIUM', 'HIGH'])),
  score: v.optional(v.pipe(v.number(), v.integer())),
  self: v.string(),
  source: v.string(),
  status: v.optional(v.picklist(['disabled', 'enabled']), 'enabled'),
})

export type DatacenterOutputSchema = v.InferOutput<typeof DatacenterOutputSchema>

export const DatacenterPrefixOutputSchema = v.object({
  datacenter: v.string(),
  ip_abuse_total: v.optional(v.pipe(v.number(), v.integer()), 0),
  max_score: v.optional(v.pipe(v.number(), v.integer()), 0),
  min_score: v.optional(v.pipe(v.number(), v.integer()), 0),
  risk: v.optional(v.picklist(['UNKNOWN', 'LOW', 'MEDIUM', 'HIGH'])),
  score: v.optional(v.pipe(v.number(), v.integer())),
  self: v.optional(v.string()),
})

export type DatacenterPrefixOutputSchema = v.InferOutput<typeof DatacenterPrefixOutputSchema>

export const DatacenterPrefixesOutputSchema = v.object({
  prefixes_v4: v.array(DatacenterPrefixOutputSchema),
  prefixes_v6: v.array(DatacenterPrefixOutputSchema),
  self: v.string(),
})

export type DatacenterPrefixesOutputSchema = v.InferOutput<typeof DatacenterPrefixesOutputSchema>

export const DatasetTypeOutputSchema = v.pipe(
  v.object({
    description: v.string(),
    items: v.pipe(v.number(), v.integer()),
    name: v.string(),
    self: v.string(),
    status: v.picklist(['ENABLED', 'DISABLED']),
    type: v.picklist(['ip', 'domain']),
  }),
  v.description('The Status information'),
)

export type DatasetTypeOutputSchema = v.InferOutput<typeof DatasetTypeOutputSchema>

export const DatasetTypeCollectionOutputSchema = v.object({
  self: v.string(),
  types: v.array(DatasetTypeOutputSchema),
})

export type DatasetTypeCollectionOutputSchema = v.InferOutput<
  typeof DatasetTypeCollectionOutputSchema
>

export const DeviceOutputSchema = v.object({ code: v.string(), description: v.string() })

export type DeviceOutputSchema = v.InferOutput<typeof DeviceOutputSchema>

export const FamilyOutputSchema = v.object({ code: v.string(), description: v.string() })

export type FamilyOutputSchema = v.InferOutput<typeof FamilyOutputSchema>

export const GeoIPOutputSchema = v.object({
  accuracy_radius: v.number(),
  asn_country_iso_code: v.string(),
  city_geoname_code: v.pipe(v.number(), v.integer()),
  city_name: v.string(),
  continent_code: v.string(),
  country_iso_code: v.string(),
  hostnames: v.array(v.string()),
  latitude: v.number(),
  longitude: v.number(),
  postal_code: v.string(),
  region_geoname_code: v.pipe(v.number(), v.integer()),
  region_name: v.string(),
  self: v.optional(v.string()),
  time_zone: v.string(),
})

export type GeoIPOutputSchema = v.InferOutput<typeof GeoIPOutputSchema>

export const GeoIPCollectionOutputSchema = v.object({
  results: v.array(GeoIPOutputSchema),
  self: v.string(),
})

export type GeoIPCollectionOutputSchema = v.InferOutput<typeof GeoIPCollectionOutputSchema>

export const ValidationErrorSchema = v.object({
  loc: v.array(v.union([v.string(), v.pipe(v.number(), v.integer())])),
  msg: v.string(),
  type: v.string(),
})

export type ValidationErrorSchema = v.InferOutput<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = v.partial(
  v.object({ detail: v.array(ValidationErrorSchema) }),
)

export type HTTPValidationErrorSchema = v.InferOutput<typeof HTTPValidationErrorSchema>

export const IPAssessmentOutputSchema = v.object({
  allowlisted: v.string(),
  asn: v.string(),
  asn_prefix: v.string(),
  datacenter: v.string(),
  datacenter_prefix: v.string(),
  datasets: v.array(v.string()),
  denylisted: v.string(),
  first_appearance: v.array(v.string()),
  last_appearance: v.array(v.string()),
  reason: v.string(),
  risk: v.picklist(['UNKNOWN', 'LOW', 'MEDIUM', 'HIGH']),
  score: v.optional(v.pipe(v.number(), v.integer())),
  self: v.optional(v.string()),
  sources: v.array(v.string()),
})

export type IPAssessmentOutputSchema = v.InferOutput<typeof IPAssessmentOutputSchema>

export const IPAssessmentCollectionOutputSchema = v.object({
  results: v.array(IPAssessmentOutputSchema),
  self: v.string(),
})

export type IPAssessmentCollectionOutputSchema = v.InferOutput<
  typeof IPAssessmentCollectionOutputSchema
>

export const IPListOutputSchema = v.object({
  dataset: v.string(),
  expiry: v.pipe(v.number(), v.integer()),
  last_report: v.pipe(v.number(), v.integer()),
  protocol: v.picklist(['ALL', 'IPV4', 'IPV6']),
  self: v.string(),
  tags: v.optional(v.array(v.pipe(v.string(), v.regex(/^[A-Z0-9]+(?:-[A-Z0-9]+)*$/)))),
  total_reports: v.pipe(v.number(), v.integer()),
})

export type IPListOutputSchema = v.InferOutput<typeof IPListOutputSchema>

export const IPListCollectionOutputSchema = v.object({
  addresses: v.array(IPListOutputSchema),
  self: v.string(),
})

export type IPListCollectionOutputSchema = v.InferOutput<typeof IPListCollectionOutputSchema>

export const IPLogOutputSchema = v.pipe(
  v.looseObject({
    action: v.picklist(['ADD', 'DELETE']),
    cidr: v.optional(v.string()),
    dataset: v.string(),
    lapse: v.picklist(['1H', '6H', '12H', '1D', '7D', '30D', '90D', '180D', '365D']),
    risk: v.picklist(['UNKNOWN', 'LOW', 'MEDIUM', 'HIGH']),
    score: v.optional(v.pipe(v.number(), v.integer())),
    self: v.optional(v.string()),
    source: v.string(),
    timestamp: v.pipe(v.number(), v.integer()),
  }),
  v.check((input) => ['debug'].every((key) => key in input)),
)

export type IPLogOutputSchema = v.InferOutput<typeof IPLogOutputSchema>

export const IPLogCollectionOutputSchema = v.pipe(
  v.looseObject({ logs: v.array(IPLogOutputSchema), self: v.optional(v.string()) }),
  v.check((input) => ['debug'].every((key) => key in input)),
)

export type IPLogCollectionOutputSchema = v.InferOutput<typeof IPLogCollectionOutputSchema>

export const OSOutputSchema = v.object({
  code: v.string(),
  description: v.string(),
  family: v.string(),
  vendor: v.string(),
})

export type OSOutputSchema = v.InferOutput<typeof OSOutputSchema>

export const OriginAddressStatusOutputSchema = v.object({
  address: v.string(),
  created_at: v.optional(v.pipe(v.number(), v.integer())),
  expiry: v.optional(v.pipe(v.number(), v.integer())),
  log_id: v.optional(v.string()),
  status: v.string(),
  updated_at: v.optional(v.pipe(v.number(), v.integer())),
})

export type OriginAddressStatusOutputSchema = v.InferOutput<typeof OriginAddressStatusOutputSchema>

export const OriginAddressStatusCollectionOutputSchema = v.object({
  addresses: v.array(OriginAddressStatusOutputSchema),
  page: v.pipe(v.number(), v.integer()),
  page_size: v.pipe(v.number(), v.integer()),
  self: v.string(),
})

export type OriginAddressStatusCollectionOutputSchema = v.InferOutput<
  typeof OriginAddressStatusCollectionOutputSchema
>

export const OriginClientAnalysisOutputSchema = v.object({
  client_browser: v.pipe(v.number(), v.integer()),
  client_crawler: v.pipe(v.number(), v.integer()),
  client_email: v.pipe(v.number(), v.integer()),
  client_library: v.pipe(v.number(), v.integer()),
  client_mobile_browser: v.pipe(v.number(), v.integer()),
  client_multimedia_player: v.pipe(v.number(), v.integer()),
  client_offline_browser: v.pipe(v.number(), v.integer()),
  client_total: v.pipe(v.number(), v.integer()),
  client_ua_anonymizer: v.pipe(v.number(), v.integer()),
  client_unrecognized: v.pipe(v.number(), v.integer()),
  client_validator: v.pipe(v.number(), v.integer()),
  client_wap_browser: v.pipe(v.number(), v.integer()),
  crawler_feed_fetcher: v.pipe(v.number(), v.integer()),
  crawler_link_checker: v.pipe(v.number(), v.integer()),
  crawler_marketing: v.pipe(v.number(), v.integer()),
  crawler_screenshot_creator: v.pipe(v.number(), v.integer()),
  crawler_search_engine_bot: v.pipe(v.number(), v.integer()),
  crawler_site_monitor: v.pipe(v.number(), v.integer()),
  crawler_speed_tester: v.pipe(v.number(), v.integer()),
  crawler_tool: v.pipe(v.number(), v.integer()),
  crawler_total: v.pipe(v.number(), v.integer()),
  crawler_uncategorised: v.pipe(v.number(), v.integer()),
  crawler_unrecognized: v.pipe(v.number(), v.integer()),
  crawler_virus_scanner: v.pipe(v.number(), v.integer()),
  crawler_vulnerability_scanner: v.pipe(v.number(), v.integer()),
  crawler_web_scraper: v.pipe(v.number(), v.integer()),
  timestamp: v.pipe(v.number(), v.integer()),
  total: v.pipe(v.number(), v.integer()),
})

export type OriginClientAnalysisOutputSchema = v.InferOutput<
  typeof OriginClientAnalysisOutputSchema
>

export const OriginClientAnalysisCollectionOutputSchema = v.object({
  data: v.array(OriginClientAnalysisOutputSchema),
  from_timestamp: v.pipe(v.number(), v.integer()),
  interval: v.string(),
  self: v.string(),
  to_timestamp: v.pipe(v.number(), v.integer()),
})

export type OriginClientAnalysisCollectionOutputSchema = v.InferOutput<
  typeof OriginClientAnalysisCollectionOutputSchema
>

export const OriginOutputSchema = v.object({
  actions: v.string(),
  addresses: v.string(),
  config: v.object({}),
  cookies: v.string(),
  created_at: v.pipe(v.number(), v.integer()),
  logs: v.string(),
  origin: v.string(),
  scripts: v.string(),
  self: v.string(),
  status: v.picklist(['ENABLED', 'DISABLED']),
  token: v.string(),
  updated_at: v.pipe(v.number(), v.integer()),
})

export type OriginOutputSchema = v.InferOutput<typeof OriginOutputSchema>

export const OriginCollectionOutputSchema = v.object({
  origins: v.array(OriginOutputSchema),
  self: v.string(),
})

export type OriginCollectionOutputSchema = v.InferOutput<typeof OriginCollectionOutputSchema>

export const OriginCookieIdStatusOutputSchema = v.object({
  cookie_id: v.string(),
  created_at: v.optional(v.pipe(v.number(), v.integer())),
  expiry: v.optional(v.pipe(v.number(), v.integer())),
  log_id: v.optional(v.string()),
  status: v.string(),
  updated_at: v.optional(v.pipe(v.number(), v.integer())),
})

export type OriginCookieIdStatusOutputSchema = v.InferOutput<
  typeof OriginCookieIdStatusOutputSchema
>

export const OriginCookieIdStatusCollectionOutputSchema = v.object({
  cookie_ids: v.array(OriginCookieIdStatusOutputSchema),
  page: v.pipe(v.number(), v.integer()),
  page_size: v.pipe(v.number(), v.integer()),
  self: v.string(),
})

export type OriginCookieIdStatusCollectionOutputSchema = v.InferOutput<
  typeof OriginCookieIdStatusCollectionOutputSchema
>

export const OriginScriptsOutputSchema = v.object({ detection: v.string(), self: v.string() })

export type OriginScriptsOutputSchema = v.InferOutput<typeof OriginScriptsOutputSchema>

export const OriginStatusDetailsOutputSchema = v.object({
  cardinality: v.pipe(v.number(), v.integer()),
  description: v.string(),
  self: v.string(),
  status: v.string(),
})

export type OriginStatusDetailsOutputSchema = v.InferOutput<typeof OriginStatusDetailsOutputSchema>

export const OriginStatusDetailsCollectionOutputSchema = v.object({
  list: v.array(OriginStatusDetailsOutputSchema),
  self: v.string(),
})

export type OriginStatusDetailsCollectionOutputSchema = v.InferOutput<
  typeof OriginStatusDetailsCollectionOutputSchema
>

export const OriginStatusOutputSchema = v.object({
  address: v.optional(OriginAddressStatusOutputSchema),
  cookie_id: v.optional(OriginCookieIdStatusOutputSchema),
  self: v.string(),
})

export type OriginStatusOutputSchema = v.InferOutput<typeof OriginStatusOutputSchema>

export const OriginTokenOutputSchema = v.object({
  created_at: v.pipe(v.number(), v.integer()),
  origin: v.string(),
  region_id: v.string(),
  self: v.string(),
  status: v.picklist(['ENABLED', 'DISABLED']),
  updated_at: v.pipe(v.number(), v.integer()),
})

export type OriginTokenOutputSchema = v.InferOutput<typeof OriginTokenOutputSchema>

export const OriginTokenCollectionOutputSchema = v.object({
  self: v.string(),
  tokens: v.array(OriginTokenOutputSchema),
})

export type OriginTokenCollectionOutputSchema = v.InferOutput<
  typeof OriginTokenCollectionOutputSchema
>

export const OriginTokenInputSchema = v.object({ origin: v.string() })

export type OriginTokenInputSchema = v.InferOutput<typeof OriginTokenInputSchema>

export const OriginTrafficAnalysisOutputSchema = v.object({
  asn_risky: v.pipe(v.number(), v.integer()),
  bots: v.pipe(v.number(), v.integer()),
  datacenters: v.pipe(v.number(), v.integer()),
  denylists: v.pipe(v.number(), v.integer()),
  network_country_mismatches: v.pipe(v.number(), v.integer()),
  score_high: v.pipe(v.number(), v.integer()),
  timestamp: v.pipe(v.number(), v.integer()),
  total: v.pipe(v.number(), v.integer()),
  webdrivers: v.pipe(v.number(), v.integer()),
})

export type OriginTrafficAnalysisOutputSchema = v.InferOutput<
  typeof OriginTrafficAnalysisOutputSchema
>

export const OriginTrafficAnalysisCollectionOutputSchema = v.object({
  data: v.array(OriginTrafficAnalysisOutputSchema),
  from_timestamp: v.pipe(v.number(), v.integer()),
  interval: v.string(),
  self: v.string(),
  to_timestamp: v.pipe(v.number(), v.integer()),
})

export type OriginTrafficAnalysisCollectionOutputSchema = v.InferOutput<
  typeof OriginTrafficAnalysisCollectionOutputSchema
>

export const PrivateAclGroupListOutputSchema = v.object({
  content: v.string(),
  created_at: v.pipe(v.number(), v.integer()),
  description: v.string(),
  list_type: v.picklist(['UNKNOWN', 'ALLOW', 'DENY']),
  name: v.string(),
  origins: v.optional(AclGroupOriginCollectionOutputSchema),
  resource_type: v.picklist([
    'UNKNOWN',
    'CIDR',
    'COUNTRY',
    'CONTINENT',
    'AS',
    'DATACENTER',
    'USERAGENT',
  ]),
  self: v.string(),
  tags: v.array(v.pipe(v.string(), v.regex(/^[A-Z0-9]+(?:-[A-Z0-9]+)*$/))),
  ttl: v.optional(v.pipe(v.number(), v.integer())),
  updated_at: v.pipe(v.number(), v.integer()),
})

export type PrivateAclGroupListOutputSchema = v.InferOutput<typeof PrivateAclGroupListOutputSchema>

export const PrivateAclGroupListCollectionOutputSchema = v.object({
  lists: v.array(PrivateAclGroupListOutputSchema),
  self: v.string(),
})

export type PrivateAclGroupListCollectionOutputSchema = v.InferOutput<
  typeof PrivateAclGroupListCollectionOutputSchema
>

export const PrivateAclListCollectionOutputSchema = v.object({
  asns: v.optional(v.array(v.pipe(v.number(), v.integer()))),
  cidrs: v.optional(v.array(v.union([v.string(), v.string()]))),
  continents: v.optional(v.array(v.picklist(['AF', 'AN', 'AS', 'EU', 'NA', 'OC', 'SA']))),
  countries: v.optional(
    v.array(
      v.picklist([
        'AW',
        'AF',
        'AO',
        'AI',
        'AX',
        'AL',
        'AD',
        'AE',
        'AR',
        'AM',
        'AS',
        'AQ',
        'TF',
        'AG',
        'AU',
        'AT',
        'AZ',
        'BI',
        'BE',
        'BJ',
        'BQ',
        'BF',
        'BD',
        'BG',
        'BH',
        'BS',
        'BA',
        'BL',
        'BY',
        'BZ',
        'BM',
        'BO',
        'BR',
        'BB',
        'BN',
        'BT',
        'BV',
        'BW',
        'CF',
        'CA',
        'CC',
        'CH',
        'CL',
        'CN',
        'CI',
        'CM',
        'CD',
        'CG',
        'CK',
        'CO',
        'KM',
        'CV',
        'CR',
        'CU',
        'CW',
        'CX',
        'KY',
        'CY',
        'CZ',
        'DE',
        'DJ',
        'DM',
        'DK',
        'DO',
        'DZ',
        'EC',
        'EG',
        'ER',
        'EH',
        'ES',
        'EE',
        'ET',
        'FI',
        'FJ',
        'FK',
        'FR',
        'FO',
        'FM',
        'GA',
        'GB',
        'GE',
        'GG',
        'GH',
        'GI',
        'GN',
        'GP',
        'GM',
        'GW',
        'GQ',
        'GR',
        'GD',
        'GL',
        'GT',
        'GF',
        'GU',
        'GY',
        'HK',
        'HM',
        'HN',
        'HR',
        'HT',
        'HU',
        'ID',
        'IM',
        'IN',
        'IO',
        'IE',
        'IR',
        'IQ',
        'IS',
        'IL',
        'IT',
        'JM',
        'JE',
        'JO',
        'JP',
        'KZ',
        'KE',
        'KG',
        'KH',
        'KI',
        'KN',
        'KR',
        'KW',
        'LA',
        'LB',
        'LR',
        'LY',
        'LC',
        'LI',
        'LK',
        'LS',
        'LT',
        'LU',
        'LV',
        'MO',
        'MF',
        'MA',
        'MC',
        'MD',
        'MG',
        'MV',
        'MX',
        'MH',
        'MK',
        'ML',
        'MT',
        'MM',
        'ME',
        'MN',
        'MP',
        'MZ',
        'MR',
        'MS',
        'MQ',
        'MU',
        'MW',
        'MY',
        'YT',
        'NA',
        'NC',
        'NE',
        'NF',
        'NG',
        'NI',
        'NU',
        'NL',
        'NO',
        'NP',
        'NR',
        'NZ',
        'OM',
        'PK',
        'PA',
        'PN',
        'PE',
        'PH',
        'PW',
        'PG',
        'PL',
        'PR',
        'KP',
        'PT',
        'PY',
        'PS',
        'PF',
        'QA',
        'RE',
        'RO',
        'RU',
        'RW',
        'SA',
        'SD',
        'SN',
        'SG',
        'GS',
        'SH',
        'SJ',
        'SB',
        'SL',
        'SV',
        'SM',
        'SO',
        'PM',
        'RS',
        'SS',
        'ST',
        'SR',
        'SK',
        'SI',
        'SE',
        'SZ',
        'SX',
        'SC',
        'SY',
        'TC',
        'TD',
        'TG',
        'TH',
        'TJ',
        'TK',
        'TM',
        'TL',
        'TO',
        'TT',
        'TN',
        'TR',
        'TV',
        'TW',
        'TZ',
        'UG',
        'UA',
        'UM',
        'UY',
        'US',
        'UZ',
        'VA',
        'VC',
        'VE',
        'VG',
        'VI',
        'VN',
        'VU',
        'WF',
        'WS',
        'YE',
        'ZA',
        'ZM',
        'ZW',
      ]),
    ),
  ),
  datacenters: v.optional(v.array(v.string())),
  self: v.string(),
  user_agents: v.optional(v.array(v.string())),
})

export type PrivateAclListCollectionOutputSchema = v.InferOutput<
  typeof PrivateAclListCollectionOutputSchema
>

export const PublicAclGroupListOutputSchema = v.object({
  created_at: v.pipe(v.number(), v.integer()),
  description: v.string(),
  list_type: v.picklist(['UNKNOWN', 'ALLOW', 'DENY']),
  name: v.string(),
  origins: v.optional(AclGroupOriginCollectionOutputSchema),
  resource_type: v.picklist([
    'UNKNOWN',
    'CIDR',
    'COUNTRY',
    'CONTINENT',
    'AS',
    'DATACENTER',
    'USERAGENT',
  ]),
  self: v.string(),
  status: v.optional(v.picklist(['INACTIVE', 'ACTIVE', 'EXPIRED'])),
  tags: v.array(v.pipe(v.string(), v.regex(/^[A-Z0-9]+(?:-[A-Z0-9]+)*$/))),
  ttl: v.optional(v.pipe(v.number(), v.integer())),
  updated_at: v.pipe(v.number(), v.integer()),
})

export type PublicAclGroupListOutputSchema = v.InferOutput<typeof PublicAclGroupListOutputSchema>

export const PublicAclGroupListCollectionOutputSchema = v.object({
  lists: v.array(PublicAclGroupListOutputSchema),
  self: v.string(),
})

export type PublicAclGroupListCollectionOutputSchema = v.InferOutput<
  typeof PublicAclGroupListCollectionOutputSchema
>

export const V1ModelsSourceSourceOutputSchema = v.object({
  dataset: v.string(),
  description: v.string(),
  maximum_risk: v.picklist(['UNKNOWN', 'LOW', 'MEDIUM', 'HIGH']),
  maximum_score: v.pipe(v.number(), v.integer()),
  minimum_risk: v.picklist(['UNKNOWN', 'LOW', 'MEDIUM', 'HIGH']),
  minimum_score: v.pipe(v.number(), v.integer()),
  name: v.string(),
  refresh: v.picklist(['1H', '6H', '12H', '1D', '7D', '30D', '90D', '180D', '365D']),
  self: v.string(),
  source: v.string(),
  time_ranges: v.array(v.string()),
  updated_at: v.pipe(v.number(), v.integer()),
  url: v.string(),
})

export type V1ModelsSourceSourceOutputSchema = v.InferOutput<
  typeof V1ModelsSourceSourceOutputSchema
>

export const SourceCollectionOutputSchema = v.object({
  self: v.string(),
  sources: v.array(V1ModelsSourceSourceOutputSchema),
})

export type SourceCollectionOutputSchema = v.InferOutput<typeof SourceCollectionOutputSchema>

export const SourceTimeRangeOutputSchema = v.object({
  items: v.pipe(v.number(), v.integer()),
  lapse: v.picklist(['1H', '6H', '12H', '1D', '7D', '30D', '90D', '180D', '365D']),
  risk: v.picklist(['UNKNOWN', 'LOW', 'MEDIUM', 'HIGH']),
  score: v.pipe(v.number(), v.integer()),
  self: v.string(),
  source: v.string(),
  updated_at: v.pipe(v.number(), v.integer()),
})

export type SourceTimeRangeOutputSchema = v.InferOutput<typeof SourceTimeRangeOutputSchema>

export const TokenOutputSchema = v.object({
  created_at: v.pipe(v.number(), v.integer()),
  last_minute_bucket_init_value: v.pipe(v.number(), v.integer()),
  last_minute_bucket_refill_ratio: v.pipe(v.number(), v.integer()),
  last_minute_bucket_refresh: v.pipe(v.number(), v.integer()),
  last_minute_bucket_value: v.pipe(v.number(), v.integer()),
  last_month_bucket_init_value: v.pipe(v.number(), v.integer()),
  last_month_bucket_refresh: v.pipe(v.number(), v.integer()),
  last_month_bucket_value: v.pipe(v.number(), v.integer()),
  region_id: v.string(),
  self: v.string(),
  status: v.picklist(['ENABLED', 'DISABLED']),
  updated_at: v.pipe(v.number(), v.integer()),
})

export type TokenOutputSchema = v.InferOutput<typeof TokenOutputSchema>

export const TypeOutputSchema = v.object({
  code: v.string(),
  description: v.string(),
  type: v.picklist(['INTERACTIVE', 'CRAWLER', 'UNKNOWN']),
})

export type TypeOutputSchema = v.InferOutput<typeof TypeOutputSchema>

export const UAOutputSchema = v.object({
  agent: v.string(),
  classification: v.picklist(['CRAWLER', 'CLIENT', 'UNKNOWN']),
  device: v.string(),
  engine: v.string(),
  family: v.string(),
  frequent: v.picklist(['COMMON', 'RARE', 'VERY_RARE', 'UNKNOWN']),
  latest: v.string(),
  os: v.string(),
  self: v.optional(v.string()),
  string: v.string(),
  type: v.string(),
  vendor: v.string(),
  version: v.string(),
})

export type UAOutputSchema = v.InferOutput<typeof UAOutputSchema>

export const UACollectionOutputSchema = v.object({
  results: v.array(UAOutputSchema),
  self: v.string(),
})

export type UACollectionOutputSchema = v.InferOutput<typeof UACollectionOutputSchema>

export const VendorOutputSchema = v.object({ code: v.string(), description: v.string() })

export type VendorOutputSchema = v.InferOutput<typeof VendorOutputSchema>
