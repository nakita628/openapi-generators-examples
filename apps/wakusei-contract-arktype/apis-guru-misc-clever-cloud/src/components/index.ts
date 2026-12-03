import { type } from 'arktype'

export const FeatureSchema = type({
  name: type('string').describe('The name of the properties'),
  type: type('string').describe('The type of the feature'),
  value: type('string').describe('The value of the feature'),
})

export type FeatureSchema = typeof FeatureSchema.infer

export const PlanSchema = type({
  features: type(FeatureSchema).array().describe('The list of the feature in the addon'),
  id: type('string').describe('`plan_${uuid}`'),
  name: type('string').describe('Name of the pan'),
  price: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  slug: 'string',
})

export type PlanSchema = typeof PlanSchema.infer

export const ProviderSchema = type({
  analyticsId: type('string').describe('The id of the analytics page link to this addon'),
  canUpgrade: type('boolean').describe('Can the addon be upgraded'),
  'features?': type(FeatureSchema).array(),
  googlePlusName: type('string').describe(
    'The name of the google + page link to this addon (could be empty)',
  ),
  id: type('string').describe('The id of the provider'),
  logoUrl: type('string').describe("The url of the addon's logo"),
  longDesc: type('string').describe('A less concise description of the addon'),
  name: 'string',
  openInNewTab: type('boolean').describe('Does the addon panel need to be open in a new tab'),
  'plans?': type(PlanSchema).array(),
  regions: type('string[]').describe('The differents regions where the addon is available'),
  shortDesc: type('string').describe('A short description of the addon'),
  status: type('string').describe('The status of this addon (RELEASE, BETA, ...)'),
  supportEmail: type('string').describe('The mail to contact in case of issue with this addon'),
  twitterName: type('string').describe(
    'The name of the user to contact on twitter for this addon (could be empty)',
  ),
  website: type('string').describe(
    'The website of the provider. If the addon is developped by clever-cloud, the site is "http://www.clever-cloud.com/"',
  ),
}).describe('A provider')

export type ProviderSchema = typeof ProviderSchema.infer

export const AddonSchema = type({
  configKeys: type('string[]').describe('Environments variables link to the addon.'),
  creationDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The creation timestamp of the addon'),
  id: type('string').describe('`addon_${uuid}`'),
  name: 'string',
  plan: PlanSchema,
  provider: ProviderSchema,
  realId: type('string').describe('`${provider}_${uuid2}`'),
  region: 'string',
}).describe('An addon')

export type AddonSchema = typeof AddonSchema.infer

export const AddonConfigProviderViewSchema = type('unknown')

export type AddonConfigProviderViewSchema = typeof AddonConfigProviderViewSchema.infer

export const AddonMigrationSchema = type({
  'addon_id?': 'string',
  'callback_url?': 'string',
  'database?': 'string',
  'database_user?': 'string',
  'dump_restore_finished_date?': 'string',
  'dump_restore_start_date?': 'string',
  'end_date?': 'string',
  'exit_message?': 'string',
  'hostname?': 'string',
  'id?': 'string',
  'kind?': 'string',
  'last_state_update_date?': 'string',
  'new_cluster_id?': 'string',
  'new_cluster_label?': 'string',
  'new_instance_id?': 'string',
  'new_plan?': 'string',
  'new_recipient_hostname?': 'string',
  'new_zone?': 'string',
  'old_cluster_id?': 'string',
  'old_cluster_label?': 'string',
  'old_instance_id?': 'string',
  'old_plan?': 'string',
  'old_recipient_hostname?': 'string',
  'old_zone?': 'string',
  'port?': 'number',
  'request_date?': 'string',
  'state?': 'string',
})

export type AddonMigrationSchema = typeof AddonMigrationSchema.infer

export const AddonProviderSsoSchema = type({ macaroon: 'string', url: 'string' })

export type AddonProviderSsoSchema = typeof AddonProviderSsoSchema.infer

