import { Schema } from 'effect'

export const ActionSchema = Schema.Literals([
  'DROP',
  'FORWARD_DECAPSULATED',
  'FORWARD_AS_IS',
  'PASSTHROUGH',
  'DUPLICATED_DECAPSULATED',
  'DUPLICATE_AS_IS',
]).annotate({
  description:
    "'Identifies the action of the MEC host data plane, when a packet matches the trafficFilter.'",
})

export type ActionSchema = Schema.Schema.Type<typeof ActionSchema>

export const AlgorithmSchema = Schema.String.annotate({
  description:
    ' Name of the algorithm used to generate the checksum,  as defined in ETSI GS NFV-SOL 004. For example, SHA-256, SHA-512.',
})

export type AlgorithmSchema = Schema.Schema.Type<typeof AlgorithmSchema>

export const IpAddressTypeSchema = Schema.Literals(['IP_V6', 'IP_V4']).annotate({
  description: 'Specifies the IP address type',
})

export type IpAddressTypeSchema = Schema.Schema.Type<typeof IpAddressTypeSchema>

export const DNSRuleDescriptorSchema = Schema.Struct({
  dnsRuleId: Schema.String.annotate({ description: 'Identifies the DNS Rule' }),
  domainName: Schema.String.annotate({ description: 'FQDN of the DNS rule' }),
  ipAddress: Schema.String.annotate({ description: 'IP address given by the DNS rule' }),
  ipAddressType: IpAddressTypeSchema,
  ttl: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Time-to-live value' }),
  ),
})

export type DNSRuleDescriptorSchema = Schema.Schema.Type<typeof DNSRuleDescriptorSchema>

export const VirtualNetworkInterfaceRequirementsSchema = Schema.String

export type VirtualNetworkInterfaceRequirementsSchema = Schema.Schema.Type<
  typeof VirtualNetworkInterfaceRequirementsSchema
>

export const AppExternalCpdSchema = Schema.Struct({
  inherited_attributes: Schema.Struct({}).annotate({
    description: 'All attributes inherited from Cpd.',
  }),
  virtualNetworkInterfaceRequirements: Schema.optionalKey(
    Schema.Array(VirtualNetworkInterfaceRequirementsSchema)
      .check(Schema.isMinLength(0))
      .annotate({
        description:
          'Specifies requirements on a virtual network interface realizing the CPs instantiated from this CPD.',
      }),
  ),
})

export type AppExternalCpdSchema = Schema.Schema.Type<typeof AppExternalCpdSchema>

export const FeatureDependencySchema = Schema.Struct({
  featureName: Schema.String.annotate({
    description: 'The name of the feature, for example, UserApps, UEIdentity, etc.',
  }),
  version: Schema.String.annotate({ description: 'The version of the feature.' }),
})

export type FeatureDependencySchema = Schema.Schema.Type<typeof FeatureDependencySchema>

export const LatencyDescriptorSchema = Schema.Struct({
  maxLatency: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The value of the maximum latency in nano seconds tolerated by the MEC application. See note.',
  }),
})

export type LatencyDescriptorSchema = Schema.Schema.Type<typeof LatencyDescriptorSchema>

export const NotSpecifiedSchema = Schema.String

export type NotSpecifiedSchema = Schema.Schema.Type<typeof NotSpecifiedSchema>

export const CategoryRefSchema = Schema.Unknown.annotate({ description: 'See MEC011' })

export type CategoryRefSchema = Schema.Schema.Type<typeof CategoryRefSchema>

export const SerializerTypesSchema = Schema.String

export type SerializerTypesSchema = Schema.Schema.Type<typeof SerializerTypesSchema>

export const SecurityInfoSchema = Schema.Unknown.annotate({ description: 'See MEC011' })

export type SecurityInfoSchema = Schema.Schema.Type<typeof SecurityInfoSchema>

export const TransportTypesSchema = Schema.String

