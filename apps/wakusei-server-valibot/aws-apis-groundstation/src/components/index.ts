import * as v from 'valibot'

export const UuidSchema = v.pipe(
  v.string(),
  v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type UuidSchema = v.InferOutput<typeof UuidSchema>

export const ContactIdResponseSchema = v.pipe(
  v.partial(
    v.object({
      contactId: v.intersect([UuidSchema, v.pipe(v.any(), v.description('UUID of a contact.'))]),
    }),
  ),
  v.description('<p/>'),
)

export type ContactIdResponseSchema = v.InferOutput<typeof ContactIdResponseSchema>

export const InvalidParameterExceptionSchema = v.any()

export type InvalidParameterExceptionSchema = v.InferOutput<typeof InvalidParameterExceptionSchema>

export const DependencyExceptionSchema = v.any()

export type DependencyExceptionSchema = v.InferOutput<typeof DependencyExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundExceptionSchema = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ConfigArnSchema = v.string()

export type ConfigArnSchema = v.InferOutput<typeof ConfigArnSchema>

export const StringSchema = v.string()

export type StringSchema = v.InferOutput<typeof StringSchema>

export const ConfigCapabilityTypeSchema = v.picklist([
  'antenna-downlink',
  'antenna-downlink-demod-decode',
  'antenna-uplink',
  'dataflow-endpoint',
  'tracking',
  'uplink-echo',
  's3-recording',
])

export type ConfigCapabilityTypeSchema = v.InferOutput<typeof ConfigCapabilityTypeSchema>

export const ConfigIdResponseSchema = v.pipe(
  v.partial(
    v.object({
      configArn: v.intersect([
        ConfigArnSchema,
        v.pipe(v.any(), v.description('ARN of a <code>Config</code>.')),
      ]),
      configId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('UUID of a <code>Config</code>.')),
      ]),
      configType: v.intersect([
        ConfigCapabilityTypeSchema,
        v.pipe(v.any(), v.description('Type of a <code>Config</code>.')),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type ConfigIdResponseSchema = v.InferOutput<typeof ConfigIdResponseSchema>

export const BandwidthUnitsSchema = v.picklist(['GHz', 'MHz', 'kHz'])

export type BandwidthUnitsSchema = v.InferOutput<typeof BandwidthUnitsSchema>

export const DoubleSchema = v.number()

export type DoubleSchema = v.InferOutput<typeof DoubleSchema>

export const FrequencyBandwidthSchema = v.pipe(
  v.object({
    units: v.intersect([
      BandwidthUnitsSchema,
      v.pipe(v.any(), v.description('Frequency bandwidth units.')),
    ]),
    value: v.intersect([
      DoubleSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Frequency bandwidth value. AWS Ground Station currently has the following bandwidth limitations:</p> <ul> <li> <p>For <code>AntennaDownlinkDemodDecodeconfig</code>, valid values are between 125 kHz to 650 MHz.</p> </li> <li> <p>For <code>AntennaDownlinkconfig</code>, valid values are between 10 kHz to 54 MHz.</p> </li> <li> <p>For <code>AntennaUplinkConfig</code>, valid values are between 10 kHz to 54 MHz.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description('Object that describes the frequency bandwidth. '),
)

export type FrequencyBandwidthSchema = v.InferOutput<typeof FrequencyBandwidthSchema>

export const FrequencyUnitsSchema = v.picklist(['GHz', 'MHz', 'kHz'])

export type FrequencyUnitsSchema = v.InferOutput<typeof FrequencyUnitsSchema>

export const FrequencySchema = v.pipe(
  v.object({
    units: v.intersect([FrequencyUnitsSchema, v.pipe(v.any(), v.description('Frequency units.'))]),
    value: v.intersect([
      DoubleSchema,
      v.pipe(
        v.any(),
        v.description(
          'Frequency value. Valid values are between 2200 to 2300 MHz and 7750 to 8400 MHz for downlink and 2025 to 2120 MHz for uplink.',
        ),
      ),
    ]),
  }),
  v.description('Object that describes the frequency.'),
)

export type FrequencySchema = v.InferOutput<typeof FrequencySchema>

export const PolarizationSchema = v.picklist(['LEFT_HAND', 'NONE', 'RIGHT_HAND'])

export type PolarizationSchema = v.InferOutput<typeof PolarizationSchema>

export const SpectrumConfigSchema = v.pipe(
  v.object({
    bandwidth: v.intersect([
      FrequencyBandwidthSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Bandwidth of a spectral <code>Config</code>. AWS Ground Station currently has the following bandwidth limitations:</p> <ul> <li> <p>For <code>AntennaDownlinkDemodDecodeconfig</code>, valid values are between 125 kHz to 650 MHz.</p> </li> <li> <p>For <code>AntennaDownlinkconfig</code> valid values are between 10 kHz to 54 MHz.</p> </li> <li> <p>For <code>AntennaUplinkConfig</code>, valid values are between 10 kHz to 54 MHz.</p> </li> </ul>',
        ),
      ),
    ]),
    centerFrequency: v.intersect([
      FrequencySchema,
      v.pipe(
        v.any(),
        v.description(
          'Center frequency of a spectral <code>Config</code>. Valid values are between 2200 to 2300 MHz and 7750 to 8400 MHz for downlink and 2025 to 2120 MHz for uplink.',
        ),
      ),
    ]),
    polarization: v.optional(
      v.intersect([
        PolarizationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Polarization of a spectral <code>Config</code>. Capturing both <code>"RIGHT_HAND"</code> and <code>"LEFT_HAND"</code> polarization requires two separate configs.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Object that describes a spectral <code>Config</code>.'),
)

export type SpectrumConfigSchema = v.InferOutput<typeof SpectrumConfigSchema>

export const AntennaDownlinkConfigSchema = v.pipe(
  v.object({
    spectrumConfig: v.intersect([
      SpectrumConfigSchema,
      v.pipe(v.any(), v.description('Object that describes a spectral <code>Config</code>.')),
    ]),
  }),
  v.description(
    'Information about how AWS Ground Station should configure an antenna for downlink during a contact.',
  ),
)

export type AntennaDownlinkConfigSchema = v.InferOutput<typeof AntennaDownlinkConfigSchema>

export const JsonStringSchema = v.pipe(
  v.string(),
  v.regex(/^[{}\[\]:.,"0-9A-z\-_\s]{2,8192}$/),
  v.minCodePoints(2),
  v.maxCodePoints(8192),
)

export type JsonStringSchema = v.InferOutput<typeof JsonStringSchema>

export const DecodeConfigSchema = v.pipe(
  v.object({
    unvalidatedJSON: v.intersect([
      JsonStringSchema,
      v.pipe(v.any(), v.description('Unvalidated JSON of a decode <code>Config</code>.')),
    ]),
  }),
  v.description('Information about the decode <code>Config</code>.'),
)

export type DecodeConfigSchema = v.InferOutput<typeof DecodeConfigSchema>

export const DemodulationConfigSchema = v.pipe(
  v.object({
    unvalidatedJSON: v.intersect([
      JsonStringSchema,
      v.pipe(v.any(), v.description('Unvalidated JSON of a demodulation <code>Config</code>.')),
    ]),
  }),
  v.description('Information about the demodulation <code>Config</code>.'),
)

export type DemodulationConfigSchema = v.InferOutput<typeof DemodulationConfigSchema>

export const AntennaDownlinkDemodDecodeConfigSchema = v.pipe(
  v.object({
    decodeConfig: v.intersect([
      DecodeConfigSchema,
      v.pipe(v.any(), v.description('Information about the decode <code>Config</code>.')),
    ]),
    demodulationConfig: v.intersect([
      DemodulationConfigSchema,
      v.pipe(v.any(), v.description('Information about the demodulation <code>Config</code>.')),
    ]),
    spectrumConfig: v.intersect([
      SpectrumConfigSchema,
      v.pipe(v.any(), v.description('Information about the spectral <code>Config</code>.')),
    ]),
  }),
  v.description(
    'Information about how AWS Ground Station should conﬁgure an antenna for downlink demod decode during a contact.',
  ),
)

export type AntennaDownlinkDemodDecodeConfigSchema = v.InferOutput<
  typeof AntennaDownlinkDemodDecodeConfigSchema
>

export const UplinkSpectrumConfigSchema = v.pipe(
  v.object({
    centerFrequency: v.intersect([
      FrequencySchema,
      v.pipe(
        v.any(),
        v.description(
          'Center frequency of an uplink spectral <code>Config</code>. Valid values are between 2025 to 2120 MHz.',
        ),
      ),
    ]),
    polarization: v.optional(
      v.intersect([
        PolarizationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Polarization of an uplink spectral <code>Config</code>. Capturing both <code>"RIGHT_HAND"</code> and <code>"LEFT_HAND"</code> polarization requires two separate configs.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Information about the uplink spectral <code>Config</code>.'),
)

export type UplinkSpectrumConfigSchema = v.InferOutput<typeof UplinkSpectrumConfigSchema>

export const EirpUnitsSchema = v.literal('dBW')

export type EirpUnitsSchema = v.InferOutput<typeof EirpUnitsSchema>

export const EirpSchema = v.pipe(
  v.object({
    units: v.intersect([EirpUnitsSchema, v.pipe(v.any(), v.description('Units of an EIRP.'))]),
    value: v.intersect([
      DoubleSchema,
      v.pipe(
        v.any(),
        v.description('Value of an EIRP. Valid values are between 20.0 to 50.0 dBW.'),
      ),
    ]),
  }),
  v.description('Object that represents EIRP.'),
)

export type EirpSchema = v.InferOutput<typeof EirpSchema>

export const BooleanSchema = v.boolean()

export type BooleanSchema = v.InferOutput<typeof BooleanSchema>

export const AntennaUplinkConfigSchema = v.pipe(
  v.object({
    spectrumConfig: v.intersect([
      UplinkSpectrumConfigSchema,
      v.pipe(v.any(), v.description('Information about the uplink spectral <code>Config</code>.')),
    ]),
    targetEirp: v.intersect([EirpSchema, v.pipe(v.any(), v.description('EIRP of the target.'))]),
    transmitDisabled: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether or not uplink transmit is disabled.')),
      ]),
    ),
  }),
  v.description('Information about the uplink <code>Config</code> of an antenna.'),
)

export type AntennaUplinkConfigSchema = v.InferOutput<typeof AntennaUplinkConfigSchema>

export const DataflowEndpointConfigSchema = v.pipe(
  v.object({
    dataflowEndpointName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Name of a dataflow endpoint.')),
    ]),
    dataflowEndpointRegion: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('Region of a dataflow endpoint.'))]),
    ),
  }),
  v.description('Information about the dataflow endpoint <code>Config</code>.'),
)

export type DataflowEndpointConfigSchema = v.InferOutput<typeof DataflowEndpointConfigSchema>

export const BucketArnSchema = v.string()

export type BucketArnSchema = v.InferOutput<typeof BucketArnSchema>

export const S3KeyPrefixSchema = v.pipe(
  v.string(),
  v.regex(
    /^([a-zA-Z0-9_\-=\/]|\{satellite_id\}|\{config\-name}|\{s3\-config-id}|\{year\}|\{month\}|\{day\}){1,900}$/,
  ),
  v.minCodePoints(1),
  v.maxCodePoints(900),
)

export type S3KeyPrefixSchema = v.InferOutput<typeof S3KeyPrefixSchema>

export const RoleArnSchema = v.string()

export type RoleArnSchema = v.InferOutput<typeof RoleArnSchema>

export const S3RecordingConfigSchema = v.pipe(
  v.object({
    bucketArn: v.intersect([
      BucketArnSchema,
      v.pipe(v.any(), v.description('ARN of the bucket to record to.')),
    ]),
    prefix: v.optional(
      v.intersect([
        S3KeyPrefixSchema,
        v.pipe(v.any(), v.description('S3 Key prefix to prefice data files.')),
      ]),
    ),
    roleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description('ARN of the role Ground Station assumes to write data to the bucket.'),
      ),
    ]),
  }),
  v.description('Information about an S3 recording <code>Config</code>.'),
)

export type S3RecordingConfigSchema = v.InferOutput<typeof S3RecordingConfigSchema>

export const CriticalitySchema = v.picklist(['PREFERRED', 'REMOVED', 'REQUIRED'])

export type CriticalitySchema = v.InferOutput<typeof CriticalitySchema>

export const TrackingConfigSchema = v.pipe(
  v.object({
    autotrack: v.intersect([
      CriticalitySchema,
      v.pipe(v.any(), v.description('Current setting for autotrack.')),
    ]),
  }),
  v.description(
    'Object that determines whether tracking should be used during a contact executed with this <code>Config</code> in the mission profile.',
  ),
)

export type TrackingConfigSchema = v.InferOutput<typeof TrackingConfigSchema>

export const UplinkEchoConfigSchema = v.pipe(
  v.object({
    antennaUplinkConfigArn: v.intersect([
      ConfigArnSchema,
      v.pipe(v.any(), v.description('ARN of an uplink <code>Config</code>.')),
    ]),
    enabled: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Whether or not an uplink <code>Config</code> is enabled.')),
    ]),
  }),
  v.description(
    '<p>Information about an uplink echo <code>Config</code>.</p> <p>Parameters from the <code>AntennaUplinkConfig</code>, corresponding to the specified <code>AntennaUplinkConfigArn</code>, are used when this <code>UplinkEchoConfig</code> is used in a contact.</p>',
  ),
)

export type UplinkEchoConfigSchema = v.InferOutput<typeof UplinkEchoConfigSchema>

export const ResourceLimitExceededExceptionSchema = v.any()

export type ResourceLimitExceededExceptionSchema = v.InferOutput<
  typeof ResourceLimitExceededExceptionSchema
>

export const DataflowEndpointGroupIdResponseSchema = v.pipe(
  v.partial(
    v.object({
      dataflowEndpointGroupId: v.intersect([
        UuidSchema,
        v.pipe(v.any(), v.description('UUID of a dataflow endpoint group.')),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DataflowEndpointGroupIdResponseSchema = v.InferOutput<
  typeof DataflowEndpointGroupIdResponseSchema
>

export const AgentStatusSchema = v.picklist(['SUCCESS', 'FAILED', 'ACTIVE', 'INACTIVE'])

export type AgentStatusSchema = v.InferOutput<typeof AgentStatusSchema>

export const AuditResultsSchema = v.picklist(['HEALTHY', 'UNHEALTHY'])

export type AuditResultsSchema = v.InferOutput<typeof AuditResultsSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type IntegerSchema = v.InferOutput<typeof IntegerSchema>

export const SocketAddressSchema = v.pipe(
  v.object({
    name: v.intersect([StringSchema, v.pipe(v.any(), v.description('Name of a socket address.'))]),
    port: v.intersect([IntegerSchema, v.pipe(v.any(), v.description('Port of a socket address.'))]),
  }),
  v.description('Information about the socket address.'),
)

export type SocketAddressSchema = v.InferOutput<typeof SocketAddressSchema>

export const ConnectionDetailsSchema = v.pipe(
  v.object({
    mtu: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('Maximum transmission unit (MTU) size in bytes of a dataflow endpoint.'),
        ),
      ]),
    ),
    socketAddress: v.intersect([
      SocketAddressSchema,
      v.pipe(v.any(), v.description('A socket address.')),
    ]),
  }),
  v.description('Egress address of AgentEndpoint with an optional mtu.'),
)

export type ConnectionDetailsSchema = v.InferOutput<typeof ConnectionDetailsSchema>

export const RangedConnectionDetailsMtuIntegerSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1400),
  v.maxValue(1500),
)

export type RangedConnectionDetailsMtuIntegerSchema = v.InferOutput<
  typeof RangedConnectionDetailsMtuIntegerSchema
>

export const IpV4AddressSchema = v.pipe(
  v.string(),
  v.regex(/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/),
  v.minCodePoints(7),
  v.maxCodePoints(16),
)

export type IpV4AddressSchema = v.InferOutput<typeof IpV4AddressSchema>

export const IntegerRangeSchema = v.pipe(
  v.object({
    maximum: v.intersect([IntegerSchema, v.pipe(v.any(), v.description('A maximum value.'))]),
    minimum: v.intersect([IntegerSchema, v.pipe(v.any(), v.description('A minimum value.'))]),
  }),
  v.description('An integer range that has a minimum and maximum value.'),
)

export type IntegerRangeSchema = v.InferOutput<typeof IntegerRangeSchema>

export const RangedSocketAddressSchema = v.pipe(
  v.object({
    name: v.intersect([IpV4AddressSchema, v.pipe(v.any(), v.description('IPv4 socket address.'))]),
    portRange: v.intersect([
      IntegerRangeSchema,
      v.pipe(v.any(), v.description('Port range of a socket address.')),
    ]),
  }),
  v.description('A socket address with a port range.'),
)

export type RangedSocketAddressSchema = v.InferOutput<typeof RangedSocketAddressSchema>

export const RangedConnectionDetailsSchema = v.pipe(
  v.object({
    mtu: v.optional(
      v.intersect([
        RangedConnectionDetailsMtuIntegerSchema,
        v.pipe(
          v.any(),
          v.description('Maximum transmission unit (MTU) size in bytes of a dataflow endpoint.'),
        ),
      ]),
    ),
    socketAddress: v.intersect([
      RangedSocketAddressSchema,
      v.pipe(v.any(), v.description('A ranged socket address.')),
    ]),
  }),
  v.description('Ingress address of AgentEndpoint with a port range and an optional mtu.'),
)

export type RangedConnectionDetailsSchema = v.InferOutput<typeof RangedConnectionDetailsSchema>

export const SafeNameSchema = v.pipe(
  v.string(),
  v.regex(/^[ a-zA-Z0-9_:-]{1,256}$/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type SafeNameSchema = v.InferOutput<typeof SafeNameSchema>

export const AwsGroundStationAgentEndpointSchema = v.pipe(
  v.object({
    agentStatus: v.optional(
      v.intersect([
        AgentStatusSchema,
        v.pipe(v.any(), v.description('The status of AgentEndpoint.')),
      ]),
    ),
    auditResults: v.optional(
      v.intersect([
        AuditResultsSchema,
        v.pipe(v.any(), v.description('The results of the audit.')),
      ]),
    ),
    egressAddress: v.intersect([
      ConnectionDetailsSchema,
      v.pipe(v.any(), v.description('The egress address of AgentEndpoint.')),
    ]),
    ingressAddress: v.intersect([
      RangedConnectionDetailsSchema,
      v.pipe(v.any(), v.description('The ingress address of AgentEndpoint.')),
    ]),
    name: v.intersect([
      SafeNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'Name string associated with AgentEndpoint. Used as a human-readable identifier for AgentEndpoint.',
        ),
      ),
    ]),
  }),
  v.description('Information about AwsGroundStationAgentEndpoint.'),
)

export type AwsGroundStationAgentEndpointSchema = v.InferOutput<
  typeof AwsGroundStationAgentEndpointSchema
>

export const DataflowEndpointMtuIntegerSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1400),
  v.maxValue(1500),
)

export type DataflowEndpointMtuIntegerSchema = v.InferOutput<
  typeof DataflowEndpointMtuIntegerSchema
>

export const EndpointStatusSchema = v.picklist([
  'created',
  'creating',
  'deleted',
  'deleting',
  'failed',
])

export type EndpointStatusSchema = v.InferOutput<typeof EndpointStatusSchema>

export const DataflowEndpointSchema = v.pipe(
  v.partial(
    v.object({
      address: v.intersect([
        SocketAddressSchema,
        v.pipe(v.any(), v.description('Socket address of a dataflow endpoint.')),
      ]),
      mtu: v.intersect([
        DataflowEndpointMtuIntegerSchema,
        v.pipe(
          v.any(),
          v.description('Maximum transmission unit (MTU) size in bytes of a dataflow endpoint.'),
        ),
      ]),
      name: v.intersect([
        SafeNameSchema,
        v.pipe(v.any(), v.description('Name of a dataflow endpoint.')),
      ]),
      status: v.intersect([
        EndpointStatusSchema,
        v.pipe(v.any(), v.description('Status of a dataflow endpoint.')),
      ]),
    }),
  ),
  v.description('Information about a dataflow endpoint.'),
)

export type DataflowEndpointSchema = v.InferOutput<typeof DataflowEndpointSchema>

export const CapabilityHealthReasonSchema = v.picklist([
  'NO_REGISTERED_AGENT',
  'INVALID_IP_OWNERSHIP',
  'NOT_AUTHORIZED_TO_CREATE_SLR',
  'UNVERIFIED_IP_OWNERSHIP',
  'INITIALIZING_DATAPLANE',
  'DATAPLANE_FAILURE',
  'HEALTHY',
])

export type CapabilityHealthReasonSchema = v.InferOutput<typeof CapabilityHealthReasonSchema>

export const CapabilityHealthReasonListSchema = v.pipe(
  v.array(CapabilityHealthReasonSchema),
  v.minLength(0),
  v.maxLength(500),
)

export type CapabilityHealthReasonListSchema = v.InferOutput<
  typeof CapabilityHealthReasonListSchema
>

export const CapabilityHealthSchema = v.picklist(['UNHEALTHY', 'HEALTHY'])

export type CapabilityHealthSchema = v.InferOutput<typeof CapabilityHealthSchema>

export const SecurityGroupIdListSchema = v.array(StringSchema)

export type SecurityGroupIdListSchema = v.InferOutput<typeof SecurityGroupIdListSchema>

export const SubnetListSchema = v.array(StringSchema)

export type SubnetListSchema = v.InferOutput<typeof SubnetListSchema>

export const SecurityDetailsSchema = v.pipe(
  v.object({
    roleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description('ARN to a role needed for connecting streams to your instances. '),
      ),
    ]),
    securityGroupIds: v.intersect([
      SecurityGroupIdListSchema,
      v.pipe(
        v.any(),
        v.description('The security groups to attach to the elastic network interfaces.'),
      ),
    ]),
    subnetIds: v.intersect([
      SubnetListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of subnets where AWS Ground Station places elastic network interfaces to send streams to your instances.',
        ),
      ),
    ]),
  }),
  v.description('Information about endpoints.'),
)