export const FlavorSchema = type({
  'available?': 'boolean',
  cpus: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'disk?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  mem: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'microservice?': 'boolean',
  name: 'string',
  'nice?': 'number',
  price: 'number',
})

export type FlavorSchema = typeof FlavorSchema.infer

export const AppInstanceSchema = type({
  'appId?': 'string',
  'appPort?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'commit?': 'string',
  'deployNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'flavor?': FlavorSchema,
  'id?': 'string',
  'ip?': 'string',
  'state?': 'string',
})

export type AppInstanceSchema = typeof AppInstanceSchema.infer

export const DeploymentSchema = type({
  'httpUrl?': 'string',
  repoState: 'string',
  shutdownable: 'boolean',
  type: 'string',
  url: 'string',
})

export type DeploymentSchema = typeof DeploymentSchema.infer

export const MapSchema = type({})

export type MapSchema = typeof MapSchema.infer

export const VariantSchema = type({
  deployType: 'string',
  id: 'string',
  logo: 'string',
  name: 'string',
  slug: 'string',
})

export type VariantSchema = typeof VariantSchema.infer

export const InstanceSchema = type({
  'buildFlavor?': FlavorSchema,
  'comingSoon?': 'boolean',
  defaultEnv: MapSchema,
  'defaultFlavor?': FlavorSchema,
  'deployments?': 'string[]',
  'description?': 'string',
  'enabled?': 'boolean',
  flavors: type(FlavorSchema).array(),
  instanceAndVersion: 'string',
  maxAllowedInstances: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  maxFlavor: FlavorSchema,
  maxInstances: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  minFlavor: FlavorSchema,
  minInstances: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string',
  'tags?': 'string[]',
  type: 'string',
  variant: VariantSchema,
  version: 'string',
})

export type InstanceSchema = typeof InstanceSchema.infer

export const VhostSchema = type({ fqdn: 'string' })

export type VhostSchema = typeof VhostSchema.infer

export const ApplicationSchema = type({
  archived: 'boolean',
  branch: 'string',
  buildFlavor: FlavorSchema,
  cancelOnPush: 'boolean',
  commitId: 'string',
  creationDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  deployUrl: 'string',
  deployment: DeploymentSchema,
  description: 'string',
  favourite: 'boolean',
  homogeneous: 'boolean',
  id: 'string',
  instance: InstanceSchema,
  last_deploy: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  name: 'string',
  ownerId: 'string',
  separateBuild: 'boolean',
  state: 'string',
  stickySessions: 'boolean',
  vhosts: type(VhostSchema).array(),
  webhookSecret: 'string',
  webhookUrl: 'string',
  zone: type('string').describe('`par` ou `mtl`'),
})

export type ApplicationSchema = typeof ApplicationSchema.infer

export const URLSchema = type({ url: 'string' }).describe('Must be a valid HTTP URL')

export type URLSchema = typeof URLSchema.infer

export const AvatarSchema = type({
  source: type({
    source: type('string').describe('github or gravatar'),
    value: URLSchema,
  }).describe(''),
}).describe(
  'If you want to upload an image from your computer, send the image in the body of the request without anything else.',
)

export type AvatarSchema = typeof AvatarSchema.infer

export const BodySchema = type({ body: 'string' })

export type BodySchema = typeof BodySchema.infer

export const ChangePasswordSchema = type({ newPassword: 'string', oldPassword: 'string' })

export type ChangePasswordSchema = typeof ChangePasswordSchema.infer

export const ConsoSchema = type({
  appId: 'string',
  conso: type({ conso: type('string').describe('One day consumption'), date: 'string' }),
})

export type ConsoSchema = typeof ConsoSchema.infer