export type TransportTypesSchema = Schema.Schema.Type<typeof TransportTypesSchema>

export const TransportDescriptorSchema = Schema.Struct({
  protocol: Schema.String.annotate({
    description: 'The name of the protocol used. Shall be set to HTTP for a REST API.',
  }),
  security: SecurityInfoSchema,
  type: TransportTypesSchema,
  version: Schema.String.annotate({ description: 'The version of the protocol used.' }),
})

export type TransportDescriptorSchema = Schema.Schema.Type<typeof TransportDescriptorSchema>

export const TransportDependencySchema = Schema.Struct({
  labels: Schema.Array(Schema.String)
    .check(Schema.isMinLength(1))
    .annotate({
      description:
        'Set of labels that allow to define groups of transport bindings. The mechanism of the grouping is defined below this table.',
    }),
  serializers: Schema.Array(SerializerTypesSchema)
    .check(Schema.isMinLength(1))
    .annotate({
      description:
        'Information about the serializers in this transport binding, as defined in the SerializerTypes type in ETSI GS MEC 011 [i.4]. Support for at least one of the entries is required in conjunction with the transport.',
    }),
  transport: TransportDescriptorSchema,
})

export type TransportDependencySchema = Schema.Schema.Type<typeof TransportDependencySchema>

export const ServiceDependencySchema = Schema.Struct({
  requestedPermissions: Schema.optionalKey(
    Schema.Array(NotSpecifiedSchema)
      .check(Schema.isMinLength(0))
      .annotate({
        description:
          'Requested permissions regarding the access of the application to the service. See clause 8.2 of ETSI GS MEC 009 [4].\nThe format of this attribute is left for the data model design stage.',
      }),
  ),
  serCategory: Schema.optionalKey(CategoryRefSchema),
  serName: Schema.String.annotate({
    description: 'The name of the service, for example, RNIS, LocationService, etc.',
  }),
  serTransportDependencies: Schema.optionalKey(
    Schema.Array(TransportDependencySchema)
      .check(Schema.isMinLength(0))
      .annotate({
        description:
          'Indicates transport and serialization format dependencies of consuming the service. Defaults to REST + JSON if absent. See note.',
      }),
  ),
  version: Schema.String.annotate({ description: 'The version of the service.' }),
})

export type ServiceDependencySchema = Schema.Schema.Type<typeof ServiceDependencySchema>

export const SerNameSchema = Schema.String.annotate({
  description: 'The name of the service, for example, RNIS, LocationService, etc.',
})

export type SerNameSchema = Schema.Schema.Type<typeof SerNameSchema>

export const SerializersSchema = Schema.Array(SerializerTypesSchema)
  .check(Schema.isMinLength(1))
  .annotate({
    description:
      "'Information about the serializers in this binding, as defined in the SerializerTypes type in ETSI GS MEC 011 '",
  })

export type SerializersSchema = Schema.Schema.Type<typeof SerializersSchema>

