import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AgentCpuCoresListSchema,
  AgentStatusSchema,
  AntennaDownlinkConfigSchema,
  AntennaDownlinkDemodDecodeConfigSchema,
  AntennaUplinkConfigSchema,
  CapabilityArnListSchema,
  ComponentStatusDataSchema,
  ComponentVersionListSchema,
  ConfigIdResponseSchema,
  ContactIdResponseSchema,
  ContactStatusSchema,
  DataflowEdgeSchema,
  DataflowEndpointConfigSchema,
  DataflowEndpointGroupIdResponseSchema,
  DescribeContactResponseSchema,
  DescribeEphemerisResponseSchema,
  EndpointDetailsSchema,
  EphemerisIdResponseSchema,
  EphemerisStatusSchema,
  GetAgentConfigurationResponseSchema,
  GetConfigResponseSchema,
  GetDataflowEndpointGroupResponseSchema,
  GetMinuteUsageResponseSchema,
  GetMissionProfileResponseSchema,
  GetSatelliteResponseSchema,
  InstanceIdSchema,
  InstanceTypeSchema,
  IpAddressListSchema,
  KeyAliasArnSchema,
  KeyArnSchema,
  ListConfigsResponseSchema,
  ListContactsResponseSchema,
  ListDataflowEndpointGroupsResponseSchema,
  ListEphemeridesResponseSchema,
  ListGroundStationsResponseSchema,
  ListMissionProfilesResponseSchema,
  ListSatellitesResponseSchema,
  ListTagsForResourceResponseSchema,
  MissionProfileIdResponseSchema,
  OEMEphemerisSchema,
  RegisterAgentResponseSchema,
  S3RecordingConfigSchema,
  SignatureMapSchema,
  StringSchema,
  TLEEphemerisSchema,
  TagResourceResponseSchema,
  TrackingConfigSchema,
  UnboundedStringSchema,
  UntagResourceResponseSchema,
  UpdateAgentStatusResponseSchema,
  UplinkEchoConfigSchema,
  VersionStringSchema,
} from './components'