export const ConsumerRightsSchema = type({
  'access_bills?': 'boolean',
  'access_consumption_statistics?': 'boolean',
  'access_credit_count?': 'boolean',
  'access_organisations?': 'boolean',
  'access_organisations_bills?': 'boolean',
  'access_organisations_consumption_statistics?': 'boolean',
  'access_organisations_credit_count?': 'boolean',
  'access_personal_information?': 'boolean',
  'almighty?': 'boolean',
  'manage_applications?': 'boolean',
  'manage_organisations?': 'boolean',
  'manage_organisations_applications?': 'boolean',
  'manage_organisations_members?': 'boolean',
  'manage_organisations_services?': 'boolean',
  'manage_personal_information?': 'boolean',
  'manage_services?': 'boolean',
  'manage_ssh_keys?': 'boolean',
})

export type ConsumerRightsSchema = typeof ConsumerRightsSchema.infer

export const ConsumerSchema = type({
  baseUrl: 'string',
  description: 'string',
  'key?': 'string',
  name: 'string',
  'picture?': 'string',
  rights: ConsumerRightsSchema,
  url: 'string',
})

export type ConsumerSchema = typeof ConsumerSchema.infer

export const CountrySchema = type({
  code: type('string').describe('Code ISO 3166'),
  name: 'string',
})

export type CountrySchema = typeof CountrySchema.infer

export const CreditsSchema = type({
  count: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  dropPrice: type({
    currency: 'string',
    value: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  }),
  ownerId: 'string',
})

export type CreditsSchema = typeof CreditsSchema.infer

export const DeploymentViewSchema = type({
  action: 'string',
  'author?': type({ id: 'string', name: 'string' }),
  cause: 'string',
  commit: 'string',
  date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  instances: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  state: 'string',
  uuid: 'string',
})

export type DeploymentViewSchema = typeof DeploymentViewSchema.infer

export const DeploymentSummarySchema = type({ '{app_id}?': type(DeploymentViewSchema).array() })

export type DeploymentSummarySchema = typeof DeploymentSummarySchema.infer

export const WannabeEnvSchema = type({ name: 'string', value: 'string' })

export type WannabeEnvSchema = typeof WannabeEnvSchema.infer

export const EnvSchema = type({
  addon_id: 'string',
  addon_name: 'string',
  env: type(WannabeEnvSchema).array(),
  provider_id: 'string',
})

export type EnvSchema = typeof EnvSchema.infer

export const EnvVarSchema = type('unknown')

export type EnvVarSchema = typeof EnvVarSchema.infer

export const ErrorSchema = type({
  'id?': type('number').describe(
    'Unique numeric id of this error type. Eg. id = 10 is "Serialization failed".',
  ),
  'message?': type('string').describe('Description of the error.'),
  'type?': type('string').describe('Value should be "error"'),
})

export type ErrorSchema = typeof ErrorSchema.infer

export const Function1RequestContextFutureRouteResultSchema = type('unknown')

export type Function1RequestContextFutureRouteResultSchema =
  typeof Function1RequestContextFutureRouteResultSchema.infer

export const KeySchema = type({
  fingerprint: 'string',
  key: 'string',
  name: type('string').describe(''),
})

export type KeySchema = typeof KeySchema.infer

export const LinkedAppEnvSchema = type({
  app_id: 'string',
  app_name: 'string',
  env: type(WannabeEnvSchema).array(),
})

export type LinkedAppEnvSchema = typeof LinkedAppEnvSchema.infer

export const ListEnvSchema = type({ 'name?': 'string', 'value?': 'string' })

export type ListEnvSchema = typeof ListEnvSchema.infer

export const Schema1Schema = type({
  job: 'string',
  member: type({ 'avatar?': 'string', email: 'string', id: 'string', 'name?': 'string' }),
  role: 'string',
})

export type Schema1Schema = typeof Schema1Schema.infer

export const MemberSchema = Schema1Schema

export type MemberSchema = typeof MemberSchema.infer

export const NetworkGroupSchema = type('unknown')

export type NetworkGroupSchema = typeof NetworkGroupSchema.infer