export const TransportsSupportedSchema = Schema.StructWithRest(
  Schema.Struct({
    serializers: Schema.optionalKey(SerializersSchema),
    transport: Schema.optionalKey(TransportDescriptorSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['featureName', 'version'].every((key) => key in input)))
  .annotate({
    description:
      "'Indicates transports and serialization formats supported made available to the service-consuming application. Defaults to REST + JSON if absent.'",
  })

export type TransportsSupportedSchema = Schema.Schema.Type<typeof TransportsSupportedSchema>

export const SerVersionSchema = Schema.String.annotate({
  description: 'The version of the service.',
})

export type SerVersionSchema = Schema.Schema.Type<typeof SerVersionSchema>

export const ServiceDescriptorSchema = Schema.Struct({
  serCategory: Schema.optionalKey(CategoryRefSchema),
  serName: SerNameSchema,
  transportsSupported: Schema.optionalKey(TransportsSupportedSchema),
  version: SerVersionSchema,
}).annotate({
  description:
    "'The ServiceDescriptor data type describes a MEC service produced by a service-providing MEC application.'",
})

export type ServiceDescriptorSchema = Schema.Schema.Type<typeof ServiceDescriptorSchema>

export const InterfaceTypeSchema = Schema.Literals(['TUNNEL', 'MAC', 'IP']).annotate({
  description: 'Type of interface.',
})

export type InterfaceTypeSchema = Schema.Schema.Type<typeof InterfaceTypeSchema>

export const TunnelTypeSchema = Schema.Literals(['GTP-U', 'GRE']).annotate({
  description: 'Type of tunnel.',
})

export type TunnelTypeSchema = Schema.Schema.Type<typeof TunnelTypeSchema>

export const TunnelInfoSchema = Schema.Struct({
  tunnelDstAddress: Schema.String.annotate({ description: 'Destination address of the tunnel.' }),
  tunnelSpecificData: Schema.optionalKey(NotSpecifiedSchema),
  tunnelSrcAddress: Schema.String.annotate({ description: 'Source address of the tunnel.' }),
  tunnelType: TunnelTypeSchema,
})

export type TunnelInfoSchema = Schema.Schema.Type<typeof TunnelInfoSchema>

export const InterfaceDescriptorSchema = Schema.Struct({
  dstIPAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the interface type is IP, the destination address identifies the IP address of the destination. Only used for dstInterface.',
    }),
  ),
  dstMACAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the interface type is MAC, the destination address identifies the MAC address of the destination. Only used for dstInterface.',
    }),
  ),
  interfaceType: InterfaceTypeSchema,
  srcMACAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the interface type is MAC, the source address identifies the MAC address of the interface.',
    }),
  ),
  tunnelInfo: Schema.optionalKey(TunnelInfoSchema),
})

export type InterfaceDescriptorSchema = Schema.Schema.Type<typeof InterfaceDescriptorSchema>

export const FilterTypeSchema = Schema.Literals(['FLOW', 'PACKET']).annotate({
  description: 'Definition of filter type: per FLOW or PACKET',
})

export type FilterTypeSchema = Schema.Schema.Type<typeof FilterTypeSchema>

export const TrafficFilterSchema = Schema.Struct({
  dSCP: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Used to match all IPv4 packets that have the same DSCP.',
    }),
  ),
  dstAddress: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMinLength(0))
      .annotate({
        description:
          'A IP address or a range of IP addresses.For IPv4, the IP address could be an IP address plus mask, or an individual IP address, or a range of IP addresses.For IPv6, the IP address could be an IP prefix, or a range of IP prefixes.',
      }),
  ),
  dstPort: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'A port or a range of ports.' }),
  ),
  dstTunnelPort: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'Used for GTP tunnel based traffic rule.' }),
  ),
  protocol: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'Specify the protocol of the traffic filter.' }),
  ),
  qCI: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Used to match all packets that have the same QCI.',
    }),
  ),
  srcAddress: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMinLength(0))
      .annotate({
        description:
          'An IP address or a range of IP addresses.For IPv4, the IP address could be an IP address plus mask, or an individual IP address, or a range of IP addresses.For IPv6, the IP address could be an IP prefix, or a range of IP prefixes.',
      }),
  ),
  srcPort: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'A port or a range of ports.' }),
  ),
  srcTunnelAddress: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'Used for GTP tunnel based traffic rule.' }),
  ),
  srcTunnelPort: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'Used for GTP tunnel based traffic rule.' }),
  ),
  tC: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Used to match all IPv6 packets that have the same TC.',
    }),
  ),
  tag: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'Used for tag based traffic rule.' }),
  ),
  tgtTunnelAddress: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'Used for GTP tunnel based traffic rule.' }),
  ),
})

export type TrafficFilterSchema = Schema.Schema.Type<typeof TrafficFilterSchema>