export const contract = {
  getContactContactId: oc
    .route({
      method: 'GET',
      path: '/contact/{contactId}',
      description: 'Describes an existing contact.',
      successDescription: 'Success',
    })
    .input(
      type({
        contactId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(DescribeContactResponseSchema),
  deleteContactContactId: oc
    .route({
      method: 'DELETE',
      path: '/contact/{contactId}',
      description: 'Cancels a contact with a specified contact ID.',
      successDescription: 'Success',
    })
    .input(
      type({
        contactId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(ContactIdResponseSchema),
  getConfig: oc
    .route({
      method: 'GET',
      path: '/config',
      description: 'Returns a list of <code>Config</code> objects.',
      successDescription: 'Success',
    })
    .input(
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 100'),
        'nextToken?': type('string')
          .and(/^[A-Za-z0-9-\/+_.=]+$/)
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      }),
    )
    .output(ListConfigsResponseSchema),
  postConfig: oc
    .route({
      method: 'POST',
      path: '/config',
      description:
        '<p>Creates a <code>Config</code> with the specified <code>configData</code> parameters.</p> <p>Only one type of <code>configData</code> can be specified.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        configData: type({
          'antennaDownlinkConfig?': type(AntennaDownlinkConfigSchema).and(
            type('unknown').describe(
              'Information about how AWS Ground Station should configure an antenna for downlink during a contact.',
            ),
          ),
          'antennaDownlinkDemodDecodeConfig?': type(AntennaDownlinkDemodDecodeConfigSchema).and(
            type('unknown').describe(
              'Information about how AWS Ground Station should conﬁgure an antenna for downlink demod decode during a contact.',
            ),
          ),
          'antennaUplinkConfig?': type(AntennaUplinkConfigSchema).and(
            type('unknown').describe(
              'Information about how AWS Ground Station should conﬁgure an antenna for uplink during a contact.',
            ),
          ),
          'dataflowEndpointConfig?': type(DataflowEndpointConfigSchema).and(
            type('unknown').describe(
              'Information about the dataflow endpoint <code>Config</code>.',
            ),
          ),
          's3RecordingConfig?': type(S3RecordingConfigSchema).and(
            type('unknown').describe('Information about an S3 recording <code>Config</code>.'),
          ),
          'trackingConfig?': type(TrackingConfigSchema).and(
            type('unknown').describe(
              'Object that determines whether tracking should be used during a contact executed with this <code>Config</code> in the mission profile. ',
            ),
          ),
          'uplinkEchoConfig?': type(UplinkEchoConfigSchema).and(
            type('unknown').describe(
              '<p>Information about an uplink echo <code>Config</code>.</p> <p>Parameters from the <code>AntennaUplinkConfig</code>, corresponding to the specified <code>AntennaUplinkConfigArn</code>, are used when this <code>UplinkEchoConfig</code> is used in a contact.</p>',
            ),
          ),
        }).describe(
          '<p>Object containing the parameters of a <code>Config</code>.</p> <p>See the subtype definitions for what each type of <code>Config</code> contains.</p>',
        ),
        name: type('string')
          .and(/^[ a-zA-Z0-9_:-]{1,256}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Name of a <code>Config</code>.'),
        'tags?': type({ '[string]': StringSchema }).describe(
          'Tags assigned to a <code>Config</code>.',
        ),
      }),
    )
    .output(ConfigIdResponseSchema),
  getDataflowEndpointGroup: oc
    .route({
      method: 'GET',
      path: '/dataflowEndpointGroup',
      description: 'Returns a list of <code>DataflowEndpoint</code> groups.',
      successDescription: 'Success',
    })
    .input(
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 100'),
        'nextToken?': type('string')
          .and(/^[A-Za-z0-9-\/+_.=]+$/)
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      }),
    )
    .output(ListDataflowEndpointGroupsResponseSchema),
  postDataflowEndpointGroup: oc
    .route({
      method: 'POST',
      path: '/dataflowEndpointGroup',
      description:
        '<p>Creates a <code>DataflowEndpoint</code> group containing the specified list of <code>DataflowEndpoint</code> objects.</p> <p>The <code>name</code> field in each endpoint is used in your mission profile <code>DataflowEndpointConfig</code> to specify which endpoints to use during a contact.</p> <p>When a contact uses multiple <code>DataflowEndpointConfig</code> objects, each <code>Config</code> must match a <code>DataflowEndpoint</code> in the same group.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        'contactPostPassDurationSeconds?': type(
          'number.integer >= 120 & number.integer <= 480',
        ).describe(
          'Amount of time, in seconds, after a contact ends that the Ground Station Dataflow Endpoint Group will be in a <code>POSTPASS</code> state. A Ground Station Dataflow Endpoint Group State Change event will be emitted when the Dataflow Endpoint Group enters and exits the <code>POSTPASS</code> state.',
        ),
        'contactPrePassDurationSeconds?': type(
          'number.integer >= 120 & number.integer <= 480',
        ).describe(
          'Amount of time, in seconds, before a contact starts that the Ground Station Dataflow Endpoint Group will be in a <code>PREPASS</code> state. A Ground Station Dataflow Endpoint Group State Change event will be emitted when the Dataflow Endpoint Group enters and exits the <code>PREPASS</code> state.',
        ),
        endpointDetails: type(type(EndpointDetailsSchema).array())
          .and(type('0 <= unknown[] <= 500'))
          .describe('Endpoint details of each endpoint in the dataflow endpoint group.'),
        'tags?': type({ '[string]': StringSchema }).describe('Tags of a dataflow endpoint group.'),
      }),
    )
    .output(DataflowEndpointGroupIdResponseSchema),
  postEphemeris: oc
    .route({
      method: 'POST',
      path: '/ephemeris',
      description: 'Creates an Ephemeris with the specified <code>EphemerisData</code>.',
      successDescription: 'Success',
    })
    .input(
      type({
        'enabled?': type('boolean').describe(
          '<p>Whether to set the ephemeris status to <code>ENABLED</code> after validation.</p> <p>Setting this to false will set the ephemeris status to <code>DISABLED</code> after validation.</p>',
        ),
        'ephemeris?': type({ 'oem?': OEMEphemerisSchema, 'tle?': TLEEphemerisSchema }).describe(
          'Ephemeris data.',
        ),
        'expirationTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'An overall expiration time for the ephemeris in UTC, after which it will become <code>EXPIRED</code>.',
        ),
        'kmsKeyArn?': type('string').describe(
          'The ARN of a KMS key used to encrypt the ephemeris in Ground Station.',
        ),
        name: type('string')
          .and(/^[ a-zA-Z0-9_:-]{1,256}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'A name string associated with the ephemeris. Used as a human-readable identifier for the ephemeris.',
          ),
        'priority?': type('number.integer >= 1 & number.integer <= 99999').describe(
          '<p>Customer-provided priority score to establish the order in which overlapping ephemerides should be used.</p> <p>The default for customer-provided ephemeris priority is 1, and higher numbers take precedence.</p> <p>Priority must be 1 or greater</p>',
        ),
        satelliteId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('AWS Ground Station satellite ID for this ephemeris.'),
        'tags?': type({ '[string]': StringSchema }).describe('Tags assigned to an ephemeris.'),
      }),
    )
    .output(EphemerisIdResponseSchema),
  getMissionprofile: oc
    .route({
      method: 'GET',
      path: '/missionprofile',
      description: 'Returns a list of mission profiles.',
      successDescription: 'Success',
    })
    .input(
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 100'),
        'nextToken?': type('string')
          .and(/^[A-Za-z0-9-\/+_.=]+$/)
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      }),
    )
    .output(ListMissionProfilesResponseSchema),
  postMissionprofile: oc
    .route({
      method: 'POST',
      path: '/missionprofile',
      description:
        '<p>Creates a mission profile.</p> <p> <code>dataflowEdges</code> is a list of lists of strings. Each lower level list of strings has two elements: a <i>from</i> ARN and a <i>to</i> ARN.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        'contactPostPassDurationSeconds?': type(
          'number.integer >= 0 & number.integer <= 21600',
        ).describe(
          'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
        ),
        'contactPrePassDurationSeconds?': type(
          'number.integer >= 0 & number.integer <= 21600',
        ).describe(
          'Amount of time prior to contact start you’d like to receive a CloudWatch event indicating an upcoming pass.',
        ),
        dataflowEdges: type(type(DataflowEdgeSchema).array())
          .and(type('0 <= unknown[] <= 500'))
          .describe(
            'A list of lists of ARNs. Each list of ARNs is an edge, with a <i>from</i> <code>Config</code> and a <i>to</i> <code>Config</code>.',
          ),
        minimumViableContactDurationSeconds: type(
          'number.integer >= 1 & number.integer <= 21600',
        ).describe(
          'Smallest amount of time in seconds that you’d like to see for an available contact. AWS Ground Station will not present you with contacts shorter than this duration.',
        ),
        name: type('string')
          .and(/^[ a-zA-Z0-9_:-]{1,256}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Name of a mission profile.'),
        'streamsKmsKey?': type({
          'kmsAliasArn?': type(KeyAliasArnSchema).and(type('unknown').describe('KMS Alias Arn.')),
          'kmsKeyArn?': type(KeyArnSchema).and(type('unknown').describe('KMS Key Arn.')),
        }).describe('AWS Key Management Service (KMS) Key.'),
        'streamsKmsRole?': type('string').describe(
          'Role to use for encrypting streams with KMS key.',
        ),
        'tags?': type({ '[string]': StringSchema }).describe('Tags assigned to a mission profile.'),
        trackingConfigArn: type('string').describe('ARN of a tracking <code>Config</code>.'),
      }),
    )
    .output(MissionProfileIdResponseSchema),
  getConfigConfigTypeConfigId: oc
    .route({
      method: 'GET',
      path: '/config/{configType}/{configId}',
      description:
        '<p>Returns <code>Config</code> information.</p> <p>Only one <code>Config</code> response can be returned.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        configId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        configType: type(
          "'antenna-downlink' | 'antenna-downlink-demod-decode' | 'antenna-uplink' | 'dataflow-endpoint' | 'tracking' | 'uplink-echo' | 's3-recording'",
        ),
      }),
    )
    .output(GetConfigResponseSchema),
  putConfigConfigTypeConfigId: oc
    .route({
      method: 'PUT',
      path: '/config/{configType}/{configId}',
      description:
        '<p>Updates the <code>Config</code> used when scheduling contacts.</p> <p>Updating a <code>Config</code> will not update the execution parameters for existing future contacts scheduled with this <code>Config</code>.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        configId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        configType: type(
          "'antenna-downlink' | 'antenna-downlink-demod-decode' | 'antenna-uplink' | 'dataflow-endpoint' | 'tracking' | 'uplink-echo' | 's3-recording'",
        ),
        configData: type({
          'antennaDownlinkConfig?': type(AntennaDownlinkConfigSchema).and(
            type('unknown').describe(
              'Information about how AWS Ground Station should configure an antenna for downlink during a contact.',
            ),
          ),
          'antennaDownlinkDemodDecodeConfig?': type(AntennaDownlinkDemodDecodeConfigSchema).and(
            type('unknown').describe(
              'Information about how AWS Ground Station should conﬁgure an antenna for downlink demod decode during a contact.',
            ),
          ),
          'antennaUplinkConfig?': type(AntennaUplinkConfigSchema).and(
            type('unknown').describe(
              'Information about how AWS Ground Station should conﬁgure an antenna for uplink during a contact.',
            ),
          ),
          'dataflowEndpointConfig?': type(DataflowEndpointConfigSchema).and(
            type('unknown').describe(
              'Information about the dataflow endpoint <code>Config</code>.',
            ),
          ),
          's3RecordingConfig?': type(S3RecordingConfigSchema).and(
            type('unknown').describe('Information about an S3 recording <code>Config</code>.'),
          ),
          'trackingConfig?': type(TrackingConfigSchema).and(
            type('unknown').describe(
              'Object that determines whether tracking should be used during a contact executed with this <code>Config</code> in the mission profile. ',
            ),
          ),
          'uplinkEchoConfig?': type(UplinkEchoConfigSchema).and(
            type('unknown').describe(
              '<p>Information about an uplink echo <code>Config</code>.</p> <p>Parameters from the <code>AntennaUplinkConfig</code>, corresponding to the specified <code>AntennaUplinkConfigArn</code>, are used when this <code>UplinkEchoConfig</code> is used in a contact.</p>',
            ),
          ),
        }).describe(
          '<p>Object containing the parameters of a <code>Config</code>.</p> <p>See the subtype definitions for what each type of <code>Config</code> contains.</p>',
        ),
        name: type('string')
          .and(/^[ a-zA-Z0-9_:-]{1,256}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Name of a <code>Config</code>.'),
      }),
    )
    .output(ConfigIdResponseSchema),
  deleteConfigConfigTypeConfigId: oc
    .route({
      method: 'DELETE',
      path: '/config/{configType}/{configId}',
      description: 'Deletes a <code>Config</code>.',
      successDescription: 'Success',
    })
    .input(
      type({
        configId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        configType: type(
          "'antenna-downlink' | 'antenna-downlink-demod-decode' | 'antenna-uplink' | 'dataflow-endpoint' | 'tracking' | 'uplink-echo' | 's3-recording'",
        ),
      }),
    )
    .output(ConfigIdResponseSchema),
  getDataflowEndpointGroupDataflowEndpointGroupId: oc
    .route({
      method: 'GET',
      path: '/dataflowEndpointGroup/{dataflowEndpointGroupId}',
      description: 'Returns the dataflow endpoint group.',
      successDescription: 'Success',
    })
    .input(
      type({
        dataflowEndpointGroupId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(GetDataflowEndpointGroupResponseSchema),
  deleteDataflowEndpointGroupDataflowEndpointGroupId: oc
    .route({
      method: 'DELETE',
      path: '/dataflowEndpointGroup/{dataflowEndpointGroupId}',
      description: 'Deletes a dataflow endpoint group.',
      successDescription: 'Success',
    })
    .input(
      type({
        dataflowEndpointGroupId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(DataflowEndpointGroupIdResponseSchema),
  getEphemerisEphemerisId: oc
    .route({
      method: 'GET',
      path: '/ephemeris/{ephemerisId}',
      description: 'Describes an existing ephemeris.',
      successDescription: 'Success',
    })
    .input(
      type({
        ephemerisId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(DescribeEphemerisResponseSchema),
  putEphemerisEphemerisId: oc
    .route({
      method: 'PUT',
      path: '/ephemeris/{ephemerisId}',
      description: 'Updates an existing ephemeris',
      successDescription: 'Success',
    })
    .input(
      type({
        ephemerisId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        enabled: type('boolean').describe(
          'Whether the ephemeris is enabled or not. Changing this value will not require the ephemeris to be re-validated.',
        ),
        'name?': type('string')
          .and(/^[ a-zA-Z0-9_:-]{1,256}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'A name string associated with the ephemeris. Used as a human-readable identifier for the ephemeris.',
          ),
        'priority?': type('number.integer >= 0 & number.integer <= 99999').describe(
          '<p>Customer-provided priority score to establish the order in which overlapping ephemerides should be used.</p> <p>The default for customer-provided ephemeris priority is 1, and higher numbers take precedence.</p> <p>Priority must be 1 or greater</p>',
        ),
      }),
    )
    .output(EphemerisIdResponseSchema),
  deleteEphemerisEphemerisId: oc
    .route({
      method: 'DELETE',
      path: '/ephemeris/{ephemerisId}',
      description: 'Deletes an ephemeris',
      successDescription: 'Success',
    })
    .input(
      type({
        ephemerisId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(EphemerisIdResponseSchema),
  getMissionprofileMissionProfileId: oc
    .route({
      method: 'GET',
      path: '/missionprofile/{missionProfileId}',
      description: 'Returns a mission profile.',
      successDescription: 'Success',
    })
    .input(
      type({
        missionProfileId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(GetMissionProfileResponseSchema),
  putMissionprofileMissionProfileId: oc
    .route({
      method: 'PUT',
      path: '/missionprofile/{missionProfileId}',
      description:
        '<p>Updates a mission profile.</p> <p>Updating a mission profile will not update the execution parameters for existing future contacts.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        missionProfileId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'contactPostPassDurationSeconds?': type(
          'number.integer >= 0 & number.integer <= 21600',
        ).describe(
          'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
        ),
        'contactPrePassDurationSeconds?': type(
          'number.integer >= 0 & number.integer <= 21600',
        ).describe(
          'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
        ),
        'dataflowEdges?': type(type(DataflowEdgeSchema).array())
          .and(type('0 <= unknown[] <= 500'))
          .describe(
            'A list of lists of ARNs. Each list of ARNs is an edge, with a <i>from</i> <code>Config</code> and a <i>to</i> <code>Config</code>.',
          ),
        'minimumViableContactDurationSeconds?': type(
          'number.integer >= 1 & number.integer <= 21600',
        ).describe(
          'Smallest amount of time in seconds that you’d like to see for an available contact. AWS Ground Station will not present you with contacts shorter than this duration.',
        ),
        'name?': type('string')
          .and(/^[ a-zA-Z0-9_:-]{1,256}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Name of a mission profile.'),
        'streamsKmsKey?': type({
          'kmsAliasArn?': type(KeyAliasArnSchema).and(type('unknown').describe('KMS Alias Arn.')),
          'kmsKeyArn?': type(KeyArnSchema).and(type('unknown').describe('KMS Key Arn.')),
        }).describe('AWS Key Management Service (KMS) Key.'),
        'streamsKmsRole?': type('string').describe(
          'Role to use for encrypting streams with KMS key.',
        ),
        'trackingConfigArn?': type('string').describe('ARN of a tracking <code>Config</code>.'),
      }),
    )
    .output(MissionProfileIdResponseSchema),
  deleteMissionprofileMissionProfileId: oc
    .route({
      method: 'DELETE',
      path: '/missionprofile/{missionProfileId}',
      description: 'Deletes a mission profile.',
      successDescription: 'Success',
    })
    .input(
      type({
        missionProfileId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(MissionProfileIdResponseSchema),
  getAgentAgentIdConfiguration: oc
    .route({
      method: 'GET',
      path: '/agent/{agentId}/configuration',
      description:
        "<note> <p> For use by AWS Ground Station Agent and shouldn't be called directly.</p> </note> <p>Gets the latest configuration information for a registered agent.</p>",
      successDescription: 'Success',
    })
    .input(
      type({
        agentId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(GetAgentConfigurationResponseSchema),
  postMinuteUsage: oc
    .route({
      method: 'POST',
      path: '/minute-usage',
      description: 'Returns the number of minutes used by account.',
      successDescription: 'Success',
    })
    .input(
      type({
        month: type('number.integer >= 1 & number.integer <= 12').describe(
          'The month being requested, with a value of 1-12.',
        ),
        year: type('number.integer >= 2018 & number.integer <= 3000').describe(
          'The year being requested, in the format of YYYY.',
        ),
      }),
    )
    .output(GetMinuteUsageResponseSchema),
  getSatelliteSatelliteId: oc
    .route({
      method: 'GET',
      path: '/satellite/{satelliteId}',
      description: 'Returns a satellite.',
      successDescription: 'Success',
    })
    .input(
      type({
        satelliteId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(GetSatelliteResponseSchema),
  postContacts: oc
    .route({
      method: 'POST',
      path: '/contacts',
      description:
        '<p>Returns a list of contacts.</p> <p>If <code>statusList</code> contains AVAILABLE, the request must include <code>groundStation</code>, <code>missionprofileArn</code>, and <code>satelliteArn</code>. </p>',
      successDescription: 'Success',
    })
    .input(
      type({
        'maxResults?': type('string'),
        'nextToken?': type('string'),
        endTime: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('End time of a contact in UTC.'),
        'groundStation?': type('string')
          .and(/^[ a-zA-Z0-9-._:=]{4,256}$/)
          .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('Name of a ground station.'),
        'missionProfileArn?': type('string').describe('ARN of a mission profile.'),
        'satelliteArn?': type('string').describe('ARN of a satellite.'),
        startTime: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Start time of a contact in UTC.'),
        statusList: type(type(ContactStatusSchema).array())
          .and(type('0 <= unknown[] <= 500'))
          .describe('Status of a contact reservation.'),
      }),
    )
    .output(ListContactsResponseSchema),
  postEphemerides: oc
    .route({
      method: 'POST',
      path: '/ephemerides',
      description: 'List existing ephemerides.',
      successDescription: 'Success',
    })
    .input(
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 100'),
        'nextToken?': type('string')
          .and(/^[A-Za-z0-9-\/+_.=]+$/)
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
        endTime: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The end time to list in UTC. The operation will return an ephemeris if its expiration time is within the time range defined by the <code>startTime</code> and <code>endTime</code>.',
        ),
        satelliteId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The AWS Ground Station satellite ID to list ephemeris for.'),
        startTime: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The start time to list in UTC. The operation will return an ephemeris if its expiration time is within the time range defined by the <code>startTime</code> and <code>endTime</code>.',
        ),
        'statusList?': type(type(EphemerisStatusSchema).array())
          .and(type('0 <= unknown[] <= 500'))
          .describe('The list of ephemeris status to return.'),
      }),
    )
    .output(ListEphemeridesResponseSchema),
  getGroundstation: oc
    .route({
      method: 'GET',
      path: '/groundstation',
      description: 'Returns a list of ground stations. ',
      successDescription: 'Success',
    })
    .input(
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 100'),
        'nextToken?': type('string')
          .and(/^[A-Za-z0-9-\/+_.=]+$/)
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
        'satelliteId?': type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(ListGroundStationsResponseSchema),
  getSatellite: oc
    .route({
      method: 'GET',
      path: '/satellite',
      description: 'Returns a list of satellites.',
      successDescription: 'Success',
    })
    .input(
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 100'),
        'nextToken?': type('string')
          .and(/^[A-Za-z0-9-\/+_.=]+$/)
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      }),
    )
    .output(ListSatellitesResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resourceArn}',
      description: 'Returns a list of tags for a specified resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        resourceArn: type('string')
          .and(/^(arn:aws:)[\s\S]{0,1024}$/)
          .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      }),
    )
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{resourceArn}',
      description: 'Assigns a tag to a resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        resourceArn: type('string')
          .and(/^(arn:aws:)[\s\S]{0,1024}$/)
          .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        tags: type({ '[string]': StringSchema }).describe('Tags assigned to a resource.'),
      }),
    )
    .output(TagResourceResponseSchema),
  postAgent: oc
    .route({
      method: 'POST',
      path: '/agent',
      description:
        "<note> <p> For use by AWS Ground Station Agent and shouldn't be called directly.</p> </note> <p> Registers a new agent with AWS Ground Station. </p>",
      successDescription: 'Success',
    })
    .input(
      type({
        agentDetails: type({
          'agentCpuCores?': type(AgentCpuCoresListSchema).and(
            type('unknown').describe('List of CPU cores reserved for the agent.'),
          ),
          'agentVersion?': type(VersionStringSchema).and(
            type('unknown').describe('Current agent version.'),
          ),
          'componentVersions?': type(ComponentVersionListSchema).and(
            type('unknown').describe('List of versions being used by agent components.'),
          ),
          'instanceId?': type(InstanceIdSchema).and(
            type('unknown').describe('ID of EC2 instance agent is running on.'),
          ),
          'instanceType?': type(InstanceTypeSchema).and(
            type('unknown').describe('Type of EC2 instance agent is running on.'),
          ),
          'reservedCpuCores?': type(AgentCpuCoresListSchema).and(
            type('unknown').describe(
              '<note> <p>This field should not be used. Use agentCpuCores instead.</p> </note> <p>List of CPU cores reserved for processes other than the agent running on the EC2 instance.</p>',
            ),
          ),
        }).describe('Detailed information about the agent.'),
        discoveryData: type({
          'capabilityArns?': type(CapabilityArnListSchema).and(
            type('unknown').describe('List of capabilities to associate with agent.'),
          ),
          'privateIpAddresses?': type(IpAddressListSchema).and(
            type('unknown').describe('List of private IP addresses to associate with agent.'),
          ),
          'publicIpAddresses?': type(IpAddressListSchema).and(
            type('unknown').describe('List of public IP addresses to associate with agent.'),
          ),
        }).describe('Data for agent discovery.'),
      }),
    )
    .output(RegisterAgentResponseSchema),
  postContact: oc
    .route({
      method: 'POST',
      path: '/contact',
      description: 'Reserves a contact using specified parameters.',
      successDescription: 'Success',
    })
    .input(
      type({
        endTime: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('End time of a contact in UTC.'),
        groundStation: type('string')
          .and(/^[ a-zA-Z0-9-._:=]{4,256}$/)
          .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('Name of a ground station.'),
        missionProfileArn: type('string').describe('ARN of a mission profile.'),
        satelliteArn: type('string').describe('ARN of a satellite'),
        startTime: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Start time of a contact in UTC.'),
        'tags?': type({ '[string]': StringSchema }).describe('Tags assigned to a contact.'),
      }),
    )
    .output(ContactIdResponseSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{resourceArn}#tagKeys',
      description: 'Deassigns a resource tag.',
      successDescription: 'Success',
    })
    .input(
      type({
        resourceArn: type('string')
          .and(/^(arn:aws:)[\s\S]{0,1024}$/)
          .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        tagKeys: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(UnboundedStringSchema).array()).and(type('0 <= unknown[] <= 500')),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
  putAgentAgentId: oc
    .route({
      method: 'PUT',
      path: '/agent/{agentId}',
      description:
        "<note> <p> For use by AWS Ground Station Agent and shouldn't be called directly.</p> </note> <p>Update the status of the agent.</p>",
      successDescription: 'Success',
    })
    .input(
      type({
        agentId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        aggregateStatus: type({
          'signatureMap?': type(SignatureMapSchema).and(
            type('unknown').describe('Sparse map of failure signatures.'),
          ),
          'status?': type(AgentStatusSchema).and(type('unknown').describe('Aggregate status.')),
        }).describe('Aggregate status of Agent components.'),
        componentStatuses: type(type(ComponentStatusDataSchema).array())
          .and(type('0 <= unknown[] <= 20'))
          .describe('List of component statuses for agent.'),
        taskId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('GUID of agent task.'),
      }),
    )
    .output(UpdateAgentStatusResponseSchema),
}