export type SecurityDetailsSchema = v.InferOutput<typeof SecurityDetailsSchema>

export const EndpointDetailsSchema = v.pipe(
  v.partial(
    v.object({
      awsGroundStationAgentEndpoint: v.intersect([
        AwsGroundStationAgentEndpointSchema,
        v.pipe(v.any(), v.description('An agent endpoint.')),
      ]),
      endpoint: v.intersect([
        DataflowEndpointSchema,
        v.pipe(v.any(), v.description('A dataflow endpoint.')),
      ]),
      healthReasons: v.intersect([
        CapabilityHealthReasonListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Health reasons for a dataflow endpoint. This field is ignored when calling <code>CreateDataflowEndpointGroup</code>.',
          ),
        ),
      ]),
      healthStatus: v.intersect([
        CapabilityHealthSchema,
        v.pipe(
          v.any(),
          v.description(
            'A dataflow endpoint health status. This field is ignored when calling <code>CreateDataflowEndpointGroup</code>.',
          ),
        ),
      ]),
      securityDetails: v.intersect([
        SecurityDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Endpoint security details including a list of subnets, a list of security groups and a role to connect streams to instances.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about the endpoint details.'),
)

export type EndpointDetailsSchema = v.InferOutput<typeof EndpointDetailsSchema>

export const EphemerisIdResponseSchema = v.partial(
  v.object({
    ephemerisId: v.intersect([
      UuidSchema,
      v.pipe(v.any(), v.description('The AWS Ground Station ephemeris ID.')),
    ]),
  }),
)

export type EphemerisIdResponseSchema = v.InferOutput<typeof EphemerisIdResponseSchema>

export const UnboundedStringSchema = v.pipe(v.string(), v.regex(/^[\s\S]+$/), v.minCodePoints(1))

export type UnboundedStringSchema = v.InferOutput<typeof UnboundedStringSchema>

export const S3BucketNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-z0-9.-]{3,63}$/),
  v.minCodePoints(3),
  v.maxCodePoints(63),
)