export const TrafficRuleDescriptorSchema = Schema.Struct({
  action: ActionSchema,
  dstInterface: Schema.optionalKey(
    Schema.Array(InterfaceDescriptorSchema).check(Schema.isMinLength(0), Schema.isMaxLength(2)),
  ),
  filterType: FilterTypeSchema,
  priority: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Priority of this traffic rule. If traffic rule conflicts, the one with higher priority take precedence.',
  }),
  trafficFilter: Schema.Array(TrafficFilterSchema)
    .check(Schema.isMinLength(1))
    .annotate({
      description:
        'The filter used to identify specific flow/packets that need to be handled by the MEC host.',
    }),
  trafficRuleId: Schema.String.annotate({ description: 'Identifies the traffic rule.' }),
})

export type TrafficRuleDescriptorSchema = Schema.Schema.Type<typeof TrafficRuleDescriptorSchema>

export const ChangeAppInstanceStateOpConfigSchema = Schema.String.annotate({ description: 'NFV' })

export type ChangeAppInstanceStateOpConfigSchema = Schema.Schema.Type<
  typeof ChangeAppInstanceStateOpConfigSchema
>

export const SwImageDescriptorSchema = Schema.String.annotate({ description: 'Ref NFV' })

export type SwImageDescriptorSchema = Schema.Schema.Type<typeof SwImageDescriptorSchema>

export const TerminateAppInstanceOpConfigSchema = Schema.String.annotate({ description: 'NFV' })

export type TerminateAppInstanceOpConfigSchema = Schema.Schema.Type<
  typeof TerminateAppInstanceOpConfigSchema
>

export const VirtualComputeDescriptionSchema = Schema.String.annotate({ description: 'Ref NFV' })

export type VirtualComputeDescriptionSchema = Schema.Schema.Type<
  typeof VirtualComputeDescriptionSchema
>

export const VirtualStorageDescriptorSchema = Schema.String.annotate({ description: 'Ref NFV' })

export type VirtualStorageDescriptorSchema = Schema.Schema.Type<
  typeof VirtualStorageDescriptorSchema
>

export const AppDSchema = Schema.Struct({
  appDId: Schema.String.annotate({
    description:
      'Identifier of this MEC application descriptor. This attribute shall be globally unique. See note 1.',
  }),
  appDNSRule: Schema.optionalKey(
    Schema.Array(DNSRuleDescriptorSchema)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'Describes DNS rules the MEC application requires.' }),
  ),
  appDVersion: Schema.String.annotate({
    description: 'Identifies the version of the application descriptor.',
  }),
  appDescription: Schema.String.annotate({
    description: 'Human readable description of the MEC application.',
  }),
  appExtCpd: Schema.optionalKey(
    Schema.Array(AppExternalCpdSchema)
      .check(Schema.isMinLength(0))
      .annotate({
        description: 'Describes external interface(s) exposed by this MEC application.',
      }),
  ),
  appFeatureOptional: Schema.optionalKey(
    Schema.Array(FeatureDependencySchema)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'Describes features a MEC application may use if available.' }),
  ),
  appFeatureRequired: Schema.optionalKey(
    Schema.Array(FeatureDependencySchema)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'Describes features a MEC application requires to run.' }),
  ),
  appInfoName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human readable name for the MEC application.' }),
  ),
  appLatency: Schema.optionalKey(LatencyDescriptorSchema),
  appName: Schema.String.annotate({ description: 'Name to identify the MEC application.' }),
  appProvider: Schema.String.annotate({
    description: 'Provider of the application and of the AppD.',
  }),
  appServiceOptional: Schema.optionalKey(
    Schema.Array(ServiceDependencySchema)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'Describes services a MEC application may use if available.' }),
  ),
  appServiceProduced: Schema.optionalKey(
    Schema.Array(ServiceDescriptorSchema)
      .check(Schema.isMinLength(0))
      .annotate({
        description:
          'Describes services a MEC application is able to produce to the platform or other MEC applications. Only relevant for service-producing apps.',
      }),
  ),
  appServiceRequired: Schema.optionalKey(
    Schema.Array(ServiceDependencySchema)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'Describes services a MEC application requires to run.' }),
  ),
  appSoftVersion: Schema.String.annotate({
    description: 'Identifies the version of software of the MEC application.',
  }),
  appTrafficRule: Schema.optionalKey(
    Schema.Array(TrafficRuleDescriptorSchema)
      .check(Schema.isMinLength(0))
      .annotate({ description: 'Describes traffic rules the MEC application requires.' }),
  ),
  changeAppInstanceStateOpConfig: Schema.optionalKey(ChangeAppInstanceStateOpConfigSchema),
  mecVersion: Schema.Array(Schema.String)
    .check(Schema.isMinLength(1))
    .annotate({
      description:
        'Identifies version(s) of MEC system compatible with the MEC application described in this version of the AppD.',
    }),
  swImageDescriptor: SwImageDescriptorSchema,
  terminateAppInstanceOpConfig: Schema.optionalKey(TerminateAppInstanceOpConfigSchema),
  transportDependencies: Schema.optionalKey(
    Schema.Array(TransportDependencySchema)
      .check(Schema.isMinLength(0))
      .annotate({
        description:
          'Transports, if any, that this application requires to be provided by the platform. These transports will be used by the application to deliver services provided by this application. Only relevant for service-producing apps. See note 2.',
      }),
  ),
  virtualComputeDescriptor: VirtualComputeDescriptionSchema,
  virtualStorageDescriptor: Schema.optionalKey(
    Schema.Array(VirtualStorageDescriptorSchema)
      .check(Schema.isMinLength(0))
      .annotate({
        description:
          'Defines descriptors of virtual storage resources to be used by the MEC application.',
      }),
  ),
})