export const OVDHttpRequestContextSchema = type('unknown')

export type OVDHttpRequestContextSchema = typeof OVDHttpRequestContextSchema.infer

export const OrganisationSchema = type({
  VAT: 'string',
  address: 'string',
  avatar: 'string',
  city: 'string',
  company: 'string',
  country: 'string',
  description: 'string',
  id: 'string',
  name: 'string',
  vatState: 'string',
  zipcode: 'string',
})

export type OrganisationSchema = typeof OrganisationSchema.infer

export const PaymentDataSchema = type({
  'deviceData?': 'string',
  token: 'string',
  type: "'NEW_CARD' | 'EXISTING_CARD'",
})

export type PaymentDataSchema = typeof PaymentDataSchema.infer

export const PaymentProviderSchema = type({
  comingSoon: 'boolean',
  imgUrl: 'string',
  name: 'string',
  title: 'string',
})

export type PaymentProviderSchema = typeof PaymentProviderSchema.infer

export const PeerSchema = type('unknown')

export type PeerSchema = typeof PeerSchema.infer

export const ProvisionRequestSchema = type('unknown')

export type ProvisionRequestSchema = typeof ProvisionRequestSchema.infer

export const RightsSchema = type({ description: 'string', name: 'string' })

export type RightsSchema = typeof RightsSchema.infer

export const SecretSchema = type({ secret: 'string', value: 'string' })

export type SecretSchema = typeof SecretSchema.infer

export const SsoSchema = type({
  email: 'string',
  id: 'string',
  'nav-data': 'string',
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  token: 'string',
  url: 'string',
})

export type SsoSchema = typeof SsoSchema.infer

export const SummarySchema = type({
  organisations: type(
    type({
      'addons?': type(
        type({ 'id?': 'string', 'logoUrl?': 'string', 'name?': 'string', 'providerId?': 'string' }),
      ).array(),
      'applications?': type(
        type({
          'archived?': 'boolean',
          'commit?': 'string',
          'id?': 'string',
          'instanceType?': 'string',
          'instanceVariant?': 'string',
          'name?': 'string',
          'state?': 'string',
          'variantSlug?': 'string',
        }),
      ).array(),
      'avatar?': 'string',
      'consumers?': type(
        type({ 'key?': 'string', 'name?': 'string', 'picture?': 'string' }),
      ).array(),
      'id?': 'string',
      'name?': 'string',
      'providers?': 'string[]',
      'role?': 'string',
    }),
  ).array(),
  user: type({
    addons: type(
      type({ 'id?': 'string', 'logoUrl?': 'string', 'name?': 'string', 'providerId?': 'string' }),
    ).array(),
    admin: 'boolean',
    applications: type(
      type({
        'archived?': 'boolean',
        'commit?': 'string',
        'id?': 'string',
        'instanceType?': 'string',
        'instanceVariant?': 'string',
        'name?': 'string',
        'state?': 'string',
        'variantSlug?': 'string',
      }),
    ).array(),
    avatar: 'string',
    'consumers?': type(type({ 'key?': 'string', 'name?': 'string', 'picture?': 'string' })).array(),
    id: 'string',
    lang: 'string',
    name: 'string',
  }),
})

export type SummarySchema = typeof SummarySchema.infer