export type S3BucketNameSchema = v.InferOutput<typeof S3BucketNameSchema>

export const S3ObjectKeySchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9!*'\)\(.\/_-]{1,1024}$/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type S3ObjectKeySchema = v.InferOutput<typeof S3ObjectKeySchema>

export const S3VersionIdSchema = v.pipe(
  v.string(),
  v.regex(/^[\s\S]{1,1024}$/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type S3VersionIdSchema = v.InferOutput<typeof S3VersionIdSchema>

export const S3ObjectSchema = v.pipe(
  v.partial(
    v.object({
      bucket: v.intersect([
        S3BucketNameSchema,
        v.pipe(v.any(), v.description('An Amazon S3 Bucket name.')),
      ]),
      key: v.intersect([
        S3ObjectKeySchema,
        v.pipe(v.any(), v.description('An Amazon S3 key for the ephemeris.')),
      ]),
      version: v.intersect([
        S3VersionIdSchema,
        v.pipe(
          v.any(),
          v.description('For versioned S3 objects, the version to use for the ephemeris.'),
        ),
      ]),
    }),
  ),
  v.description('Object stored in S3 containing ephemeris data.'),
)

export type S3ObjectSchema = v.InferOutput<typeof S3ObjectSchema>

export const OEMEphemerisSchema = v.pipe(
  v.partial(
    v.object({
      oemData: v.intersect([
        UnboundedStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The data for an OEM ephemeris, supplied directly in the request rather than through an S3 object.',
          ),
        ),
      ]),
      s3Object: v.intersect([
        S3ObjectSchema,
        v.pipe(v.any(), v.description('Identifies the S3 object to be used as the ephemeris.')),
      ]),
    }),
  ),
  v.description('Ephemeris data in Orbit Ephemeris Message (OEM) format.'),
)

export type OEMEphemerisSchema = v.InferOutput<typeof OEMEphemerisSchema>

export const TleLineOneSchema = v.pipe(
  v.string(),
  v.regex(
    /^1 [ 0-9]{5}[A-Z] [ 0-9]{5}[ A-Z]{3} [ 0-9]{5}[.][ 0-9]{8} (?:(?:[ 0+-][.][ 0-9]{8})|(?: [ +-][.][ 0-9]{7})) [ +-][ 0-9]{5}[+-][ 0-9] [ +-][ 0-9]{5}[+-][ 0-9] [ 0-9] [ 0-9]{4}[ 0-9]$/,
  ),
  v.codePoints(69),
)

export type TleLineOneSchema = v.InferOutput<typeof TleLineOneSchema>

export const TleLineTwoSchema = v.pipe(
  v.string(),
  v.regex(
    /^2 [ 0-9]{5} [ 0-9]{3}[.][ 0-9]{4} [ 0-9]{3}[.][ 0-9]{4} [ 0-9]{7} [ 0-9]{3}[.][ 0-9]{4} [ 0-9]{3}[.][ 0-9]{4} [ 0-9]{2}[.][ 0-9]{13}[ 0-9]$/,
  ),
  v.codePoints(69),
)

export type TleLineTwoSchema = v.InferOutput<typeof TleLineTwoSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type TimestampSchema = v.InferOutput<typeof TimestampSchema>

export const TimeRangeSchema = v.pipe(
  v.object({
    endTime: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('Time in UTC at which the time range ends.')),
    ]),
    startTime: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('Time in UTC at which the time range starts.')),
    ]),
  }),
  v.description('A time range with a start and end time.'),
)

export type TimeRangeSchema = v.InferOutput<typeof TimeRangeSchema>

export const TLEDataSchema = v.pipe(
  v.object({
    tleLine1: v.intersect([
      TleLineOneSchema,
      v.pipe(v.any(), v.description('First line of two-line element set (TLE) data.')),
    ]),
    tleLine2: v.intersect([
      TleLineTwoSchema,
      v.pipe(v.any(), v.description('Second line of two-line element set (TLE) data.')),
    ]),
    validTimeRange: v.intersect([
      TimeRangeSchema,
      v.pipe(
        v.any(),
        v.description('The valid time range for the TLE. Gaps or overlap are not permitted.'),
      ),
    ]),
  }),
  v.description('Two-line element set (TLE) data.'),
)

export type TLEDataSchema = v.InferOutput<typeof TLEDataSchema>

export const TLEDataListSchema = v.pipe(v.array(TLEDataSchema), v.minLength(1), v.maxLength(500))

export type TLEDataListSchema = v.InferOutput<typeof TLEDataListSchema>

export const TLEEphemerisSchema = v.pipe(
  v.partial(
    v.object({
      s3Object: v.intersect([
        S3ObjectSchema,
        v.pipe(v.any(), v.description('Identifies the S3 object to be used as the ephemeris.')),
      ]),
      tleData: v.intersect([
        TLEDataListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The data for a TLE ephemeris, supplied directly in the request rather than through an S3 object.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Two-line element set (TLE) ephemeris.'),
)

export type TLEEphemerisSchema = v.InferOutput<typeof TLEEphemerisSchema>

export const MissionProfileIdResponseSchema = v.pipe(
  v.partial(
    v.object({
      missionProfileId: v.intersect([
        UuidSchema,
        v.pipe(v.any(), v.description('UUID of a mission profile.')),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type MissionProfileIdResponseSchema = v.InferOutput<typeof MissionProfileIdResponseSchema>

export const DataflowEdgeSchema = v.pipe(v.array(ConfigArnSchema), v.length(2))

export type DataflowEdgeSchema = v.InferOutput<typeof DataflowEdgeSchema>

export const KeyAliasArnSchema = v.pipe(
  v.string(),
  v.regex(
    /^arn:aws[a-zA-Z-]{0,16}:kms:[a-z]{2}(-[a-z]{1,16}){1,3}-\d{1}:\d{12}:((alias\/[a-zA-Z0-9:\/_-]{1,256}))$/,
  ),
  v.minCodePoints(1),
  v.maxCodePoints(512),
)

export type KeyAliasArnSchema = v.InferOutput<typeof KeyAliasArnSchema>

export const KeyArnSchema = v.string()

export type KeyArnSchema = v.InferOutput<typeof KeyArnSchema>

export const ContactStatusSchema = v.picklist([
  'AVAILABLE',
  'AWS_CANCELLED',
  'AWS_FAILED',
  'CANCELLED',
  'CANCELLING',
  'COMPLETED',
  'FAILED',
  'FAILED_TO_SCHEDULE',
  'PASS',
  'POSTPASS',
  'PREPASS',
  'SCHEDULED',
  'SCHEDULING',
])

export type ContactStatusSchema = v.InferOutput<typeof ContactStatusSchema>

export const AntennaDemodDecodeDetailsSchema = v.pipe(
  v.partial(
    v.object({
      outputNode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Name of an antenna demod decode output node used in a contact.'),
        ),
      ]),
    }),
  ),
  v.description('Details about an antenna demod decode <code>Config</code> used in a contact.'),
)

export type AntennaDemodDecodeDetailsSchema = v.InferOutput<typeof AntennaDemodDecodeDetailsSchema>

export const S3RecordingDetailsSchema = v.pipe(
  v.partial(
    v.object({
      bucketArn: v.intersect([
        BucketArnSchema,
        v.pipe(v.any(), v.description('ARN of the bucket used.')),
      ]),
      keyTemplate: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Key template used for the S3 Recording Configuration')),
      ]),
    }),
  ),
  v.description('Details about an S3 recording <code>Config</code> used in a contact.'),
)

export type S3RecordingDetailsSchema = v.InferOutput<typeof S3RecordingDetailsSchema>

export const ConfigDetailsSchema = v.pipe(
  v.partial(
    v.object({
      antennaDemodDecodeDetails: v.intersect([
        AntennaDemodDecodeDetailsSchema,
        v.pipe(
          v.any(),
          v.description('Details for antenna demod decode <code>Config</code> in a contact.'),
        ),
      ]),
      endpointDetails: EndpointDetailsSchema,
      s3RecordingDetails: v.intersect([
        S3RecordingDetailsSchema,
        v.pipe(
          v.any(),
          v.description('Details for an S3 recording <code>Config</code> in a contact.'),
        ),
      ]),
    }),
  ),
  v.description('Details for certain <code>Config</code> object types in a contact.'),
)

export type ConfigDetailsSchema = v.InferOutput<typeof ConfigDetailsSchema>

export const DestinationSchema = v.pipe(
  v.partial(
    v.object({
      configDetails: v.intersect([
        ConfigDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Additional details for a <code>Config</code>, if type is dataflow endpoint or antenna demod decode.',
          ),
        ),
      ]),
      configId: v.intersect([
        UuidSchema,
        v.pipe(v.any(), v.description('UUID of a <code>Config</code>.')),
      ]),
      configType: v.intersect([
        ConfigCapabilityTypeSchema,
        v.pipe(v.any(), v.description('Type of a <code>Config</code>.')),
      ]),
      dataflowDestinationRegion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Region of a dataflow destination.')),
      ]),
    }),
  ),
  v.description('Dataflow details for the destination side.'),
)

export type DestinationSchema = v.InferOutput<typeof DestinationSchema>

export const SourceSchema = v.pipe(
  v.partial(
    v.object({
      configDetails: v.intersect([
        ConfigDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Additional details for a <code>Config</code>, if type is <code>dataflow-endpoint</code> or <code>antenna-downlink-demod-decode</code> ',
          ),
        ),
      ]),
      configId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('UUID of a <code>Config</code>.')),
      ]),
      configType: v.intersect([
        ConfigCapabilityTypeSchema,
        v.pipe(v.any(), v.description('Type of a <code>Config</code>.')),
      ]),
      dataflowSourceRegion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Region of a dataflow source.')),
      ]),
    }),
  ),
  v.description('Dataflow details for the source side.'),
)

export type SourceSchema = v.InferOutput<typeof SourceSchema>

export const DataflowDetailSchema = v.pipe(
  v.partial(
    v.object({
      destination: DestinationSchema,
      errorMessage: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Error message for a dataflow.')),
      ]),
      source: SourceSchema,
    }),
  ),
  v.description('Information about a dataflow edge used in a contact.'),
)

export type DataflowDetailSchema = v.InferOutput<typeof DataflowDetailSchema>

export const DataflowListSchema = v.array(DataflowDetailSchema)

export type DataflowListSchema = v.InferOutput<typeof DataflowListSchema>