export type AppDSchema = Schema.Schema.Type<typeof AppDSchema>

export const AppDIdSchema = Schema.String.annotate({
  description:
    'Identifier of this MEC application descriptor. This attribute shall be globally unique.',
})

export type AppDIdSchema = Schema.Schema.Type<typeof AppDIdSchema>

export const AppDVersionSchema = Schema.String.annotate({
  description: 'Identifies the version of the application descriptor.',
})

export type AppDVersionSchema = Schema.Schema.Type<typeof AppDVersionSchema>

export const AppNameSchema = Schema.String.annotate({
  description: 'Name to identify the MEC application.',
})

export type AppNameSchema = Schema.Schema.Type<typeof AppNameSchema>

export const AppPkgNotificationTypeSchema = Schema.Literals([
  'AppPackageOnBoarded',
  'AppPacakgeEnabled',
  'AppPacakgeDisabled',
  'AppPackageDeleted',
]).annotate({ description: 'Discriminator for the different notification types' })

export type AppPkgNotificationTypeSchema = Schema.Schema.Type<typeof AppPkgNotificationTypeSchema>

export const AppPkgOperationalStateSchema = Schema.Literals(['ENABLED', 'DISABLED']).annotate({
  description:
    'Operational state of the onboarded application package: Ã¢â‚¬Â¢ENABLED: the application package can be used for instantiation of new application instances. Ã¢â‚¬Â¢DISABLED: the application package cannot be used for further application instantiation requests.',
})

export type AppPkgOperationalStateSchema = Schema.Schema.Type<typeof AppPkgOperationalStateSchema>

export const AppPkgSubscriptionTypeSchema = Schema.Literals([
  'AppPackageOnBoarding',
  'AppPacakgeOperationChange',
  'AppPackageDeletion',
]).annotate({ description: 'Subscribed notification type.' })

export type AppPkgSubscriptionTypeSchema = Schema.Schema.Type<typeof AppPkgSubscriptionTypeSchema>

export const AppPkgArtifactInfoSchema = Schema.Unknown.annotate({
  description:
    'Additional information of application package artifacts that are not application software images. Type is TBD',
})

