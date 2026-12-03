import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AbpV10XSchema,
  AbpV11Schema,
  AddGwMetadataSchema,
  AmazonIdSchema,
  AppServerPrivateKeySchema,
  AssistPositionSchema,
  AssociateAwsAccountWithPartnerAccountResponseSchema,
  AssociateMulticastGroupWithFuotaTaskResponseSchema,
  AssociateWirelessDeviceWithFuotaTaskResponseSchema,
  AssociateWirelessDeviceWithMulticastGroupResponseSchema,
  AssociateWirelessDeviceWithThingResponseSchema,
  AssociateWirelessGatewayWithCertificateResponseSchema,
  AssociateWirelessGatewayWithThingResponseSchema,
  BeaconingSchema,
  CancelMulticastGroupSessionResponseSchema,
  CaptureTimeAccuracySchema,
  CdmaListSchema,
  ClassBTimeoutSchema,
  ClassCTimeoutSchema,
  CoordinateSchema,
  CreateDestinationResponseSchema,
  CreateDeviceProfileResponseSchema,
  CreateFuotaTaskResponseSchema,
  CreateMulticastGroupResponseSchema,
  CreateNetworkAnalyzerConfigurationResponseSchema,
  CreateServiceProfileResponseSchema,
  CreateWirelessDeviceResponseSchema,
  CreateWirelessGatewayResponseSchema,
  CreateWirelessGatewayTaskDefinitionResponseSchema,
  CreateWirelessGatewayTaskResponseSchema,
  DeleteDestinationResponseSchema,
  DeleteDeviceProfileResponseSchema,
  DeleteFuotaTaskResponseSchema,
  DeleteMulticastGroupResponseSchema,
  DeleteNetworkAnalyzerConfigurationResponseSchema,
  DeleteQueuedMessagesResponseSchema,
  DeleteServiceProfileResponseSchema,
  DeleteWirelessDeviceImportTaskResponseSchema,
  DeleteWirelessDeviceResponseSchema,
  DeleteWirelessGatewayResponseSchema,
  DeleteWirelessGatewayTaskDefinitionResponseSchema,
  DeleteWirelessGatewayTaskResponseSchema,
  DeregisterWirelessDeviceResponseSchema,
  DevEuiSchema,
  DeviceCreationFileSchema,
  DeviceProfileIdSchema,
  DisassociateAwsAccountFromPartnerAccountResponseSchema,
  DisassociateMulticastGroupFromFuotaTaskResponseSchema,
  DisassociateWirelessDeviceFromFuotaTaskResponseSchema,
  DisassociateWirelessDeviceFromMulticastGroupResponseSchema,
  DisassociateWirelessDeviceFromThingResponseSchema,
  DisassociateWirelessGatewayFromCertificateResponseSchema,
  DisassociateWirelessGatewayFromThingResponseSchema,
  DlClassSchema,
  DlDrSchema,
  DlFreqSchema,
  DrMaxBoxSchema,
  DrMinBoxSchema,
  EventNotificationTopicStatusSchema,
  FPortsSchema,
  FactoryPresetFreqsListSchema,
  GPSTSchema,
  GatewayEuiSchema,
  GatewayMaxEirpSchema,
  GetDestinationResponseSchema,
  GetDeviceProfileResponseSchema,
  GetEventConfigurationByResourceTypesResponseSchema,
  GetFuotaTaskResponseSchema,
  GetLogLevelsByResourceTypesResponseSchema,
  GetMulticastGroupResponseSchema,
  GetMulticastGroupSessionResponseSchema,
  GetNetworkAnalyzerConfigurationResponseSchema,
  GetPartnerAccountResponseSchema,
  GetPositionConfigurationResponseSchema,
  GetPositionEstimateResponseSchema,
  GetPositionResponseSchema,
  GetResourceEventConfigurationResponseSchema,
  GetResourceLogLevelResponseSchema,
  GetResourcePositionResponseSchema,
  GetServiceEndpointResponseSchema,
  GetServiceProfileResponseSchema,
  GetWirelessDeviceImportTaskResponseSchema,
  GetWirelessDeviceResponseSchema,
  GetWirelessDeviceStatisticsResponseSchema,
  GetWirelessGatewayCertificateResponseSchema,
  GetWirelessGatewayFirmwareInformationResponseSchema,
  GetWirelessGatewayResponseSchema,
  GetWirelessGatewayStatisticsResponseSchema,
  GetWirelessGatewayTaskDefinitionResponseSchema,
  GetWirelessGatewayTaskResponseSchema,
  GnssNavSchema,
  GsmListSchema,
  IPAddressSchema,
  JoinEuiFiltersSchema,
  JoinEuiRangeSchema,
  ListDestinationsResponseSchema,
  ListDeviceProfilesResponseSchema,
  ListDevicesForWirelessDeviceImportTaskResponseSchema,
  ListEventConfigurationsResponseSchema,
  ListFuotaTasksResponseSchema,
  ListMulticastGroupsByFuotaTaskResponseSchema,
  ListMulticastGroupsResponseSchema,
  ListNetworkAnalyzerConfigurationsResponseSchema,
  ListPartnerAccountsResponseSchema,
  ListPositionConfigurationsResponseSchema,
  ListQueuedMessagesResponseSchema,
  ListServiceProfilesResponseSchema,
  ListTagsForResourceResponseSchema,
  ListWirelessDeviceImportTasksResponseSchema,
  ListWirelessDevicesResponseSchema,
  ListWirelessGatewayTaskDefinitionsResponseSchema,
  ListWirelessGatewaysResponseSchema,
  LoRaWANConnectionStatusEventNotificationConfigurationsSchema,
  LoRaWANConnectionStatusResourceTypeEventConfigurationSchema,
  LoRaWANJoinEventNotificationConfigurationsSchema,
  LoRaWANJoinResourceTypeEventConfigurationSchema,
  LoRaWANMulticastMetadataSchema,
  LoRaWANSendDataToDeviceSchema,
  LoRaWANUpdateGatewayTaskCreateSchema,
  LogLevelSchema,
  LteListSchema,
  MacVersionSchema,
  MaxDutyCycleSchema,
  MaxEirpSchema,
  NetIdFiltersSchema,
  NetIdSchema,
  OtaaV10XSchema,
  OtaaV11Schema,
  PingSlotDrSchema,
  PingSlotFreqSchema,
  PingSlotPeriodSchema,
  PositionCoordinateValueSchema,
  PrAllowedSchema,
  PutPositionConfigurationResponseSchema,
  PutResourceLogLevelResponseSchema,
  RaAllowedSchema,
  RegParamsRevisionSchema,
  ResetAllResourceLogLevelsResponseSchema,
  ResetResourceLogLevelResponseSchema,
  RfRegionSchema,
  RoleSchema,
  RxDataRate2Schema,
  RxDelay1Schema,
  RxDrOffset1Schema,
  RxFreq2Schema,
  SemtechGnssConfigurationSchema,
  SendDataToMulticastGroupResponseSchema,
  SendDataToWirelessDeviceResponseSchema,
  ServiceProfileIdSchema,
  SessionStartTimeTimestampSchema,
  SessionTimeoutSchema,
  SidewalkEventNotificationConfigurationsSchema,
  SidewalkManufacturingSnSchema,
  SidewalkResourceTypeEventConfigurationSchema,
  SidewalkSendDataToDeviceSchema,
  StartBulkAssociateWirelessDeviceWithMulticastGroupResponseSchema,
  StartBulkDisassociateWirelessDeviceFromMulticastGroupResponseSchema,
  StartFuotaTaskResponseSchema,
  StartMulticastGroupSessionResponseSchema,
  StartSingleWirelessDeviceImportTaskResponseSchema,
  StartTimeSchema,
  StartWirelessDeviceImportTaskResponseSchema,
  SubBandsSchema,
  SupportedRfRegionSchema,
  Supports32BitFCntSchema,
  SupportsClassBSchema,
  SupportsClassCSchema,
  SupportsJoinSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagSchema,
  TdscdmaListSchema,
  TestWirelessDeviceResponseSchema,
  UntagResourceResponseSchema,
  UpdateAbpV10XSchema,
  UpdateAbpV11Schema,
  UpdateDataSourceSchema,
  UpdateDestinationResponseSchema,
  UpdateEventConfigurationByResourceTypesResponseSchema,
  UpdateFPortsSchema,
  UpdateFuotaTaskResponseSchema,
  UpdateLogLevelsByResourceTypesResponseSchema,
  UpdateMulticastGroupResponseSchema,
  UpdateNetworkAnalyzerConfigurationResponseSchema,
  UpdatePartnerAccountResponseSchema,
  UpdatePositionResponseSchema,
  UpdateResourceEventConfigurationResponseSchema,
  UpdateResourcePositionResponseSchema,
  UpdateWirelessDeviceImportTaskResponseSchema,
  UpdateWirelessDeviceResponseSchema,
  UpdateWirelessGatewayResponseSchema,
  Use2DSolverSchema,
  WcdmaListSchema,
  WiFiAccessPointSchema,
  WirelessDeviceFrameInfoSchema,
  WirelessDeviceIdSchema,
  WirelessDeviceLogOptionSchema,
  WirelessGatewayIdSchema,
  WirelessGatewayLogOptionSchema,
} from './components'