export const AngleUnitsSchema = v.picklist(['DEGREE_ANGLE', 'RADIAN'])

export type AngleUnitsSchema = v.InferOutput<typeof AngleUnitsSchema>

export const ElevationSchema = v.pipe(
  v.object({
    unit: v.intersect([AngleUnitsSchema, v.pipe(v.any(), v.description('Elevation angle units.'))]),
    value: v.intersect([DoubleSchema, v.pipe(v.any(), v.description('Elevation angle value.'))]),
  }),
  v.description('Elevation angle of the satellite in the sky during a contact.'),
)

export type ElevationSchema = v.InferOutput<typeof ElevationSchema>

export const MissionProfileArnSchema = v.string()

export type MissionProfileArnSchema = v.InferOutput<typeof MissionProfileArnSchema>

export const SatelliteArnSchema = v.string()

export type SatelliteArnSchema = v.InferOutput<typeof SatelliteArnSchema>

export const TagsMapSchema = v.record(v.string(), StringSchema)

export type TagsMapSchema = v.InferOutput<typeof TagsMapSchema>

export const DescribeContactResponseSchema = v.pipe(
  v.partial(
    v.object({
      contactId: v.intersect([UuidSchema, v.pipe(v.any(), v.description('UUID of a contact.'))]),
      contactStatus: v.intersect([
        ContactStatusSchema,
        v.pipe(v.any(), v.description('Status of a contact.')),
      ]),
      dataflowList: v.intersect([
        DataflowListSchema,
        v.pipe(
          v.any(),
          v.description('List describing source and destination details for each dataflow edge.'),
        ),
      ]),
      endTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('End time of a contact in UTC.')),
      ]),
      errorMessage: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Error message for a contact.')),
      ]),
      groundStation: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Ground station for a contact.')),
      ]),
      maximumElevation: v.intersect([
        ElevationSchema,
        v.pipe(v.any(), v.description('Maximum elevation angle of a contact.')),
      ]),
      missionProfileArn: v.intersect([
        MissionProfileArnSchema,
        v.pipe(v.any(), v.description('ARN of a mission profile.')),
      ]),
      postPassEndTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
          ),
        ),
      ]),
      prePassStartTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amount of time prior to contact start you’d like to receive a CloudWatch event indicating an upcoming pass.',
          ),
        ),
      ]),
      region: v.intersect([StringSchema, v.pipe(v.any(), v.description('Region of a contact.'))]),
      satelliteArn: v.intersect([
        SatelliteArnSchema,
        v.pipe(v.any(), v.description('ARN of a satellite.')),
      ]),
      startTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('Start time of a contact in UTC.')),
      ]),
      tags: v.intersect([
        TagsMapSchema,
        v.pipe(v.any(), v.description('Tags assigned to a contact.')),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeContactResponseSchema = v.InferOutput<typeof DescribeContactResponseSchema>

export const EphemerisInvalidReasonSchema = v.picklist([
  'METADATA_INVALID',
  'TIME_RANGE_INVALID',
  'TRAJECTORY_INVALID',
  'KMS_KEY_INVALID',
  'VALIDATION_ERROR',
])

export type EphemerisInvalidReasonSchema = v.InferOutput<typeof EphemerisInvalidReasonSchema>

export const EphemerisPrioritySchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(99999),
)

export type EphemerisPrioritySchema = v.InferOutput<typeof EphemerisPrioritySchema>

export const EphemerisStatusSchema = v.picklist([
  'VALIDATING',
  'INVALID',
  'ERROR',
  'ENABLED',
  'DISABLED',
  'EXPIRED',
])

export type EphemerisStatusSchema = v.InferOutput<typeof EphemerisStatusSchema>

export const EphemerisDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      ephemerisData: v.intersect([
        UnboundedStringSchema,
        v.pipe(v.any(), v.description('Supplied ephemeris data.')),
      ]),
      sourceS3Object: v.intersect([
        S3ObjectSchema,
        v.pipe(v.any(), v.description('Source S3 object used for the ephemeris.')),
      ]),
    }),
  ),
  v.description('Description of ephemeris.'),
)

export type EphemerisDescriptionSchema = v.InferOutput<typeof EphemerisDescriptionSchema>

export const EphemerisTypeDescriptionSchema = v.pipe(
  v.partial(v.object({ oem: EphemerisDescriptionSchema, tle: EphemerisDescriptionSchema })),
  v.description('<p/>'),
)

export type EphemerisTypeDescriptionSchema = v.InferOutput<typeof EphemerisTypeDescriptionSchema>

export const DescribeEphemerisResponseSchema = v.partial(
  v.object({
    creationTime: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time the ephemeris was uploaded in UTC.')),
    ]),
    enabled: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Whether or not the ephemeris is enabled.')),
    ]),
    ephemerisId: v.intersect([
      UuidSchema,
      v.pipe(v.any(), v.description('The AWS Ground Station ephemeris ID.')),
    ]),
    invalidReason: v.intersect([
      EphemerisInvalidReasonSchema,
      v.pipe(
        v.any(),
        v.description(
          'Reason that an ephemeris failed validation. Only provided for ephemerides with <code>INVALID</code> status.',
        ),
      ),
    ]),
    name: v.intersect([
      SafeNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'A name string associated with the ephemeris. Used as a human-readable identifier for the ephemeris.',
        ),
      ),
    ]),
    priority: v.intersect([
      EphemerisPrioritySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Customer-provided priority score to establish the order in which overlapping ephemerides should be used.</p> <p>The default for customer-provided ephemeris priority is 1, and higher numbers take precedence.</p> <p>Priority must be 1 or greater</p>',
        ),
      ),
    ]),
    satelliteId: v.intersect([
      UuidSchema,
      v.pipe(
        v.any(),
        v.description('The AWS Ground Station satellite ID associated with ephemeris.'),
      ),
    ]),
    status: v.intersect([
      EphemerisStatusSchema,
      v.pipe(v.any(), v.description('The status of the ephemeris.')),
    ]),
    suppliedData: v.intersect([
      EphemerisTypeDescriptionSchema,
      v.pipe(v.any(), v.description('Supplied ephemeris data.')),
    ]),
    tags: v.intersect([
      TagsMapSchema,
      v.pipe(v.any(), v.description('Tags assigned to an ephemeris.')),
    ]),
  }),
)

export type DescribeEphemerisResponseSchema = v.InferOutput<typeof DescribeEphemerisResponseSchema>

export const GetAgentConfigurationResponseSchema = v.partial(
  v.object({
    agentId: v.intersect([UuidSchema, v.pipe(v.any(), v.description('UUID of agent.'))]),
    taskingDocument: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Tasking document for agent.')),
    ]),
  }),
)

export type GetAgentConfigurationResponseSchema = v.InferOutput<
  typeof GetAgentConfigurationResponseSchema
>

export const ConfigTypeDataSchema = v.pipe(
  v.partial(
    v.object({
      antennaDownlinkConfig: v.intersect([
        AntennaDownlinkConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about how AWS Ground Station should configure an antenna for downlink during a contact.',
          ),
        ),
      ]),
      antennaDownlinkDemodDecodeConfig: v.intersect([
        AntennaDownlinkDemodDecodeConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about how AWS Ground Station should conﬁgure an antenna for downlink demod decode during a contact.',
          ),
        ),
      ]),
      antennaUplinkConfig: v.intersect([
        AntennaUplinkConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about how AWS Ground Station should conﬁgure an antenna for uplink during a contact.',
          ),
        ),
      ]),
      dataflowEndpointConfig: v.intersect([
        DataflowEndpointConfigSchema,
        v.pipe(
          v.any(),
          v.description('Information about the dataflow endpoint <code>Config</code>.'),
        ),
      ]),
      s3RecordingConfig: v.intersect([
        S3RecordingConfigSchema,
        v.pipe(v.any(), v.description('Information about an S3 recording <code>Config</code>.')),
      ]),
      trackingConfig: v.intersect([
        TrackingConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Object that determines whether tracking should be used during a contact executed with this <code>Config</code> in the mission profile. ',
          ),
        ),
      ]),
      uplinkEchoConfig: v.intersect([
        UplinkEchoConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Information about an uplink echo <code>Config</code>.</p> <p>Parameters from the <code>AntennaUplinkConfig</code>, corresponding to the specified <code>AntennaUplinkConfigArn</code>, are used when this <code>UplinkEchoConfig</code> is used in a contact.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Object containing the parameters of a <code>Config</code>.</p> <p>See the subtype definitions for what each type of <code>Config</code> contains.</p>',
  ),
)

export type ConfigTypeDataSchema = v.InferOutput<typeof ConfigTypeDataSchema>

export const GetConfigResponseSchema = v.pipe(
  v.object({
    configArn: v.intersect([
      ConfigArnSchema,
      v.pipe(v.any(), v.description('ARN of a <code>Config</code> ')),
    ]),
    configData: v.intersect([
      ConfigTypeDataSchema,
      v.pipe(v.any(), v.description('Data elements in a <code>Config</code>.')),
    ]),
    configId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('UUID of a <code>Config</code>.')),
    ]),
    configType: v.optional(
      v.intersect([
        ConfigCapabilityTypeSchema,
        v.pipe(v.any(), v.description('Type of a <code>Config</code>.')),
      ]),
    ),
    name: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Name of a <code>Config</code>.')),
    ]),
    tags: v.optional(
      v.intersect([
        TagsMapSchema,
        v.pipe(v.any(), v.description('Tags assigned to a <code>Config</code>.')),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type GetConfigResponseSchema = v.InferOutput<typeof GetConfigResponseSchema>

export const DataflowEndpointGroupDurationInSecondsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(120),
  v.maxValue(480),
)

export type DataflowEndpointGroupDurationInSecondsSchema = v.InferOutput<
  typeof DataflowEndpointGroupDurationInSecondsSchema
>

export const DataflowEndpointGroupArnSchema = v.string()

export type DataflowEndpointGroupArnSchema = v.InferOutput<typeof DataflowEndpointGroupArnSchema>

export const EndpointDetailsListSchema = v.pipe(
  v.array(EndpointDetailsSchema),
  v.minLength(0),
  v.maxLength(500),
)

export type EndpointDetailsListSchema = v.InferOutput<typeof EndpointDetailsListSchema>

export const GetDataflowEndpointGroupResponseSchema = v.pipe(
  v.partial(
    v.object({
      contactPostPassDurationSeconds: v.intersect([
        DataflowEndpointGroupDurationInSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amount of time, in seconds, after a contact ends that the Ground Station Dataflow Endpoint Group will be in a <code>POSTPASS</code> state. A Ground Station Dataflow Endpoint Group State Change event will be emitted when the Dataflow Endpoint Group enters and exits the <code>POSTPASS</code> state.',
          ),
        ),
      ]),
      contactPrePassDurationSeconds: v.intersect([
        DataflowEndpointGroupDurationInSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amount of time, in seconds, before a contact starts that the Ground Station Dataflow Endpoint Group will be in a <code>PREPASS</code> state. A Ground Station Dataflow Endpoint Group State Change event will be emitted when the Dataflow Endpoint Group enters and exits the <code>PREPASS</code> state.',
          ),
        ),
      ]),
      dataflowEndpointGroupArn: v.intersect([
        DataflowEndpointGroupArnSchema,
        v.pipe(v.any(), v.description('ARN of a dataflow endpoint group.')),
      ]),
      dataflowEndpointGroupId: v.intersect([
        UuidSchema,
        v.pipe(v.any(), v.description('UUID of a dataflow endpoint group.')),
      ]),
      endpointsDetails: v.intersect([
        EndpointDetailsListSchema,
        v.pipe(v.any(), v.description('Details of a dataflow endpoint.')),
      ]),
      tags: v.intersect([
        TagsMapSchema,
        v.pipe(v.any(), v.description('Tags assigned to a dataflow endpoint group.')),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type GetDataflowEndpointGroupResponseSchema = v.InferOutput<
  typeof GetDataflowEndpointGroupResponseSchema
>

export const GetMinuteUsageResponseSchema = v.pipe(
  v.partial(
    v.object({
      estimatedMinutesRemaining: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Estimated number of minutes remaining for an account, specific to the month being requested.',
          ),
        ),
      ]),
      isReservedMinutesCustomer: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returns whether or not an account has signed up for the reserved minutes pricing plan, specific to the month being requested.',
          ),
        ),
      ]),
      totalReservedMinuteAllocation: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Total number of reserved minutes allocated, specific to the month being requested.',
          ),
        ),
      ]),
      totalScheduledMinutes: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Total scheduled minutes for an account, specific to the month being requested.',
          ),
        ),
      ]),
      upcomingMinutesScheduled: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Upcoming minutes scheduled for an account, specific to the month being requested.',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type GetMinuteUsageResponseSchema = v.InferOutput<typeof GetMinuteUsageResponseSchema>