export type AppPkgArtifactInfoSchema = Schema.Schema.Type<typeof AppPkgArtifactInfoSchema>

export const AppPkgFilterSchema = Schema.String.annotate({
  description:
    'The attribute-based filter is to filter application packages on which the query applies.',
})

export type AppPkgFilterSchema = Schema.Schema.Type<typeof AppPkgFilterSchema>

export const AppPkgIdSchema = Schema.String.annotate({
  description: 'Identifier of the onboarded application package.',
})

export type AppPkgIdSchema = Schema.Schema.Type<typeof AppPkgIdSchema>

export const LinkTypeSchema = Schema.Struct({
  href: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'URI referring to a resource',
  }),
})

export type LinkTypeSchema = Schema.Schema.Type<typeof LinkTypeSchema>

export const AppPkgInfoLinksSchema = Schema.Struct({
  appD: LinkTypeSchema,
  appPkgContent: LinkTypeSchema,
  self: LinkTypeSchema,
}).annotate({ description: 'Links to resources related to this resource.' })

export type AppPkgInfoLinksSchema = Schema.Schema.Type<typeof AppPkgInfoLinksSchema>

export const AppProviderSchema = Schema.String.annotate({
  description: 'Provider of the application and of the AppD.',
})

export type AppProviderSchema = Schema.Schema.Type<typeof AppProviderSchema>

export const AppSoftwareVersionSchema = Schema.String.annotate({
  description:
    'Software version of the application. This is updated when there is any change to the software in the onboarded application package.',
})

export type AppSoftwareVersionSchema = Schema.Schema.Type<typeof AppSoftwareVersionSchema>

export const HashSchema = Schema.String.annotate({
  description: "'String 1 The hexadecimal value of the checksum'",
})

export type HashSchema = Schema.Schema.Type<typeof HashSchema>

export const ChecksumSchema = Schema.Struct({
  algorithm: AlgorithmSchema,
  hash: HashSchema,
}).annotate({ description: '' })

export type ChecksumSchema = Schema.Schema.Type<typeof ChecksumSchema>

export const OnboardingStateSchema = Schema.Literals([
  'CREATED',
  'UPLOADING',
  'PROCESSING',
  'ONBOARDED',
]).annotate({ description: 'Onboarding state of application package' })

export type OnboardingStateSchema = Schema.Schema.Type<typeof OnboardingStateSchema>

export const AppPkgSWImageInfoSchema = Schema.Unknown.annotate({
  description: 'Information of application software image in application package. Type is TBD',
})

export type AppPkgSWImageInfoSchema = Schema.Schema.Type<typeof AppPkgSWImageInfoSchema>

export const UsageStateSchema = Schema.Literals(['IN_USE', 'NOT_IN_USE']).annotate({
  description: 'Usage state of the onboarded instance of the application package',
})

export type UsageStateSchema = Schema.Schema.Type<typeof UsageStateSchema>

export const KeyValuePairsSchema = Schema.Unknown.annotate({
  description:
    "'This data type represents a list of key-value pairs. The order of the pairs in the list is not significant. In JSON, a set of key-value pairs is represented as an object. It shall comply with the provisions defined in clause 4 of IETF RFC 8259'",
})

export type KeyValuePairsSchema = Schema.Schema.Type<typeof KeyValuePairsSchema>

export const AppPkgInfoSchema = Schema.Struct({
  _links: AppPkgInfoLinksSchema,
  additionalArtifacts: Schema.optionalKey(AppPkgArtifactInfoSchema),
  appDId: AppDIdSchema,
  appDVersion: AppDVersionSchema,
  appName: AppNameSchema,
  appProvider: Schema.optionalKey(AppProviderSchema),
  appSoftwareVersion: AppSoftwareVersionSchema,
  checksum: ChecksumSchema,
  id: AppPkgIdSchema,
  onboardingState: OnboardingStateSchema,
  operationalState: AppPkgOperationalStateSchema,
  softwareImages: AppPkgSWImageInfoSchema,
  usageState: UsageStateSchema,
  userDefinedData: Schema.optionalKey(KeyValuePairsSchema),
}).annotate({
  description:
    "'The data type AppPkgInfo represents the parameters for an application package resource'",
})

