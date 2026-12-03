import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        nextToken: v.optional(v.pipe(v.string(), v.maxCodePoints(4096))),
        maxResults: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(250),
            ),
            v.description('The maximum number of results to return in this operation.'),
          ),
        ),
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
      v.object({
        Sidewalk: v.pipe(
          v.partial(
            v.object({
              AmazonId: v.intersect([
                AmazonIdSchema,
                v.pipe(v.any(), v.description('The Sidewalk Amazon ID.')),
              ]),
              AppServerPrivateKey: v.intersect([
                AppServerPrivateKeySchema,
                v.pipe(v.any(), v.description('The Sidewalk application server private key.')),
              ]),
            }),
          ),
          v.description('Information about a Sidewalk account.'),
        ),
        ClientRequestToken: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9-_]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description(
              'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
            v.description(
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
            ),
          ),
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
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of a FUOTA task.'),
        ),
        MulticastGroupId: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the multicast group.'),
        ),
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
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of a FUOTA task.'),
        ),
        WirelessDeviceId: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the wireless device.'),
        ),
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
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the multicast group.'),
        ),
        WirelessDeviceId: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the wireless device.'),
        ),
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
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the wireless device.'),
        ),
        ThingArn: v.pipe(
          v.string(),
          v.description('The ARN of the thing to associate with the wireless device.'),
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
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the wireless device.'),
        ),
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
    .input(v.object({ Id: v.pipe(v.string(), v.maxCodePoints(256)) }))
    .output(GetWirelessGatewayCertificateResponseSchema),
  putWirelessGatewaysIdCertificate: oc
    .route({
      method: 'PUT',
      path: '/wireless-gateways/{Id}/certificate',
      description: 'Associates a wireless gateway with a certificate.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Id: v.pipe(v.string(), v.maxCodePoints(256)),
        IotCertificateId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096)),
          v.description('The ID of the certificate to associate with the wireless gateway.'),
        ),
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
    .input(v.object({ Id: v.pipe(v.string(), v.maxCodePoints(256)) }))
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
      v.object({
        Id: v.pipe(v.string(), v.maxCodePoints(256)),
        ThingArn: v.pipe(
          v.string(),
          v.description('The ARN of the thing to associate with the wireless gateway.'),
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
    .input(v.object({ Id: v.pipe(v.string(), v.maxCodePoints(256)) }))
    .output(DisassociateWirelessGatewayFromThingResponseSchema),
  getMulticastGroupsIdSession: oc
    .route({
      method: 'GET',
      path: '/multicast-groups/{Id}/session',
      description: 'Gets information about a multicast group session.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the multicast group.'),
        ),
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
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the multicast group.'),
        ),
        LoRaWAN: v.pipe(
          v.partial(
            v.object({
              DlDr: DlDrSchema,
              DlFreq: DlFreqSchema,
              SessionStartTime: SessionStartTimeTimestampSchema,
              SessionTimeout: SessionTimeoutSchema,
              PingSlotPeriod: v.intersect([
                PingSlotPeriodSchema,
                v.pipe(v.any(), v.description('The PingSlotPeriod value.')),
              ]),
            }),
          ),
          v.description('The LoRaWAN information used with the multicast session.'),
        ),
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
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the multicast group.'),
        ),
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
      v.object({
        maxResults: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(250),
            ),
            v.description('The maximum number of results to return in this operation.'),
          ),
        ),
        nextToken: v.optional(v.pipe(v.string(), v.maxCodePoints(4096))),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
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
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]+/), v.maxCodePoints(128)),
          v.description('The name of the new resource.'),
        ),
        ExpressionType: v.pipe(
          v.picklist(['RuleName', 'MqttTopic']),
          v.description('The type of value in <code>Expression</code>.'),
        ),
        Expression: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(2048)),
          v.description('The rule name or topic rule to send messages to.'),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('The description of the new resource.'),
          ),
        ),
        RoleArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The ARN of the IAM Role that authorizes the destination.'),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
            v.description(
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
            ),
          ),
        ),
        ClientRequestToken: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9-_]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description(
              'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
            ),
          ),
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
      v.object({
        nextToken: v.optional(v.pipe(v.string(), v.maxCodePoints(4096))),
        maxResults: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(250),
            ),
            v.description('The maximum number of results to return in this operation.'),
          ),
        ),
        deviceProfileType: v.optional(v.picklist(['Sidewalk', 'LoRaWAN'])),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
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
      v.partial(
        v.object({
          Name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description('The name of the new resource.'),
          ),
          LoRaWAN: v.pipe(
            v.partial(
              v.object({
                SupportsClassB: v.intersect([
                  SupportsClassBSchema,
                  v.pipe(v.any(), v.description('The SupportsClassB value.')),
                ]),
                ClassBTimeout: v.intersect([
                  ClassBTimeoutSchema,
                  v.pipe(v.any(), v.description('The ClassBTimeout value.')),
                ]),
                PingSlotPeriod: v.intersect([
                  PingSlotPeriodSchema,
                  v.pipe(v.any(), v.description('The PingSlotPeriod value.')),
                ]),
                PingSlotDr: v.intersect([
                  PingSlotDrSchema,
                  v.pipe(v.any(), v.description('The PingSlotDR value.')),
                ]),
                PingSlotFreq: v.intersect([
                  PingSlotFreqSchema,
                  v.pipe(v.any(), v.description('The PingSlotFreq value.')),
                ]),
                SupportsClassC: v.intersect([
                  SupportsClassCSchema,
                  v.pipe(v.any(), v.description('The SupportsClassC value.')),
                ]),
                ClassCTimeout: v.intersect([
                  ClassCTimeoutSchema,
                  v.pipe(v.any(), v.description('The ClassCTimeout value.')),
                ]),
                MacVersion: v.intersect([
                  MacVersionSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The MAC version (such as OTAA 1.1 or OTAA 1.0.3) to use with this device profile.',
                    ),
                  ),
                ]),
                RegParamsRevision: v.intersect([
                  RegParamsRevisionSchema,
                  v.pipe(v.any(), v.description('The version of regional parameters.')),
                ]),
                RxDelay1: v.intersect([
                  RxDelay1Schema,
                  v.pipe(v.any(), v.description('The RXDelay1 value.')),
                ]),
                RxDrOffset1: v.intersect([
                  RxDrOffset1Schema,
                  v.pipe(v.any(), v.description('The RXDROffset1 value.')),
                ]),
                RxDataRate2: v.intersect([
                  RxDataRate2Schema,
                  v.pipe(v.any(), v.description('The RXDataRate2 value.')),
                ]),
                RxFreq2: v.intersect([
                  RxFreq2Schema,
                  v.pipe(v.any(), v.description('The RXFreq2 value.')),
                ]),
                FactoryPresetFreqsList: v.intersect([
                  FactoryPresetFreqsListSchema,
                  v.pipe(
                    v.any(),
                    v.description('The list of values that make up the FactoryPresetFreqs value.'),
                  ),
                ]),
                MaxEirp: v.intersect([
                  MaxEirpSchema,
                  v.pipe(v.any(), v.description('The MaxEIRP value.')),
                ]),
                MaxDutyCycle: v.intersect([
                  MaxDutyCycleSchema,
                  v.pipe(v.any(), v.description('The MaxDutyCycle value.')),
                ]),
                RfRegion: v.intersect([
                  RfRegionSchema,
                  v.pipe(v.any(), v.description('The frequency band (RFRegion) value.')),
                ]),
                SupportsJoin: v.intersect([
                  SupportsJoinSchema,
                  v.pipe(v.any(), v.description('The SupportsJoin value.')),
                ]),
                Supports32BitFCnt: v.intersect([
                  Supports32BitFCntSchema,
                  v.pipe(v.any(), v.description('The Supports32BitFCnt value.')),
                ]),
              }),
            ),
            v.description('LoRaWANDeviceProfile object.'),
          ),
          Tags: v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
            v.description(
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
            ),
          ),
          ClientRequestToken: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9-_]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description(
              'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
            ),
          ),
          Sidewalk: v.pipe(
            v.partial(v.object({})),
            v.description('Sidewalk object for creating a device profile.'),
          ),
        }),
      ),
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
      v.object({
        nextToken: v.optional(v.pipe(v.string(), v.maxCodePoints(4096))),
        maxResults: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(250),
            ),
            v.description('The maximum number of results to return in this operation.'),
          ),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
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
      v.object({
        Name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description('The name of a FUOTA task.'),
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('The description of the new resource.'),
          ),
        ),
        ClientRequestToken: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9-_]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description(
              'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
            ),
          ),
        ),
        LoRaWAN: v.optional(
          v.pipe(
            v.partial(v.object({ RfRegion: SupportedRfRegionSchema })),
            v.description('The LoRaWAN information used with a FUOTA task.'),
          ),
        ),
        FirmwareUpdateImage: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096)),
          v.description(
            'The S3 URI points to a firmware update image that is to be used with a FUOTA task.',
          ),
        ),
        FirmwareUpdateRole: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description('The firmware update role that is to be used with a FUOTA task.'),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
            v.description(
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
            ),
          ),
        ),
        RedundancyPercent: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
            v.description(
              'The percentage of added redundant fragments. For example, if firmware file is 100 bytes and fragment size is 10 bytes, with <code>RedundancyPercent</code> set to 50(%), the final number of encoded fragments is (100 / 10) + (100 / 10 * 50%) = 15.',
            ),
          ),
        ),
        FragmentSizeBytes: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description(
              'The size of each fragment in bytes. Currently only supported in fuota tasks with multicast groups.',
            ),
          ),
        ),
        FragmentIntervalMS: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description(
              "The interval of sending fragments in milliseconds. Currently the interval will be rounded to the nearest second. Note that this interval only controls the timing when the cloud sends the fragments down. The actual delay of receiving fragments at device side depends on the device's class and the communication delay with the cloud.",
            ),
          ),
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
      v.object({
        nextToken: v.optional(v.pipe(v.string(), v.maxCodePoints(4096))),
        maxResults: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(250),
            ),
            v.description('The maximum number of results to return in this operation.'),
          ),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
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
      v.object({
        Name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description('The name of the multicast group.'),
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('The description of the new resource.'),
          ),
        ),
        ClientRequestToken: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9-_]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description(
              'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
            ),
          ),
        ),
        LoRaWAN: v.pipe(
          v.partial(v.object({ RfRegion: SupportedRfRegionSchema, DlClass: DlClassSchema })),
          v.description('The LoRaWAN information that is to be used with the multicast group.'),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
            v.description(
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
            ),
          ),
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
      v.object({
        maxResults: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(250),
            ),
            v.description('The maximum number of results to return in this operation.'),
          ),
        ),
        nextToken: v.optional(v.pipe(v.string(), v.maxCodePoints(4096))),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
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
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]+/), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description('Name of the network analyzer configuration.'),
        ),
        TraceContent: v.optional(
          v.pipe(
            v.partial(
              v.object({
                WirelessDeviceFrameInfo: WirelessDeviceFrameInfoSchema,
                LogLevel: LogLevelSchema,
              }),
            ),
            v.description('Trace content for your wireless gateway and wireless device resources.'),
          ),
        ),
        WirelessDevices: v.optional(
          v.pipe(
            v.pipe(v.array(WirelessDeviceIdSchema), v.minLength(0), v.maxLength(250)),
            v.description(
              'Wireless device resources to add to the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resource to add in the input array.',
            ),
          ),
        ),
        WirelessGateways: v.optional(
          v.pipe(
            v.array(WirelessGatewayIdSchema),
            v.description(
              'Wireless gateway resources to add to the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resource to add in the input array.',
            ),
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('The description of the new resource.'),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
            v.description(
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
            ),
          ),
        ),
        ClientRequestToken: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9-_]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description(
              'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
            ),
          ),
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
      v.object({
        nextToken: v.optional(v.pipe(v.string(), v.maxCodePoints(4096))),
        maxResults: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(250),
            ),
            v.description('The maximum number of results to return in this operation.'),
          ),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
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
      v.partial(
        v.object({
          Name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description('The name of the new resource.'),
          ),
          LoRaWAN: v.pipe(
            v.partial(
              v.object({
                AddGwMetadata: v.intersect([
                  AddGwMetadataSchema,
                  v.pipe(v.any(), v.description('The AddGWMetaData value.')),
                ]),
                DrMin: v.intersect([
                  DrMinBoxSchema,
                  v.pipe(v.any(), v.description('The DrMin value.')),
                ]),
                DrMax: v.intersect([
                  DrMaxBoxSchema,
                  v.pipe(v.any(), v.description('The DrMax value.')),
                ]),
                PrAllowed: v.intersect([
                  PrAllowedSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The PRAllowed value that describes whether passive roaming is allowed.',
                    ),
                  ),
                ]),
                RaAllowed: v.intersect([
                  RaAllowedSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The RAAllowed value that describes whether roaming activation is allowed.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('LoRaWANServiceProfile object.'),
          ),
          Tags: v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
            v.description(
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
            ),
          ),
          ClientRequestToken: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9-_]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description(
              'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
            ),
          ),
        }),
      ),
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
      v.object({
        maxResults: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(250),
            ),
            v.description('The maximum number of results to return in this operation.'),
          ),
        ),
        nextToken: v.optional(v.pipe(v.string(), v.maxCodePoints(4096))),
        destinationName: v.optional(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]+/), v.maxCodePoints(128)),
        ),
        deviceProfileId: v.optional(v.pipe(v.string(), v.maxCodePoints(256))),
        serviceProfileId: v.optional(v.pipe(v.string(), v.maxCodePoints(256))),
        wirelessDeviceType: v.optional(v.picklist(['Sidewalk', 'LoRaWAN'])),
        fuotaTaskId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description('The ID of a FUOTA task.'),
          ),
        ),
        multicastGroupId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description('The ID of the multicast group.'),
          ),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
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
      v.object({
        Type: v.pipe(
          v.picklist(['Sidewalk', 'LoRaWAN']),
          v.description('The wireless device type.'),
        ),
        Name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description('The name of the new resource.'),
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('The description of the new resource.'),
          ),
        ),
        DestinationName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]+/), v.maxCodePoints(128)),
          v.description('The name of the destination to assign to the new wireless device.'),
        ),
        ClientRequestToken: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9-_]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description(
              'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
            ),
          ),
        ),
        LoRaWAN: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DevEui: v.intersect([
                  DevEuiSchema,
                  v.pipe(v.any(), v.description('The DevEUI value.')),
                ]),
                DeviceProfileId: v.intersect([
                  DeviceProfileIdSchema,
                  v.pipe(
                    v.any(),
                    v.description('The ID of the device profile for the new wireless device.'),
                  ),
                ]),
                ServiceProfileId: v.intersect([
                  ServiceProfileIdSchema,
                  v.pipe(v.any(), v.description('The ID of the service profile.')),
                ]),
                OtaaV1_1: v.intersect([
                  OtaaV11Schema,
                  v.pipe(v.any(), v.description('OTAA device object for v1.1 for create APIs')),
                ]),
                OtaaV1_0_x: v.intersect([
                  OtaaV10XSchema,
                  v.pipe(v.any(), v.description('OTAA device object for create APIs for v1.0.x')),
                ]),
                AbpV1_1: v.intersect([
                  AbpV11Schema,
                  v.pipe(v.any(), v.description('ABP device object for create APIs for v1.1')),
                ]),
                AbpV1_0_x: v.intersect([
                  AbpV10XSchema,
                  v.pipe(v.any(), v.description('LoRaWAN object for create APIs')),
                ]),
                FPorts: FPortsSchema,
              }),
            ),
            v.description('LoRaWAN object for create functions.'),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
            v.description(
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
            ),
          ),
        ),
        Positioning: v.optional(
          v.pipe(
            v.picklist(['Enabled', 'Disabled']),
            v.description(
              'FPort values for the GNSS, stream, and ClockSync functions of the positioning information.',
            ),
          ),
        ),
        Sidewalk: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DeviceProfileId: v.intersect([
                  DeviceProfileIdSchema,
                  v.pipe(v.any(), v.description('The ID of the Sidewalk device profile.')),
                ]),
              }),
            ),
            v.description('Sidewalk object for creating a wireless device.'),
          ),
        ),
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
      v.object({
        nextToken: v.optional(v.pipe(v.string(), v.maxCodePoints(4096))),
        maxResults: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(250),
            ),
            v.description('The maximum number of results to return in this operation.'),
          ),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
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
      v.object({
        Name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description('The name of the new resource.'),
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('The description of the new resource.'),
          ),
        ),
        LoRaWAN: v.pipe(
          v.partial(
            v.object({
              GatewayEui: v.intersect([
                GatewayEuiSchema,
                v.pipe(v.any(), v.description("The gateway's EUI value.")),
              ]),
              RfRegion: v.intersect([
                RfRegionSchema,
                v.pipe(v.any(), v.description('The frequency band (RFRegion) value.')),
              ]),
              JoinEuiFilters: JoinEuiFiltersSchema,
              NetIdFilters: NetIdFiltersSchema,
              SubBands: SubBandsSchema,
              Beaconing: v.intersect([
                BeaconingSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Beaconing object information, which consists of the data rate and frequency parameters.',
                  ),
                ),
              ]),
              MaxEirp: v.intersect([
                GatewayMaxEirpSchema,
                v.pipe(v.any(), v.description('The MaxEIRP value.')),
              ]),
            }),
          ),
          v.description('LoRaWANGateway object.'),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
            v.description(
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
            ),
          ),
        ),
        ClientRequestToken: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9-_]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description(
              'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
            ),
          ),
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
    .input(v.object({ Id: v.pipe(v.string(), v.maxCodePoints(256)) }))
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
      v.object({
        Id: v.pipe(v.string(), v.maxCodePoints(256)),
        WirelessGatewayTaskDefinitionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
            v.maxCodePoints(36),
          ),
          v.description('The ID of the WirelessGatewayTaskDefinition.'),
        ),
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
    .input(v.object({ Id: v.pipe(v.string(), v.maxCodePoints(256)) }))
    .output(DeleteWirelessGatewayTaskResponseSchema),
  getWirelessGatewayTaskDefinitions: oc
    .route({
      method: 'GET',
      path: '/wireless-gateway-task-definitions',
      description: 'List the wireless gateway tasks definitions registered to your AWS account.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(250),
            ),
            v.description('The maximum number of results to return in this operation.'),
          ),
        ),
        nextToken: v.optional(v.pipe(v.string(), v.maxCodePoints(4096))),
        taskDefinitionType: v.optional(v.literal('UPDATE')),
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
      v.object({
        AutoCreateTasks: v.pipe(
          v.boolean(),
          v.description(
            'Whether to automatically create tasks using this task definition for all gateways with the specified current version. If <code>false</code>, the task must me created by calling <code>CreateWirelessGatewayTask</code>.',
          ),
        ),
        Name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
            v.description('The name of the new resource.'),
          ),
        ),
        Update: v.optional(
          v.pipe(
            v.partial(
              v.object({
                UpdateDataSource: v.intersect([
                  UpdateDataSourceSchema,
                  v.pipe(v.any(), v.description('The link to the S3 bucket.')),
                ]),
                UpdateDataRole: v.intersect([
                  UpdateDataSourceSchema,
                  v.pipe(
                    v.any(),
                    v.description('The IAM role used to read data from the S3 bucket.'),
                  ),
                ]),
                LoRaWAN: v.intersect([
                  LoRaWANUpdateGatewayTaskCreateSchema,
                  v.pipe(
                    v.any(),
                    v.description('The properties that relate to the LoRaWAN wireless gateway.'),
                  ),
                ]),
              }),
            ),
            v.description('UpdateWirelessGatewayTaskCreate object.'),
          ),
        ),
        ClientRequestToken: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9-_]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description(
              'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
            v.description(
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
            ),
          ),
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
    .input(v.object({ Name: v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]+/), v.maxCodePoints(128)) }))
    .output(GetDestinationResponseSchema),
  deleteDestinationsName: oc
    .route({
      method: 'DELETE',
      path: '/destinations/{Name}',
      description: 'Deletes a destination.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ Name: v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]+/), v.maxCodePoints(128)) }))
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
      v.object({
        Name: v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]+/), v.maxCodePoints(128)),
        ExpressionType: v.optional(
          v.pipe(
            v.picklist(['RuleName', 'MqttTopic']),
            v.description('The type of value in <code>Expression</code>.'),
          ),
        ),
        Expression: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('The new rule name or topic rule to send messages to.'),
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('The description of the new resource.'),
          ),
        ),
        RoleArn: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
            v.description('The ARN of the IAM Role that authorizes the destination.'),
          ),
        ),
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
    .input(v.object({ Id: v.pipe(v.string(), v.maxCodePoints(256)) }))
    .output(GetDeviceProfileResponseSchema),
  deleteDeviceProfilesId: oc
    .route({
      method: 'DELETE',
      path: '/device-profiles/{Id}',
      description: 'Deletes a device profile.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ Id: v.pipe(v.string(), v.maxCodePoints(256)) }))
    .output(DeleteDeviceProfileResponseSchema),
  getFuotaTasksId: oc
    .route({
      method: 'GET',
      path: '/fuota-tasks/{Id}',
      description: 'Gets information about a FUOTA task.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of a FUOTA task.'),
        ),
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
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of a FUOTA task.'),
        ),
        LoRaWAN: v.optional(
          v.pipe(
            v.partial(v.object({ StartTime: StartTimeSchema })),
            v.description('The LoRaWAN information used to start a FUOTA task.'),
          ),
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
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of a FUOTA task.'),
        ),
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
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of a FUOTA task.'),
        ),
        Name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description('The name of a FUOTA task.'),
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('The description of the new resource.'),
          ),
        ),
        LoRaWAN: v.optional(
          v.pipe(
            v.partial(v.object({ RfRegion: SupportedRfRegionSchema })),
            v.description('The LoRaWAN information used with a FUOTA task.'),
          ),
        ),
        FirmwareUpdateImage: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096)),
            v.description(
              'The S3 URI points to a firmware update image that is to be used with a FUOTA task.',
            ),
          ),
        ),
        FirmwareUpdateRole: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
            v.description('The firmware update role that is to be used with a FUOTA task.'),
          ),
        ),
        RedundancyPercent: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
            v.description(
              'The percentage of added redundant fragments. For example, if firmware file is 100 bytes and fragment size is 10 bytes, with <code>RedundancyPercent</code> set to 50(%), the final number of encoded fragments is (100 / 10) + (100 / 10 * 50%) = 15.',
            ),
          ),
        ),
        FragmentSizeBytes: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description(
              'The size of each fragment in bytes. Currently only supported in fuota tasks with multicast groups.',
            ),
          ),
        ),
        FragmentIntervalMS: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description(
              "The interval of sending fragments in milliseconds. Currently the interval will be rounded to the nearest second. Note that this interval only controls the timing when the cloud sends the fragments down. The actual delay of receiving fragments at device side depends on the device's class and the communication delay with the cloud.",
            ),
          ),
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
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the multicast group.'),
        ),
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
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the multicast group.'),
        ),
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
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the multicast group.'),
        ),
        Name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description('The name of the multicast group.'),
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('The description of the new resource.'),
          ),
        ),
        LoRaWAN: v.optional(
          v.pipe(
            v.partial(v.object({ RfRegion: SupportedRfRegionSchema, DlClass: DlClassSchema })),
            v.description('The LoRaWAN information that is to be used with the multicast group.'),
          ),
        ),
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
      v.object({
        ConfigurationName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]+/), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description('Name of the network analyzer configuration.'),
        ),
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
      v.object({
        ConfigurationName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]+/), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description('Name of the network analyzer configuration.'),
        ),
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
      v.object({
        ConfigurationName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]+/), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description('Name of the network analyzer configuration.'),
        ),
        TraceContent: v.optional(
          v.pipe(
            v.partial(
              v.object({
                WirelessDeviceFrameInfo: WirelessDeviceFrameInfoSchema,
                LogLevel: LogLevelSchema,
              }),
            ),
            v.description('Trace content for your wireless gateway and wireless device resources.'),
          ),
        ),
        WirelessDevicesToAdd: v.optional(
          v.pipe(
            v.pipe(v.array(WirelessDeviceIdSchema), v.minLength(0), v.maxLength(250)),
            v.description(
              'Wireless device resources to add to the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resource to add in the input array.',
            ),
          ),
        ),
        WirelessDevicesToRemove: v.optional(
          v.pipe(
            v.pipe(v.array(WirelessDeviceIdSchema), v.minLength(0), v.maxLength(250)),
            v.description(
              'Wireless device resources to remove from the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resources to remove in the input array.',
            ),
          ),
        ),
        WirelessGatewaysToAdd: v.optional(
          v.pipe(
            v.array(WirelessGatewayIdSchema),
            v.description(
              'Wireless gateway resources to add to the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resource to add in the input array.',
            ),
          ),
        ),
        WirelessGatewaysToRemove: v.optional(
          v.pipe(
            v.array(WirelessGatewayIdSchema),
            v.description(
              'Wireless gateway resources to remove from the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resources to remove in the input array.',
            ),
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('The description of the new resource.'),
          ),
        ),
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
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the wireless device.'),
        ),
        messageId: v.string(),
        WirelessDeviceType: v.optional(v.picklist(['Sidewalk', 'LoRaWAN'])),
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
    .input(v.object({ Id: v.pipe(v.string(), v.maxCodePoints(256)) }))
    .output(GetServiceProfileResponseSchema),
  deleteServiceProfilesId: oc
    .route({
      method: 'DELETE',
      path: '/service-profiles/{Id}',
      description: 'Deletes a service profile.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ Id: v.pipe(v.string(), v.maxCodePoints(256)) }))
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
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the wireless device.'),
        ),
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
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the wireless device.'),
        ),
        DestinationName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]+/), v.maxCodePoints(128)),
            v.description('The name of the new destination for the device.'),
          ),
        ),
        Name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description('The new name of the resource.'),
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('The description of the new resource.'),
          ),
        ),
        LoRaWAN: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DeviceProfileId: v.intersect([
                  DeviceProfileIdSchema,
                  v.pipe(
                    v.any(),
                    v.description('The ID of the device profile for the wireless device.'),
                  ),
                ]),
                ServiceProfileId: v.intersect([
                  ServiceProfileIdSchema,
                  v.pipe(v.any(), v.description('The ID of the service profile.')),
                ]),
                AbpV1_1: v.intersect([
                  UpdateAbpV11Schema,
                  v.pipe(v.any(), v.description('ABP device object for update APIs for v1.1')),
                ]),
                AbpV1_0_x: v.intersect([
                  UpdateAbpV10XSchema,
                  v.pipe(v.any(), v.description('ABP device object for update APIs for v1.0.x')),
                ]),
                FPorts: v.intersect([
                  UpdateFPortsSchema,
                  v.pipe(
                    v.any(),
                    v.description('FPorts object for the positioning information of the device.'),
                  ),
                ]),
              }),
            ),
            v.description('LoRaWAN object for update functions.'),
          ),
        ),
        Positioning: v.optional(
          v.pipe(
            v.picklist(['Enabled', 'Disabled']),
            v.description(
              'FPort values for the GNSS, stream, and ClockSync functions of the positioning information.',
            ),
          ),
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
    .input(v.object({ Id: v.pipe(v.string(), v.maxCodePoints(256)) }))
    .output(GetWirelessDeviceImportTaskResponseSchema),
  deleteWirelessDeviceImportTaskId: oc
    .route({
      method: 'DELETE',
      path: '/wireless_device_import_task/{Id}',
      description: 'Delete an import task.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ Id: v.pipe(v.string(), v.maxCodePoints(256)) }))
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
      v.object({
        Id: v.pipe(v.string(), v.maxCodePoints(256)),
        Sidewalk: v.pipe(
          v.partial(
            v.object({
              DeviceCreationFile: v.intersect([
                DeviceCreationFileSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "The CSV file contained in an S3 bucket that's used for appending devices to an existing import task.",
                  ),
                ),
              ]),
            }),
          ),
          v.description('Sidewalk object information for updating an import task.'),
        ),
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
    .input(v.object({ Id: v.pipe(v.string(), v.maxCodePoints(256)) }))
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
      v.object({
        Id: v.pipe(v.string(), v.maxCodePoints(256)),
        Name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description('The new name of the resource.'),
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('The description of the new resource.'),
          ),
        ),
        JoinEuiFilters: v.optional(
          v.pipe(
            v.pipe(v.array(JoinEuiRangeSchema), v.minLength(0), v.maxLength(3)),
            v.description('A list of JoinEuiRange used by LoRa gateways to filter LoRa frames.'),
          ),
        ),
        NetIdFilters: v.optional(
          v.pipe(
            v.pipe(v.array(NetIdSchema), v.minLength(0), v.maxLength(10)),
            v.description(
              'A list of NetId values that are used by LoRa gateways to filter the uplink frames.',
            ),
          ),
        ),
        MaxEirp: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
              v.minValue(0),
              v.maxValue(30),
            ),
            v.description('The MaxEIRP value.'),
          ),
        ),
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
      v.object({
        Id: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
          v.maxCodePoints(36),
        ),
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
      v.object({
        Id: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
          v.maxCodePoints(36),
        ),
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
      v.object({
        Identifier: v.pipe(v.string(), v.maxCodePoints(256)),
        WirelessDeviceType: v.optional(v.picklist(['Sidewalk', 'LoRaWAN'])),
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
      v.object({
        PartnerAccountId: v.pipe(v.string(), v.maxCodePoints(256)),
        partnerType: v.literal('Sidewalk'),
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
      v.object({
        PartnerAccountId: v.pipe(v.string(), v.maxCodePoints(256)),
        partnerType: v.literal('Sidewalk'),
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
      v.object({
        PartnerAccountId: v.pipe(v.string(), v.maxCodePoints(256)),
        partnerType: v.literal('Sidewalk'),
        Sidewalk: v.pipe(
          v.partial(
            v.object({
              AppServerPrivateKey: v.intersect([
                AppServerPrivateKeySchema,
                v.pipe(v.any(), v.description('The new Sidewalk application server private key.')),
              ]),
            }),
          ),
          v.description('Sidewalk update.'),
        ),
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
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of a FUOTA task.'),
        ),
        MulticastGroupId: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the multicast group.'),
        ),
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
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of a FUOTA task.'),
        ),
        WirelessDeviceId: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the wireless device.'),
        ),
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
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the multicast group.'),
        ),
        WirelessDeviceId: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the wireless device.'),
        ),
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
      v.partial(
        v.object({
          DeviceRegistrationState: v.pipe(
            v.partial(
              v.object({
                Sidewalk: v.intersect([
                  SidewalkResourceTypeEventConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Device registration resource type state event configuration object for enabling or disabling Sidewalk related event topics.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Device registration state resource type event configuration object for enabling or disabling topic.',
            ),
          ),
          Proximity: v.pipe(
            v.partial(
              v.object({
                Sidewalk: v.intersect([
                  SidewalkResourceTypeEventConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Proximity resource type event configuration object for enabling and disabling wireless device topic.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Proximity resource type event configuration object for enabling or disabling topic.',
            ),
          ),
          Join: v.pipe(
            v.partial(
              v.object({
                LoRaWAN: v.intersect([
                  LoRaWANJoinResourceTypeEventConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Join resource type event configuration object for enabling or disabling LoRaWAN related event topics.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Join resource type event configuration object for enabling or disabling topic.',
            ),
          ),
          ConnectionStatus: v.pipe(
            v.partial(
              v.object({
                LoRaWAN: v.intersect([
                  LoRaWANConnectionStatusResourceTypeEventConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Connection status resource type event configuration object for enabling or disabling LoRaWAN related event topics.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Connection status resource type event configuration object for enabling or disabling topic.',
            ),
          ),
          MessageDeliveryStatus: v.pipe(
            v.partial(v.object({ Sidewalk: SidewalkResourceTypeEventConfigurationSchema })),
            v.description(
              'Message delivery status resource type event configuration object for enabling or disabling relevant topic.',
            ),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          DefaultLogLevel: v.pipe(
            v.picklist(['INFO', 'ERROR', 'DISABLED']),
            v.description(
              'The log level for a log message. The log levels can be disabled, or set to <code>ERROR</code> to display less verbose logs containing only error information, or to <code>INFO</code> for more detailed logs.',
            ),
          ),
          WirelessDeviceLogOptions: v.pipe(
            v.array(WirelessDeviceLogOptionSchema),
            v.description('The list of wireless device log options.'),
          ),
          WirelessGatewayLogOptions: v.pipe(
            v.array(WirelessGatewayLogOptionSchema),
            v.description('The list of wireless gateway log options.'),
          ),
        }),
      ),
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
      v.object({
        ResourceIdentifier: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
        ),
        resourceType: v.picklist(['WirelessDevice', 'WirelessGateway']),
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
      v.object({
        ResourceIdentifier: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
        ),
        resourceType: v.picklist(['WirelessDevice', 'WirelessGateway']),
        Position: v.pipe(
          v.array(PositionCoordinateValueSchema),
          v.description('The position information of the resource.'),
        ),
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
      v.object({
        ResourceIdentifier: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
        ),
        resourceType: v.picklist(['WirelessDevice', 'WirelessGateway']),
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
      v.object({
        ResourceIdentifier: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
        ),
        resourceType: v.picklist(['WirelessDevice', 'WirelessGateway']),
        Solvers: v.optional(
          v.pipe(
            v.partial(
              v.object({
                SemtechGnss: v.intersect([
                  SemtechGnssConfigurationSchema,
                  v.pipe(v.any(), v.description('The Semtech GNSS solver configuration object.')),
                ]),
              }),
            ),
            v.description('The wrapper for position solver configurations.'),
          ),
        ),
        Destination: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]+/), v.maxCodePoints(128)),
            v.description(
              "The position data destination that describes the AWS IoT rule that processes the device's position data for use by AWS IoT Core for LoRaWAN.",
            ),
          ),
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
      v.partial(
        v.object({
          WiFiAccessPoints: v.pipe(
            v.array(WiFiAccessPointSchema),
            v.description(
              "Retrieves an estimated device position by resolving WLAN measurement data. The position is resolved using HERE's Wi-Fi based solver.",
            ),
          ),
          CellTowers: v.pipe(
            v.partial(
              v.object({
                Gsm: v.intersect([
                  GsmListSchema,
                  v.pipe(v.any(), v.description('GSM object information.')),
                ]),
                Wcdma: v.intersect([
                  WcdmaListSchema,
                  v.pipe(v.any(), v.description('WCDMA object information.')),
                ]),
                Tdscdma: v.intersect([
                  TdscdmaListSchema,
                  v.pipe(v.any(), v.description('TD-SCDMA object information.')),
                ]),
                Lte: v.intersect([
                  LteListSchema,
                  v.pipe(v.any(), v.description('LTE object information.')),
                ]),
                Cdma: v.intersect([
                  CdmaListSchema,
                  v.pipe(v.any(), v.description('CDMA object information.')),
                ]),
              }),
            ),
            v.description('The cell towers that were used to perform the measurements.'),
          ),
          Ip: v.pipe(
            v.partial(
              v.object({
                IpAddress: v.intersect([
                  IPAddressSchema,
                  v.pipe(v.any(), v.description('IP address information.')),
                ]),
              }),
            ),
            v.description('IP address used for resolving device location.'),
          ),
          Gnss: v.pipe(
            v.partial(
              v.object({
                Payload: v.intersect([
                  GnssNavSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Payload that contains the GNSS scan result, or NAV message, in hexadecimal notation.',
                    ),
                  ),
                ]),
                CaptureTime: v.intersect([
                  GPSTSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Optional parameter that gives an estimate of the time when the GNSS scan information is taken, in seconds GPS time (GPST). If capture time is not specified, the local server time is used.',
                    ),
                  ),
                ]),
                CaptureTimeAccuracy: v.intersect([
                  CaptureTimeAccuracySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Optional value that gives the capture time estimate accuracy, in seconds. If capture time accuracy is not specified, default value of 300 is used.',
                    ),
                  ),
                ]),
                AssistPosition: v.intersect([
                  AssistPositionSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Optional assistance position information, specified using latitude and longitude values in degrees. The coordinates are inside the WGS84 reference frame.',
                    ),
                  ),
                ]),
                AssistAltitude: v.intersect([
                  CoordinateSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Optional assistance altitude, which is the altitude of the device at capture time, specified in meters above the WGS84 reference ellipsoid.',
                    ),
                  ),
                ]),
                Use2DSolver: v.intersect([
                  Use2DSolverSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Optional parameter that forces 2D solve, which modifies the positioning algorithm to a 2D solution problem. When this parameter is specified, the assistance altitude should have an accuracy of at least 10 meters.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Global navigation satellite system (GNSS) object used for positioning.'),
          ),
          Timestamp: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Optional information that specifies the time when the position information will be resolved. It uses the Unix timestamp format. If not specified, the time at which the request was received will be used.',
            ),
          ),
        }),
      ),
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
      v.object({
        Identifier: v.pipe(v.string(), v.maxCodePoints(256)),
        identifierType: v.picklist([
          'PartnerAccountId',
          'DevEui',
          'GatewayEui',
          'WirelessDeviceId',
          'WirelessGatewayId',
        ]),
        partnerType: v.optional(v.literal('Sidewalk')),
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
      v.object({
        Identifier: v.pipe(v.string(), v.maxCodePoints(256)),
        identifierType: v.picklist([
          'PartnerAccountId',
          'DevEui',
          'GatewayEui',
          'WirelessDeviceId',
          'WirelessGatewayId',
        ]),
        partnerType: v.optional(v.literal('Sidewalk')),
        DeviceRegistrationState: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Sidewalk: v.intersect([
                  SidewalkEventNotificationConfigurationsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Device registration state event configuration object for enabling or disabling Sidewalk related event topics.',
                    ),
                  ),
                ]),
                WirelessDeviceIdEventTopic: v.intersect([
                  EventNotificationTopicStatusSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Denotes whether the wireless device ID device registration state event topic is enabled or disabled.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Device registration state event configuration object for enabling and disabling relevant topics.',
            ),
          ),
        ),
        Proximity: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Sidewalk: v.intersect([
                  SidewalkEventNotificationConfigurationsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Proximity event configuration object for enabling or disabling Sidewalk related event topics.',
                    ),
                  ),
                ]),
                WirelessDeviceIdEventTopic: v.intersect([
                  EventNotificationTopicStatusSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Denotes whether the wireless device ID proximity event topic is enabled or disabled.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Proximity event configuration object for enabling and disabling relevant topics.',
            ),
          ),
        ),
        Join: v.optional(
          v.pipe(
            v.partial(
              v.object({
                LoRaWAN: v.intersect([
                  LoRaWANJoinEventNotificationConfigurationsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Join event configuration object for enabling or disabling LoRaWAN related event topics.',
                    ),
                  ),
                ]),
                WirelessDeviceIdEventTopic: v.intersect([
                  EventNotificationTopicStatusSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Denotes whether the wireless device ID join event topic is enabled or disabled.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Join event configuration object for enabling or disabling topic.'),
          ),
        ),
        ConnectionStatus: v.optional(
          v.pipe(
            v.partial(
              v.object({
                LoRaWAN: v.intersect([
                  LoRaWANConnectionStatusEventNotificationConfigurationsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Connection status event configuration object for enabling or disabling LoRaWAN related event topics.',
                    ),
                  ),
                ]),
                WirelessGatewayIdEventTopic: v.intersect([
                  EventNotificationTopicStatusSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Denotes whether the wireless gateway ID connection status event topic is enabled or disabled.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Connection status event configuration object for enabling or disabling topic.',
            ),
          ),
        ),
        MessageDeliveryStatus: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Sidewalk: SidewalkEventNotificationConfigurationsSchema,
                WirelessDeviceIdEventTopic: v.intersect([
                  EventNotificationTopicStatusSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Denotes whether the wireless device ID message delivery status event topic is enabled or disabled.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Message delivery status event configuration object for enabling and disabling relevant topics.',
            ),
          ),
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
      v.object({
        ResourceIdentifier: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description(
            'The identifier of the resource. For a Wireless Device, it is the wireless device ID. For a wireless gateway, it is the wireless gateway ID.',
          ),
        ),
        resourceType: v.string(),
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
      v.object({
        ResourceIdentifier: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description(
            'The identifier of the resource. For a Wireless Device, it is the wireless device ID. For a wireless gateway, it is the wireless gateway ID.',
          ),
        ),
        resourceType: v.string(),
        LogLevel: v.pipe(
          v.picklist(['INFO', 'ERROR', 'DISABLED']),
          v.description(
            'The log level for a log message. The log levels can be disabled, or set to <code>ERROR</code> to display less verbose logs containing only error information, or to <code>INFO</code> for more detailed logs.',
          ),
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
      v.object({
        ResourceIdentifier: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description(
            'The identifier of the resource. For a Wireless Device, it is the wireless device ID. For a wireless gateway, it is the wireless gateway ID.',
          ),
        ),
        resourceType: v.string(),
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
      v.object({
        ResourceIdentifier: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
        ),
        resourceType: v.picklist(['WirelessDevice', 'WirelessGateway']),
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
      v.object({
        ResourceIdentifier: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
        ),
        resourceType: v.picklist(['WirelessDevice', 'WirelessGateway']),
        GeoJsonPayload: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The position information of the resource, displayed as a JSON payload. The payload uses the GeoJSON format, which a format that\'s used to encode geographic data structures. For more information, see <a href="https://geojson.org/">GeoJSON</a>.',
            ),
          ),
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
    .input(v.object({ serviceType: v.optional(v.picklist(['CUPS', 'LNS'])) }))
    .output(GetServiceEndpointResponseSchema),
  getWirelessDevicesIdentifierIdentifierType: oc
    .route({
      method: 'GET',
      path: '/wireless-devices/{Identifier}#identifierType',
      description: 'Gets information about a wireless device.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Identifier: v.pipe(v.string(), v.maxCodePoints(256)),
        identifierType: v.picklist([
          'WirelessDeviceId',
          'DevEui',
          'ThingName',
          'SidewalkManufacturingSn',
        ]),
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
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the wireless device.'),
        ),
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
      v.object({
        Identifier: v.pipe(v.string(), v.maxCodePoints(256)),
        identifierType: v.picklist(['GatewayEui', 'WirelessGatewayId', 'ThingName']),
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
    .input(v.object({ Id: v.pipe(v.string(), v.maxCodePoints(256)) }))
    .output(GetWirelessGatewayFirmwareInformationResponseSchema),
  getWirelessGatewaysIdStatistics: oc
    .route({
      method: 'GET',
      path: '/wireless-gateways/{Id}/statistics',
      description: 'Gets operating information about a wireless gateway.',
      successDescription: 'Success',
    })
    .input(v.object({ Id: v.pipe(v.string(), v.maxCodePoints(256)) }))
    .output(GetWirelessGatewayStatisticsResponseSchema),
  getWirelessDeviceImportTaskId: oc
    .route({
      method: 'GET',
      path: '/wireless_device_import_task#id',
      description: 'List the Sidewalk devices in an import task and their onboarding status.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.maxCodePoints(256)),
        maxResults: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(250),
            ),
            v.description('The maximum number of results to return in this operation.'),
          ),
        ),
        nextToken: v.optional(v.pipe(v.string(), v.maxCodePoints(4096))),
        status: v.optional(v.picklist(['INITIALIZED', 'PENDING', 'ONBOARDED', 'FAILED'])),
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
      v.object({
        resourceType: v.picklist(['SidewalkAccount', 'WirelessDevice', 'WirelessGateway']),
        maxResults: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(250),
            ),
            v.description('The maximum number of results to return in this operation.'),
          ),
        ),
        nextToken: v.optional(v.pipe(v.string(), v.maxCodePoints(4096))),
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
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of a FUOTA task.'),
        ),
        nextToken: v.optional(v.pipe(v.string(), v.maxCodePoints(4096))),
        maxResults: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(250),
            ),
            v.description('The maximum number of results to return in this operation.'),
          ),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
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
      v.object({
        resourceType: v.optional(v.picklist(['WirelessDevice', 'WirelessGateway'])),
        maxResults: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(250),
            ),
            v.description('The maximum number of results to return in this operation.'),
          ),
        ),
        nextToken: v.optional(v.pipe(v.string(), v.maxCodePoints(4096))),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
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
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the wireless device.'),
        ),
        nextToken: v.optional(v.pipe(v.string(), v.maxCodePoints(4096))),
        maxResults: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(250),
            ),
            v.description('The maximum number of results to return in this operation.'),
          ),
        ),
        WirelessDeviceType: v.optional(v.picklist(['Sidewalk', 'LoRaWAN'])),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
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
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the wireless device.'),
        ),
        TransmitMode: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1)),
          v.description(
            'The transmit mode to use to send data to the wireless device. Can be: <code>0</code> for UM (unacknowledge mode) or <code>1</code> for AM (acknowledge mode).',
          ),
        ),
        PayloadData: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/),
            v.maxCodePoints(2048),
          ),
          v.description('The binary to be sent to the end device, encoded in base64.'),
        ),
        WirelessMetadata: v.optional(
          v.pipe(
            v.partial(
              v.object({
                LoRaWAN: v.intersect([
                  LoRaWANSendDataToDeviceSchema,
                  v.pipe(v.any(), v.description('LoRaWAN device info.')),
                ]),
                Sidewalk: v.intersect([
                  SidewalkSendDataToDeviceSchema,
                  v.pipe(v.any(), v.description('The Sidewalk account credentials.')),
                ]),
              }),
            ),
            v.description('WirelessMetadata object.'),
          ),
        ),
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
    .input(v.object({ resourceArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)) }))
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
      v.object({
        resourceArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)),
        Tags: v.pipe(
          v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
          v.description(
            'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          ),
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
      v.object({
        maxResults: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(250),
            ),
            v.description('The maximum number of results to return in this operation.'),
          ),
        ),
        nextToken: v.optional(v.pipe(v.string(), v.maxCodePoints(4096))),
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
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the multicast group.'),
        ),
        PayloadData: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/),
            v.maxCodePoints(2048),
          ),
          v.description('The binary to be sent to the end device, encoded in base64.'),
        ),
        WirelessMetadata: v.pipe(
          v.partial(v.object({ LoRaWAN: LoRaWANMulticastMetadataSchema })),
          v.description('Wireless metadata that is to be sent to multicast group.'),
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
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the multicast group.'),
        ),
        QueryString: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(4096)),
            v.description(
              'Query string used to search for wireless devices as part of the bulk associate and disassociate process.',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
            v.description(
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
            ),
          ),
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
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the multicast group.'),
        ),
        QueryString: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(4096)),
            v.description(
              'Query string used to search for wireless devices as part of the bulk associate and disassociate process.',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
            v.description(
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
            ),
          ),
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
      v.object({
        DestinationName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]+/), v.maxCodePoints(128)),
          v.description(
            'The name of the Sidewalk destination that describes the IoT rule to route messages from the device in the import task that will be onboarded to AWS IoT Wireless.',
          ),
        ),
        ClientRequestToken: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9-_]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description(
              'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
            ),
          ),
        ),
        DeviceName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the wireless device for which an import task is being started.',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
            v.description(
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
            ),
          ),
        ),
        Sidewalk: v.pipe(
          v.partial(
            v.object({
              SidewalkManufacturingSn: v.intersect([
                SidewalkManufacturingSnSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The Sidewalk manufacturing serial number (SMSN) of the device added to the import task.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Information about an import task created for an individual Sidewalk device.',
          ),
        ),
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
      v.object({
        DestinationName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]+/), v.maxCodePoints(128)),
          v.description(
            'The name of the Sidewalk destination that describes the IoT rule to route messages from the devices in the import task that are onboarded to AWS IoT Wireless.',
          ),
        ),
        ClientRequestToken: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9-_]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description(
              'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
            v.description(
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
            ),
          ),
        ),
        Sidewalk: v.pipe(
          v.partial(
            v.object({
              DeviceCreationFile: v.intersect([
                DeviceCreationFileSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "The CSV file contained in an S3 bucket that's used for adding devices to an import task.",
                  ),
                ),
              ]),
              Role: v.intersect([
                RoleSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The IAM role that allows AWS IoT Wireless to access the CSV file in the S3 bucket.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Information about an import task created for bulk provisioning.'),
        ),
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
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the wireless device.'),
        ),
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
      v.object({
        resourceArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)),
        tagKeys: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TagKeySchema),
          v.minLength(0),
          v.maxLength(200),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
}