export const DurationInSecondsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(21600),
)

export type DurationInSecondsSchema = v.InferOutput<typeof DurationInSecondsSchema>

export const DataflowEdgeListSchema = v.pipe(
  v.array(DataflowEdgeSchema),
  v.minLength(0),
  v.maxLength(500),
)

export type DataflowEdgeListSchema = v.InferOutput<typeof DataflowEdgeListSchema>

export const PositiveDurationInSecondsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(21600),
)

export type PositiveDurationInSecondsSchema = v.InferOutput<typeof PositiveDurationInSecondsSchema>

export const AWSRegionSchema = v.pipe(
  v.string(),
  v.regex(/^[\w-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type AWSRegionSchema = v.InferOutput<typeof AWSRegionSchema>

export const KmsKeySchema = v.pipe(
  v.partial(
    v.object({
      kmsAliasArn: v.intersect([
        KeyAliasArnSchema,
        v.pipe(v.any(), v.description('KMS Alias Arn.')),
      ]),
      kmsKeyArn: v.intersect([KeyArnSchema, v.pipe(v.any(), v.description('KMS Key Arn.'))]),
    }),
  ),
  v.description('AWS Key Management Service (KMS) Key.'),
)

export type KmsKeySchema = v.InferOutput<typeof KmsKeySchema>

export const GetMissionProfileResponseSchema = v.pipe(
  v.partial(
    v.object({
      contactPostPassDurationSeconds: v.intersect([
        DurationInSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
          ),
        ),
      ]),
      contactPrePassDurationSeconds: v.intersect([
        DurationInSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amount of time prior to contact start you’d like to receive a CloudWatch event indicating an upcoming pass.',
          ),
        ),
      ]),
      dataflowEdges: v.intersect([
        DataflowEdgeListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of lists of ARNs. Each list of ARNs is an edge, with a <i>from</i> <code>Config</code> and a <i>to</i> <code>Config</code>.',
          ),
        ),
      ]),
      minimumViableContactDurationSeconds: v.intersect([
        PositiveDurationInSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Smallest amount of time in seconds that you’d like to see for an available contact. AWS Ground Station will not present you with contacts shorter than this duration.',
          ),
        ),
      ]),
      missionProfileArn: v.intersect([
        MissionProfileArnSchema,
        v.pipe(v.any(), v.description('ARN of a mission profile.')),
      ]),
      missionProfileId: v.intersect([
        UuidSchema,
        v.pipe(v.any(), v.description('UUID of a mission profile.')),
      ]),
      name: v.intersect([
        SafeNameSchema,
        v.pipe(v.any(), v.description('Name of a mission profile.')),
      ]),
      region: v.intersect([
        AWSRegionSchema,
        v.pipe(v.any(), v.description('Region of a mission profile.')),
      ]),
      streamsKmsKey: v.intersect([
        KmsKeySchema,
        v.pipe(v.any(), v.description('KMS key to use for encrypting streams.')),
      ]),
      streamsKmsRole: v.intersect([
        RoleArnSchema,
        v.pipe(v.any(), v.description('Role to use for encrypting streams with KMS key.')),
      ]),
      tags: v.intersect([
        TagsMapSchema,
        v.pipe(v.any(), v.description('Tags assigned to a mission profile.')),
      ]),
      trackingConfigArn: v.intersect([
        ConfigArnSchema,
        v.pipe(v.any(), v.description('ARN of a tracking <code>Config</code>.')),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type GetMissionProfileResponseSchema = v.InferOutput<typeof GetMissionProfileResponseSchema>

export const EphemerisSourceSchema = v.picklist(['CUSTOMER_PROVIDED', 'SPACE_TRACK'])

export type EphemerisSourceSchema = v.InferOutput<typeof EphemerisSourceSchema>

export const EphemerisMetaDataSchema = v.pipe(
  v.object({
    ephemerisId: v.optional(
      v.intersect([
        UuidSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>UUID of a customer-provided ephemeris.</p> <p>This field is not populated for default ephemerides from Space Track.</p>',
          ),
        ),
      ]),
    ),
    epoch: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The epoch of a default, ephemeris from Space Track in UTC.</p> <p>This field is not populated for customer-provided ephemerides.</p>',
          ),
        ),
      ]),
    ),
    name: v.optional(
      v.intersect([
        SafeNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A name string associated with the ephemeris. Used as a human-readable identifier for the ephemeris.</p> <p>A name is only returned for customer-provider ephemerides that have a name associated.</p>',
          ),
        ),
      ]),
    ),
    source: v.intersect([
      EphemerisSourceSchema,
      v.pipe(
        v.any(),
        v.description('The <code>EphemerisSource</code> that generated a given ephemeris.'),
      ),
    ]),
  }),
  v.description('Metadata describing a particular ephemeris.'),
)

export type EphemerisMetaDataSchema = v.InferOutput<typeof EphemerisMetaDataSchema>

export const GroundStationNameSchema = v.pipe(
  v.string(),
  v.regex(/^[ a-zA-Z0-9-._:=]{4,256}$/),
  v.minCodePoints(4),
  v.maxCodePoints(500),
)

export type GroundStationNameSchema = v.InferOutput<typeof GroundStationNameSchema>

export const GroundStationIdListSchema = v.pipe(
  v.array(GroundStationNameSchema),
  v.minLength(0),
  v.maxLength(500),
)

export type GroundStationIdListSchema = v.InferOutput<typeof GroundStationIdListSchema>

export const NoradSatelliteIDSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(99999),
)

export type NoradSatelliteIDSchema = v.InferOutput<typeof NoradSatelliteIDSchema>

export const GetSatelliteResponseSchema = v.pipe(
  v.partial(
    v.object({
      currentEphemeris: v.intersect([
        EphemerisMetaDataSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current ephemeris being used to compute the trajectory of the satellite.',
          ),
        ),
      ]),
      groundStations: v.intersect([
        GroundStationIdListSchema,
        v.pipe(
          v.any(),
          v.description('A list of ground stations to which the satellite is on-boarded.'),
        ),
      ]),
      noradSatelliteID: v.intersect([
        NoradSatelliteIDSchema,
        v.pipe(v.any(), v.description('NORAD satellite ID number.')),
      ]),
      satelliteArn: v.intersect([
        SatelliteArnSchema,
        v.pipe(v.any(), v.description('ARN of a satellite.')),
      ]),
      satelliteId: v.intersect([
        UuidSchema,
        v.pipe(v.any(), v.description('UUID of a satellite.')),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type GetSatelliteResponseSchema = v.InferOutput<typeof GetSatelliteResponseSchema>

export const ConfigListItemSchema = v.pipe(
  v.partial(
    v.object({
      configArn: v.intersect([
        ConfigArnSchema,
        v.pipe(v.any(), v.description('ARN of a <code>Config</code>.')),
      ]),
      configId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('UUID of a <code>Config</code>.')),
      ]),
      configType: v.intersect([
        ConfigCapabilityTypeSchema,
        v.pipe(v.any(), v.description('Type of a <code>Config</code>.')),
      ]),
      name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Name of a <code>Config</code>.')),
      ]),
    }),
  ),
  v.description('An item in a list of <code>Config</code> objects.'),
)

export type ConfigListItemSchema = v.InferOutput<typeof ConfigListItemSchema>

export const ConfigListSchema = v.array(ConfigListItemSchema)

export type ConfigListSchema = v.InferOutput<typeof ConfigListSchema>

export const PaginationTokenSchema = v.pipe(
  v.string(),
  v.regex(/^[A-Za-z0-9-\/+_.=]+$/),
  v.minCodePoints(3),
  v.maxCodePoints(1000),
)

export type PaginationTokenSchema = v.InferOutput<typeof PaginationTokenSchema>

export const ListConfigsResponseSchema = v.pipe(
  v.partial(
    v.object({
      configList: v.intersect([
        ConfigListSchema,
        v.pipe(v.any(), v.description('List of <code>Config</code> items.')),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Next token returned in the response of a previous <code>ListConfigs</code> call. Used to get the next page of results.',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type ListConfigsResponseSchema = v.InferOutput<typeof ListConfigsResponseSchema>

export const ContactDataSchema = v.pipe(
  v.partial(
    v.object({
      contactId: v.intersect([UuidSchema, v.pipe(v.any(), v.description('UUID of a contact.'))]),
      contactStatus: v.intersect([
        ContactStatusSchema,
        v.pipe(v.any(), v.description('Status of a contact.')),
      ]),
      endTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('End time of a contact in UTC.')),
      ]),
      errorMessage: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Error message of a contact.')),
      ]),
      groundStation: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Name of a ground station.')),
      ]),
      maximumElevation: v.intersect([
        ElevationSchema,
        v.pipe(v.any(), v.description('Maximum elevation angle of a contact.')),
      ]),
      missionProfileArn: v.intersect([
        MissionProfileArnSchema,
        v.pipe(v.any(), v.description('ARN of a mission profile.')),
      ]),
      postPassEndTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
          ),
        ),
      ]),
      prePassStartTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amount of time prior to contact start you’d like to receive a CloudWatch event indicating an upcoming pass.',
          ),
        ),
      ]),
      region: v.intersect([StringSchema, v.pipe(v.any(), v.description('Region of a contact.'))]),
      satelliteArn: v.intersect([
        SatelliteArnSchema,
        v.pipe(v.any(), v.description('ARN of a satellite.')),
      ]),
      startTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('Start time of a contact in UTC.')),
      ]),
      tags: v.intersect([
        TagsMapSchema,
        v.pipe(v.any(), v.description('Tags assigned to a contact.')),
      ]),
    }),
  ),
  v.description('Data describing a contact.'),
)

export type ContactDataSchema = v.InferOutput<typeof ContactDataSchema>

export const ContactListSchema = v.array(ContactDataSchema)

export type ContactListSchema = v.InferOutput<typeof ContactListSchema>