export type AppPkgInfoSchema = Schema.Schema.Type<typeof AppPkgInfoSchema>

export const AppPkgInfoModificationsSchema = Schema.Struct({
  operationState: Schema.Literals(['DISABLED', 'ENABLED']),
}).annotate({
  description:
    "'The data type represents the operational state for an application package resource'",
})

export type AppPkgInfoModificationsSchema = Schema.Schema.Type<typeof AppPkgInfoModificationsSchema>

export const AppPkgNotificationLinksSchema = Schema.Struct({
  subscription: LinkTypeSchema,
}).annotate({ description: 'Links to resources related to this resource.' })

export type AppPkgNotificationLinksSchema = Schema.Schema.Type<typeof AppPkgNotificationLinksSchema>

export const AppPkgNotificationIdSchema = Schema.String.annotate({ description: "''" })

export type AppPkgNotificationIdSchema = Schema.Schema.Type<typeof AppPkgNotificationIdSchema>

export const SubscriptionIdSchema = Schema.String.annotate({
  description: 'Identifier of the subscription related to this notification.',
})

export type SubscriptionIdSchema = Schema.Schema.Type<typeof SubscriptionIdSchema>

export const TimeStampSchema = Schema.Struct({
  nanoSeconds: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The nanoseconds part of the Time. Time is defined as Unix-time since January 1, 1970, 00:00:00 UTC.',
  }),
  seconds: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The seconds part of the Time. Time is defined as Unix-time since January 1, 1970, 00:00:00 UTC.',
  }),
})

export type TimeStampSchema = Schema.Schema.Type<typeof TimeStampSchema>

export const AppPkgNotificationSchema = Schema.Struct({
  _links: AppPkgNotificationLinksSchema,
  appDId: AppDIdSchema,
  appPkgId: AppPkgIdSchema,
  id: AppPkgNotificationIdSchema,
  notificationType: AppPkgNotificationTypeSchema,
  operationalState: Schema.Literals(['DISABLED', 'ENABLED']),
  subscriptionId: SubscriptionIdSchema,
  timeStamp: TimeStampSchema,
}).annotate({
  description:
    "'This data type represents an application package management notification for informing the subscribers about onboarding application package resources. The notification is triggered when a new application package is onboarded'",
})

export type AppPkgNotificationSchema = Schema.Schema.Type<typeof AppPkgNotificationSchema>

export const CallbackUriSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
).annotate({ description: 'The URI of the endpoint for the notification to be sent to.' })

export type CallbackUriSchema = Schema.Schema.Type<typeof CallbackUriSchema>

export const SubsctiptionTypeAppPkgSchema = Schema.Literals([
  'AppPackageOnBoarding',
  'AppPacakgeOperationChange',
  'AppPackageDeletion',
]).annotate({ description: "'Subscribed notification type'" })

export type SubsctiptionTypeAppPkgSchema = Schema.Schema.Type<typeof SubsctiptionTypeAppPkgSchema>

export const AppPkgSubscriptionSchema = Schema.Struct({
  appPkgFilter: Schema.optionalKey(Schema.Array(AppPkgFilterSchema)),
  callbackUri: CallbackUriSchema,
  subsctiptionType: SubsctiptionTypeAppPkgSchema,
}).annotate({
  description:
    '\'The data type represents the input parameters of "subscription operation" to notification of application package management for the onboarding, or operational state change of application package.\'',
})

export type AppPkgSubscriptionSchema = Schema.Schema.Type<typeof AppPkgSubscriptionSchema>

export const AppPkgSubscriptionInfoLinksSchema = Schema.Struct({ self: LinkTypeSchema }).annotate({
  description: 'Links to resources related to this resource.',
})

