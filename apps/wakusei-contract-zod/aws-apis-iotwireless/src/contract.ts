import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        nextToken: z.string().max(4096).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(250),
          )
          .meta({ description: 'The maximum number of results to return in this operation.' })
          .exactOptional(),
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
      z.object({
        Sidewalk: z
          .object({
            AmazonId: z
              .intersection(
                AmazonIdSchema,
                z.any().meta({ description: 'The Sidewalk Amazon ID.' }),
              )
              .exactOptional(),
            AppServerPrivateKey: z
              .intersection(
                AppServerPrivateKeySchema,
                z.any().meta({ description: 'The Sidewalk application server private key.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information about a Sidewalk account.' }),
        ClientRequestToken: z
          .string()
          .regex(/^[a-zA-Z0-9-_]+$/)
          .min(1)
          .max(64)
          .meta({
            description:
              'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          })
          .exactOptional(),
        Tags: z
          .array(TagSchema)
          .min(0)
          .max(200)
          .meta({
            description:
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          })
          .exactOptional(),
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
      z.object({
        Id: z.string().max(256).meta({ description: 'The ID of a FUOTA task.' }),
        MulticastGroupId: z
          .string()
          .max(256)
          .meta({ description: 'The ID of the multicast group.' }),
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
      z.object({
        Id: z.string().max(256).meta({ description: 'The ID of a FUOTA task.' }),
        WirelessDeviceId: z
          .string()
          .max(256)
          .meta({ description: 'The ID of the wireless device.' }),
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
      z.object({
        Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }),
        WirelessDeviceId: z
          .string()
          .max(256)
          .meta({ description: 'The ID of the wireless device.' }),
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
      z.object({
        Id: z.string().max(256).meta({ description: 'The ID of the wireless device.' }),
        ThingArn: z
          .string()
          .meta({ description: 'The ARN of the thing to associate with the wireless device.' }),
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
      z.object({ Id: z.string().max(256).meta({ description: 'The ID of the wireless device.' }) }),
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
    .input(z.object({ Id: z.string().max(256) }))
    .output(GetWirelessGatewayCertificateResponseSchema),
  putWirelessGatewaysIdCertificate: oc
    .route({
      method: 'PUT',
      path: '/wireless-gateways/{Id}/certificate',
      description: 'Associates a wireless gateway with a certificate.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Id: z.string().max(256),
        IotCertificateId: z
          .string()
          .min(1)
          .max(4096)
          .meta({
            description: 'The ID of the certificate to associate with the wireless gateway.',
          }),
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
    .input(z.object({ Id: z.string().max(256) }))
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
      z.object({
        Id: z.string().max(256),
        ThingArn: z
          .string()
          .meta({ description: 'The ARN of the thing to associate with the wireless gateway.' }),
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
    .input(z.object({ Id: z.string().max(256) }))
    .output(DisassociateWirelessGatewayFromThingResponseSchema),
  getMulticastGroupsIdSession: oc
    .route({
      method: 'GET',
      path: '/multicast-groups/{Id}/session',
      description: 'Gets information about a multicast group session.',
      successDescription: 'Success',
    })
    .input(
      z.object({ Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }) }),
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
      z.object({
        Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }),
        LoRaWAN: z
          .object({
            DlDr: DlDrSchema.exactOptional(),
            DlFreq: DlFreqSchema.exactOptional(),
            SessionStartTime: SessionStartTimeTimestampSchema.exactOptional(),
            SessionTimeout: SessionTimeoutSchema.exactOptional(),
            PingSlotPeriod: z
              .intersection(
                PingSlotPeriodSchema,
                z.any().meta({ description: 'The PingSlotPeriod value.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The LoRaWAN information used with the multicast session.' }),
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
      z.object({ Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }) }),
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
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(250),
          )
          .meta({ description: 'The maximum number of results to return in this operation.' })
          .exactOptional(),
        nextToken: z.string().max(4096).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
      z.object({
        Name: z
          .string()
          .regex(/[a-zA-Z0-9-_]+/)
          .max(128)
          .meta({ description: 'The name of the new resource.' }),
        ExpressionType: z
          .enum(['RuleName', 'MqttTopic'])
          .meta({ description: 'The type of value in <code>Expression</code>.' }),
        Expression: z
          .string()
          .max(2048)
          .meta({ description: 'The rule name or topic rule to send messages to.' }),
        Description: z
          .string()
          .max(2048)
          .meta({ description: 'The description of the new resource.' })
          .exactOptional(),
        RoleArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({ description: 'The ARN of the IAM Role that authorizes the destination.' }),
        Tags: z
          .array(TagSchema)
          .min(0)
          .max(200)
          .meta({
            description:
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          })
          .exactOptional(),
        ClientRequestToken: z
          .string()
          .regex(/^[a-zA-Z0-9-_]+$/)
          .min(1)
          .max(64)
          .meta({
            description:
              'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          })
          .exactOptional(),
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
      z.object({
        nextToken: z.string().max(4096).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(250),
          )
          .meta({ description: 'The maximum number of results to return in this operation.' })
          .exactOptional(),
        deviceProfileType: z.enum(['Sidewalk', 'LoRaWAN']).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
      z.object({
        Name: z
          .string()
          .max(256)
          .meta({ description: 'The name of the new resource.' })
          .exactOptional(),
        LoRaWAN: z
          .object({
            SupportsClassB: z
              .intersection(
                SupportsClassBSchema,
                z.any().meta({ description: 'The SupportsClassB value.' }),
              )
              .exactOptional(),
            ClassBTimeout: z
              .intersection(
                ClassBTimeoutSchema,
                z.any().meta({ description: 'The ClassBTimeout value.' }),
              )
              .exactOptional(),
            PingSlotPeriod: z
              .intersection(
                PingSlotPeriodSchema,
                z.any().meta({ description: 'The PingSlotPeriod value.' }),
              )
              .exactOptional(),
            PingSlotDr: z
              .intersection(
                PingSlotDrSchema,
                z.any().meta({ description: 'The PingSlotDR value.' }),
              )
              .exactOptional(),
            PingSlotFreq: z
              .intersection(
                PingSlotFreqSchema,
                z.any().meta({ description: 'The PingSlotFreq value.' }),
              )
              .exactOptional(),
            SupportsClassC: z
              .intersection(
                SupportsClassCSchema,
                z.any().meta({ description: 'The SupportsClassC value.' }),
              )
              .exactOptional(),
            ClassCTimeout: z
              .intersection(
                ClassCTimeoutSchema,
                z.any().meta({ description: 'The ClassCTimeout value.' }),
              )
              .exactOptional(),
            MacVersion: z
              .intersection(
                MacVersionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The MAC version (such as OTAA 1.1 or OTAA 1.0.3) to use with this device profile.',
                  }),
              )
              .exactOptional(),
            RegParamsRevision: z
              .intersection(
                RegParamsRevisionSchema,
                z.any().meta({ description: 'The version of regional parameters.' }),
              )
              .exactOptional(),
            RxDelay1: z
              .intersection(RxDelay1Schema, z.any().meta({ description: 'The RXDelay1 value.' }))
              .exactOptional(),
            RxDrOffset1: z
              .intersection(
                RxDrOffset1Schema,
                z.any().meta({ description: 'The RXDROffset1 value.' }),
              )
              .exactOptional(),
            RxDataRate2: z
              .intersection(
                RxDataRate2Schema,
                z.any().meta({ description: 'The RXDataRate2 value.' }),
              )
              .exactOptional(),
            RxFreq2: z
              .intersection(RxFreq2Schema, z.any().meta({ description: 'The RXFreq2 value.' }))
              .exactOptional(),
            FactoryPresetFreqsList: z
              .intersection(
                FactoryPresetFreqsListSchema,
                z
                  .any()
                  .meta({
                    description: 'The list of values that make up the FactoryPresetFreqs value.',
                  }),
              )
              .exactOptional(),
            MaxEirp: z
              .intersection(MaxEirpSchema, z.any().meta({ description: 'The MaxEIRP value.' }))
              .exactOptional(),
            MaxDutyCycle: z
              .intersection(
                MaxDutyCycleSchema,
                z.any().meta({ description: 'The MaxDutyCycle value.' }),
              )
              .exactOptional(),
            RfRegion: z
              .intersection(
                RfRegionSchema,
                z.any().meta({ description: 'The frequency band (RFRegion) value.' }),
              )
              .exactOptional(),
            SupportsJoin: z
              .intersection(
                SupportsJoinSchema,
                z.any().meta({ description: 'The SupportsJoin value.' }),
              )
              .exactOptional(),
            Supports32BitFCnt: z
              .intersection(
                Supports32BitFCntSchema,
                z.any().meta({ description: 'The Supports32BitFCnt value.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'LoRaWANDeviceProfile object.' })
          .exactOptional(),
        Tags: z
          .array(TagSchema)
          .min(0)
          .max(200)
          .meta({
            description:
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          })
          .exactOptional(),
        ClientRequestToken: z
          .string()
          .regex(/^[a-zA-Z0-9-_]+$/)
          .min(1)
          .max(64)
          .meta({
            description:
              'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          })
          .exactOptional(),
        Sidewalk: z
          .object({})
          .meta({ description: 'Sidewalk object for creating a device profile.' })
          .exactOptional(),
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
      z.object({
        nextToken: z.string().max(4096).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(250),
          )
          .meta({ description: 'The maximum number of results to return in this operation.' })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
      z.object({
        Name: z
          .string()
          .max(256)
          .meta({ description: 'The name of a FUOTA task.' })
          .exactOptional(),
        Description: z
          .string()
          .max(2048)
          .meta({ description: 'The description of the new resource.' })
          .exactOptional(),
        ClientRequestToken: z
          .string()
          .regex(/^[a-zA-Z0-9-_]+$/)
          .min(1)
          .max(64)
          .meta({
            description:
              'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          })
          .exactOptional(),
        LoRaWAN: z
          .object({ RfRegion: SupportedRfRegionSchema.exactOptional() })
          .meta({ description: 'The LoRaWAN information used with a FUOTA task.' })
          .exactOptional(),
        FirmwareUpdateImage: z
          .string()
          .min(1)
          .max(4096)
          .meta({
            description:
              'The S3 URI points to a firmware update image that is to be used with a FUOTA task.',
          }),
        FirmwareUpdateRole: z
          .string()
          .min(1)
          .max(2048)
          .meta({ description: 'The firmware update role that is to be used with a FUOTA task.' }),
        Tags: z
          .array(TagSchema)
          .min(0)
          .max(200)
          .meta({
            description:
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          })
          .exactOptional(),
        RedundancyPercent: z
          .int()
          .min(0)
          .max(100)
          .meta({
            description:
              'The percentage of added redundant fragments. For example, if firmware file is 100 bytes and fragment size is 10 bytes, with <code>RedundancyPercent</code> set to 50(%), the final number of encoded fragments is (100 / 10) + (100 / 10 * 50%) = 15.',
          })
          .exactOptional(),
        FragmentSizeBytes: z
          .int()
          .min(1)
          .meta({
            description:
              'The size of each fragment in bytes. Currently only supported in fuota tasks with multicast groups.',
          })
          .exactOptional(),
        FragmentIntervalMS: z
          .int()
          .min(1)
          .meta({
            description:
              "The interval of sending fragments in milliseconds. Currently the interval will be rounded to the nearest second. Note that this interval only controls the timing when the cloud sends the fragments down. The actual delay of receiving fragments at device side depends on the device's class and the communication delay with the cloud.",
          })
          .exactOptional(),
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
      z.object({
        nextToken: z.string().max(4096).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(250),
          )
          .meta({ description: 'The maximum number of results to return in this operation.' })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
      z.object({
        Name: z
          .string()
          .max(256)
          .meta({ description: 'The name of the multicast group.' })
          .exactOptional(),
        Description: z
          .string()
          .max(2048)
          .meta({ description: 'The description of the new resource.' })
          .exactOptional(),
        ClientRequestToken: z
          .string()
          .regex(/^[a-zA-Z0-9-_]+$/)
          .min(1)
          .max(64)
          .meta({
            description:
              'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          })
          .exactOptional(),
        LoRaWAN: z
          .object({
            RfRegion: SupportedRfRegionSchema.exactOptional(),
            DlClass: DlClassSchema.exactOptional(),
          })
          .meta({
            description: 'The LoRaWAN information that is to be used with the multicast group.',
          }),
        Tags: z
          .array(TagSchema)
          .min(0)
          .max(200)
          .meta({
            description:
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          })
          .exactOptional(),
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
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(250),
          )
          .meta({ description: 'The maximum number of results to return in this operation.' })
          .exactOptional(),
        nextToken: z.string().max(4096).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
      z.object({
        Name: z
          .string()
          .regex(/[a-zA-Z0-9-_]+/)
          .min(1)
          .max(1024)
          .meta({ description: 'Name of the network analyzer configuration.' }),
        TraceContent: z
          .object({
            WirelessDeviceFrameInfo: WirelessDeviceFrameInfoSchema.exactOptional(),
            LogLevel: LogLevelSchema.exactOptional(),
          })
          .meta({
            description: 'Trace content for your wireless gateway and wireless device resources.',
          })
          .exactOptional(),
        WirelessDevices: z
          .array(WirelessDeviceIdSchema)
          .min(0)
          .max(250)
          .meta({
            description:
              'Wireless device resources to add to the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resource to add in the input array.',
          })
          .exactOptional(),
        WirelessGateways: z
          .array(WirelessGatewayIdSchema)
          .meta({
            description:
              'Wireless gateway resources to add to the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resource to add in the input array.',
          })
          .exactOptional(),
        Description: z
          .string()
          .max(2048)
          .meta({ description: 'The description of the new resource.' })
          .exactOptional(),
        Tags: z
          .array(TagSchema)
          .min(0)
          .max(200)
          .meta({
            description:
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          })
          .exactOptional(),
        ClientRequestToken: z
          .string()
          .regex(/^[a-zA-Z0-9-_]+$/)
          .min(1)
          .max(64)
          .meta({
            description:
              'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          })
          .exactOptional(),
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
      z.object({
        nextToken: z.string().max(4096).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(250),
          )
          .meta({ description: 'The maximum number of results to return in this operation.' })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
      z.object({
        Name: z
          .string()
          .max(256)
          .meta({ description: 'The name of the new resource.' })
          .exactOptional(),
        LoRaWAN: z
          .object({
            AddGwMetadata: z
              .intersection(
                AddGwMetadataSchema,
                z.any().meta({ description: 'The AddGWMetaData value.' }),
              )
              .exactOptional(),
            DrMin: z
              .intersection(DrMinBoxSchema, z.any().meta({ description: 'The DrMin value.' }))
              .exactOptional(),
            DrMax: z
              .intersection(DrMaxBoxSchema, z.any().meta({ description: 'The DrMax value.' }))
              .exactOptional(),
            PrAllowed: z
              .intersection(
                PrAllowedSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The PRAllowed value that describes whether passive roaming is allowed.',
                  }),
              )
              .exactOptional(),
            RaAllowed: z
              .intersection(
                RaAllowedSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The RAAllowed value that describes whether roaming activation is allowed.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'LoRaWANServiceProfile object.' })
          .exactOptional(),
        Tags: z
          .array(TagSchema)
          .min(0)
          .max(200)
          .meta({
            description:
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          })
          .exactOptional(),
        ClientRequestToken: z
          .string()
          .regex(/^[a-zA-Z0-9-_]+$/)
          .min(1)
          .max(64)
          .meta({
            description:
              'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          })
          .exactOptional(),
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
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(250),
          )
          .meta({ description: 'The maximum number of results to return in this operation.' })
          .exactOptional(),
        nextToken: z.string().max(4096).exactOptional(),
        destinationName: z
          .string()
          .regex(/[a-zA-Z0-9-_]+/)
          .max(128)
          .exactOptional(),
        deviceProfileId: z.string().max(256).exactOptional(),
        serviceProfileId: z.string().max(256).exactOptional(),
        wirelessDeviceType: z.enum(['Sidewalk', 'LoRaWAN']).exactOptional(),
        fuotaTaskId: z
          .string()
          .max(256)
          .meta({ description: 'The ID of a FUOTA task.' })
          .exactOptional(),
        multicastGroupId: z
          .string()
          .max(256)
          .meta({ description: 'The ID of the multicast group.' })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
      z.object({
        Type: z.enum(['Sidewalk', 'LoRaWAN']).meta({ description: 'The wireless device type.' }),
        Name: z
          .string()
          .max(256)
          .meta({ description: 'The name of the new resource.' })
          .exactOptional(),
        Description: z
          .string()
          .max(2048)
          .meta({ description: 'The description of the new resource.' })
          .exactOptional(),
        DestinationName: z
          .string()
          .regex(/[a-zA-Z0-9-_]+/)
          .max(128)
          .meta({
            description: 'The name of the destination to assign to the new wireless device.',
          }),
        ClientRequestToken: z
          .string()
          .regex(/^[a-zA-Z0-9-_]+$/)
          .min(1)
          .max(64)
          .meta({
            description:
              'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          })
          .exactOptional(),
        LoRaWAN: z
          .object({
            DevEui: z
              .intersection(DevEuiSchema, z.any().meta({ description: 'The DevEUI value.' }))
              .exactOptional(),
            DeviceProfileId: z
              .intersection(
                DeviceProfileIdSchema,
                z
                  .any()
                  .meta({
                    description: 'The ID of the device profile for the new wireless device.',
                  }),
              )
              .exactOptional(),
            ServiceProfileId: z
              .intersection(
                ServiceProfileIdSchema,
                z.any().meta({ description: 'The ID of the service profile.' }),
              )
              .exactOptional(),
            OtaaV1_1: z
              .intersection(
                OtaaV11Schema,
                z.any().meta({ description: 'OTAA device object for v1.1 for create APIs' }),
              )
              .exactOptional(),
            OtaaV1_0_x: z
              .intersection(
                OtaaV10XSchema,
                z.any().meta({ description: 'OTAA device object for create APIs for v1.0.x' }),
              )
              .exactOptional(),
            AbpV1_1: z
              .intersection(
                AbpV11Schema,
                z.any().meta({ description: 'ABP device object for create APIs for v1.1' }),
              )
              .exactOptional(),
            AbpV1_0_x: z
              .intersection(
                AbpV10XSchema,
                z.any().meta({ description: 'LoRaWAN object for create APIs' }),
              )
              .exactOptional(),
            FPorts: FPortsSchema.exactOptional(),
          })
          .meta({ description: 'LoRaWAN object for create functions.' })
          .exactOptional(),
        Tags: z
          .array(TagSchema)
          .min(0)
          .max(200)
          .meta({
            description:
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          })
          .exactOptional(),
        Positioning: z
          .enum(['Enabled', 'Disabled'])
          .meta({
            description:
              'FPort values for the GNSS, stream, and ClockSync functions of the positioning information.',
          })
          .exactOptional(),
        Sidewalk: z
          .object({
            DeviceProfileId: z
              .intersection(
                DeviceProfileIdSchema,
                z.any().meta({ description: 'The ID of the Sidewalk device profile.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Sidewalk object for creating a wireless device.' })
          .exactOptional(),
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
      z.object({
        nextToken: z.string().max(4096).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(250),
          )
          .meta({ description: 'The maximum number of results to return in this operation.' })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
      z.object({
        Name: z
          .string()
          .max(256)
          .meta({ description: 'The name of the new resource.' })
          .exactOptional(),
        Description: z
          .string()
          .max(2048)
          .meta({ description: 'The description of the new resource.' })
          .exactOptional(),
        LoRaWAN: z
          .object({
            GatewayEui: z
              .intersection(
                GatewayEuiSchema,
                z.any().meta({ description: "The gateway's EUI value." }),
              )
              .exactOptional(),
            RfRegion: z
              .intersection(
                RfRegionSchema,
                z.any().meta({ description: 'The frequency band (RFRegion) value.' }),
              )
              .exactOptional(),
            JoinEuiFilters: JoinEuiFiltersSchema.exactOptional(),
            NetIdFilters: NetIdFiltersSchema.exactOptional(),
            SubBands: SubBandsSchema.exactOptional(),
            Beaconing: z
              .intersection(
                BeaconingSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Beaconing object information, which consists of the data rate and frequency parameters.',
                  }),
              )
              .exactOptional(),
            MaxEirp: z
              .intersection(
                GatewayMaxEirpSchema,
                z.any().meta({ description: 'The MaxEIRP value.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'LoRaWANGateway object.' }),
        Tags: z
          .array(TagSchema)
          .min(0)
          .max(200)
          .meta({
            description:
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          })
          .exactOptional(),
        ClientRequestToken: z
          .string()
          .regex(/^[a-zA-Z0-9-_]+$/)
          .min(1)
          .max(64)
          .meta({
            description:
              'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          })
          .exactOptional(),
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
    .input(z.object({ Id: z.string().max(256) }))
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
      z.object({
        Id: z.string().max(256),
        WirelessGatewayTaskDefinitionId: z
          .string()
          .regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/)
          .max(36)
          .meta({ description: 'The ID of the WirelessGatewayTaskDefinition.' }),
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
    .input(z.object({ Id: z.string().max(256) }))
    .output(DeleteWirelessGatewayTaskResponseSchema),
  getWirelessGatewayTaskDefinitions: oc
    .route({
      method: 'GET',
      path: '/wireless-gateway-task-definitions',
      description: 'List the wireless gateway tasks definitions registered to your AWS account.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(250),
          )
          .meta({ description: 'The maximum number of results to return in this operation.' })
          .exactOptional(),
        nextToken: z.string().max(4096).exactOptional(),
        taskDefinitionType: z.literal('UPDATE').exactOptional(),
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
      z.object({
        AutoCreateTasks: z
          .boolean()
          .meta({
            description:
              'Whether to automatically create tasks using this task definition for all gateways with the specified current version. If <code>false</code>, the task must me created by calling <code>CreateWirelessGatewayTask</code>.',
          }),
        Name: z
          .string()
          .min(1)
          .max(2048)
          .meta({ description: 'The name of the new resource.' })
          .exactOptional(),
        Update: z
          .object({
            UpdateDataSource: z
              .intersection(
                UpdateDataSourceSchema,
                z.any().meta({ description: 'The link to the S3 bucket.' }),
              )
              .exactOptional(),
            UpdateDataRole: z
              .intersection(
                UpdateDataSourceSchema,
                z.any().meta({ description: 'The IAM role used to read data from the S3 bucket.' }),
              )
              .exactOptional(),
            LoRaWAN: z
              .intersection(
                LoRaWANUpdateGatewayTaskCreateSchema,
                z
                  .any()
                  .meta({
                    description: 'The properties that relate to the LoRaWAN wireless gateway.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'UpdateWirelessGatewayTaskCreate object.' })
          .exactOptional(),
        ClientRequestToken: z
          .string()
          .regex(/^[a-zA-Z0-9-_]+$/)
          .min(1)
          .max(64)
          .meta({
            description:
              'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          })
          .exactOptional(),
        Tags: z
          .array(TagSchema)
          .min(0)
          .max(200)
          .meta({
            description:
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          })
          .exactOptional(),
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
      z.object({
        Name: z
          .string()
          .regex(/[a-zA-Z0-9-_]+/)
          .max(128),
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
      z.object({
        Name: z
          .string()
          .regex(/[a-zA-Z0-9-_]+/)
          .max(128),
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
      z.object({
        Name: z
          .string()
          .regex(/[a-zA-Z0-9-_]+/)
          .max(128),
        ExpressionType: z
          .enum(['RuleName', 'MqttTopic'])
          .meta({ description: 'The type of value in <code>Expression</code>.' })
          .exactOptional(),
        Expression: z
          .string()
          .max(2048)
          .meta({ description: 'The new rule name or topic rule to send messages to.' })
          .exactOptional(),
        Description: z
          .string()
          .max(2048)
          .meta({ description: 'The description of the new resource.' })
          .exactOptional(),
        RoleArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({ description: 'The ARN of the IAM Role that authorizes the destination.' })
          .exactOptional(),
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
    .input(z.object({ Id: z.string().max(256) }))
    .output(GetDeviceProfileResponseSchema),
  deleteDeviceProfilesId: oc
    .route({
      method: 'DELETE',
      path: '/device-profiles/{Id}',
      description: 'Deletes a device profile.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ Id: z.string().max(256) }))
    .output(DeleteDeviceProfileResponseSchema),
  getFuotaTasksId: oc
    .route({
      method: 'GET',
      path: '/fuota-tasks/{Id}',
      description: 'Gets information about a FUOTA task.',
      successDescription: 'Success',
    })
    .input(z.object({ Id: z.string().max(256).meta({ description: 'The ID of a FUOTA task.' }) }))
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
      z.object({
        Id: z.string().max(256).meta({ description: 'The ID of a FUOTA task.' }),
        LoRaWAN: z
          .object({ StartTime: StartTimeSchema.exactOptional() })
          .meta({ description: 'The LoRaWAN information used to start a FUOTA task.' })
          .exactOptional(),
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
    .input(z.object({ Id: z.string().max(256).meta({ description: 'The ID of a FUOTA task.' }) }))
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
      z.object({
        Id: z.string().max(256).meta({ description: 'The ID of a FUOTA task.' }),
        Name: z
          .string()
          .max(256)
          .meta({ description: 'The name of a FUOTA task.' })
          .exactOptional(),
        Description: z
          .string()
          .max(2048)
          .meta({ description: 'The description of the new resource.' })
          .exactOptional(),
        LoRaWAN: z
          .object({ RfRegion: SupportedRfRegionSchema.exactOptional() })
          .meta({ description: 'The LoRaWAN information used with a FUOTA task.' })
          .exactOptional(),
        FirmwareUpdateImage: z
          .string()
          .min(1)
          .max(4096)
          .meta({
            description:
              'The S3 URI points to a firmware update image that is to be used with a FUOTA task.',
          })
          .exactOptional(),
        FirmwareUpdateRole: z
          .string()
          .min(1)
          .max(2048)
          .meta({ description: 'The firmware update role that is to be used with a FUOTA task.' })
          .exactOptional(),
        RedundancyPercent: z
          .int()
          .min(0)
          .max(100)
          .meta({
            description:
              'The percentage of added redundant fragments. For example, if firmware file is 100 bytes and fragment size is 10 bytes, with <code>RedundancyPercent</code> set to 50(%), the final number of encoded fragments is (100 / 10) + (100 / 10 * 50%) = 15.',
          })
          .exactOptional(),
        FragmentSizeBytes: z
          .int()
          .min(1)
          .meta({
            description:
              'The size of each fragment in bytes. Currently only supported in fuota tasks with multicast groups.',
          })
          .exactOptional(),
        FragmentIntervalMS: z
          .int()
          .min(1)
          .meta({
            description:
              "The interval of sending fragments in milliseconds. Currently the interval will be rounded to the nearest second. Note that this interval only controls the timing when the cloud sends the fragments down. The actual delay of receiving fragments at device side depends on the device's class and the communication delay with the cloud.",
          })
          .exactOptional(),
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
      z.object({ Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }) }),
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
      z.object({ Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }) }),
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
      z.object({
        Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }),
        Name: z
          .string()
          .max(256)
          .meta({ description: 'The name of the multicast group.' })
          .exactOptional(),
        Description: z
          .string()
          .max(2048)
          .meta({ description: 'The description of the new resource.' })
          .exactOptional(),
        LoRaWAN: z
          .object({
            RfRegion: SupportedRfRegionSchema.exactOptional(),
            DlClass: DlClassSchema.exactOptional(),
          })
          .meta({
            description: 'The LoRaWAN information that is to be used with the multicast group.',
          })
          .exactOptional(),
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
      z.object({
        ConfigurationName: z
          .string()
          .regex(/[a-zA-Z0-9-_]+/)
          .min(1)
          .max(1024)
          .meta({ description: 'Name of the network analyzer configuration.' }),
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
      z.object({
        ConfigurationName: z
          .string()
          .regex(/[a-zA-Z0-9-_]+/)
          .min(1)
          .max(1024)
          .meta({ description: 'Name of the network analyzer configuration.' }),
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
      z.object({
        ConfigurationName: z
          .string()
          .regex(/[a-zA-Z0-9-_]+/)
          .min(1)
          .max(1024)
          .meta({ description: 'Name of the network analyzer configuration.' }),
        TraceContent: z
          .object({
            WirelessDeviceFrameInfo: WirelessDeviceFrameInfoSchema.exactOptional(),
            LogLevel: LogLevelSchema.exactOptional(),
          })
          .meta({
            description: 'Trace content for your wireless gateway and wireless device resources.',
          })
          .exactOptional(),
        WirelessDevicesToAdd: z
          .array(WirelessDeviceIdSchema)
          .min(0)
          .max(250)
          .meta({
            description:
              'Wireless device resources to add to the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resource to add in the input array.',
          })
          .exactOptional(),
        WirelessDevicesToRemove: z
          .array(WirelessDeviceIdSchema)
          .min(0)
          .max(250)
          .meta({
            description:
              'Wireless device resources to remove from the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resources to remove in the input array.',
          })
          .exactOptional(),
        WirelessGatewaysToAdd: z
          .array(WirelessGatewayIdSchema)
          .meta({
            description:
              'Wireless gateway resources to add to the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resource to add in the input array.',
          })
          .exactOptional(),
        WirelessGatewaysToRemove: z
          .array(WirelessGatewayIdSchema)
          .meta({
            description:
              'Wireless gateway resources to remove from the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resources to remove in the input array.',
          })
          .exactOptional(),
        Description: z
          .string()
          .max(2048)
          .meta({ description: 'The description of the new resource.' })
          .exactOptional(),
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
      z.object({
        Id: z.string().max(256).meta({ description: 'The ID of the wireless device.' }),
        messageId: z.string(),
        WirelessDeviceType: z.enum(['Sidewalk', 'LoRaWAN']).exactOptional(),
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
    .input(z.object({ Id: z.string().max(256) }))
    .output(GetServiceProfileResponseSchema),
  deleteServiceProfilesId: oc
    .route({
      method: 'DELETE',
      path: '/service-profiles/{Id}',
      description: 'Deletes a service profile.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ Id: z.string().max(256) }))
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
      z.object({ Id: z.string().max(256).meta({ description: 'The ID of the wireless device.' }) }),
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
      z.object({
        Id: z.string().max(256).meta({ description: 'The ID of the wireless device.' }),
        DestinationName: z
          .string()
          .regex(/[a-zA-Z0-9-_]+/)
          .max(128)
          .meta({ description: 'The name of the new destination for the device.' })
          .exactOptional(),
        Name: z
          .string()
          .max(256)
          .meta({ description: 'The new name of the resource.' })
          .exactOptional(),
        Description: z
          .string()
          .max(2048)
          .meta({ description: 'The description of the new resource.' })
          .exactOptional(),
        LoRaWAN: z
          .object({
            DeviceProfileId: z
              .intersection(
                DeviceProfileIdSchema,
                z
                  .any()
                  .meta({ description: 'The ID of the device profile for the wireless device.' }),
              )
              .exactOptional(),
            ServiceProfileId: z
              .intersection(
                ServiceProfileIdSchema,
                z.any().meta({ description: 'The ID of the service profile.' }),
              )
              .exactOptional(),
            AbpV1_1: z
              .intersection(
                UpdateAbpV11Schema,
                z.any().meta({ description: 'ABP device object for update APIs for v1.1' }),
              )
              .exactOptional(),
            AbpV1_0_x: z
              .intersection(
                UpdateAbpV10XSchema,
                z.any().meta({ description: 'ABP device object for update APIs for v1.0.x' }),
              )
              .exactOptional(),
            FPorts: z
              .intersection(
                UpdateFPortsSchema,
                z
                  .any()
                  .meta({
                    description: 'FPorts object for the positioning information of the device.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'LoRaWAN object for update functions.' })
          .exactOptional(),
        Positioning: z
          .enum(['Enabled', 'Disabled'])
          .meta({
            description:
              'FPort values for the GNSS, stream, and ClockSync functions of the positioning information.',
          })
          .exactOptional(),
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
    .input(z.object({ Id: z.string().max(256) }))
    .output(GetWirelessDeviceImportTaskResponseSchema),
  deleteWirelessDeviceImportTaskId: oc
    .route({
      method: 'DELETE',
      path: '/wireless_device_import_task/{Id}',
      description: 'Delete an import task.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ Id: z.string().max(256) }))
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
      z.object({
        Id: z.string().max(256),
        Sidewalk: z
          .object({
            DeviceCreationFile: z
              .intersection(
                DeviceCreationFileSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The CSV file contained in an S3 bucket that's used for appending devices to an existing import task.",
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Sidewalk object information for updating an import task.' }),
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
    .input(z.object({ Id: z.string().max(256) }))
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
      z.object({
        Id: z.string().max(256),
        Name: z
          .string()
          .max(256)
          .meta({ description: 'The new name of the resource.' })
          .exactOptional(),
        Description: z
          .string()
          .max(2048)
          .meta({ description: 'The description of the new resource.' })
          .exactOptional(),
        JoinEuiFilters: z
          .array(JoinEuiRangeSchema)
          .min(0)
          .max(3)
          .meta({
            description: 'A list of JoinEuiRange used by LoRa gateways to filter LoRa frames.',
          })
          .exactOptional(),
        NetIdFilters: z
          .array(NetIdSchema)
          .min(0)
          .max(10)
          .meta({
            description:
              'A list of NetId values that are used by LoRa gateways to filter the uplink frames.',
          })
          .exactOptional(),
        MaxEirp: z
          .float32()
          .min(0)
          .max(30)
          .meta({ description: 'The MaxEIRP value.' })
          .exactOptional(),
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
      z.object({
        Id: z
          .string()
          .regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/)
          .max(36),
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
      z.object({
        Id: z
          .string()
          .regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/)
          .max(36),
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
      z.object({
        Identifier: z.string().max(256),
        WirelessDeviceType: z.enum(['Sidewalk', 'LoRaWAN']).exactOptional(),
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
    .input(z.object({ PartnerAccountId: z.string().max(256), partnerType: z.literal('Sidewalk') }))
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
    .input(z.object({ PartnerAccountId: z.string().max(256), partnerType: z.literal('Sidewalk') }))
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
      z.object({
        PartnerAccountId: z.string().max(256),
        partnerType: z.literal('Sidewalk'),
        Sidewalk: z
          .object({
            AppServerPrivateKey: z
              .intersection(
                AppServerPrivateKeySchema,
                z.any().meta({ description: 'The new Sidewalk application server private key.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Sidewalk update.' }),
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
      z.object({
        Id: z.string().max(256).meta({ description: 'The ID of a FUOTA task.' }),
        MulticastGroupId: z
          .string()
          .max(256)
          .meta({ description: 'The ID of the multicast group.' }),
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
      z.object({
        Id: z.string().max(256).meta({ description: 'The ID of a FUOTA task.' }),
        WirelessDeviceId: z
          .string()
          .max(256)
          .meta({ description: 'The ID of the wireless device.' }),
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
      z.object({
        Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }),
        WirelessDeviceId: z
          .string()
          .max(256)
          .meta({ description: 'The ID of the wireless device.' }),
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
      z.object({
        DeviceRegistrationState: z
          .object({
            Sidewalk: z
              .intersection(
                SidewalkResourceTypeEventConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Device registration resource type state event configuration object for enabling or disabling Sidewalk related event topics.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Device registration state resource type event configuration object for enabling or disabling topic.',
          })
          .exactOptional(),
        Proximity: z
          .object({
            Sidewalk: z
              .intersection(
                SidewalkResourceTypeEventConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Proximity resource type event configuration object for enabling and disabling wireless device topic.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Proximity resource type event configuration object for enabling or disabling topic.',
          })
          .exactOptional(),
        Join: z
          .object({
            LoRaWAN: z
              .intersection(
                LoRaWANJoinResourceTypeEventConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Join resource type event configuration object for enabling or disabling LoRaWAN related event topics.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Join resource type event configuration object for enabling or disabling topic.',
          })
          .exactOptional(),
        ConnectionStatus: z
          .object({
            LoRaWAN: z
              .intersection(
                LoRaWANConnectionStatusResourceTypeEventConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Connection status resource type event configuration object for enabling or disabling LoRaWAN related event topics.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Connection status resource type event configuration object for enabling or disabling topic.',
          })
          .exactOptional(),
        MessageDeliveryStatus: z
          .object({ Sidewalk: SidewalkResourceTypeEventConfigurationSchema.exactOptional() })
          .meta({
            description:
              'Message delivery status resource type event configuration object for enabling or disabling relevant topic.',
          })
          .exactOptional(),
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
      z.object({
        DefaultLogLevel: z
          .enum(['INFO', 'ERROR', 'DISABLED'])
          .meta({
            description:
              'The log level for a log message. The log levels can be disabled, or set to <code>ERROR</code> to display less verbose logs containing only error information, or to <code>INFO</code> for more detailed logs.',
          })
          .exactOptional(),
        WirelessDeviceLogOptions: z
          .array(WirelessDeviceLogOptionSchema)
          .meta({ description: 'The list of wireless device log options.' })
          .exactOptional(),
        WirelessGatewayLogOptions: z
          .array(WirelessGatewayLogOptionSchema)
          .meta({ description: 'The list of wireless gateway log options.' })
          .exactOptional(),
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
      z.object({
        ResourceIdentifier: z
          .string()
          .regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
        resourceType: z.enum(['WirelessDevice', 'WirelessGateway']),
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
      z.object({
        ResourceIdentifier: z
          .string()
          .regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
        resourceType: z.enum(['WirelessDevice', 'WirelessGateway']),
        Position: z
          .array(PositionCoordinateValueSchema)
          .meta({ description: 'The position information of the resource.' }),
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
      z.object({
        ResourceIdentifier: z
          .string()
          .regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
        resourceType: z.enum(['WirelessDevice', 'WirelessGateway']),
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
      z.object({
        ResourceIdentifier: z
          .string()
          .regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
        resourceType: z.enum(['WirelessDevice', 'WirelessGateway']),
        Solvers: z
          .object({
            SemtechGnss: z
              .intersection(
                SemtechGnssConfigurationSchema,
                z.any().meta({ description: 'The Semtech GNSS solver configuration object.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The wrapper for position solver configurations.' })
          .exactOptional(),
        Destination: z
          .string()
          .regex(/[a-zA-Z0-9-_]+/)
          .max(128)
          .meta({
            description:
              "The position data destination that describes the AWS IoT rule that processes the device's position data for use by AWS IoT Core for LoRaWAN.",
          })
          .exactOptional(),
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
      z.object({
        WiFiAccessPoints: z
          .array(WiFiAccessPointSchema)
          .meta({
            description:
              "Retrieves an estimated device position by resolving WLAN measurement data. The position is resolved using HERE's Wi-Fi based solver.",
          })
          .exactOptional(),
        CellTowers: z
          .object({
            Gsm: z
              .intersection(GsmListSchema, z.any().meta({ description: 'GSM object information.' }))
              .exactOptional(),
            Wcdma: z
              .intersection(
                WcdmaListSchema,
                z.any().meta({ description: 'WCDMA object information.' }),
              )
              .exactOptional(),
            Tdscdma: z
              .intersection(
                TdscdmaListSchema,
                z.any().meta({ description: 'TD-SCDMA object information.' }),
              )
              .exactOptional(),
            Lte: z
              .intersection(LteListSchema, z.any().meta({ description: 'LTE object information.' }))
              .exactOptional(),
            Cdma: z
              .intersection(
                CdmaListSchema,
                z.any().meta({ description: 'CDMA object information.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The cell towers that were used to perform the measurements.' })
          .exactOptional(),
        Ip: z
          .object({
            IpAddress: z
              .intersection(
                IPAddressSchema,
                z.any().meta({ description: 'IP address information.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'IP address used for resolving device location.' })
          .exactOptional(),
        Gnss: z
          .object({
            Payload: z
              .intersection(
                GnssNavSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Payload that contains the GNSS scan result, or NAV message, in hexadecimal notation.',
                  }),
              )
              .exactOptional(),
            CaptureTime: z
              .intersection(
                GPSTSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Optional parameter that gives an estimate of the time when the GNSS scan information is taken, in seconds GPS time (GPST). If capture time is not specified, the local server time is used.',
                  }),
              )
              .exactOptional(),
            CaptureTimeAccuracy: z
              .intersection(
                CaptureTimeAccuracySchema,
                z
                  .any()
                  .meta({
                    description:
                      'Optional value that gives the capture time estimate accuracy, in seconds. If capture time accuracy is not specified, default value of 300 is used.',
                  }),
              )
              .exactOptional(),
            AssistPosition: z
              .intersection(
                AssistPositionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Optional assistance position information, specified using latitude and longitude values in degrees. The coordinates are inside the WGS84 reference frame.',
                  }),
              )
              .exactOptional(),
            AssistAltitude: z
              .intersection(
                CoordinateSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Optional assistance altitude, which is the altitude of the device at capture time, specified in meters above the WGS84 reference ellipsoid.',
                  }),
              )
              .exactOptional(),
            Use2DSolver: z
              .intersection(
                Use2DSolverSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Optional parameter that forces 2D solve, which modifies the positioning algorithm to a 2D solution problem. When this parameter is specified, the assistance altitude should have an accuracy of at least 10 meters.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Global navigation satellite system (GNSS) object used for positioning.',
          })
          .exactOptional(),
        Timestamp: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Optional information that specifies the time when the position information will be resolved. It uses the Unix timestamp format. If not specified, the time at which the request was received will be used.',
          })
          .exactOptional(),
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
      z.object({
        Identifier: z.string().max(256),
        identifierType: z.enum([
          'PartnerAccountId',
          'DevEui',
          'GatewayEui',
          'WirelessDeviceId',
          'WirelessGatewayId',
        ]),
        partnerType: z.literal('Sidewalk').exactOptional(),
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
      z.object({
        Identifier: z.string().max(256),
        identifierType: z.enum([
          'PartnerAccountId',
          'DevEui',
          'GatewayEui',
          'WirelessDeviceId',
          'WirelessGatewayId',
        ]),
        partnerType: z.literal('Sidewalk').exactOptional(),
        DeviceRegistrationState: z
          .object({
            Sidewalk: z
              .intersection(
                SidewalkEventNotificationConfigurationsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Device registration state event configuration object for enabling or disabling Sidewalk related event topics.',
                  }),
              )
              .exactOptional(),
            WirelessDeviceIdEventTopic: z
              .intersection(
                EventNotificationTopicStatusSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Denotes whether the wireless device ID device registration state event topic is enabled or disabled.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Device registration state event configuration object for enabling and disabling relevant topics.',
          })
          .exactOptional(),
        Proximity: z
          .object({
            Sidewalk: z
              .intersection(
                SidewalkEventNotificationConfigurationsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Proximity event configuration object for enabling or disabling Sidewalk related event topics.',
                  }),
              )
              .exactOptional(),
            WirelessDeviceIdEventTopic: z
              .intersection(
                EventNotificationTopicStatusSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Denotes whether the wireless device ID proximity event topic is enabled or disabled.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Proximity event configuration object for enabling and disabling relevant topics.',
          })
          .exactOptional(),
        Join: z
          .object({
            LoRaWAN: z
              .intersection(
                LoRaWANJoinEventNotificationConfigurationsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Join event configuration object for enabling or disabling LoRaWAN related event topics.',
                  }),
              )
              .exactOptional(),
            WirelessDeviceIdEventTopic: z
              .intersection(
                EventNotificationTopicStatusSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Denotes whether the wireless device ID join event topic is enabled or disabled.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Join event configuration object for enabling or disabling topic.' })
          .exactOptional(),
        ConnectionStatus: z
          .object({
            LoRaWAN: z
              .intersection(
                LoRaWANConnectionStatusEventNotificationConfigurationsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Connection status event configuration object for enabling or disabling LoRaWAN related event topics.',
                  }),
              )
              .exactOptional(),
            WirelessGatewayIdEventTopic: z
              .intersection(
                EventNotificationTopicStatusSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Denotes whether the wireless gateway ID connection status event topic is enabled or disabled.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Connection status event configuration object for enabling or disabling topic.',
          })
          .exactOptional(),
        MessageDeliveryStatus: z
          .object({
            Sidewalk: SidewalkEventNotificationConfigurationsSchema.exactOptional(),
            WirelessDeviceIdEventTopic: z
              .intersection(
                EventNotificationTopicStatusSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Denotes whether the wireless device ID message delivery status event topic is enabled or disabled.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Message delivery status event configuration object for enabling and disabling relevant topics.',
          })
          .exactOptional(),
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
      z.object({
        ResourceIdentifier: z
          .string()
          .max(256)
          .meta({
            description:
              'The identifier of the resource. For a Wireless Device, it is the wireless device ID. For a wireless gateway, it is the wireless gateway ID.',
          }),
        resourceType: z.string(),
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
      z.object({
        ResourceIdentifier: z
          .string()
          .max(256)
          .meta({
            description:
              'The identifier of the resource. For a Wireless Device, it is the wireless device ID. For a wireless gateway, it is the wireless gateway ID.',
          }),
        resourceType: z.string(),
        LogLevel: z
          .enum(['INFO', 'ERROR', 'DISABLED'])
          .meta({
            description:
              'The log level for a log message. The log levels can be disabled, or set to <code>ERROR</code> to display less verbose logs containing only error information, or to <code>INFO</code> for more detailed logs.',
          }),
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
      z.object({
        ResourceIdentifier: z
          .string()
          .max(256)
          .meta({
            description:
              'The identifier of the resource. For a Wireless Device, it is the wireless device ID. For a wireless gateway, it is the wireless gateway ID.',
          }),
        resourceType: z.string(),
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
      z.object({
        ResourceIdentifier: z
          .string()
          .regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
        resourceType: z.enum(['WirelessDevice', 'WirelessGateway']),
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
      z.object({
        ResourceIdentifier: z
          .string()
          .regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
        resourceType: z.enum(['WirelessDevice', 'WirelessGateway']),
        GeoJsonPayload: z
          .string()
          .meta({
            description:
              'The position information of the resource, displayed as a JSON payload. The payload uses the GeoJSON format, which a format that\'s used to encode geographic data structures. For more information, see <a href="https://geojson.org/">GeoJSON</a>.',
          })
          .exactOptional(),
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
    .input(z.object({ serviceType: z.enum(['CUPS', 'LNS']).exactOptional() }))
    .output(GetServiceEndpointResponseSchema),
  getWirelessDevicesIdentifierIdentifierType: oc
    .route({
      method: 'GET',
      path: '/wireless-devices/{Identifier}#identifierType',
      description: 'Gets information about a wireless device.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Identifier: z.string().max(256),
        identifierType: z.enum([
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
      z.object({ Id: z.string().max(256).meta({ description: 'The ID of the wireless device.' }) }),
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
      z.object({
        Identifier: z.string().max(256),
        identifierType: z.enum(['GatewayEui', 'WirelessGatewayId', 'ThingName']),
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
    .input(z.object({ Id: z.string().max(256) }))
    .output(GetWirelessGatewayFirmwareInformationResponseSchema),
  getWirelessGatewaysIdStatistics: oc
    .route({
      method: 'GET',
      path: '/wireless-gateways/{Id}/statistics',
      description: 'Gets operating information about a wireless gateway.',
      successDescription: 'Success',
    })
    .input(z.object({ Id: z.string().max(256) }))
    .output(GetWirelessGatewayStatisticsResponseSchema),
  getWirelessDeviceImportTaskId: oc
    .route({
      method: 'GET',
      path: '/wireless_device_import_task#id',
      description: 'List the Sidewalk devices in an import task and their onboarding status.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string().max(256),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(250),
          )
          .meta({ description: 'The maximum number of results to return in this operation.' })
          .exactOptional(),
        nextToken: z.string().max(4096).exactOptional(),
        status: z.enum(['INITIALIZED', 'PENDING', 'ONBOARDED', 'FAILED']).exactOptional(),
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
      z.object({
        resourceType: z.enum(['SidewalkAccount', 'WirelessDevice', 'WirelessGateway']),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(250),
          )
          .meta({ description: 'The maximum number of results to return in this operation.' })
          .exactOptional(),
        nextToken: z.string().max(4096).exactOptional(),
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
      z.object({
        Id: z.string().max(256).meta({ description: 'The ID of a FUOTA task.' }),
        nextToken: z.string().max(4096).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(250),
          )
          .meta({ description: 'The maximum number of results to return in this operation.' })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
      z.object({
        resourceType: z.enum(['WirelessDevice', 'WirelessGateway']).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(250),
          )
          .meta({ description: 'The maximum number of results to return in this operation.' })
          .exactOptional(),
        nextToken: z.string().max(4096).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
      z.object({
        Id: z.string().max(256).meta({ description: 'The ID of the wireless device.' }),
        nextToken: z.string().max(4096).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(250),
          )
          .meta({ description: 'The maximum number of results to return in this operation.' })
          .exactOptional(),
        WirelessDeviceType: z.enum(['Sidewalk', 'LoRaWAN']).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
      z.object({
        Id: z.string().max(256).meta({ description: 'The ID of the wireless device.' }),
        TransmitMode: z
          .int()
          .min(0)
          .max(1)
          .meta({
            description:
              'The transmit mode to use to send data to the wireless device. Can be: <code>0</code> for UM (unacknowledge mode) or <code>1</code> for AM (acknowledge mode).',
          }),
        PayloadData: z
          .string()
          .regex(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/)
          .max(2048)
          .meta({ description: 'The binary to be sent to the end device, encoded in base64.' }),
        WirelessMetadata: z
          .object({
            LoRaWAN: z
              .intersection(
                LoRaWANSendDataToDeviceSchema,
                z.any().meta({ description: 'LoRaWAN device info.' }),
              )
              .exactOptional(),
            Sidewalk: z
              .intersection(
                SidewalkSendDataToDeviceSchema,
                z.any().meta({ description: 'The Sidewalk account credentials.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'WirelessMetadata object.' })
          .exactOptional(),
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
    .input(z.object({ resourceArn: z.string().min(1).max(1011) }))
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
      z.object({
        resourceArn: z.string().min(1).max(1011),
        Tags: z
          .array(TagSchema)
          .min(0)
          .max(200)
          .meta({
            description:
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          }),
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
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(250),
          )
          .meta({ description: 'The maximum number of results to return in this operation.' })
          .exactOptional(),
        nextToken: z.string().max(4096).exactOptional(),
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
      z.object({
        Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }),
        PayloadData: z
          .string()
          .regex(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/)
          .max(2048)
          .meta({ description: 'The binary to be sent to the end device, encoded in base64.' }),
        WirelessMetadata: z
          .object({ LoRaWAN: LoRaWANMulticastMetadataSchema.exactOptional() })
          .meta({ description: 'Wireless metadata that is to be sent to multicast group.' }),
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
      z.object({
        Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }),
        QueryString: z
          .string()
          .max(4096)
          .meta({
            description:
              'Query string used to search for wireless devices as part of the bulk associate and disassociate process.',
          })
          .exactOptional(),
        Tags: z
          .array(TagSchema)
          .min(0)
          .max(200)
          .meta({
            description:
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          })
          .exactOptional(),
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
      z.object({
        Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }),
        QueryString: z
          .string()
          .max(4096)
          .meta({
            description:
              'Query string used to search for wireless devices as part of the bulk associate and disassociate process.',
          })
          .exactOptional(),
        Tags: z
          .array(TagSchema)
          .min(0)
          .max(200)
          .meta({
            description:
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          })
          .exactOptional(),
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
      z.object({
        DestinationName: z
          .string()
          .regex(/[a-zA-Z0-9-_]+/)
          .max(128)
          .meta({
            description:
              'The name of the Sidewalk destination that describes the IoT rule to route messages from the device in the import task that will be onboarded to AWS IoT Wireless.',
          }),
        ClientRequestToken: z
          .string()
          .regex(/^[a-zA-Z0-9-_]+$/)
          .min(1)
          .max(64)
          .meta({
            description:
              'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          })
          .exactOptional(),
        DeviceName: z
          .string()
          .meta({
            description:
              'The name of the wireless device for which an import task is being started.',
          })
          .exactOptional(),
        Tags: z
          .array(TagSchema)
          .min(0)
          .max(200)
          .meta({
            description:
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          })
          .exactOptional(),
        Sidewalk: z
          .object({
            SidewalkManufacturingSn: z
              .intersection(
                SidewalkManufacturingSnSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Sidewalk manufacturing serial number (SMSN) of the device added to the import task.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Information about an import task created for an individual Sidewalk device.',
          }),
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
      z.object({
        DestinationName: z
          .string()
          .regex(/[a-zA-Z0-9-_]+/)
          .max(128)
          .meta({
            description:
              'The name of the Sidewalk destination that describes the IoT rule to route messages from the devices in the import task that are onboarded to AWS IoT Wireless.',
          }),
        ClientRequestToken: z
          .string()
          .regex(/^[a-zA-Z0-9-_]+$/)
          .min(1)
          .max(64)
          .meta({
            description:
              'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          })
          .exactOptional(),
        Tags: z
          .array(TagSchema)
          .min(0)
          .max(200)
          .meta({
            description:
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          })
          .exactOptional(),
        Sidewalk: z
          .object({
            DeviceCreationFile: z
              .intersection(
                DeviceCreationFileSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The CSV file contained in an S3 bucket that's used for adding devices to an import task.",
                  }),
              )
              .exactOptional(),
            Role: z
              .intersection(
                RoleSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The IAM role that allows AWS IoT Wireless to access the CSV file in the S3 bucket.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information about an import task created for bulk provisioning.' }),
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
      z.object({ Id: z.string().max(256).meta({ description: 'The ID of the wireless device.' }) }),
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
      z.object({
        resourceArn: z.string().min(1).max(1011),
        tagKeys: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TagKeySchema).min(0).max(200),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
}