export const ListContactsResponseSchema = v.pipe(
  v.partial(
    v.object({
      contactList: v.intersect([
        ContactListSchema,
        v.pipe(v.any(), v.description('List of contacts.')),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Next token returned in the response of a previous <code>ListContacts</code> call. Used to get the next page of results.',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type ListContactsResponseSchema = v.InferOutput<typeof ListContactsResponseSchema>

export const DataflowEndpointListItemSchema = v.pipe(
  v.partial(
    v.object({
      dataflowEndpointGroupArn: v.intersect([
        DataflowEndpointGroupArnSchema,
        v.pipe(v.any(), v.description('ARN of a dataflow endpoint group.')),
      ]),
      dataflowEndpointGroupId: v.intersect([
        UuidSchema,
        v.pipe(v.any(), v.description('UUID of a dataflow endpoint group.')),
      ]),
    }),
  ),
  v.description('Item in a list of <code>DataflowEndpoint</code> groups.'),
)

export type DataflowEndpointListItemSchema = v.InferOutput<typeof DataflowEndpointListItemSchema>

export const DataflowEndpointGroupListSchema = v.array(DataflowEndpointListItemSchema)

export type DataflowEndpointGroupListSchema = v.InferOutput<typeof DataflowEndpointGroupListSchema>

export const ListDataflowEndpointGroupsResponseSchema = v.pipe(
  v.partial(
    v.object({
      dataflowEndpointGroupList: v.intersect([
        DataflowEndpointGroupListSchema,
        v.pipe(v.any(), v.description('A list of dataflow endpoint groups.')),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Next token returned in the response of a previous <code>ListDataflowEndpointGroups</code> call. Used to get the next page of results.',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type ListDataflowEndpointGroupsResponseSchema = v.InferOutput<
  typeof ListDataflowEndpointGroupsResponseSchema
>

export const EphemerisItemSchema = v.pipe(
  v.partial(
    v.object({
      creationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time the ephemeris was uploaded in UTC.')),
      ]),
      enabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether or not the ephemeris is enabled.')),
      ]),
      ephemerisId: v.intersect([
        UuidSchema,
        v.pipe(v.any(), v.description('The AWS Ground Station ephemeris ID.')),
      ]),
      name: v.intersect([
        SafeNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'A name string associated with the ephemeris. Used as a human-readable identifier for the ephemeris.',
          ),
        ),
      ]),
      priority: v.intersect([
        EphemerisPrioritySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Customer-provided priority score to establish the order in which overlapping ephemerides should be used.</p> <p>The default for customer-provided ephemeris priority is 1, and higher numbers take precedence.</p> <p>Priority must be 1 or greater</p>',
          ),
        ),
      ]),
      sourceS3Object: v.intersect([
        S3ObjectSchema,
        v.pipe(v.any(), v.description('Source S3 object used for the ephemeris.')),
      ]),
      status: v.intersect([
        EphemerisStatusSchema,
        v.pipe(v.any(), v.description('The status of the ephemeris.')),
      ]),
    }),
  ),
  v.description('Ephemeris item.'),
)

export type EphemerisItemSchema = v.InferOutput<typeof EphemerisItemSchema>

export const EphemeridesListSchema = v.pipe(
  v.array(EphemerisItemSchema),
  v.minLength(1),
  v.maxLength(500),
)

export type EphemeridesListSchema = v.InferOutput<typeof EphemeridesListSchema>

export const ListEphemeridesResponseSchema = v.partial(
  v.object({
    ephemerides: v.intersect([
      EphemeridesListSchema,
      v.pipe(v.any(), v.description('List of ephemerides.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(v.any(), v.description('Pagination token.')),
    ]),
  }),
)

export type ListEphemeridesResponseSchema = v.InferOutput<typeof ListEphemeridesResponseSchema>

export const GroundStationDataSchema = v.pipe(
  v.partial(
    v.object({
      groundStationId: v.intersect([
        GroundStationNameSchema,
        v.pipe(v.any(), v.description('UUID of a ground station.')),
      ]),
      groundStationName: v.intersect([
        GroundStationNameSchema,
        v.pipe(v.any(), v.description('Name of a ground station.')),
      ]),
      region: v.intersect([
        AWSRegionSchema,
        v.pipe(v.any(), v.description('Ground station Region.')),
      ]),
    }),
  ),
  v.description('Information about the ground station data.'),
)

export type GroundStationDataSchema = v.InferOutput<typeof GroundStationDataSchema>

export const GroundStationListSchema = v.array(GroundStationDataSchema)

export type GroundStationListSchema = v.InferOutput<typeof GroundStationListSchema>

export const ListGroundStationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      groundStationList: v.intersect([
        GroundStationListSchema,
        v.pipe(v.any(), v.description('List of ground stations.')),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Next token that can be supplied in the next call to get the next page of ground stations.',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type ListGroundStationsResponseSchema = v.InferOutput<
  typeof ListGroundStationsResponseSchema
>

export const MissionProfileListItemSchema = v.pipe(
  v.partial(
    v.object({
      missionProfileArn: v.intersect([
        MissionProfileArnSchema,
        v.pipe(v.any(), v.description('ARN of a mission profile.')),
      ]),
      missionProfileId: v.intersect([
        UuidSchema,
        v.pipe(v.any(), v.description('UUID of a mission profile.')),
      ]),
      name: v.intersect([
        SafeNameSchema,
        v.pipe(v.any(), v.description('Name of a mission profile.')),
      ]),
      region: v.intersect([
        AWSRegionSchema,
        v.pipe(v.any(), v.description('Region of a mission profile.')),
      ]),
    }),
  ),
  v.description('Item in a list of mission profiles.'),
)

export type MissionProfileListItemSchema = v.InferOutput<typeof MissionProfileListItemSchema>

export const MissionProfileListSchema = v.array(MissionProfileListItemSchema)

export type MissionProfileListSchema = v.InferOutput<typeof MissionProfileListSchema>

export const ListMissionProfilesResponseSchema = v.pipe(
  v.partial(
    v.object({
      missionProfileList: v.intersect([
        MissionProfileListSchema,
        v.pipe(v.any(), v.description('List of mission profiles.')),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Next token returned in the response of a previous <code>ListMissionProfiles</code> call. Used to get the next page of results.',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type ListMissionProfilesResponseSchema = v.InferOutput<
  typeof ListMissionProfilesResponseSchema
>

export const SatelliteListItemSchema = v.pipe(
  v.partial(
    v.object({
      currentEphemeris: v.intersect([
        EphemerisMetaDataSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current ephemeris being used to compute the trajectory of the satellite.',
          ),
        ),
      ]),
      groundStations: v.intersect([
        GroundStationIdListSchema,
        v.pipe(
          v.any(),
          v.description('A list of ground stations to which the satellite is on-boarded.'),
        ),
      ]),
      noradSatelliteID: v.intersect([
        NoradSatelliteIDSchema,
        v.pipe(v.any(), v.description('NORAD satellite ID number.')),
      ]),
      satelliteArn: v.intersect([
        SatelliteArnSchema,
        v.pipe(v.any(), v.description('ARN of a satellite.')),
      ]),
      satelliteId: v.intersect([
        UuidSchema,
        v.pipe(v.any(), v.description('UUID of a satellite.')),
      ]),
    }),
  ),
  v.description('Item in a list of satellites.'),
)

export type SatelliteListItemSchema = v.InferOutput<typeof SatelliteListItemSchema>

export const SatelliteListSchema = v.array(SatelliteListItemSchema)

export type SatelliteListSchema = v.InferOutput<typeof SatelliteListSchema>

export const ListSatellitesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Next token that can be supplied in the next call to get the next page of satellites.',
          ),
        ),
      ]),
      satellites: v.intersect([
        SatelliteListSchema,
        v.pipe(v.any(), v.description('List of satellites.')),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type ListSatellitesResponseSchema = v.InferOutput<typeof ListSatellitesResponseSchema>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      tags: v.intersect([
        TagsMapSchema,
        v.pipe(v.any(), v.description('Tags assigned to a resource.')),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type ListTagsForResourceResponseSchema = v.InferOutput<
  typeof ListTagsForResourceResponseSchema
>

export const RegisterAgentResponseSchema = v.partial(
  v.object({
    agentId: v.intersect([UuidSchema, v.pipe(v.any(), v.description('UUID of registered agent.'))]),
  }),
)

export type RegisterAgentResponseSchema = v.InferOutput<typeof RegisterAgentResponseSchema>

export const AgentCpuCoresListSchema = v.pipe(
  v.array(IntegerSchema),
  v.minLength(0),
  v.maxLength(256),
)

export type AgentCpuCoresListSchema = v.InferOutput<typeof AgentCpuCoresListSchema>

export const VersionStringSchema = v.pipe(
  v.string(),
  v.regex(/^(0|[1-9]\d*)(\.(0|[1-9]\d*))*$/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type VersionStringSchema = v.InferOutput<typeof VersionStringSchema>

export const ComponentTypeStringSchema = v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_]{1,64}$/))

export type ComponentTypeStringSchema = v.InferOutput<typeof ComponentTypeStringSchema>

export const VersionStringListSchema = v.pipe(
  v.array(VersionStringSchema),
  v.minLength(1),
  v.maxLength(20),
)

export type VersionStringListSchema = v.InferOutput<typeof VersionStringListSchema>

export const ComponentVersionSchema = v.pipe(
  v.object({
    componentType: v.intersect([
      ComponentTypeStringSchema,
      v.pipe(v.any(), v.description('Component type.')),
    ]),
    versions: v.intersect([
      VersionStringListSchema,
      v.pipe(v.any(), v.description('List of versions.')),
    ]),
  }),
  v.description('Version information for agent components.'),
)

export type ComponentVersionSchema = v.InferOutput<typeof ComponentVersionSchema>

export const ComponentVersionListSchema = v.pipe(
  v.array(ComponentVersionSchema),
  v.minLength(1),
  v.maxLength(20),
)

export type ComponentVersionListSchema = v.InferOutput<typeof ComponentVersionListSchema>

export const InstanceIdSchema = v.pipe(
  v.string(),
  v.regex(/^[a-z0-9-]{10,64}$/),
  v.minCodePoints(10),
  v.maxCodePoints(64),
)

export type InstanceIdSchema = v.InferOutput<typeof InstanceIdSchema>

export const InstanceTypeSchema = v.pipe(
  v.string(),
  v.regex(/^[a-z0-9.-]{1,64}$/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type InstanceTypeSchema = v.InferOutput<typeof InstanceTypeSchema>

export const CapabilityArnSchema = v.string()

export type CapabilityArnSchema = v.InferOutput<typeof CapabilityArnSchema>

export const CapabilityArnListSchema = v.pipe(
  v.array(CapabilityArnSchema),
  v.minLength(1),
  v.maxLength(20),
)

export type CapabilityArnListSchema = v.InferOutput<typeof CapabilityArnListSchema>

export const IpAddressListSchema = v.pipe(
  v.array(IpV4AddressSchema),
  v.minLength(1),
  v.maxLength(20),
)

export type IpAddressListSchema = v.InferOutput<typeof IpAddressListSchema>

export const TagResourceResponseSchema = v.pipe(v.partial(v.object({})), v.description('<p/>'))

export type TagResourceResponseSchema = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.pipe(v.partial(v.object({})), v.description('<p/>'))

export type UntagResourceResponseSchema = v.InferOutput<typeof UntagResourceResponseSchema>

export const UpdateAgentStatusResponseSchema = v.object({
  agentId: v.intersect([UuidSchema, v.pipe(v.any(), v.description('UUID of updated agent.'))]),
})

export type UpdateAgentStatusResponseSchema = v.InferOutput<typeof UpdateAgentStatusResponseSchema>

export const SignatureMapSchema = v.record(v.string(), BooleanSchema)

export type SignatureMapSchema = v.InferOutput<typeof SignatureMapSchema>

export const LongSchema = v.pipe(v.number(), v.integer())

export type LongSchema = v.InferOutput<typeof LongSchema>

export const ComponentStatusDataSchema = v.pipe(
  v.object({
    bytesReceived: v.optional(
      v.intersect([LongSchema, v.pipe(v.any(), v.description('Bytes received by the component.'))]),
    ),
    bytesSent: v.optional(
      v.intersect([LongSchema, v.pipe(v.any(), v.description('Bytes sent by the component.'))]),
    ),
    capabilityArn: v.intersect([
      CapabilityArnSchema,
      v.pipe(v.any(), v.description('Capability ARN of the component.')),
    ]),
    componentType: v.intersect([
      ComponentTypeStringSchema,
      v.pipe(v.any(), v.description('The Component type.')),
    ]),
    dataflowId: v.intersect([
      UuidSchema,
      v.pipe(v.any(), v.description('Dataflow UUID associated with the component.')),
    ]),
    packetsDropped: v.optional(
      v.intersect([LongSchema, v.pipe(v.any(), v.description('Packets dropped by component.'))]),
    ),
    status: v.intersect([AgentStatusSchema, v.pipe(v.any(), v.description('Component status.'))]),
  }),
  v.description('Data on the status of agent components.'),
)

export type ComponentStatusDataSchema = v.InferOutput<typeof ComponentStatusDataSchema>

export const AgentDetailsSchema = v.pipe(
  v.object({
    agentCpuCores: v.optional(
      v.intersect([
        AgentCpuCoresListSchema,
        v.pipe(v.any(), v.description('List of CPU cores reserved for the agent.')),
      ]),
    ),
    agentVersion: v.intersect([
      VersionStringSchema,
      v.pipe(v.any(), v.description('Current agent version.')),
    ]),
    componentVersions: v.intersect([
      ComponentVersionListSchema,
      v.pipe(v.any(), v.description('List of versions being used by agent components.')),
    ]),
    instanceId: v.intersect([
      InstanceIdSchema,
      v.pipe(v.any(), v.description('ID of EC2 instance agent is running on.')),
    ]),
    instanceType: v.intersect([
      InstanceTypeSchema,
      v.pipe(v.any(), v.description('Type of EC2 instance agent is running on.')),
    ]),
    reservedCpuCores: v.optional(
      v.intersect([
        AgentCpuCoresListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<note> <p>This field should not be used. Use agentCpuCores instead.</p> </note> <p>List of CPU cores reserved for processes other than the agent running on the EC2 instance.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('Detailed information about the agent.'),
)

export type AgentDetailsSchema = v.InferOutput<typeof AgentDetailsSchema>

export const AggregateStatusSchema = v.pipe(
  v.object({
    signatureMap: v.optional(
      v.intersect([
        SignatureMapSchema,
        v.pipe(v.any(), v.description('Sparse map of failure signatures.')),
      ]),
    ),
    status: v.intersect([AgentStatusSchema, v.pipe(v.any(), v.description('Aggregate status.'))]),
  }),
  v.description('Aggregate status of Agent components.'),
)

export type AggregateStatusSchema = v.InferOutput<typeof AggregateStatusSchema>

export const AnyArnSchema = v.pipe(
  v.string(),
  v.regex(/^(arn:aws:)[\s\S]{0,1024}$/),
  v.minCodePoints(5),
  v.maxCodePoints(1024),
)

export type AnyArnSchema = v.InferOutput<typeof AnyArnSchema>

export const CancelContactRequestSchema = v.pipe(v.partial(v.object({})), v.description('<p/>'))

export type CancelContactRequestSchema = v.InferOutput<typeof CancelContactRequestSchema>

export const ComponentStatusListSchema = v.pipe(
  v.array(ComponentStatusDataSchema),
  v.minLength(0),
  v.maxLength(20),
)

export type ComponentStatusListSchema = v.InferOutput<typeof ComponentStatusListSchema>

export const CreateConfigRequestSchema = v.pipe(
  v.object({
    configData: v.intersect([
      ConfigTypeDataSchema,
      v.pipe(v.any(), v.description('Parameters of a <code>Config</code>.')),
    ]),
    name: v.intersect([
      SafeNameSchema,
      v.pipe(v.any(), v.description('Name of a <code>Config</code>.')),
    ]),
    tags: v.optional(
      v.intersect([
        TagsMapSchema,
        v.pipe(v.any(), v.description('Tags assigned to a <code>Config</code>.')),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type CreateConfigRequestSchema = v.InferOutput<typeof CreateConfigRequestSchema>

export const CreateDataflowEndpointGroupRequestSchema = v.pipe(
  v.object({
    contactPostPassDurationSeconds: v.optional(
      v.intersect([
        DataflowEndpointGroupDurationInSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amount of time, in seconds, after a contact ends that the Ground Station Dataflow Endpoint Group will be in a <code>POSTPASS</code> state. A Ground Station Dataflow Endpoint Group State Change event will be emitted when the Dataflow Endpoint Group enters and exits the <code>POSTPASS</code> state.',
          ),
        ),
      ]),
    ),
    contactPrePassDurationSeconds: v.optional(
      v.intersect([
        DataflowEndpointGroupDurationInSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amount of time, in seconds, before a contact starts that the Ground Station Dataflow Endpoint Group will be in a <code>PREPASS</code> state. A Ground Station Dataflow Endpoint Group State Change event will be emitted when the Dataflow Endpoint Group enters and exits the <code>PREPASS</code> state.',
          ),
        ),
      ]),
    ),
    endpointDetails: v.intersect([
      EndpointDetailsListSchema,
      v.pipe(
        v.any(),
        v.description('Endpoint details of each endpoint in the dataflow endpoint group.'),
      ),
    ]),
    tags: v.optional(
      v.intersect([
        TagsMapSchema,
        v.pipe(v.any(), v.description('Tags of a dataflow endpoint group.')),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type CreateDataflowEndpointGroupRequestSchema = v.InferOutput<
  typeof CreateDataflowEndpointGroupRequestSchema
>

export const EphemerisDataSchema = v.pipe(
  v.partial(v.object({ oem: OEMEphemerisSchema, tle: TLEEphemerisSchema })),
  v.description('Ephemeris data.'),
)

export type EphemerisDataSchema = v.InferOutput<typeof EphemerisDataSchema>

export const CustomerEphemerisPrioritySchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(99999),
)

export type CustomerEphemerisPrioritySchema = v.InferOutput<typeof CustomerEphemerisPrioritySchema>

export const CreateEphemerisRequestSchema = v.object({
  enabled: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Whether to set the ephemeris status to <code>ENABLED</code> after validation.</p> <p>Setting this to false will set the ephemeris status to <code>DISABLED</code> after validation.</p>',
        ),
      ),
    ]),
  ),
  ephemeris: v.optional(
    v.intersect([EphemerisDataSchema, v.pipe(v.any(), v.description('Ephemeris data.'))]),
  ),
  expirationTime: v.optional(
    v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'An overall expiration time for the ephemeris in UTC, after which it will become <code>EXPIRED</code>.',
        ),
      ),
    ]),
  ),
  kmsKeyArn: v.optional(
    v.intersect([
      KeyArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of a KMS key used to encrypt the ephemeris in Ground Station.'),
      ),
    ]),
  ),
  name: v.intersect([
    SafeNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'A name string associated with the ephemeris. Used as a human-readable identifier for the ephemeris.',
      ),
    ),
  ]),
  priority: v.optional(
    v.intersect([
      CustomerEphemerisPrioritySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Customer-provided priority score to establish the order in which overlapping ephemerides should be used.</p> <p>The default for customer-provided ephemeris priority is 1, and higher numbers take precedence.</p> <p>Priority must be 1 or greater</p>',
        ),
      ),
    ]),
  ),
  satelliteId: v.intersect([
    UuidSchema,
    v.pipe(v.any(), v.description('AWS Ground Station satellite ID for this ephemeris.')),
  ]),
  tags: v.optional(
    v.intersect([TagsMapSchema, v.pipe(v.any(), v.description('Tags assigned to an ephemeris.'))]),
  ),
})

export type CreateEphemerisRequestSchema = v.InferOutput<typeof CreateEphemerisRequestSchema>

export const CreateMissionProfileRequestSchema = v.pipe(
  v.object({
    contactPostPassDurationSeconds: v.optional(
      v.intersect([
        DurationInSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
          ),
        ),
      ]),
    ),
    contactPrePassDurationSeconds: v.optional(
      v.intersect([
        DurationInSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amount of time prior to contact start you’d like to receive a CloudWatch event indicating an upcoming pass.',
          ),
        ),
      ]),
    ),
    dataflowEdges: v.intersect([
      DataflowEdgeListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of lists of ARNs. Each list of ARNs is an edge, with a <i>from</i> <code>Config</code> and a <i>to</i> <code>Config</code>.',
        ),
      ),
    ]),
    minimumViableContactDurationSeconds: v.intersect([
      PositiveDurationInSecondsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Smallest amount of time in seconds that you’d like to see for an available contact. AWS Ground Station will not present you with contacts shorter than this duration.',
        ),
      ),
    ]),
    name: v.intersect([
      SafeNameSchema,
      v.pipe(v.any(), v.description('Name of a mission profile.')),
    ]),
    streamsKmsKey: v.optional(
      v.intersect([
        KmsKeySchema,
        v.pipe(v.any(), v.description('KMS key to use for encrypting streams.')),
      ]),
    ),
    streamsKmsRole: v.optional(
      v.intersect([
        RoleArnSchema,
        v.pipe(v.any(), v.description('Role to use for encrypting streams with KMS key.')),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        TagsMapSchema,
        v.pipe(v.any(), v.description('Tags assigned to a mission profile.')),
      ]),
    ),
    trackingConfigArn: v.intersect([
      ConfigArnSchema,
      v.pipe(v.any(), v.description('ARN of a tracking <code>Config</code>.')),
    ]),
  }),
  v.description('<p/>'),
)

export type CreateMissionProfileRequestSchema = v.InferOutput<
  typeof CreateMissionProfileRequestSchema
>

export const DeleteConfigRequestSchema = v.pipe(v.partial(v.object({})), v.description('<p/>'))

export type DeleteConfigRequestSchema = v.InferOutput<typeof DeleteConfigRequestSchema>

export const DeleteDataflowEndpointGroupRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('<p/>'),
)

export type DeleteDataflowEndpointGroupRequestSchema = v.InferOutput<
  typeof DeleteDataflowEndpointGroupRequestSchema
>

export const DeleteEphemerisRequestSchema = v.partial(v.object({}))

export type DeleteEphemerisRequestSchema = v.InferOutput<typeof DeleteEphemerisRequestSchema>

export const DeleteMissionProfileRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('<p/>'),
)

export type DeleteMissionProfileRequestSchema = v.InferOutput<
  typeof DeleteMissionProfileRequestSchema
>

export const DescribeContactRequestSchema = v.pipe(v.partial(v.object({})), v.description('<p/>'))

export type DescribeContactRequestSchema = v.InferOutput<typeof DescribeContactRequestSchema>

export const DescribeEphemerisRequestSchema = v.partial(v.object({}))

export type DescribeEphemerisRequestSchema = v.InferOutput<typeof DescribeEphemerisRequestSchema>

export const DiscoveryDataSchema = v.pipe(
  v.object({
    capabilityArns: v.intersect([
      CapabilityArnListSchema,
      v.pipe(v.any(), v.description('List of capabilities to associate with agent.')),
    ]),
    privateIpAddresses: v.intersect([
      IpAddressListSchema,
      v.pipe(v.any(), v.description('List of private IP addresses to associate with agent.')),
    ]),
    publicIpAddresses: v.intersect([
      IpAddressListSchema,
      v.pipe(v.any(), v.description('List of public IP addresses to associate with agent.')),
    ]),
  }),
  v.description('Data for agent discovery.'),
)

export type DiscoveryDataSchema = v.InferOutput<typeof DiscoveryDataSchema>

export const EphemerisStatusListSchema = v.pipe(
  v.array(EphemerisStatusSchema),
  v.minLength(0),
  v.maxLength(500),
)

export type EphemerisStatusListSchema = v.InferOutput<typeof EphemerisStatusListSchema>

export const GetAgentConfigurationRequestSchema = v.partial(v.object({}))

export type GetAgentConfigurationRequestSchema = v.InferOutput<
  typeof GetAgentConfigurationRequestSchema
>

export const GetConfigRequestSchema = v.pipe(v.partial(v.object({})), v.description('<p/>'))

export type GetConfigRequestSchema = v.InferOutput<typeof GetConfigRequestSchema>

export const GetDataflowEndpointGroupRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('<p/>'),
)