export const SupernovaInstanceViewSchema = type({
  'appId?': type('string').describe('Identifier of running app/add-on'),
  appPort: type('number').describe("Port of the HV that's redirected to 8080 on VM"),
  'commitId?': 'string',
  'createdAt?': type('number').describe('Integer unix timestamp'),
  'deployId?': 'string',
  'deployNumber?': 'number',
  'displayName?': type('string').describe(
    'Generated PokéName. This name is generated from the uuid.',
  ),
  flavor: type({
    'cpus?': 'number',
    'mem?': 'number',
    'name?': type('string').describe('Name of flavor. For indication only.'),
    'price?': 'number',
  }).describe('The instance "flavor": memory, cpu, disk size…'),
  hv: type('string').describe('String name of hv.'),
  image: type('string').describe('Base system image. E.g. java-20181030, node-20180912…'),
  'instanceNumber?': 'number',
  'internalIP?': 'string',
  ip: type('string').describe('Public IP of the HV'),
  'ownerId?': type('string').describe('Identifier of the owner of the app/add-on running'),
  source: type('string').describe('Who/what started this instance? E.g. "app", "cli"'),
  'sshPort?': type('number').describe("Port of the HV that's redirected to 22 on VM"),
  'state?': 'string',
  uuid: 'string',
  zabbixPort: type('number').describe("Port of the HV that's redirected to 10050 on VM"),
  'zone?': 'string',
})

export type SupernovaInstanceViewSchema = typeof SupernovaInstanceViewSchema.infer

export const TokenSchema = type({
  consumer: ConsumerSchema,
  creationDate: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  lastUtilisation: 'string',
  rights: RightsSchema,
  token: 'string',
})

export type TokenSchema = typeof TokenSchema.infer

export const TransactionIdSchema = type({
  transactionId: type('string').describe('The transaction Id'),
}).describe('A simple transaction id')

export type TransactionIdSchema = typeof TransactionIdSchema.infer

export const UserSchema = type({
  address: type('string').describe('The address of the user'),
  admin: type('boolean').describe('Is the user an administrator ?'),
  avatar: type('string').describe("The location of the user's avatar"),
  canPay: type('boolean').describe('Does the user can pay ?'),
  city: type('string').describe('The city of the user'),
  country: type('string').describe('The country of the user'),
  creationDate: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The creation timestamp of the user'),
  email: type('string').describe('The email of the user'),
  emailValidated: type('boolean').describe('Does the user email is validate'),
  'hasPassword?': 'boolean',
  id: type('string').describe('The id of the user : `user_${uuid}`'),
  lang: type('string').describe('The lang of the user'),
  name: type('string').describe('The name of the user'),
  oauthApps: type('string[]').describe('The list of token oauth'),
  phone: type('string').describe('The phone of the user'),
  'preferredMFA?': 'string',
  zipcode: type('string').describe('The zipcode of the user'),
}).describe('A user representation')

export type UserSchema = typeof UserSchema.infer

export const WannabeAddonSchema = type({
  name: 'string',
  payment: PaymentDataSchema,
  plan: 'string',
  providerId: type('string').describe(''),
  region: 'string',
})

export type WannabeAddonSchema = typeof WannabeAddonSchema.infer

export const WannabeAddonBillingSchema = type({ cost: 'number' })

export type WannabeAddonBillingSchema = typeof WannabeAddonBillingSchema.infer

export const WannabeAddonProviderAPIUrlSchema = type({ base_url: 'string', sso_url: 'string' })

export type WannabeAddonProviderAPIUrlSchema = typeof WannabeAddonProviderAPIUrlSchema.infer

export const WannabeAddonProviderAPISchema = type({
  config_vars: 'string[]',
  password: 'string',
  'production?': WannabeAddonProviderAPIUrlSchema,
  'regions?': 'string[]',
  sso_salt: 'string',
  'test?': WannabeAddonProviderAPIUrlSchema,
})

export type WannabeAddonProviderAPISchema = typeof WannabeAddonProviderAPISchema.infer

export const WannabeAddonProviderSchema = type({
  api: WannabeAddonProviderAPISchema,
  id: 'string',
  name: 'string',
})

export type WannabeAddonProviderSchema = typeof WannabeAddonProviderSchema.infer

export const WannabeOauthAppSchema = type({ 'name?': 'string', 'owner?': 'string' })

export type WannabeOauthAppSchema = typeof WannabeOauthAppSchema.infer