export const contract = {
  getPartnerAccounts: oc
    .route({
      method: 'GET',
      path: '/partner-accounts',
      description: 'Lists the partner accounts associated with your AWS account.',
      successDescription: 'Success',
    })
    .input(
      type({
        'nextToken?': type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 250')
          .describe('The maximum number of results to return in this operation.'),
      }),
    )
    .output(ListPartnerAccountsResponseSchema),
  postPartnerAccounts: oc
    .route({
      method: 'POST',
      path: '/partner-accounts',
      description: 'Associates a partner account with your AWS account.',
      successDescription: 'Success',
    })
    .input(
      type({
        Sidewalk: type({
          'AmazonId?': type(AmazonIdSchema).and(
            type('unknown').describe('The Sidewalk Amazon ID.'),
          ),
          'AppServerPrivateKey?': type(AppServerPrivateKeySchema).and(
            type('unknown').describe('The Sidewalk application server private key.'),
          ),
        }).describe('Information about a Sidewalk account.'),
        'ClientRequestToken?': type('string')
          .and(/^[a-zA-Z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          ),
        'Tags?': type(type(TagSchema).array())
          .and(type('0 <= unknown[] <= 200'))
          .describe(
            'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          ),
      }),
    )
    .output(AssociateAwsAccountWithPartnerAccountResponseSchema),
  putFuotaTasksIdMulticastGroup: oc
    .route({
      method: 'PUT',
      path: '/fuota-tasks/{Id}/multicast-group',
      description: 'Associate a multicast group with a FUOTA task.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of a FUOTA task.'),
        MulticastGroupId: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the multicast group.'),
      }),
    )
    .output(AssociateMulticastGroupWithFuotaTaskResponseSchema),
  putFuotaTasksIdWirelessDevice: oc
    .route({
      method: 'PUT',
      path: '/fuota-tasks/{Id}/wireless-device',
      description: 'Associate a wireless device with a FUOTA task.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of a FUOTA task.'),
        WirelessDeviceId: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the wireless device.'),
      }),
    )
    .output(AssociateWirelessDeviceWithFuotaTaskResponseSchema),
  putMulticastGroupsIdWirelessDevice: oc
    .route({
      method: 'PUT',
      path: '/multicast-groups/{Id}/wireless-device',
      description: 'Associates a wireless device with a multicast group.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the multicast group.'),
        WirelessDeviceId: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the wireless device.'),
      }),
    )
    .output(AssociateWirelessDeviceWithMulticastGroupResponseSchema),
  putWirelessDevicesIdThing: oc
    .route({
      method: 'PUT',
      path: '/wireless-devices/{Id}/thing',
      description: 'Associates a wireless device with a thing.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the wireless device.'),
        ThingArn: type('string').describe(
          'The ARN of the thing to associate with the wireless device.',
        ),
      }),
    )
    .output(AssociateWirelessDeviceWithThingResponseSchema),
  deleteWirelessDevicesIdThing: oc
    .route({
      method: 'DELETE',
      path: '/wireless-devices/{Id}/thing',
      description: 'Disassociates a wireless device from its currently associated thing.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the wireless device.'),
      }),
    )
    .output(DisassociateWirelessDeviceFromThingResponseSchema),
  getWirelessGatewaysIdCertificate: oc
    .route({
      method: 'GET',
      path: '/wireless-gateways/{Id}/certificate',
      description:
        'Gets the ID of the certificate that is currently associated with a wireless gateway.',
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      }),
    )
    .output(GetWirelessGatewayCertificateResponseSchema),
  putWirelessGatewaysIdCertificate: oc
    .route({
      method: 'PUT',
      path: '/wireless-gateways/{Id}/certificate',
      description: 'Associates a wireless gateway with a certificate.',
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
        IotCertificateId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe('The ID of the certificate to associate with the wireless gateway.'),
      }),
    )
    .output(AssociateWirelessGatewayWithCertificateResponseSchema),
  deleteWirelessGatewaysIdCertificate: oc
    .route({
      method: 'DELETE',
      path: '/wireless-gateways/{Id}/certificate',
      description: 'Disassociates a wireless gateway from its currently associated certificate.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      }),
    )
    .output(DisassociateWirelessGatewayFromCertificateResponseSchema),
  putWirelessGatewaysIdThing: oc
    .route({
      method: 'PUT',
      path: '/wireless-gateways/{Id}/thing',
      description: 'Associates a wireless gateway with a thing.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
        ThingArn: type('string').describe(
          'The ARN of the thing to associate with the wireless gateway.',
        ),
      }),
    )
    .output(AssociateWirelessGatewayWithThingResponseSchema),
  deleteWirelessGatewaysIdThing: oc
    .route({
      method: 'DELETE',
      path: '/wireless-gateways/{Id}/thing',
      description: 'Disassociates a wireless gateway from its currently associated thing.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      }),
    )
    .output(DisassociateWirelessGatewayFromThingResponseSchema),
  getMulticastGroupsIdSession: oc
    .route({
      method: 'GET',
      path: '/multicast-groups/{Id}/session',
      description: 'Gets information about a multicast group session.',
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the multicast group.'),
      }),
    )
    .output(GetMulticastGroupSessionResponseSchema),
  putMulticastGroupsIdSession: oc
    .route({
      method: 'PUT',
      path: '/multicast-groups/{Id}/session',
      description: 'Starts a multicast group session.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the multicast group.'),
        LoRaWAN: type({
          'DlDr?': DlDrSchema,
          'DlFreq?': DlFreqSchema,
          'SessionStartTime?': SessionStartTimeTimestampSchema,
          'SessionTimeout?': SessionTimeoutSchema,
          'PingSlotPeriod?': type(PingSlotPeriodSchema).and(
            type('unknown').describe('The PingSlotPeriod value.'),
          ),
        }).describe('The LoRaWAN information used with the multicast session.'),
      }),
    )
    .output(StartMulticastGroupSessionResponseSchema),
  deleteMulticastGroupsIdSession: oc
    .route({
      method: 'DELETE',
      path: '/multicast-groups/{Id}/session',
      description: 'Cancels an existing multicast group session.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the multicast group.'),
      }),
    )
    .output(CancelMulticastGroupSessionResponseSchema),
  getDestinations: oc
    .route({
      method: 'GET',
      path: '/destinations',
      description: 'Lists the destinations registered to your AWS account.',
      successDescription: 'Success',
    })
    .input(
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 250')
          .describe('The maximum number of results to return in this operation.'),
        'nextToken?': type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
      }),
    )
    .output(ListDestinationsResponseSchema),
  postDestinations: oc
    .route({
      method: 'POST',
      path: '/destinations',
      description: 'Creates a new destination that maps a device message to an AWS IoT rule.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      type({
        Name: type('string')
          .and(/[a-zA-Z0-9-_]+/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The name of the new resource.'),
        ExpressionType: type("'RuleName' | 'MqttTopic'").describe(
          'The type of value in <code>Expression</code>.',
        ),
        Expression: type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The rule name or topic rule to send messages to.'),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The description of the new resource.'),
        RoleArn: type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The ARN of the IAM Role that authorizes the destination.'),
        'Tags?': type(type(TagSchema).array())
          .and(type('0 <= unknown[] <= 200'))
          .describe(
            'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          ),
        'ClientRequestToken?': type('string')
          .and(/^[a-zA-Z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          ),
      }),
    )
    .output(CreateDestinationResponseSchema),
  getDeviceProfiles: oc
    .route({
      method: 'GET',
      path: '/device-profiles',
      description: 'Lists the device profiles registered to your AWS account.',
      successDescription: 'Success',
    })
    .input(
      type({
        'nextToken?': type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 250')
          .describe('The maximum number of results to return in this operation.'),
        'deviceProfileType?': type("'Sidewalk' | 'LoRaWAN'"),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
      }),
    )
    .output(ListDeviceProfilesResponseSchema),
  postDeviceProfiles: oc
    .route({
      method: 'POST',
      path: '/device-profiles',
      description: 'Creates a new device profile.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      type({
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The name of the new resource.'),
        'LoRaWAN?': type({
          'SupportsClassB?': type(SupportsClassBSchema).and(
            type('unknown').describe('The SupportsClassB value.'),
          ),
          'ClassBTimeout?': type(ClassBTimeoutSchema).and(
            type('unknown').describe('The ClassBTimeout value.'),
          ),
          'PingSlotPeriod?': type(PingSlotPeriodSchema).and(
            type('unknown').describe('The PingSlotPeriod value.'),
          ),
          'PingSlotDr?': type(PingSlotDrSchema).and(
            type('unknown').describe('The PingSlotDR value.'),
          ),
          'PingSlotFreq?': type(PingSlotFreqSchema).and(
            type('unknown').describe('The PingSlotFreq value.'),
          ),
          'SupportsClassC?': type(SupportsClassCSchema).and(
            type('unknown').describe('The SupportsClassC value.'),
          ),
          'ClassCTimeout?': type(ClassCTimeoutSchema).and(
            type('unknown').describe('The ClassCTimeout value.'),
          ),
          'MacVersion?': type(MacVersionSchema).and(
            type('unknown').describe(
              'The MAC version (such as OTAA 1.1 or OTAA 1.0.3) to use with this device profile.',
            ),
          ),
          'RegParamsRevision?': type(RegParamsRevisionSchema).and(
            type('unknown').describe('The version of regional parameters.'),
          ),
          'RxDelay1?': type(RxDelay1Schema).and(type('unknown').describe('The RXDelay1 value.')),
          'RxDrOffset1?': type(RxDrOffset1Schema).and(
            type('unknown').describe('The RXDROffset1 value.'),
          ),
          'RxDataRate2?': type(RxDataRate2Schema).and(
            type('unknown').describe('The RXDataRate2 value.'),
          ),
          'RxFreq2?': type(RxFreq2Schema).and(type('unknown').describe('The RXFreq2 value.')),
          'FactoryPresetFreqsList?': type(FactoryPresetFreqsListSchema).and(
            type('unknown').describe(
              'The list of values that make up the FactoryPresetFreqs value.',
            ),
          ),
          'MaxEirp?': type(MaxEirpSchema).and(type('unknown').describe('The MaxEIRP value.')),
          'MaxDutyCycle?': type(MaxDutyCycleSchema).and(
            type('unknown').describe('The MaxDutyCycle value.'),
          ),
          'RfRegion?': type(RfRegionSchema).and(
            type('unknown').describe('The frequency band (RFRegion) value.'),
          ),
          'SupportsJoin?': type(SupportsJoinSchema).and(
            type('unknown').describe('The SupportsJoin value.'),
          ),
          'Supports32BitFCnt?': type(Supports32BitFCntSchema).and(
            type('unknown').describe('The Supports32BitFCnt value.'),
          ),
        }).describe('LoRaWANDeviceProfile object.'),
        'Tags?': type(type(TagSchema).array())
          .and(type('0 <= unknown[] <= 200'))
          .describe(
            'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          ),
        'ClientRequestToken?': type('string')
          .and(/^[a-zA-Z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          ),
        'Sidewalk?': type({}).describe('Sidewalk object for creating a device profile.'),
      }),
    )
    .output(CreateDeviceProfileResponseSchema),
  getFuotaTasks: oc
    .route({
      method: 'GET',
      path: '/fuota-tasks',
      description: 'Lists the FUOTA tasks registered to your AWS account.',
      successDescription: 'Success',
    })
    .input(
      type({
        'nextToken?': type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 250')
          .describe('The maximum number of results to return in this operation.'),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
      }),
    )
    .output(ListFuotaTasksResponseSchema),
  postFuotaTasks: oc
    .route({
      method: 'POST',
      path: '/fuota-tasks',
      description: 'Creates a FUOTA task.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      type({
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The name of a FUOTA task.'),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The description of the new resource.'),
        'ClientRequestToken?': type('string')
          .and(/^[a-zA-Z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          ),
        'LoRaWAN?': type({ 'RfRegion?': SupportedRfRegionSchema }).describe(
          'The LoRaWAN information used with a FUOTA task.',
        ),
        FirmwareUpdateImage: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe(
            'The S3 URI points to a firmware update image that is to be used with a FUOTA task.',
          ),
        FirmwareUpdateRole: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The firmware update role that is to be used with a FUOTA task.'),
        'Tags?': type(type(TagSchema).array())
          .and(type('0 <= unknown[] <= 200'))
          .describe(
            'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          ),
        'RedundancyPercent?': type('number.integer >= 0 & number.integer <= 100').describe(
          'The percentage of added redundant fragments. For example, if firmware file is 100 bytes and fragment size is 10 bytes, with <code>RedundancyPercent</code> set to 50(%), the final number of encoded fragments is (100 / 10) + (100 / 10 * 50%) = 15.',
        ),
        'FragmentSizeBytes?': type('number.integer >= 1').describe(
          'The size of each fragment in bytes. Currently only supported in fuota tasks with multicast groups.',
        ),
        'FragmentIntervalMS?': type('number.integer >= 1').describe(
          "The interval of sending fragments in milliseconds. Currently the interval will be rounded to the nearest second. Note that this interval only controls the timing when the cloud sends the fragments down. The actual delay of receiving fragments at device side depends on the device's class and the communication delay with the cloud.",
        ),
      }),
    )
    .output(CreateFuotaTaskResponseSchema),
  getMulticastGroups: oc
    .route({
      method: 'GET',
      path: '/multicast-groups',
      description: 'Lists the multicast groups registered to your AWS account.',
      successDescription: 'Success',
    })
    .input(
      type({
        'nextToken?': type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 250')
          .describe('The maximum number of results to return in this operation.'),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
      }),
    )
    .output(ListMulticastGroupsResponseSchema),
  postMulticastGroups: oc
    .route({
      method: 'POST',
      path: '/multicast-groups',
      description: 'Creates a multicast group.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      type({
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The name of the multicast group.'),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The description of the new resource.'),
        'ClientRequestToken?': type('string')
          .and(/^[a-zA-Z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          ),
        LoRaWAN: type({ 'RfRegion?': SupportedRfRegionSchema, 'DlClass?': DlClassSchema }).describe(
          'The LoRaWAN information that is to be used with the multicast group.',
        ),
        'Tags?': type(type(TagSchema).array())
          .and(type('0 <= unknown[] <= 200'))
          .describe(
            'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          ),
      }),
    )
    .output(CreateMulticastGroupResponseSchema),
  getNetworkAnalyzerConfigurations: oc
    .route({
      method: 'GET',
      path: '/network-analyzer-configurations',
      description: 'Lists the network analyzer configurations.',
      successDescription: 'Success',
    })
    .input(
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 250')
          .describe('The maximum number of results to return in this operation.'),
        'nextToken?': type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
      }),
    )
    .output(ListNetworkAnalyzerConfigurationsResponseSchema),
  postNetworkAnalyzerConfigurations: oc
    .route({
      method: 'POST',
      path: '/network-analyzer-configurations',
      description: 'Creates a new network analyzer configuration.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      type({
        Name: type('string')
          .and(/[a-zA-Z0-9-_]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('Name of the network analyzer configuration.'),
        'TraceContent?': type({
          'WirelessDeviceFrameInfo?': WirelessDeviceFrameInfoSchema,
          'LogLevel?': LogLevelSchema,
        }).describe('Trace content for your wireless gateway and wireless device resources.'),
        'WirelessDevices?': type(type(WirelessDeviceIdSchema).array())
          .and(type('0 <= unknown[] <= 250'))
          .describe(
            'Wireless device resources to add to the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resource to add in the input array.',
          ),
        'WirelessGateways?': type(WirelessGatewayIdSchema)
          .array()
          .describe(
            'Wireless gateway resources to add to the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resource to add in the input array.',
          ),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The description of the new resource.'),
        'Tags?': type(type(TagSchema).array())
          .and(type('0 <= unknown[] <= 200'))
          .describe(
            'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          ),
        'ClientRequestToken?': type('string')
          .and(/^[a-zA-Z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          ),
      }),
    )
    .output(CreateNetworkAnalyzerConfigurationResponseSchema),
  getServiceProfiles: oc
    .route({
      method: 'GET',
      path: '/service-profiles',
      description: 'Lists the service profiles registered to your AWS account.',
      successDescription: 'Success',
    })
    .input(
      type({
        'nextToken?': type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 250')
          .describe('The maximum number of results to return in this operation.'),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
      }),
    )
    .output(ListServiceProfilesResponseSchema),
  postServiceProfiles: oc
    .route({
      method: 'POST',
      path: '/service-profiles',
      description: 'Creates a new service profile.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      type({
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The name of the new resource.'),
        'LoRaWAN?': type({
          'AddGwMetadata?': type(AddGwMetadataSchema).and(
            type('unknown').describe('The AddGWMetaData value.'),
          ),
          'DrMin?': type(DrMinBoxSchema).and(type('unknown').describe('The DrMin value.')),
          'DrMax?': type(DrMaxBoxSchema).and(type('unknown').describe('The DrMax value.')),
          'PrAllowed?': type(PrAllowedSchema).and(
            type('unknown').describe(
              'The PRAllowed value that describes whether passive roaming is allowed.',
            ),
          ),
          'RaAllowed?': type(RaAllowedSchema).and(
            type('unknown').describe(
              'The RAAllowed value that describes whether roaming activation is allowed.',
            ),
          ),
        }).describe('LoRaWANServiceProfile object.'),
        'Tags?': type(type(TagSchema).array())
          .and(type('0 <= unknown[] <= 200'))
          .describe(
            'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          ),
        'ClientRequestToken?': type('string')
          .and(/^[a-zA-Z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          ),
      }),
    )
    .output(CreateServiceProfileResponseSchema),
  getWirelessDevices: oc
    .route({
      method: 'GET',
      path: '/wireless-devices',
      description: 'Lists the wireless devices registered to your AWS account.',
      successDescription: 'Success',
    })
    .input(
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 250')
          .describe('The maximum number of results to return in this operation.'),
        'nextToken?': type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
        'destinationName?': type('string')
          .and(/[a-zA-Z0-9-_]+/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'deviceProfileId?': type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
        'serviceProfileId?': type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
        'wirelessDeviceType?': type("'Sidewalk' | 'LoRaWAN'"),
        'fuotaTaskId?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of a FUOTA task.'),
        'multicastGroupId?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the multicast group.'),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
      }),
    )
    .output(ListWirelessDevicesResponseSchema),
  postWirelessDevices: oc
    .route({
      method: 'POST',
      path: '/wireless-devices',
      description: 'Provisions a wireless device.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      type({
        Type: type("'Sidewalk' | 'LoRaWAN'").describe('The wireless device type.'),
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The name of the new resource.'),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The description of the new resource.'),
        DestinationName: type('string')
          .and(/[a-zA-Z0-9-_]+/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The name of the destination to assign to the new wireless device.'),
        'ClientRequestToken?': type('string')
          .and(/^[a-zA-Z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          ),
        'LoRaWAN?': type({
          'DevEui?': type(DevEuiSchema).and(type('unknown').describe('The DevEUI value.')),
          'DeviceProfileId?': type(DeviceProfileIdSchema).and(
            type('unknown').describe('The ID of the device profile for the new wireless device.'),
          ),
          'ServiceProfileId?': type(ServiceProfileIdSchema).and(
            type('unknown').describe('The ID of the service profile.'),
          ),
          'OtaaV1_1?': type(OtaaV11Schema).and(
            type('unknown').describe('OTAA device object for v1.1 for create APIs'),
          ),
          'OtaaV1_0_x?': type(OtaaV10XSchema).and(
            type('unknown').describe('OTAA device object for create APIs for v1.0.x'),
          ),
          'AbpV1_1?': type(AbpV11Schema).and(
            type('unknown').describe('ABP device object for create APIs for v1.1'),
          ),
          'AbpV1_0_x?': type(AbpV10XSchema).and(
            type('unknown').describe('LoRaWAN object for create APIs'),
          ),
          'FPorts?': FPortsSchema,
        }).describe('LoRaWAN object for create functions.'),
        'Tags?': type(type(TagSchema).array())
          .and(type('0 <= unknown[] <= 200'))
          .describe(
            'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          ),
        'Positioning?': type("'Enabled' | 'Disabled'").describe(
          'FPort values for the GNSS, stream, and ClockSync functions of the positioning information.',
        ),
        'Sidewalk?': type({
          'DeviceProfileId?': type(DeviceProfileIdSchema).and(
            type('unknown').describe('The ID of the Sidewalk device profile.'),
          ),
        }).describe('Sidewalk object for creating a wireless device.'),
      }),
    )
    .output(CreateWirelessDeviceResponseSchema),
  getWirelessGateways: oc
    .route({
      method: 'GET',
      path: '/wireless-gateways',
      description: 'Lists the wireless gateways registered to your AWS account.',
      successDescription: 'Success',
    })
    .input(
      type({
        'nextToken?': type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 250')
          .describe('The maximum number of results to return in this operation.'),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
      }),
    )
    .output(ListWirelessGatewaysResponseSchema),
  postWirelessGateways: oc
    .route({
      method: 'POST',
      path: '/wireless-gateways',
      description: 'Provisions a wireless gateway.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      type({
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The name of the new resource.'),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The description of the new resource.'),
        LoRaWAN: type({
          'GatewayEui?': type(GatewayEuiSchema).and(
            type('unknown').describe("The gateway's EUI value."),
          ),
          'RfRegion?': type(RfRegionSchema).and(
            type('unknown').describe('The frequency band (RFRegion) value.'),
          ),
          'JoinEuiFilters?': JoinEuiFiltersSchema,
          'NetIdFilters?': NetIdFiltersSchema,
          'SubBands?': SubBandsSchema,
          'Beaconing?': type(BeaconingSchema).and(
            type('unknown').describe(
              'Beaconing object information, which consists of the data rate and frequency parameters.',
            ),
          ),
          'MaxEirp?': type(GatewayMaxEirpSchema).and(
            type('unknown').describe('The MaxEIRP value.'),
          ),
        }).describe('LoRaWANGateway object.'),
        'Tags?': type(type(TagSchema).array())
          .and(type('0 <= unknown[] <= 200'))
          .describe(
            'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          ),
        'ClientRequestToken?': type('string')
          .and(/^[a-zA-Z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          ),
      }),
    )
    .output(CreateWirelessGatewayResponseSchema),
  getWirelessGatewaysIdTasks: oc
    .route({
      method: 'GET',
      path: '/wireless-gateways/{Id}/tasks',
      description: 'Gets information about a wireless gateway task.',
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      }),
    )
    .output(GetWirelessGatewayTaskResponseSchema),
  postWirelessGatewaysIdTasks: oc
    .route({
      method: 'POST',
      path: '/wireless-gateways/{Id}/tasks',
      description: 'Creates a task for a wireless gateway.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
        WirelessGatewayTaskDefinitionId: type('string')
          .and(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/)
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
          .describe('The ID of the WirelessGatewayTaskDefinition.'),
      }),
    )
    .output(CreateWirelessGatewayTaskResponseSchema),
  deleteWirelessGatewaysIdTasks: oc
    .route({
      method: 'DELETE',
      path: '/wireless-gateways/{Id}/tasks',
      description: 'Deletes a wireless gateway task.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      }),
    )
    .output(DeleteWirelessGatewayTaskResponseSchema),
  getWirelessGatewayTaskDefinitions: oc
    .route({
      method: 'GET',
      path: '/wireless-gateway-task-definitions',
      description: 'List the wireless gateway tasks definitions registered to your AWS account.',
      successDescription: 'Success',
    })
    .input(
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 250')
          .describe('The maximum number of results to return in this operation.'),
        'nextToken?': type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
        'taskDefinitionType?': type("'UPDATE'"),
      }),
    )
    .output(ListWirelessGatewayTaskDefinitionsResponseSchema),
  postWirelessGatewayTaskDefinitions: oc
    .route({
      method: 'POST',
      path: '/wireless-gateway-task-definitions',
      description: 'Creates a gateway task definition.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      type({
        AutoCreateTasks: type('boolean').describe(
          'Whether to automatically create tasks using this task definition for all gateways with the specified current version. If <code>false</code>, the task must me created by calling <code>CreateWirelessGatewayTask</code>.',
        ),
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The name of the new resource.'),
        'Update?': type({
          'UpdateDataSource?': type(UpdateDataSourceSchema).and(
            type('unknown').describe('The link to the S3 bucket.'),
          ),
          'UpdateDataRole?': type(UpdateDataSourceSchema).and(
            type('unknown').describe('The IAM role used to read data from the S3 bucket.'),
          ),
          'LoRaWAN?': type(LoRaWANUpdateGatewayTaskCreateSchema).and(
            type('unknown').describe('The properties that relate to the LoRaWAN wireless gateway.'),
          ),
        }).describe('UpdateWirelessGatewayTaskCreate object.'),
        'ClientRequestToken?': type('string')
          .and(/^[a-zA-Z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          ),
        'Tags?': type(type(TagSchema).array())
          .and(type('0 <= unknown[] <= 200'))
          .describe(
            'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          ),
      }),
    )
    .output(CreateWirelessGatewayTaskDefinitionResponseSchema),
  getDestinationsName: oc
    .route({
      method: 'GET',
      path: '/destinations/{Name}',
      description: 'Gets information about a destination.',
      successDescription: 'Success',
    })
    .input(
      type({
        Name: type('string')
          .and(/[a-zA-Z0-9-_]+/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(GetDestinationResponseSchema),
  deleteDestinationsName: oc
    .route({
      method: 'DELETE',
      path: '/destinations/{Name}',
      description: 'Deletes a destination.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        Name: type('string')
          .and(/[a-zA-Z0-9-_]+/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(DeleteDestinationResponseSchema),
  patchDestinationsName: oc
    .route({
      method: 'PATCH',
      path: '/destinations/{Name}',
      description: 'Updates properties of a destination.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        Name: type('string')
          .and(/[a-zA-Z0-9-_]+/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'ExpressionType?': type("'RuleName' | 'MqttTopic'").describe(
          'The type of value in <code>Expression</code>.',
        ),
        'Expression?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The new rule name or topic rule to send messages to.'),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The description of the new resource.'),
        'RoleArn?': type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The ARN of the IAM Role that authorizes the destination.'),
      }),
    )
    .output(UpdateDestinationResponseSchema),
  getDeviceProfilesId: oc
    .route({
      method: 'GET',
      path: '/device-profiles/{Id}',
      description: 'Gets information about a device profile.',
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      }),
    )
    .output(GetDeviceProfileResponseSchema),
  deleteDeviceProfilesId: oc
    .route({
      method: 'DELETE',
      path: '/device-profiles/{Id}',
      description: 'Deletes a device profile.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      }),
    )
    .output(DeleteDeviceProfileResponseSchema),
  getFuotaTasksId: oc
    .route({
      method: 'GET',
      path: '/fuota-tasks/{Id}',
      description: 'Gets information about a FUOTA task.',
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of a FUOTA task.'),
      }),
    )
    .output(GetFuotaTaskResponseSchema),
  putFuotaTasksId: oc
    .route({
      method: 'PUT',
      path: '/fuota-tasks/{Id}',
      description: 'Starts a FUOTA task.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of a FUOTA task.'),
        'LoRaWAN?': type({ 'StartTime?': StartTimeSchema }).describe(
          'The LoRaWAN information used to start a FUOTA task.',
        ),
      }),
    )
    .output(StartFuotaTaskResponseSchema),
  deleteFuotaTasksId: oc
    .route({
      method: 'DELETE',
      path: '/fuota-tasks/{Id}',
      description: 'Deletes a FUOTA task.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of a FUOTA task.'),
      }),
    )
    .output(DeleteFuotaTaskResponseSchema),
  patchFuotaTasksId: oc
    .route({
      method: 'PATCH',
      path: '/fuota-tasks/{Id}',
      description: 'Updates properties of a FUOTA task.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of a FUOTA task.'),
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The name of a FUOTA task.'),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The description of the new resource.'),
        'LoRaWAN?': type({ 'RfRegion?': SupportedRfRegionSchema }).describe(
          'The LoRaWAN information used with a FUOTA task.',
        ),
        'FirmwareUpdateImage?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe(
            'The S3 URI points to a firmware update image that is to be used with a FUOTA task.',
          ),
        'FirmwareUpdateRole?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The firmware update role that is to be used with a FUOTA task.'),
        'RedundancyPercent?': type('number.integer >= 0 & number.integer <= 100').describe(
          'The percentage of added redundant fragments. For example, if firmware file is 100 bytes and fragment size is 10 bytes, with <code>RedundancyPercent</code> set to 50(%), the final number of encoded fragments is (100 / 10) + (100 / 10 * 50%) = 15.',
        ),
        'FragmentSizeBytes?': type('number.integer >= 1').describe(
          'The size of each fragment in bytes. Currently only supported in fuota tasks with multicast groups.',
        ),
        'FragmentIntervalMS?': type('number.integer >= 1').describe(
          "The interval of sending fragments in milliseconds. Currently the interval will be rounded to the nearest second. Note that this interval only controls the timing when the cloud sends the fragments down. The actual delay of receiving fragments at device side depends on the device's class and the communication delay with the cloud.",
        ),
      }),
    )
    .output(UpdateFuotaTaskResponseSchema),
  getMulticastGroupsId: oc
    .route({
      method: 'GET',
      path: '/multicast-groups/{Id}',
      description: 'Gets information about a multicast group.',
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the multicast group.'),
      }),
    )
    .output(GetMulticastGroupResponseSchema),
  deleteMulticastGroupsId: oc
    .route({
      method: 'DELETE',
      path: '/multicast-groups/{Id}',
      description: 'Deletes a multicast group if it is not in use by a fuota task.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the multicast group.'),
      }),
    )
    .output(DeleteMulticastGroupResponseSchema),
  patchMulticastGroupsId: oc
    .route({
      method: 'PATCH',
      path: '/multicast-groups/{Id}',
      description: 'Updates properties of a multicast group session.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the multicast group.'),
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The name of the multicast group.'),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The description of the new resource.'),
        'LoRaWAN?': type({
          'RfRegion?': SupportedRfRegionSchema,
          'DlClass?': DlClassSchema,
        }).describe('The LoRaWAN information that is to be used with the multicast group.'),
      }),
    )
    .output(UpdateMulticastGroupResponseSchema),
  getNetworkAnalyzerConfigurationsConfigurationName: oc
    .route({
      method: 'GET',
      path: '/network-analyzer-configurations/{ConfigurationName}',
      description: 'Get network analyzer configuration.',
      successDescription: 'Success',
    })
    .input(
      type({
        ConfigurationName: type('string')
          .and(/[a-zA-Z0-9-_]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('Name of the network analyzer configuration.'),
      }),
    )
    .output(GetNetworkAnalyzerConfigurationResponseSchema),
  deleteNetworkAnalyzerConfigurationsConfigurationName: oc
    .route({
      method: 'DELETE',
      path: '/network-analyzer-configurations/{ConfigurationName}',
      description: 'Deletes a network analyzer configuration.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        ConfigurationName: type('string')
          .and(/[a-zA-Z0-9-_]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('Name of the network analyzer configuration.'),
      }),
    )
    .output(DeleteNetworkAnalyzerConfigurationResponseSchema),
  patchNetworkAnalyzerConfigurationsConfigurationName: oc
    .route({
      method: 'PATCH',
      path: '/network-analyzer-configurations/{ConfigurationName}',
      description: 'Update network analyzer configuration.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        ConfigurationName: type('string')
          .and(/[a-zA-Z0-9-_]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('Name of the network analyzer configuration.'),
        'TraceContent?': type({
          'WirelessDeviceFrameInfo?': WirelessDeviceFrameInfoSchema,
          'LogLevel?': LogLevelSchema,
        }).describe('Trace content for your wireless gateway and wireless device resources.'),
        'WirelessDevicesToAdd?': type(type(WirelessDeviceIdSchema).array())
          .and(type('0 <= unknown[] <= 250'))
          .describe(
            'Wireless device resources to add to the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resource to add in the input array.',
          ),
        'WirelessDevicesToRemove?': type(type(WirelessDeviceIdSchema).array())
          .and(type('0 <= unknown[] <= 250'))
          .describe(
            'Wireless device resources to remove from the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resources to remove in the input array.',
          ),
        'WirelessGatewaysToAdd?': type(WirelessGatewayIdSchema)
          .array()
          .describe(
            'Wireless gateway resources to add to the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resource to add in the input array.',
          ),
        'WirelessGatewaysToRemove?': type(WirelessGatewayIdSchema)
          .array()
          .describe(
            'Wireless gateway resources to remove from the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resources to remove in the input array.',
          ),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The description of the new resource.'),
      }),
    )
    .output(UpdateNetworkAnalyzerConfigurationResponseSchema),
  deleteWirelessDevicesIdDataMessageId: oc
    .route({
      method: 'DELETE',
      path: '/wireless-devices/{Id}/data#messageId',
      description: 'Remove queued messages from the downlink queue.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the wireless device.'),
        messageId: type('string'),
        'WirelessDeviceType?': type("'Sidewalk' | 'LoRaWAN'"),
      }),
    )
    .output(DeleteQueuedMessagesResponseSchema),
  getServiceProfilesId: oc
    .route({
      method: 'GET',
      path: '/service-profiles/{Id}',
      description: 'Gets information about a service profile.',
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      }),
    )
    .output(GetServiceProfileResponseSchema),
  deleteServiceProfilesId: oc
    .route({
      method: 'DELETE',
      path: '/service-profiles/{Id}',
      description: 'Deletes a service profile.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      }),
    )
    .output(DeleteServiceProfileResponseSchema),
  deleteWirelessDevicesId: oc
    .route({
      method: 'DELETE',
      path: '/wireless-devices/{Id}',
      description: 'Deletes a wireless device.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the wireless device.'),
      }),
    )
    .output(DeleteWirelessDeviceResponseSchema),
  patchWirelessDevicesId: oc
    .route({
      method: 'PATCH',
      path: '/wireless-devices/{Id}',
      description: 'Updates properties of a wireless device.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the wireless device.'),
        'DestinationName?': type('string')
          .and(/[a-zA-Z0-9-_]+/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The name of the new destination for the device.'),
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The new name of the resource.'),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The description of the new resource.'),
        'LoRaWAN?': type({
          'DeviceProfileId?': type(DeviceProfileIdSchema).and(
            type('unknown').describe('The ID of the device profile for the wireless device.'),
          ),
          'ServiceProfileId?': type(ServiceProfileIdSchema).and(
            type('unknown').describe('The ID of the service profile.'),
          ),
          'AbpV1_1?': type(UpdateAbpV11Schema).and(
            type('unknown').describe('ABP device object for update APIs for v1.1'),
          ),
          'AbpV1_0_x?': type(UpdateAbpV10XSchema).and(
            type('unknown').describe('ABP device object for update APIs for v1.0.x'),
          ),
          'FPorts?': type(UpdateFPortsSchema).and(
            type('unknown').describe(
              'FPorts object for the positioning information of the device.',
            ),
          ),
        }).describe('LoRaWAN object for update functions.'),
        'Positioning?': type("'Enabled' | 'Disabled'").describe(
          'FPort values for the GNSS, stream, and ClockSync functions of the positioning information.',
        ),
      }),
    )
    .output(UpdateWirelessDeviceResponseSchema),
  getWirelessDeviceImportTaskId: oc
    .route({
      method: 'GET',
      path: '/wireless_device_import_task/{Id}',
      description:
        'Get information about an import task and count of device onboarding summary information for the import task.',
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      }),
    )
    .output(GetWirelessDeviceImportTaskResponseSchema),
  deleteWirelessDeviceImportTaskId: oc
    .route({
      method: 'DELETE',
      path: '/wireless_device_import_task/{Id}',
      description: 'Delete an import task.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      }),
    )
    .output(DeleteWirelessDeviceImportTaskResponseSchema),
  patchWirelessDeviceImportTaskId: oc
    .route({
      method: 'PATCH',
      path: '/wireless_device_import_task/{Id}',
      description: 'Update an import task to add more devices to the task.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
        Sidewalk: type({
          'DeviceCreationFile?': type(DeviceCreationFileSchema).and(
            type('unknown').describe(
              "The CSV file contained in an S3 bucket that's used for appending devices to an existing import task.",
            ),
          ),
        }).describe('Sidewalk object information for updating an import task.'),
      }),
    )
    .output(UpdateWirelessDeviceImportTaskResponseSchema),
  deleteWirelessGatewaysId: oc
    .route({
      method: 'DELETE',
      path: '/wireless-gateways/{Id}',
      description: 'Deletes a wireless gateway.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      }),
    )
    .output(DeleteWirelessGatewayResponseSchema),
  patchWirelessGatewaysId: oc
    .route({
      method: 'PATCH',
      path: '/wireless-gateways/{Id}',
      description: 'Updates properties of a wireless gateway.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The new name of the resource.'),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The description of the new resource.'),
        'JoinEuiFilters?': type(type(JoinEuiRangeSchema).array())
          .and(type('0 <= unknown[] <= 3'))
          .describe('A list of JoinEuiRange used by LoRa gateways to filter LoRa frames.'),
        'NetIdFilters?': type(type(NetIdSchema).array())
          .and(type('0 <= unknown[] <= 10'))
          .describe(
            'A list of NetId values that are used by LoRa gateways to filter the uplink frames.',
          ),
        'MaxEirp?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .atLeast(0)
          .atMost(30)
          .describe('The MaxEIRP value.'),
      }),
    )
    .output(UpdateWirelessGatewayResponseSchema),
  getWirelessGatewayTaskDefinitionsId: oc
    .route({
      method: 'GET',
      path: '/wireless-gateway-task-definitions/{Id}',
      description: 'Gets information about a wireless gateway task definition.',
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string')
          .and(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/)
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      }),
    )
    .output(GetWirelessGatewayTaskDefinitionResponseSchema),
  deleteWirelessGatewayTaskDefinitionsId: oc
    .route({
      method: 'DELETE',
      path: '/wireless-gateway-task-definitions/{Id}',
      description:
        'Deletes a wireless gateway task definition. Deleting this task definition does not affect tasks that are currently in progress.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string')
          .and(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/)
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      }),
    )
    .output(DeleteWirelessGatewayTaskDefinitionResponseSchema),
  patchWirelessDevicesIdentifierDeregister: oc
    .route({
      method: 'PATCH',
      path: '/wireless-devices/{Identifier}/deregister',
      description: 'Deregister a wireless device from AWS IoT Wireless.',
      successDescription: 'Success',
    })
    .input(
      type({
        Identifier: type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
        'WirelessDeviceType?': type("'Sidewalk' | 'LoRaWAN'"),
      }),
    )
    .output(DeregisterWirelessDeviceResponseSchema),
  getPartnerAccountsPartnerAccountIdPartnerType: oc
    .route({
      method: 'GET',
      path: '/partner-accounts/{PartnerAccountId}#partnerType',
      description:
        'Gets information about a partner account. If <code>PartnerAccountId</code> and <code>PartnerType</code> are <code>null</code>, returns all partner accounts.',
      successDescription: 'Success',
    })
    .input(
      type({
        PartnerAccountId: type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
        partnerType: type("'Sidewalk'"),
      }),
    )
    .output(GetPartnerAccountResponseSchema),
  deletePartnerAccountsPartnerAccountIdPartnerType: oc
    .route({
      method: 'DELETE',
      path: '/partner-accounts/{PartnerAccountId}#partnerType',
      description:
        'Disassociates your AWS account from a partner account. If <code>PartnerAccountId</code> and <code>PartnerType</code> are <code>null</code>, disassociates your AWS account from all partner accounts.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        PartnerAccountId: type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
        partnerType: type("'Sidewalk'"),
      }),
    )
    .output(DisassociateAwsAccountFromPartnerAccountResponseSchema),
  patchPartnerAccountsPartnerAccountIdPartnerType: oc
    .route({
      method: 'PATCH',
      path: '/partner-accounts/{PartnerAccountId}#partnerType',
      description: 'Updates properties of a partner account.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        PartnerAccountId: type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
        partnerType: type("'Sidewalk'"),
        Sidewalk: type({
          'AppServerPrivateKey?': type(AppServerPrivateKeySchema).and(
            type('unknown').describe('The new Sidewalk application server private key.'),
          ),
        }).describe('Sidewalk update.'),
      }),
    )
    .output(UpdatePartnerAccountResponseSchema),
  deleteFuotaTasksIdMulticastGroupsMulticastGroupId: oc
    .route({
      method: 'DELETE',
      path: '/fuota-tasks/{Id}/multicast-groups/{MulticastGroupId}',
      description: 'Disassociates a multicast group from a fuota task.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of a FUOTA task.'),
        MulticastGroupId: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the multicast group.'),
      }),
    )
    .output(DisassociateMulticastGroupFromFuotaTaskResponseSchema),
  deleteFuotaTasksIdWirelessDevicesWirelessDeviceId: oc
    .route({
      method: 'DELETE',
      path: '/fuota-tasks/{Id}/wireless-devices/{WirelessDeviceId}',
      description: 'Disassociates a wireless device from a FUOTA task.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of a FUOTA task.'),
        WirelessDeviceId: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the wireless device.'),
      }),
    )
    .output(DisassociateWirelessDeviceFromFuotaTaskResponseSchema),
  deleteMulticastGroupsIdWirelessDevicesWirelessDeviceId: oc
    .route({
      method: 'DELETE',
      path: '/multicast-groups/{Id}/wireless-devices/{WirelessDeviceId}',
      description: 'Disassociates a wireless device from a multicast group.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the multicast group.'),
        WirelessDeviceId: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the wireless device.'),
      }),
    )
    .output(DisassociateWirelessDeviceFromMulticastGroupResponseSchema),
  getEventConfigurationsResourceTypes: oc
    .route({
      method: 'GET',
      path: '/event-configurations-resource-types',
      description: 'Get the event configuration based on resource types.',
      successDescription: 'Success',
    })
    .output(GetEventConfigurationByResourceTypesResponseSchema),
  patchEventConfigurationsResourceTypes: oc
    .route({
      method: 'PATCH',
      path: '/event-configurations-resource-types',
      description: 'Update the event configuration based on resource types.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        'DeviceRegistrationState?': type({
          'Sidewalk?': type(SidewalkResourceTypeEventConfigurationSchema).and(
            type('unknown').describe(
              'Device registration resource type state event configuration object for enabling or disabling Sidewalk related event topics.',
            ),
          ),
        }).describe(
          'Device registration state resource type event configuration object for enabling or disabling topic.',
        ),
        'Proximity?': type({
          'Sidewalk?': type(SidewalkResourceTypeEventConfigurationSchema).and(
            type('unknown').describe(
              'Proximity resource type event configuration object for enabling and disabling wireless device topic.',
            ),
          ),
        }).describe(
          'Proximity resource type event configuration object for enabling or disabling topic.',
        ),
        'Join?': type({
          'LoRaWAN?': type(LoRaWANJoinResourceTypeEventConfigurationSchema).and(
            type('unknown').describe(
              'Join resource type event configuration object for enabling or disabling LoRaWAN related event topics.',
            ),
          ),
        }).describe(
          'Join resource type event configuration object for enabling or disabling topic.',
        ),
        'ConnectionStatus?': type({
          'LoRaWAN?': type(LoRaWANConnectionStatusResourceTypeEventConfigurationSchema).and(
            type('unknown').describe(
              'Connection status resource type event configuration object for enabling or disabling LoRaWAN related event topics.',
            ),
          ),
        }).describe(
          'Connection status resource type event configuration object for enabling or disabling topic.',
        ),
        'MessageDeliveryStatus?': type({
          'Sidewalk?': SidewalkResourceTypeEventConfigurationSchema,
        }).describe(
          'Message delivery status resource type event configuration object for enabling or disabling relevant topic.',
        ),
      }),
    )
    .output(UpdateEventConfigurationByResourceTypesResponseSchema),
  getLogLevels: oc
    .route({
      method: 'GET',
      path: '/log-levels',
      description:
        'Returns current default log levels or log levels by resource types. Based on resource types, log levels can be for wireless device log options or wireless gateway log options.',
      successDescription: 'Success',
    })
    .output(GetLogLevelsByResourceTypesResponseSchema),
  postLogLevels: oc
    .route({
      method: 'POST',
      path: '/log-levels',
      description:
        "Set default log level, or log levels by resource types. This can be for wireless device log options or wireless gateways log options and is used to control the log messages that'll be displayed in CloudWatch.",
      successDescription: 'Success',
    })
    .input(
      type({
        'DefaultLogLevel?': type("'INFO' | 'ERROR' | 'DISABLED'").describe(
          'The log level for a log message. The log levels can be disabled, or set to <code>ERROR</code> to display less verbose logs containing only error information, or to <code>INFO</code> for more detailed logs.',
        ),
        'WirelessDeviceLogOptions?': type(WirelessDeviceLogOptionSchema)
          .array()
          .describe('The list of wireless device log options.'),
        'WirelessGatewayLogOptions?': type(WirelessGatewayLogOptionSchema)
          .array()
          .describe('The list of wireless gateway log options.'),
      }),
    )
    .output(UpdateLogLevelsByResourceTypesResponseSchema),
  deleteLogLevels: oc
    .route({
      method: 'DELETE',
      path: '/log-levels',
      description:
        'Removes the log-level overrides for all resources; both wireless devices and wireless gateways.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .output(ResetAllResourceLogLevelsResponseSchema),
  getPositionsResourceIdentifierResourceType: oc
    .route({
      method: 'GET',
      path: '/positions/{ResourceIdentifier}#resourceType',
      description:
        '<p>Get the position information for a given resource.</p> <important> <p>This action is no longer supported. Calls to retrieve the position information should use the <a href="https://docs.aws.amazon.com/iot-wireless/2020-11-22/apireference/API_GetResourcePosition.html">GetResourcePosition</a> API operation instead.</p> </important>',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      type({
        ResourceIdentifier: type('string').and(
          /[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/,
        ),
        resourceType: type("'WirelessDevice' | 'WirelessGateway'"),
      }),
    )
    .output(GetPositionResponseSchema),
  patchPositionsResourceIdentifierResourceType: oc
    .route({
      method: 'PATCH',
      path: '/positions/{ResourceIdentifier}#resourceType',
      description:
        '<p>Update the position information of a resource.</p> <important> <p>This action is no longer supported. Calls to update the position information should use the <a href="https://docs.aws.amazon.com/iot-wireless/2020-11-22/apireference/API_UpdateResourcePosition.html">UpdateResourcePosition</a> API operation instead.</p> </important>',
      deprecated: true,
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        ResourceIdentifier: type('string').and(
          /[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/,
        ),
        resourceType: type("'WirelessDevice' | 'WirelessGateway'"),
        Position: type(PositionCoordinateValueSchema)
          .array()
          .describe('The position information of the resource.'),
      }),
    )
    .output(UpdatePositionResponseSchema),
  getPositionConfigurationsResourceIdentifierResourceType: oc
    .route({
      method: 'GET',
      path: '/position-configurations/{ResourceIdentifier}#resourceType',
      description:
        '<p>Get position configuration for a given resource.</p> <important> <p>This action is no longer supported. Calls to retrieve the position configuration should use the <a href="https://docs.aws.amazon.com/iot-wireless/2020-11-22/apireference/API_GetResourcePosition.html">GetResourcePosition</a> API operation instead.</p> </important>',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      type({
        ResourceIdentifier: type('string').and(
          /[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/,
        ),
        resourceType: type("'WirelessDevice' | 'WirelessGateway'"),
      }),
    )
    .output(GetPositionConfigurationResponseSchema),
  putPositionConfigurationsResourceIdentifierResourceType: oc
    .route({
      method: 'PUT',
      path: '/position-configurations/{ResourceIdentifier}#resourceType',
      description:
        '<p>Put position configuration for a given resource.</p> <important> <p>This action is no longer supported. Calls to update the position configuration should use the <a href="https://docs.aws.amazon.com/iot-wireless/2020-11-22/apireference/API_UpdateResourcePosition.html">UpdateResourcePosition</a> API operation instead.</p> </important>',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      type({
        ResourceIdentifier: type('string').and(
          /[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/,
        ),
        resourceType: type("'WirelessDevice' | 'WirelessGateway'"),
        'Solvers?': type({
          'SemtechGnss?': type(SemtechGnssConfigurationSchema).and(
            type('unknown').describe('The Semtech GNSS solver configuration object.'),
          ),
        }).describe('The wrapper for position solver configurations.'),
        'Destination?': type('string')
          .and(/[a-zA-Z0-9-_]+/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            "The position data destination that describes the AWS IoT rule that processes the device's position data for use by AWS IoT Core for LoRaWAN.",
          ),
      }),
    )
    .output(PutPositionConfigurationResponseSchema),
  postPositionEstimate: oc
    .route({
      method: 'POST',
      path: '/position-estimate',
      description:
        'Get estimated position information as a payload in GeoJSON format. The payload measurement data is resolved using solvers that are provided by third-party vendors.',
      successDescription: 'Success',
    })
    .input(
      type({
        'WiFiAccessPoints?': type(WiFiAccessPointSchema)
          .array()
          .describe(
            "Retrieves an estimated device position by resolving WLAN measurement data. The position is resolved using HERE's Wi-Fi based solver.",
          ),
        'CellTowers?': type({
          'Gsm?': type(GsmListSchema).and(type('unknown').describe('GSM object information.')),
          'Wcdma?': type(WcdmaListSchema).and(
            type('unknown').describe('WCDMA object information.'),
          ),
          'Tdscdma?': type(TdscdmaListSchema).and(
            type('unknown').describe('TD-SCDMA object information.'),
          ),
          'Lte?': type(LteListSchema).and(type('unknown').describe('LTE object information.')),
          'Cdma?': type(CdmaListSchema).and(type('unknown').describe('CDMA object information.')),
        }).describe('The cell towers that were used to perform the measurements.'),
        'Ip?': type({
          'IpAddress?': type(IPAddressSchema).and(
            type('unknown').describe('IP address information.'),
          ),
        }).describe('IP address used for resolving device location.'),
        'Gnss?': type({
          'Payload?': type(GnssNavSchema).and(
            type('unknown').describe(
              'Payload that contains the GNSS scan result, or NAV message, in hexadecimal notation.',
            ),
          ),
          'CaptureTime?': type(GPSTSchema).and(
            type('unknown').describe(
              'Optional parameter that gives an estimate of the time when the GNSS scan information is taken, in seconds GPS time (GPST). If capture time is not specified, the local server time is used.',
            ),
          ),
          'CaptureTimeAccuracy?': type(CaptureTimeAccuracySchema).and(
            type('unknown').describe(
              'Optional value that gives the capture time estimate accuracy, in seconds. If capture time accuracy is not specified, default value of 300 is used.',
            ),
          ),
          'AssistPosition?': type(AssistPositionSchema).and(
            type('unknown').describe(
              'Optional assistance position information, specified using latitude and longitude values in degrees. The coordinates are inside the WGS84 reference frame.',
            ),
          ),
          'AssistAltitude?': type(CoordinateSchema).and(
            type('unknown').describe(
              'Optional assistance altitude, which is the altitude of the device at capture time, specified in meters above the WGS84 reference ellipsoid.',
            ),
          ),
          'Use2DSolver?': type(Use2DSolverSchema).and(
            type('unknown').describe(
              'Optional parameter that forces 2D solve, which modifies the positioning algorithm to a 2D solution problem. When this parameter is specified, the assistance altitude should have an accuracy of at least 10 meters.',
            ),
          ),
        }).describe('Global navigation satellite system (GNSS) object used for positioning.'),
        'Timestamp?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Optional information that specifies the time when the position information will be resolved. It uses the Unix timestamp format. If not specified, the time at which the request was received will be used.',
        ),
      }),
    )
    .output(GetPositionEstimateResponseSchema),
  getEventConfigurationsIdentifierIdentifierType: oc
    .route({
      method: 'GET',
      path: '/event-configurations/{Identifier}#identifierType',
      description: 'Get the event configuration for a particular resource identifier.',
      successDescription: 'Success',
    })
    .input(
      type({
        Identifier: type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
        identifierType: type(
          "'PartnerAccountId' | 'DevEui' | 'GatewayEui' | 'WirelessDeviceId' | 'WirelessGatewayId'",
        ),
        'partnerType?': type("'Sidewalk'"),
      }),
    )
    .output(GetResourceEventConfigurationResponseSchema),
  patchEventConfigurationsIdentifierIdentifierType: oc
    .route({
      method: 'PATCH',
      path: '/event-configurations/{Identifier}#identifierType',
      description: 'Update the event configuration for a particular resource identifier.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        Identifier: type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
        identifierType: type(
          "'PartnerAccountId' | 'DevEui' | 'GatewayEui' | 'WirelessDeviceId' | 'WirelessGatewayId'",
        ),
        'partnerType?': type("'Sidewalk'"),
        'DeviceRegistrationState?': type({
          'Sidewalk?': type(SidewalkEventNotificationConfigurationsSchema).and(
            type('unknown').describe(
              'Device registration state event configuration object for enabling or disabling Sidewalk related event topics.',
            ),
          ),
          'WirelessDeviceIdEventTopic?': type(EventNotificationTopicStatusSchema).and(
            type('unknown').describe(
              'Denotes whether the wireless device ID device registration state event topic is enabled or disabled.',
            ),
          ),
        }).describe(
          'Device registration state event configuration object for enabling and disabling relevant topics.',
        ),
        'Proximity?': type({
          'Sidewalk?': type(SidewalkEventNotificationConfigurationsSchema).and(
            type('unknown').describe(
              'Proximity event configuration object for enabling or disabling Sidewalk related event topics.',
            ),
          ),
          'WirelessDeviceIdEventTopic?': type(EventNotificationTopicStatusSchema).and(
            type('unknown').describe(
              'Denotes whether the wireless device ID proximity event topic is enabled or disabled.',
            ),
          ),
        }).describe(
          'Proximity event configuration object for enabling and disabling relevant topics.',
        ),
        'Join?': type({
          'LoRaWAN?': type(LoRaWANJoinEventNotificationConfigurationsSchema).and(
            type('unknown').describe(
              'Join event configuration object for enabling or disabling LoRaWAN related event topics.',
            ),
          ),
          'WirelessDeviceIdEventTopic?': type(EventNotificationTopicStatusSchema).and(
            type('unknown').describe(
              'Denotes whether the wireless device ID join event topic is enabled or disabled.',
            ),
          ),
        }).describe('Join event configuration object for enabling or disabling topic.'),
        'ConnectionStatus?': type({
          'LoRaWAN?': type(LoRaWANConnectionStatusEventNotificationConfigurationsSchema).and(
            type('unknown').describe(
              'Connection status event configuration object for enabling or disabling LoRaWAN related event topics.',
            ),
          ),
          'WirelessGatewayIdEventTopic?': type(EventNotificationTopicStatusSchema).and(
            type('unknown').describe(
              'Denotes whether the wireless gateway ID connection status event topic is enabled or disabled.',
            ),
          ),
        }).describe(
          'Connection status event configuration object for enabling or disabling topic.',
        ),
        'MessageDeliveryStatus?': type({
          'Sidewalk?': SidewalkEventNotificationConfigurationsSchema,
          'WirelessDeviceIdEventTopic?': type(EventNotificationTopicStatusSchema).and(
            type('unknown').describe(
              'Denotes whether the wireless device ID message delivery status event topic is enabled or disabled.',
            ),
          ),
        }).describe(
          'Message delivery status event configuration object for enabling and disabling relevant topics.',
        ),
      }),
    )
    .output(UpdateResourceEventConfigurationResponseSchema),
  getLogLevelsResourceIdentifierResourceType: oc
    .route({
      method: 'GET',
      path: '/log-levels/{ResourceIdentifier}#resourceType',
      description:
        'Fetches the log-level override, if any, for a given resource-ID and resource-type. It can be used for a wireless device or a wireless gateway.',
      successDescription: 'Success',
    })
    .input(
      type({
        ResourceIdentifier: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'The identifier of the resource. For a Wireless Device, it is the wireless device ID. For a wireless gateway, it is the wireless gateway ID.',
          ),
        resourceType: type('string'),
      }),
    )
    .output(GetResourceLogLevelResponseSchema),
  putLogLevelsResourceIdentifierResourceType: oc
    .route({
      method: 'PUT',
      path: '/log-levels/{ResourceIdentifier}#resourceType',
      description:
        'Sets the log-level override for a resource-ID and resource-type. This option can be specified for a wireless gateway or a wireless device. A limit of 200 log level override can be set per account.',
      successDescription: 'Success',
    })
    .input(
      type({
        ResourceIdentifier: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'The identifier of the resource. For a Wireless Device, it is the wireless device ID. For a wireless gateway, it is the wireless gateway ID.',
          ),
        resourceType: type('string'),
        LogLevel: type("'INFO' | 'ERROR' | 'DISABLED'").describe(
          'The log level for a log message. The log levels can be disabled, or set to <code>ERROR</code> to display less verbose logs containing only error information, or to <code>INFO</code> for more detailed logs.',
        ),
      }),
    )
    .output(PutResourceLogLevelResponseSchema),
  deleteLogLevelsResourceIdentifierResourceType: oc
    .route({
      method: 'DELETE',
      path: '/log-levels/{ResourceIdentifier}#resourceType',
      description:
        'Removes the log-level override, if any, for a specific resource-ID and resource-type. It can be used for a wireless device or a wireless gateway.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        ResourceIdentifier: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'The identifier of the resource. For a Wireless Device, it is the wireless device ID. For a wireless gateway, it is the wireless gateway ID.',
          ),
        resourceType: type('string'),
      }),
    )
    .output(ResetResourceLogLevelResponseSchema),
  getResourcePositionsResourceIdentifierResourceType: oc
    .route({
      method: 'GET',
      path: '/resource-positions/{ResourceIdentifier}#resourceType',
      description:
        'Get the position information for a given wireless device or a wireless gateway resource. The position information uses the <a href="https://gisgeography.com/wgs84-world-geodetic-system/"> World Geodetic System (WGS84)</a>.',
      successDescription: 'Success',
    })
    .input(
      type({
        ResourceIdentifier: type('string').and(
          /[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/,
        ),
        resourceType: type("'WirelessDevice' | 'WirelessGateway'"),
      }),
    )
    .output(GetResourcePositionResponseSchema),
  patchResourcePositionsResourceIdentifierResourceType: oc
    .route({
      method: 'PATCH',
      path: '/resource-positions/{ResourceIdentifier}#resourceType',
      description:
        'Update the position information of a given wireless device or a wireless gateway resource. The position coordinates are based on the <a href="https://gisgeography.com/wgs84-world-geodetic-system/"> World Geodetic System (WGS84)</a>.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        ResourceIdentifier: type('string').and(
          /[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/,
        ),
        resourceType: type("'WirelessDevice' | 'WirelessGateway'"),
        'GeoJsonPayload?': type('string').describe(
          'The position information of the resource, displayed as a JSON payload. The payload uses the GeoJSON format, which a format that\'s used to encode geographic data structures. For more information, see <a href="https://geojson.org/">GeoJSON</a>.',
        ),
      }),
    )
    .output(UpdateResourcePositionResponseSchema),
  getServiceEndpoint: oc
    .route({
      method: 'GET',
      path: '/service-endpoint',
      description:
        'Gets the account-specific endpoint for Configuration and Update Server (CUPS) protocol or LoRaWAN Network Server (LNS) connections.',
      successDescription: 'Success',
    })
    .input(type({ 'serviceType?': type("'CUPS' | 'LNS'") }))
    .output(GetServiceEndpointResponseSchema),
  getWirelessDevicesIdentifierIdentifierType: oc
    .route({
      method: 'GET',
      path: '/wireless-devices/{Identifier}#identifierType',
      description: 'Gets information about a wireless device.',
      successDescription: 'Success',
    })
    .input(
      type({
        Identifier: type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
        identifierType: type(
          "'WirelessDeviceId' | 'DevEui' | 'ThingName' | 'SidewalkManufacturingSn'",
        ),
      }),
    )
    .output(GetWirelessDeviceResponseSchema),
  getWirelessDevicesIdStatistics: oc
    .route({
      method: 'GET',
      path: '/wireless-devices/{Id}/statistics',
      description: 'Gets operating information about a wireless device.',
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the wireless device.'),
      }),
    )
    .output(GetWirelessDeviceStatisticsResponseSchema),
  getWirelessGatewaysIdentifierIdentifierType: oc
    .route({
      method: 'GET',
      path: '/wireless-gateways/{Identifier}#identifierType',
      description: 'Gets information about a wireless gateway.',
      successDescription: 'Success',
    })
    .input(
      type({
        Identifier: type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
        identifierType: type("'GatewayEui' | 'WirelessGatewayId' | 'ThingName'"),
      }),
    )
    .output(GetWirelessGatewayResponseSchema),
  getWirelessGatewaysIdFirmwareInformation: oc
    .route({
      method: 'GET',
      path: '/wireless-gateways/{Id}/firmware-information',
      description: 'Gets the firmware version and other information about a wireless gateway.',
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      }),
    )
    .output(GetWirelessGatewayFirmwareInformationResponseSchema),
  getWirelessGatewaysIdStatistics: oc
    .route({
      method: 'GET',
      path: '/wireless-gateways/{Id}/statistics',
      description: 'Gets operating information about a wireless gateway.',
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      }),
    )
    .output(GetWirelessGatewayStatisticsResponseSchema),
  getWirelessDeviceImportTaskId: oc
    .route({
      method: 'GET',
      path: '/wireless_device_import_task#id',
      description: 'List the Sidewalk devices in an import task and their onboarding status.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 250')
          .describe('The maximum number of results to return in this operation.'),
        'nextToken?': type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
        'status?': type("'INITIALIZED' | 'PENDING' | 'ONBOARDED' | 'FAILED'"),
      }),
    )
    .output(ListDevicesForWirelessDeviceImportTaskResponseSchema),
  getEventConfigurationsResourceType: oc
    .route({
      method: 'GET',
      path: '/event-configurations#resourceType',
      description: 'List event configurations where at least one event topic has been enabled.',
      successDescription: 'Success',
    })
    .input(
      type({
        resourceType: type("'SidewalkAccount' | 'WirelessDevice' | 'WirelessGateway'"),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 250')
          .describe('The maximum number of results to return in this operation.'),
        'nextToken?': type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      }),
    )
    .output(ListEventConfigurationsResponseSchema),
  getFuotaTasksIdMulticastGroups: oc
    .route({
      method: 'GET',
      path: '/fuota-tasks/{Id}/multicast-groups',
      description: 'List all multicast groups associated with a fuota task.',
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of a FUOTA task.'),
        'nextToken?': type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 250')
          .describe('The maximum number of results to return in this operation.'),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
      }),
    )
    .output(ListMulticastGroupsByFuotaTaskResponseSchema),
  getPositionConfigurations: oc
    .route({
      method: 'GET',
      path: '/position-configurations',
      description:
        '<p>List position configurations for a given resource, such as positioning solvers.</p> <important> <p>This action is no longer supported. Calls to retrieve position information should use the <a href="https://docs.aws.amazon.com/iot-wireless/2020-11-22/apireference/API_GetResourcePosition.html">GetResourcePosition</a> API operation instead.</p> </important>',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      type({
        'resourceType?': type("'WirelessDevice' | 'WirelessGateway'"),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 250')
          .describe('The maximum number of results to return in this operation.'),
        'nextToken?': type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
      }),
    )
    .output(ListPositionConfigurationsResponseSchema),
  getWirelessDevicesIdData: oc
    .route({
      method: 'GET',
      path: '/wireless-devices/{Id}/data',
      description: 'List queued messages in the downlink queue.',
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the wireless device.'),
        'nextToken?': type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 250')
          .describe('The maximum number of results to return in this operation.'),
        'WirelessDeviceType?': type("'Sidewalk' | 'LoRaWAN'"),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
      }),
    )
    .output(ListQueuedMessagesResponseSchema),
  postWirelessDevicesIdData: oc
    .route({
      method: 'POST',
      path: '/wireless-devices/{Id}/data',
      description: 'Sends a decrypted application data frame to a device.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the wireless device.'),
        TransmitMode: type('number.integer >= 0 & number.integer <= 1').describe(
          'The transmit mode to use to send data to the wireless device. Can be: <code>0</code> for UM (unacknowledge mode) or <code>1</code> for AM (acknowledge mode).',
        ),
        PayloadData: type('string')
          .and(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/)
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The binary to be sent to the end device, encoded in base64.'),
        'WirelessMetadata?': type({
          'LoRaWAN?': type(LoRaWANSendDataToDeviceSchema).and(
            type('unknown').describe('LoRaWAN device info.'),
          ),
          'Sidewalk?': type(SidewalkSendDataToDeviceSchema).and(
            type('unknown').describe('The Sidewalk account credentials.'),
          ),
        }).describe('WirelessMetadata object.'),
      }),
    )
    .output(SendDataToWirelessDeviceResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags#resourceArn',
      description: 'Lists the tags (metadata) you have assigned to the resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        resourceArn: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters')),
      }),
    )
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags#resourceArn',
      description: 'Adds a tag to a resource.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        resourceArn: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters')),
        Tags: type(type(TagSchema).array())
          .and(type('0 <= unknown[] <= 200'))
          .describe(
            'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          ),
      }),
    )
    .output(TagResourceResponseSchema),
  getWirelessDeviceImportTasks: oc
    .route({
      method: 'GET',
      path: '/wireless_device_import_tasks',
      description: 'List wireless devices that have been added to an import task.',
      successDescription: 'Success',
    })
    .input(
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 250')
          .describe('The maximum number of results to return in this operation.'),
        'nextToken?': type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      }),
    )
    .output(ListWirelessDeviceImportTasksResponseSchema),
  postMulticastGroupsIdData: oc
    .route({
      method: 'POST',
      path: '/multicast-groups/{Id}/data',
      description: 'Sends the specified data to a multicast group.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the multicast group.'),
        PayloadData: type('string')
          .and(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/)
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The binary to be sent to the end device, encoded in base64.'),
        WirelessMetadata: type({ 'LoRaWAN?': LoRaWANMulticastMetadataSchema }).describe(
          'Wireless metadata that is to be sent to multicast group.',
        ),
      }),
    )
    .output(SendDataToMulticastGroupResponseSchema),
  postMulticastGroupsIdBulk: oc
    .route({
      method: 'POST',
      path: '/multicast-groups/{Id}/bulk',
      description:
        'Starts a bulk disassociatin of all qualifying wireless devices from a multicast group.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the multicast group.'),
        'QueryString?': type('string')
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe(
            'Query string used to search for wireless devices as part of the bulk associate and disassociate process.',
          ),
        'Tags?': type(type(TagSchema).array())
          .and(type('0 <= unknown[] <= 200'))
          .describe(
            'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          ),
      }),
    )
    .output(StartBulkDisassociateWirelessDeviceFromMulticastGroupResponseSchema),
  patchMulticastGroupsIdBulk: oc
    .route({
      method: 'PATCH',
      path: '/multicast-groups/{Id}/bulk',
      description:
        'Starts a bulk association of all qualifying wireless devices with a multicast group.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the multicast group.'),
        'QueryString?': type('string')
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe(
            'Query string used to search for wireless devices as part of the bulk associate and disassociate process.',
          ),
        'Tags?': type(type(TagSchema).array())
          .and(type('0 <= unknown[] <= 200'))
          .describe(
            'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          ),
      }),
    )
    .output(StartBulkAssociateWirelessDeviceWithMulticastGroupResponseSchema),
  postWirelessSingleDeviceImportTask: oc
    .route({
      method: 'POST',
      path: '/wireless_single_device_import_task',
      description: 'Start import task for a single wireless device.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      type({
        DestinationName: type('string')
          .and(/[a-zA-Z0-9-_]+/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            'The name of the Sidewalk destination that describes the IoT rule to route messages from the device in the import task that will be onboarded to AWS IoT Wireless.',
          ),
        'ClientRequestToken?': type('string')
          .and(/^[a-zA-Z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          ),
        'DeviceName?': type('string').describe(
          'The name of the wireless device for which an import task is being started.',
        ),
        'Tags?': type(type(TagSchema).array())
          .and(type('0 <= unknown[] <= 200'))
          .describe(
            'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          ),
        Sidewalk: type({
          'SidewalkManufacturingSn?': type(SidewalkManufacturingSnSchema).and(
            type('unknown').describe(
              'The Sidewalk manufacturing serial number (SMSN) of the device added to the import task.',
            ),
          ),
        }).describe('Information about an import task created for an individual Sidewalk device.'),
      }),
    )
    .output(StartSingleWirelessDeviceImportTaskResponseSchema),
  postWirelessDeviceImportTask: oc
    .route({
      method: 'POST',
      path: '/wireless_device_import_task',
      description:
        'Start import task for provisioning Sidewalk devices in bulk using an S3 CSV file.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      type({
        DestinationName: type('string')
          .and(/[a-zA-Z0-9-_]+/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            'The name of the Sidewalk destination that describes the IoT rule to route messages from the devices in the import task that are onboarded to AWS IoT Wireless.',
          ),
        'ClientRequestToken?': type('string')
          .and(/^[a-zA-Z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          ),
        'Tags?': type(type(TagSchema).array())
          .and(type('0 <= unknown[] <= 200'))
          .describe(
            'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          ),
        Sidewalk: type({
          'DeviceCreationFile?': type(DeviceCreationFileSchema).and(
            type('unknown').describe(
              "The CSV file contained in an S3 bucket that's used for adding devices to an import task.",
            ),
          ),
          'Role?': type(RoleSchema).and(
            type('unknown').describe(
              'The IAM role that allows AWS IoT Wireless to access the CSV file in the S3 bucket.',
            ),
          ),
        }).describe('Information about an import task created for bulk provisioning.'),
      }),
    )
    .output(StartWirelessDeviceImportTaskResponseSchema),
  postWirelessDevicesIdTest: oc
    .route({
      method: 'POST',
      path: '/wireless-devices/{Id}/test',
      description:
        'Simulates a provisioned device by sending an uplink data payload of <code>Hello</code>.',
      successDescription: 'Success',
    })
    .input(
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the wireless device.'),
      }),
    )
    .output(TestWirelessDeviceResponseSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags#resourceArn&tagKeys',
      description: 'Removes one or more tags from a resource.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        resourceArn: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters')),
        tagKeys: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 200')),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
}