export type GetDataflowEndpointGroupRequestSchema = v.InferOutput<
  typeof GetDataflowEndpointGroupRequestSchema
>

export const MonthSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(12))

export type MonthSchema = v.InferOutput<typeof MonthSchema>

export const YearSchema = v.pipe(v.number(), v.integer(), v.minValue(2018), v.maxValue(3000))

export type YearSchema = v.InferOutput<typeof YearSchema>

export const GetMinuteUsageRequestSchema = v.pipe(
  v.object({
    month: v.intersect([
      MonthSchema,
      v.pipe(v.any(), v.description('The month being requested, with a value of 1-12.')),
    ]),
    year: v.intersect([
      YearSchema,
      v.pipe(v.any(), v.description('The year being requested, in the format of YYYY.')),
    ]),
  }),
  v.description('<p/>'),
)

export type GetMinuteUsageRequestSchema = v.InferOutput<typeof GetMinuteUsageRequestSchema>

export const GetMissionProfileRequestSchema = v.pipe(v.partial(v.object({})), v.description('<p/>'))

export type GetMissionProfileRequestSchema = v.InferOutput<typeof GetMissionProfileRequestSchema>

export const GetSatelliteRequestSchema = v.pipe(v.partial(v.object({})), v.description('<p/>'))

export type GetSatelliteRequestSchema = v.InferOutput<typeof GetSatelliteRequestSchema>