export const WannabeApplicationSchema = type({
  'archived?': 'boolean',
  'cancelOnPush?': 'boolean',
  deploy: 'string',
  'description?': 'string',
  enabled: 'boolean',
  'favourite?': 'boolean',
  'homogeneous?': 'boolean',
  'instanceType?': 'string',
  'instanceVariant?': 'string',
  'instanceVersion?': 'string',
  'maxFlavor?': 'string',
  maxInstances: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'minFlavor?': 'string',
  minInstances: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  name: 'string',
  'oauthApp?': WannabeOauthAppSchema,
  'oauthAppId?': 'string',
  'oauthService?': 'string',
  'separateBuild?': 'boolean',
  'shutdownable?': 'boolean',
  'stickySessions?': 'boolean',
  'tags?': 'string[]',
  zone: 'string',
})

export type WannabeApplicationSchema = typeof WannabeApplicationSchema.infer

export const WannabeConsumerSchema = type({
  baseUrl: URLSchema,
  'description?': 'string',
  name: 'string',
  'picture?': type('string').describe(''),
  rights: type({ activated: 'boolean', right: 'string' }),
  url: URLSchema,
})

export type WannabeConsumerSchema = typeof WannabeConsumerSchema.infer

export const WannabeEnvVarSchema = type('unknown')

export type WannabeEnvVarSchema = typeof WannabeEnvVarSchema.infer

export const WannabeExternalPeerSchema = type('unknown')

export type WannabeExternalPeerSchema = typeof WannabeExternalPeerSchema.infer

export const WannabeFeatureSchema = type({
  name: 'string',
  type: type('string').describe('BOOLEAN, INTERVAL, FILESIZE, NUMBER, PERCENTAGE'),
})

export type WannabeFeatureSchema = typeof WannabeFeatureSchema.infer

export const Schema2Schema = type({ email: 'string', 'job?': 'string', role: 'string' })

export type Schema2Schema = typeof Schema2Schema.infer

export const WannabeMemberSchema = Schema2Schema

export type WannabeMemberSchema = typeof WannabeMemberSchema.infer

export const WannabeNetworkGroupSchema = type('unknown')

export type WannabeNetworkGroupSchema = typeof WannabeNetworkGroupSchema.infer

export const WannabeOrganisationSchema = type({
  'VAT?': 'string',
  'address?': type('string').describe('The address of the organisation.'),
  'city?': type('string').describe('The city of the organisation.'),
  'company?': type('string').describe("The company's name of the organisation."),
  'country?': type('string').describe('The country of the organisation.'),
  description: type('string').describe('The description of the organisation.'),
  name: type('string').describe('The name of the organisation.'),
  'zipcode?': type('string').describe("The zipcode of the city's organisation."),
})

export type WannabeOrganisationSchema = typeof WannabeOrganisationSchema.infer

export const WannabePlanFeatureSchema = type({ name: 'string', type: 'string', value: 'string' })

export type WannabePlanFeatureSchema = typeof WannabePlanFeatureSchema.infer

export const WannabePlanSchema = type({
  features: type(WannabePlanFeatureSchema).array(),
  name: 'string',
  price: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  slug: 'string',
})

export type WannabePlanSchema = typeof WannabePlanSchema.infer

export const WannabeUserSchema = type({
  'address?': 'string',
  'city?': 'string',
  'country?': 'string',
  email: type('string').describe(''),
  'lang?': 'string',
  'name?': 'string',
  password: 'string',
  'phone?': 'string',
  terms: 'boolean',
  'zipcode?': 'string',
}).describe('')

export type WannabeUserSchema = typeof WannabeUserSchema.infer

export const WireGuardConfigurationSchema = type('unknown')

export type WireGuardConfigurationSchema = typeof WireGuardConfigurationSchema.infer

export const ZoneSchema = type({
  correspondingRegion: 'string',
  internal: 'boolean',
  name: 'string',
})

export type ZoneSchema = typeof ZoneSchema.infer