export type AppPkgSubscriptionInfoLinksSchema = Schema.Schema.Type<
  typeof AppPkgSubscriptionInfoLinksSchema
>

export const AppPkgSubscriptionInfoIdSchema = Schema.String.annotate({ description: "''" })

export type AppPkgSubscriptionInfoIdSchema = Schema.Schema.Type<
  typeof AppPkgSubscriptionInfoIdSchema
>

export const AppPkgSubscriptionInfoSchema = Schema.Struct({
  _links: AppPkgSubscriptionInfoLinksSchema,
  callbackUri: CallbackUriSchema,
  id: AppPkgSubscriptionInfoIdSchema,
  subscriptionType: AppPkgSubscriptionTypeSchema,
}).annotate({
  description:
    "'The data type represents a subscription to notification of application package management for the onboarding, or operational state change of application package'",
})

export type AppPkgSubscriptionInfoSchema = Schema.Schema.Type<typeof AppPkgSubscriptionInfoSchema>

export const HrefSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
).annotate({ description: 'The URI referring to the subscription.' })

export type HrefSchema = Schema.Schema.Type<typeof HrefSchema>

export const SubscriptionsAppPkgSubscriptionSchema = Schema.Struct({
  href: HrefSchema,
  subsctiptionType: SubsctiptionTypeAppPkgSchema,
}).annotate({
  description:
    '\'The data type represents the input parameters of "subscription operation" to notification of application package management for the onboarding, or operational state change of application package.\'',
})

export type SubscriptionsAppPkgSubscriptionSchema = Schema.Schema.Type<
  typeof SubscriptionsAppPkgSubscriptionSchema
>

export const AppPkgSubscriptionLinkListLinksSchema = Schema.Struct({
  self: LinkTypeSchema,
  subscriptions: Schema.optionalKey(Schema.Array(SubscriptionsAppPkgSubscriptionSchema)),
}).annotate({ description: 'Links to resources related to this resource.' })

export type AppPkgSubscriptionLinkListLinksSchema = Schema.Schema.Type<
  typeof AppPkgSubscriptionLinkListLinksSchema
>

export const AppPkgSubscriptionLinkListSchema = Schema.Struct({
  _links: AppPkgSubscriptionLinkListLinksSchema,
}).annotate({
  description:
    "'The data type represents a subscription link list of notification on application package management'",
})

export type AppPkgSubscriptionLinkListSchema = Schema.Schema.Type<
  typeof AppPkgSubscriptionLinkListSchema
>

export const URISchema = Schema.String

export type URISchema = Schema.Schema.Type<typeof URISchema>

export const CreateAppPkgSchema = Schema.Struct({
  appPkgName: Schema.String.annotate({
    description: 'Name of the application package to be onboarded.',
  }),
  appPkgPath: URISchema,
  appPkgVersion: Schema.String.annotate({
    description:
      'Version of the application package to be onboarded.\nThe appPkgName with appPkgVersion can be used to uniquely identify the application package.',
  }),
  appProvider: Schema.optionalKey(
    Schema.String.annotate({
      description: "The provider's name of the application package to be onboarded.",
    }),
  ),
  checksum: ChecksumSchema,
  userDefinedData: Schema.optionalKey(KeyValuePairsSchema),
})

export type CreateAppPkgSchema = Schema.Schema.Type<typeof CreateAppPkgSchema>

export const ProblemDetailsSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable explanation specific to this occurrence of the problem',
    }),
  ),
  instance: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'A URI reference that identifies the specific occurrence of the problem',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'The HTTP status code for this occurrence of the problem',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'A short, human-readable summary of the problem type' }),
  ),
  type: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'A URI reference according to IETF RFC 3986 that identifies the problem type',
    }),
  ),
})

export type ProblemDetailsSchema = Schema.Schema.Type<typeof ProblemDetailsSchema>