export const PaginationMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(100),
)

export type PaginationMaxResultsSchema = v.InferOutput<typeof PaginationMaxResultsSchema>

export const ListConfigsRequestSchema = v.pipe(v.partial(v.object({})), v.description('<p/>'))

export type ListConfigsRequestSchema = v.InferOutput<typeof ListConfigsRequestSchema>

export const StatusListSchema = v.pipe(
  v.array(ContactStatusSchema),
  v.minLength(0),
  v.maxLength(500),
)

export type StatusListSchema = v.InferOutput<typeof StatusListSchema>

export const ListContactsRequestSchema = v.pipe(
  v.object({
    endTime: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('End time of a contact in UTC.')),
    ]),
    groundStation: v.optional(
      v.intersect([
        GroundStationNameSchema,
        v.pipe(v.any(), v.description('Name of a ground station.')),
      ]),
    ),
    maxResults: v.optional(
      v.intersect([
        PaginationMaxResultsSchema,
        v.pipe(v.any(), v.description('Maximum number of contacts returned.')),
      ]),
    ),
    missionProfileArn: v.optional(
      v.intersect([
        MissionProfileArnSchema,
        v.pipe(v.any(), v.description('ARN of a mission profile.')),
      ]),
    ),
    nextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Next token returned in the request of a previous <code>ListContacts</code> call. Used to get the next page of results.',
          ),
        ),
      ]),
    ),
    satelliteArn: v.optional(
      v.intersect([SatelliteArnSchema, v.pipe(v.any(), v.description('ARN of a satellite.'))]),
    ),
    startTime: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('Start time of a contact in UTC.')),
    ]),
    statusList: v.intersect([
      StatusListSchema,
      v.pipe(v.any(), v.description('Status of a contact reservation.')),
    ]),
  }),
  v.description('<p/>'),
)

export type ListContactsRequestSchema = v.InferOutput<typeof ListContactsRequestSchema>

export const ListDataflowEndpointGroupsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('<p/>'),
)

export type ListDataflowEndpointGroupsRequestSchema = v.InferOutput<
  typeof ListDataflowEndpointGroupsRequestSchema
>

export const ListEphemeridesRequestSchema = v.object({
  endTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        'The end time to list in UTC. The operation will return an ephemeris if its expiration time is within the time range defined by the <code>startTime</code> and <code>endTime</code>.',
      ),
    ),
  ]),
  satelliteId: v.intersect([
    UuidSchema,
    v.pipe(v.any(), v.description('The AWS Ground Station satellite ID to list ephemeris for.')),
  ]),
  startTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        'The start time to list in UTC. The operation will return an ephemeris if its expiration time is within the time range defined by the <code>startTime</code> and <code>endTime</code>.',
      ),
    ),
  ]),
  statusList: v.optional(
    v.intersect([
      EphemerisStatusListSchema,
      v.pipe(v.any(), v.description('The list of ephemeris status to return.')),
    ]),
  ),
})

export type ListEphemeridesRequestSchema = v.InferOutput<typeof ListEphemeridesRequestSchema>

export const ListGroundStationsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('<p/>'),
)

export type ListGroundStationsRequestSchema = v.InferOutput<typeof ListGroundStationsRequestSchema>

export const ListMissionProfilesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('<p/>'),
)

export type ListMissionProfilesRequestSchema = v.InferOutput<
  typeof ListMissionProfilesRequestSchema
>

export const ListSatellitesRequestSchema = v.pipe(v.partial(v.object({})), v.description('<p/>'))

export type ListSatellitesRequestSchema = v.InferOutput<typeof ListSatellitesRequestSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('<p/>'),
)

export type ListTagsForResourceRequestSchema = v.InferOutput<
  typeof ListTagsForResourceRequestSchema
>

export const RegisterAgentRequestSchema = v.object({
  agentDetails: v.intersect([
    AgentDetailsSchema,
    v.pipe(v.any(), v.description('Detailed information about the agent being registered.')),
  ]),
  discoveryData: v.intersect([
    DiscoveryDataSchema,
    v.pipe(
      v.any(),
      v.description('Data for associating an agent with the capabilities it is managing.'),
    ),
  ]),
})

export type RegisterAgentRequestSchema = v.InferOutput<typeof RegisterAgentRequestSchema>

export const ReserveContactRequestSchema = v.pipe(
  v.object({
    endTime: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('End time of a contact in UTC.')),
    ]),
    groundStation: v.intersect([
      GroundStationNameSchema,
      v.pipe(v.any(), v.description('Name of a ground station.')),
    ]),
    missionProfileArn: v.intersect([
      MissionProfileArnSchema,
      v.pipe(v.any(), v.description('ARN of a mission profile.')),
    ]),
    satelliteArn: v.intersect([
      SatelliteArnSchema,
      v.pipe(v.any(), v.description('ARN of a satellite')),
    ]),
    startTime: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('Start time of a contact in UTC.')),
    ]),
    tags: v.optional(
      v.intersect([TagsMapSchema, v.pipe(v.any(), v.description('Tags assigned to a contact.'))]),
    ),
  }),
  v.description('<p/>'),
)

export type ReserveContactRequestSchema = v.InferOutput<typeof ReserveContactRequestSchema>

export const TagKeysSchema = v.pipe(
  v.array(UnboundedStringSchema),
  v.minLength(0),
  v.maxLength(500),
)

export type TagKeysSchema = v.InferOutput<typeof TagKeysSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    tags: v.intersect([
      TagsMapSchema,
      v.pipe(v.any(), v.description('Tags assigned to a resource.')),
    ]),
  }),
  v.description('<p/>'),
)

export type TagResourceRequestSchema = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.pipe(v.partial(v.object({})), v.description('<p/>'))

export type UntagResourceRequestSchema = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateAgentStatusRequestSchema = v.object({
  aggregateStatus: v.intersect([
    AggregateStatusSchema,
    v.pipe(v.any(), v.description('Aggregate status for agent.')),
  ]),
  componentStatuses: v.intersect([
    ComponentStatusListSchema,
    v.pipe(v.any(), v.description('List of component statuses for agent.')),
  ]),
  taskId: v.intersect([UuidSchema, v.pipe(v.any(), v.description('GUID of agent task.'))]),
})

export type UpdateAgentStatusRequestSchema = v.InferOutput<typeof UpdateAgentStatusRequestSchema>

export const UpdateConfigRequestSchema = v.pipe(
  v.object({
    configData: v.intersect([
      ConfigTypeDataSchema,
      v.pipe(v.any(), v.description('Parameters of a <code>Config</code>.')),
    ]),
    name: v.intersect([
      SafeNameSchema,
      v.pipe(v.any(), v.description('Name of a <code>Config</code>.')),
    ]),
  }),
  v.description('<p/>'),
)

export type UpdateConfigRequestSchema = v.InferOutput<typeof UpdateConfigRequestSchema>

export const UpdateEphemerisRequestSchema = v.object({
  enabled: v.intersect([
    BooleanSchema,
    v.pipe(
      v.any(),
      v.description(
        'Whether the ephemeris is enabled or not. Changing this value will not require the ephemeris to be re-validated.',
      ),
    ),
  ]),
  name: v.optional(
    v.intersect([
      SafeNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'A name string associated with the ephemeris. Used as a human-readable identifier for the ephemeris.',
        ),
      ),
    ]),
  ),
  priority: v.optional(
    v.intersect([
      EphemerisPrioritySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Customer-provided priority score to establish the order in which overlapping ephemerides should be used.</p> <p>The default for customer-provided ephemeris priority is 1, and higher numbers take precedence.</p> <p>Priority must be 1 or greater</p>',
        ),
      ),
    ]),
  ),
})

export type UpdateEphemerisRequestSchema = v.InferOutput<typeof UpdateEphemerisRequestSchema>

export const UpdateMissionProfileRequestSchema = v.pipe(
  v.partial(
    v.object({
      contactPostPassDurationSeconds: v.intersect([
        DurationInSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
          ),
        ),
      ]),
      contactPrePassDurationSeconds: v.intersect([
        DurationInSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
          ),
        ),
      ]),
      dataflowEdges: v.intersect([
        DataflowEdgeListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of lists of ARNs. Each list of ARNs is an edge, with a <i>from</i> <code>Config</code> and a <i>to</i> <code>Config</code>.',
          ),
        ),
      ]),
      minimumViableContactDurationSeconds: v.intersect([
        PositiveDurationInSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Smallest amount of time in seconds that you’d like to see for an available contact. AWS Ground Station will not present you with contacts shorter than this duration.',
          ),
        ),
      ]),
      name: v.intersect([
        SafeNameSchema,
        v.pipe(v.any(), v.description('Name of a mission profile.')),
      ]),
      streamsKmsKey: v.intersect([
        KmsKeySchema,
        v.pipe(v.any(), v.description('KMS key to use for encrypting streams.')),
      ]),
      streamsKmsRole: v.intersect([
        RoleArnSchema,
        v.pipe(v.any(), v.description('Role to use for encrypting streams with KMS key.')),
      ]),
      trackingConfigArn: v.intersect([
        ConfigArnSchema,
        v.pipe(v.any(), v.description('ARN of a tracking <code>Config</code>.')),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type UpdateMissionProfileRequestSchema = v.InferOutput<
  typeof UpdateMissionProfileRequestSchema
>
