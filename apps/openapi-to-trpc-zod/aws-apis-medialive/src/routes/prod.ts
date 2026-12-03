import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AcceptInputDeviceTransferResponseSchema,
  AvailBlankingSchema,
  AvailConfigurationSchema,
  BatchDeleteResponseSchema,
  BatchStartResponseSchema,
  BatchStopResponseSchema,
  BatchUpdateScheduleResponseSchema,
  BlackoutSlateSchema,
  CancelInputDeviceTransferResponseSchema,
  CdiInputResolutionSchema,
  ClaimDeviceResponseSchema,
  CreateChannelResponseSchema,
  CreateInputResponseSchema,
  CreateInputSecurityGroupResponseSchema,
  CreateMultiplexProgramResponseSchema,
  CreateMultiplexResponseSchema,
  CreatePartnerInputResponseSchema,
  DeleteChannelResponseSchema,
  DeleteInputResponseSchema,
  DeleteInputSecurityGroupResponseSchema,
  DeleteMultiplexProgramResponseSchema,
  DeleteMultiplexResponseSchema,
  DeleteReservationResponseSchema,
  DeleteScheduleResponseSchema,
  DescribeChannelResponseSchema,
  DescribeInputDeviceResponseSchema,
  DescribeInputDeviceThumbnailResponseSchema,
  DescribeInputResponseSchema,
  DescribeInputSecurityGroupResponseSchema,
  DescribeMultiplexProgramResponseSchema,
  DescribeMultiplexResponseSchema,
  DescribeOfferingResponseSchema,
  DescribeReservationResponseSchema,
  DescribeScheduleResponseSchema,
  FeatureActivationsSchema,
  GlobalConfigurationSchema,
  InputAttachmentSchema,
  InputCodecSchema,
  InputDestinationRequestSchema,
  InputDeviceConfiguredInputSchema,
  InputDeviceRequestSchema,
  InputDeviceSettingsSchema,
  InputMaximumBitrateSchema,
  InputResolutionSchema,
  InputSourceRequestSchema,
  InputWhitelistRuleCidrSchema,
  IntegerMin0Max100000000Schema,
  IntegerMin0Max65535Schema,
  IntegerMin1000000Max100000000Schema,
  IntegerMin1Schema,
  IntegerMin800Max3000Schema,
  IntegerSchema,
  ListChannelsResponseSchema,
  ListInputDeviceTransfersResponseSchema,
  ListInputDevicesResponseSchema,
  ListInputSecurityGroupsResponseSchema,
  ListInputsResponseSchema,
  ListMultiplexProgramsResponseSchema,
  ListMultiplexesResponseSchema,
  ListOfAudioDescriptionSchema,
  ListOfCaptionDescriptionSchema,
  ListOfOutputGroupSchema,
  ListOfScheduleActionSchema,
  ListOfStringSchema,
  ListOfVideoDescriptionSchema,
  ListOfferingsResponseSchema,
  ListReservationsResponseSchema,
  ListTagsForResourceResponseSchema,
  MaintenanceDaySchema,
  MediaConnectFlowRequestSchema,
  MotionGraphicsConfigurationSchema,
  MultiplexProgramServiceDescriptorSchema,
  MultiplexVideoSettingsSchema,
  NielsenConfigurationSchema,
  OutputDestinationSchema,
  PreferredChannelPipelineSchema,
  PurchaseOfferingResponseSchema,
  RebootInputDeviceResponseSchema,
  RejectInputDeviceTransferResponseSchema,
  ReservationAutomaticRenewalSchema,
  StartChannelResponseSchema,
  StartInputDeviceMaintenanceWindowResponseSchema,
  StartMultiplexResponseSchema,
  StopChannelResponseSchema,
  StopMultiplexResponseSchema,
  StringPattern010920300Schema,
  StringSchema,
  TimecodeConfigSchema,
  TransferInputDeviceResponseSchema,
  UpdateChannelClassResponseSchema,
  UpdateChannelResponseSchema,
  UpdateInputDeviceResponseSchema,
  UpdateInputResponseSchema,
  UpdateInputSecurityGroupResponseSchema,
  UpdateMultiplexProgramResponseSchema,
  UpdateMultiplexResponseSchema,
  UpdateReservationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const prodRouter = t.router({
  postProdInputDevicesInputDeviceIdAccept: t.procedure
    .input(
      z.object({
        inputDeviceId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    )
    .output(AcceptInputDeviceTransferResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdBatchDelete: t.procedure
    .input(
      z.object({
        channelIds: z
          .array(StringSchema)
          .meta({ description: 'Placeholder documentation for __listOf__string' })
          .exactOptional(),
        inputIds: z
          .array(StringSchema)
          .meta({ description: 'Placeholder documentation for __listOf__string' })
          .exactOptional(),
        inputSecurityGroupIds: z
          .array(StringSchema)
          .meta({ description: 'Placeholder documentation for __listOf__string' })
          .exactOptional(),
        multiplexIds: z
          .array(StringSchema)
          .meta({ description: 'Placeholder documentation for __listOf__string' })
          .exactOptional(),
      }),
    )
    .output(BatchDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdBatchStart: t.procedure
    .input(
      z.object({
        channelIds: z
          .array(StringSchema)
          .meta({ description: 'Placeholder documentation for __listOf__string' })
          .exactOptional(),
        multiplexIds: z
          .array(StringSchema)
          .meta({ description: 'Placeholder documentation for __listOf__string' })
          .exactOptional(),
      }),
    )
    .output(BatchStartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdBatchStop: t.procedure
    .input(
      z.object({
        channelIds: z
          .array(StringSchema)
          .meta({ description: 'Placeholder documentation for __listOf__string' })
          .exactOptional(),
        multiplexIds: z
          .array(StringSchema)
          .meta({ description: 'Placeholder documentation for __listOf__string' })
          .exactOptional(),
      }),
    )
    .output(BatchStopResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdChannelsChannelIdSchedule: t.procedure
    .input(
      z.object({
        channelId: z.string().meta({ description: 'Placeholder documentation for __string' }),
        maxResults: z
          .int()
          .min(1)
          .max(1000)
          .meta({ description: 'Placeholder documentation for MaxResults' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(DescribeScheduleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProdChannelsChannelIdSchedule: t.procedure
    .input(
      z.object({
        channelId: z.string().meta({ description: 'Placeholder documentation for __string' }),
        creates: z
          .object({
            ScheduleActions: z
              .intersection(
                ListOfScheduleActionSchema,
                z.any().meta({ description: 'A list of schedule actions to create.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'A list of schedule actions to create (in a request) or that have been created (in a response).',
          })
          .exactOptional(),
        deletes: z
          .object({
            ActionNames: z
              .intersection(
                ListOfStringSchema,
                z.any().meta({ description: 'A list of schedule actions to delete.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'A list of schedule actions to delete.' })
          .exactOptional(),
      }),
    )
    .output(BatchUpdateScheduleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProdChannelsChannelIdSchedule: t.procedure
    .input(
      z.object({
        channelId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    )
    .output(DeleteScheduleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdInputDevicesInputDeviceIdCancel: t.procedure
    .input(
      z.object({
        inputDeviceId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    )
    .output(CancelInputDeviceTransferResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdClaimDevice: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
      }),
    )
    .output(ClaimDeviceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdChannels: t.procedure
    .input(
      z.object({
        maxResults: z
          .int()
          .min(1)
          .max(1000)
          .meta({ description: 'Placeholder documentation for MaxResults' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListChannelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdChannels: t.procedure
    .input(
      z.object({
        cdiInputSpecification: z
          .object({
            Resolution: z
              .intersection(
                CdiInputResolutionSchema,
                z.any().meta({ description: 'Maximum CDI input resolution' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Placeholder documentation for CdiInputSpecification' })
          .exactOptional(),
        channelClass: z
          .enum(['STANDARD', 'SINGLE_PIPELINE'])
          .meta({
            description:
              'A standard channel has two encoding pipelines and a single pipeline channel only has one.',
          })
          .exactOptional(),
        destinations: z
          .array(OutputDestinationSchema)
          .meta({ description: 'Placeholder documentation for __listOfOutputDestination' })
          .exactOptional(),
        encoderSettings: z
          .object({
            AudioDescriptions: z
              .intersection(ListOfAudioDescriptionSchema, z.any())
              .exactOptional(),
            AvailBlanking: z
              .intersection(
                AvailBlankingSchema,
                z.any().meta({ description: 'Settings for ad avail blanking.' }),
              )
              .exactOptional(),
            AvailConfiguration: z
              .intersection(
                AvailConfigurationSchema,
                z
                  .any()
                  .meta({
                    description: 'Event-wide configuration settings for ad avail insertion.',
                  }),
              )
              .exactOptional(),
            BlackoutSlate: z
              .intersection(
                BlackoutSlateSchema,
                z.any().meta({ description: 'Settings for blackout slate.' }),
              )
              .exactOptional(),
            CaptionDescriptions: z
              .intersection(
                ListOfCaptionDescriptionSchema,
                z.any().meta({ description: 'Settings for caption decriptions' }),
              )
              .exactOptional(),
            FeatureActivations: z
              .intersection(
                FeatureActivationsSchema,
                z.any().meta({ description: 'Feature Activations' }),
              )
              .exactOptional(),
            GlobalConfiguration: z
              .intersection(
                GlobalConfigurationSchema,
                z
                  .any()
                  .meta({
                    description: 'Configuration settings that apply to the event as a whole.',
                  }),
              )
              .exactOptional(),
            MotionGraphicsConfiguration: z
              .intersection(
                MotionGraphicsConfigurationSchema,
                z.any().meta({ description: 'Settings for motion graphics.' }),
              )
              .exactOptional(),
            NielsenConfiguration: z
              .intersection(
                NielsenConfigurationSchema,
                z.any().meta({ description: 'Nielsen configuration settings.' }),
              )
              .exactOptional(),
            OutputGroups: z.intersection(ListOfOutputGroupSchema, z.any()).exactOptional(),
            TimecodeConfig: z
              .intersection(
                TimecodeConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Contains settings used to acquire and adjust timecode information from inputs.',
                  }),
              )
              .exactOptional(),
            VideoDescriptions: z
              .intersection(ListOfVideoDescriptionSchema, z.any())
              .exactOptional(),
          })
          .meta({ description: 'Encoder Settings' })
          .exactOptional(),
        inputAttachments: z
          .array(InputAttachmentSchema)
          .meta({ description: 'Placeholder documentation for __listOfInputAttachment' })
          .exactOptional(),
        inputSpecification: z
          .object({
            Codec: z
              .intersection(InputCodecSchema, z.any().meta({ description: 'Input codec' }))
              .exactOptional(),
            MaximumBitrate: z
              .intersection(
                InputMaximumBitrateSchema,
                z.any().meta({ description: 'Maximum input bitrate, categorized coarsely' }),
              )
              .exactOptional(),
            Resolution: z
              .intersection(
                InputResolutionSchema,
                z.any().meta({ description: 'Input resolution, categorized coarsely' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Placeholder documentation for InputSpecification' })
          .exactOptional(),
        logLevel: z
          .enum(['ERROR', 'WARNING', 'INFO', 'DEBUG', 'DISABLED'])
          .meta({ description: 'The log level the user wants for their channel.' })
          .exactOptional(),
        maintenance: z
          .object({
            MaintenanceDay: z
              .intersection(
                MaintenanceDaySchema,
                z
                  .any()
                  .meta({
                    description:
                      'Choose one day of the week for maintenance. The chosen day is used for all future maintenance windows.',
                  }),
              )
              .exactOptional(),
            MaintenanceStartTime: z
              .intersection(
                StringPattern010920300Schema,
                z
                  .any()
                  .meta({
                    description:
                      'Choose the hour that maintenance will start. The chosen time is used for all future maintenance windows.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Placeholder documentation for MaintenanceCreateSettings' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        requestId: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        reserved: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        roleArn: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'Placeholder documentation for Tags' })
          .exactOptional(),
        vpc: z
          .object({
            PublicAddressAllocationIds: z
              .intersection(
                ListOfStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'List of public address allocation ids to associate with ENIs that will be created in Output VPC.\nMust specify one for SINGLE_PIPELINE, two for STANDARD channels\n',
                  }),
              )
              .exactOptional(),
            SecurityGroupIds: z
              .intersection(
                ListOfStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of up to 5 EC2 VPC security group IDs to attach to the Output VPC network interfaces.\nIf none are specified then the VPC default security group will be used\n',
                  }),
              )
              .exactOptional(),
            SubnetIds: z
              .intersection(
                ListOfStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of VPC subnet IDs from the same VPC.\nIf STANDARD channel, subnet IDs must be mapped to two unique availability zones (AZ).\n',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The properties for a private VPC Output\nWhen this property is specified, the output egress addresses will be created in a user specified VPC\n',
          })
          .exactOptional(),
      }),
    )
    .output(CreateChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdInputs: t.procedure
    .input(
      z.object({
        maxResults: z
          .int()
          .min(1)
          .max(1000)
          .meta({ description: 'Placeholder documentation for MaxResults' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListInputsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdInputs: t.procedure
    .input(
      z.object({
        destinations: z
          .array(InputDestinationRequestSchema)
          .meta({ description: 'Placeholder documentation for __listOfInputDestinationRequest' })
          .exactOptional(),
        inputDevices: z
          .array(InputDeviceSettingsSchema)
          .meta({ description: 'Placeholder documentation for __listOfInputDeviceSettings' })
          .exactOptional(),
        inputSecurityGroups: z
          .array(StringSchema)
          .meta({ description: 'Placeholder documentation for __listOf__string' })
          .exactOptional(),
        mediaConnectFlows: z
          .array(MediaConnectFlowRequestSchema)
          .meta({ description: 'Placeholder documentation for __listOfMediaConnectFlowRequest' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        requestId: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        roleArn: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        sources: z
          .array(InputSourceRequestSchema)
          .meta({ description: 'Placeholder documentation for __listOfInputSourceRequest' })
          .exactOptional(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'Placeholder documentation for Tags' })
          .exactOptional(),
        type: z
          .enum([
            'UDP_PUSH',
            'RTP_PUSH',
            'RTMP_PUSH',
            'RTMP_PULL',
            'URL_PULL',
            'MP4_FILE',
            'MEDIACONNECT',
            'INPUT_DEVICE',
            'AWS_CDI',
            'TS_FILE',
          ])
          .meta({
            description: 'The different types of inputs that AWS Elemental MediaLive supports.',
          })
          .exactOptional(),
        vpc: z
          .object({
            SecurityGroupIds: z
              .intersection(
                ListOfStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of up to 5 EC2 VPC security group IDs to attach to the Input VPC network interfaces.\nRequires subnetIds. If none are specified then the VPC default security group will be used.\n',
                  }),
              )
              .exactOptional(),
            SubnetIds: z
              .intersection(
                ListOfStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of 2 VPC subnet IDs from the same VPC.\nSubnet IDs must be mapped to two unique availability zones (AZ).\n',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Settings for a private VPC Input.\nWhen this property is specified, the input destination addresses will be created in a VPC rather than with public Internet addresses.\nThis property requires setting the roleArn property on Input creation.\nNot compatible with the inputSecurityGroups property.\n',
          })
          .exactOptional(),
      }),
    )
    .output(CreateInputResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdInputSecurityGroups: t.procedure
    .input(
      z.object({
        maxResults: z
          .int()
          .min(1)
          .max(1000)
          .meta({ description: 'Placeholder documentation for MaxResults' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListInputSecurityGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdInputSecurityGroups: t.procedure
    .input(
      z.object({
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'Placeholder documentation for Tags' })
          .exactOptional(),
        whitelistRules: z
          .array(InputWhitelistRuleCidrSchema)
          .meta({ description: 'Placeholder documentation for __listOfInputWhitelistRuleCidr' })
          .exactOptional(),
      }),
    )
    .output(CreateInputSecurityGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdMultiplexes: t.procedure
    .input(
      z.object({
        maxResults: z
          .int()
          .min(1)
          .max(1000)
          .meta({ description: 'Placeholder documentation for MaxResults' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListMultiplexesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdMultiplexes: t.procedure
    .input(
      z.object({
        availabilityZones: z
          .array(StringSchema)
          .meta({ description: 'Placeholder documentation for __listOf__string' }),
        multiplexSettings: z
          .object({
            MaximumVideoBufferDelayMilliseconds: z
              .intersection(
                IntegerMin800Max3000Schema,
                z.any().meta({ description: 'Maximum video buffer delay in milliseconds.' }),
              )
              .exactOptional(),
            TransportStreamBitrate: z
              .intersection(
                IntegerMin1000000Max100000000Schema,
                z.any().meta({ description: 'Transport stream bit rate.' }),
              )
              .exactOptional(),
            TransportStreamId: z
              .intersection(
                IntegerMin0Max65535Schema,
                z.any().meta({ description: 'Transport stream ID.' }),
              )
              .exactOptional(),
            TransportStreamReservedBitrate: z
              .intersection(
                IntegerMin0Max100000000Schema,
                z.any().meta({ description: 'Transport stream reserved bit rate.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains configuration for a Multiplex event' }),
        name: z.string().meta({ description: 'Placeholder documentation for __string' }),
        requestId: z.string().meta({ description: 'Placeholder documentation for __string' }),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'Placeholder documentation for Tags' })
          .exactOptional(),
      }),
    )
    .output(CreateMultiplexResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdMultiplexesMultiplexIdPrograms: t.procedure
    .input(
      z.object({
        maxResults: z
          .int()
          .min(1)
          .max(1000)
          .meta({ description: 'Placeholder documentation for MaxResults' })
          .exactOptional(),
        multiplexId: z.string().meta({ description: 'Placeholder documentation for __string' }),
        nextToken: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListMultiplexProgramsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdMultiplexesMultiplexIdPrograms: t.procedure
    .input(
      z.object({
        multiplexId: z.string().meta({ description: 'Placeholder documentation for __string' }),
        multiplexProgramSettings: z
          .object({
            PreferredChannelPipeline: z
              .intersection(
                PreferredChannelPipelineSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Indicates which pipeline is preferred by the multiplex for program ingest.',
                  }),
              )
              .exactOptional(),
            ProgramNumber: z
              .intersection(
                IntegerMin0Max65535Schema,
                z.any().meta({ description: 'Unique program number.' }),
              )
              .exactOptional(),
            ServiceDescriptor: z
              .intersection(
                MultiplexProgramServiceDescriptorSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Transport stream service descriptor configuration for the Multiplex program.',
                  }),
              )
              .exactOptional(),
            VideoSettings: z
              .intersection(
                MultiplexVideoSettingsSchema,
                z.any().meta({ description: 'Program video settings configuration.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Multiplex Program settings configuration.' }),
        programName: z.string().meta({ description: 'Placeholder documentation for __string' }),
        requestId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    )
    .output(CreateMultiplexProgramResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdInputsInputIdPartners: t.procedure
    .input(
      z.object({
        inputId: z.string().meta({ description: 'Placeholder documentation for __string' }),
        requestId: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'Placeholder documentation for Tags' })
          .exactOptional(),
      }),
    )
    .output(CreatePartnerInputResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdTagsResourceArn: t.procedure
    .input(
      z.object({
        'resource-arn': z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    )
    .output(ListTagsForResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdTagsResourceArn: t.procedure
    .input(
      z.object({
        'resource-arn': z.string().meta({ description: 'Placeholder documentation for __string' }),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'Placeholder documentation for Tags' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdChannelsChannelId: t.procedure
    .input(
      z.object({
        channelId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    )
    .output(DescribeChannelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProdChannelsChannelId: t.procedure
    .input(
      z.object({
        channelId: z.string().meta({ description: 'Placeholder documentation for __string' }),
        cdiInputSpecification: z
          .object({
            Resolution: z
              .intersection(
                CdiInputResolutionSchema,
                z.any().meta({ description: 'Maximum CDI input resolution' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Placeholder documentation for CdiInputSpecification' })
          .exactOptional(),
        destinations: z
          .array(OutputDestinationSchema)
          .meta({ description: 'Placeholder documentation for __listOfOutputDestination' })
          .exactOptional(),
        encoderSettings: z
          .object({
            AudioDescriptions: z
              .intersection(ListOfAudioDescriptionSchema, z.any())
              .exactOptional(),
            AvailBlanking: z
              .intersection(
                AvailBlankingSchema,
                z.any().meta({ description: 'Settings for ad avail blanking.' }),
              )
              .exactOptional(),
            AvailConfiguration: z
              .intersection(
                AvailConfigurationSchema,
                z
                  .any()
                  .meta({
                    description: 'Event-wide configuration settings for ad avail insertion.',
                  }),
              )
              .exactOptional(),
            BlackoutSlate: z
              .intersection(
                BlackoutSlateSchema,
                z.any().meta({ description: 'Settings for blackout slate.' }),
              )
              .exactOptional(),
            CaptionDescriptions: z
              .intersection(
                ListOfCaptionDescriptionSchema,
                z.any().meta({ description: 'Settings for caption decriptions' }),
              )
              .exactOptional(),
            FeatureActivations: z
              .intersection(
                FeatureActivationsSchema,
                z.any().meta({ description: 'Feature Activations' }),
              )
              .exactOptional(),
            GlobalConfiguration: z
              .intersection(
                GlobalConfigurationSchema,
                z
                  .any()
                  .meta({
                    description: 'Configuration settings that apply to the event as a whole.',
                  }),
              )
              .exactOptional(),
            MotionGraphicsConfiguration: z
              .intersection(
                MotionGraphicsConfigurationSchema,
                z.any().meta({ description: 'Settings for motion graphics.' }),
              )
              .exactOptional(),
            NielsenConfiguration: z
              .intersection(
                NielsenConfigurationSchema,
                z.any().meta({ description: 'Nielsen configuration settings.' }),
              )
              .exactOptional(),
            OutputGroups: z.intersection(ListOfOutputGroupSchema, z.any()).exactOptional(),
            TimecodeConfig: z
              .intersection(
                TimecodeConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Contains settings used to acquire and adjust timecode information from inputs.',
                  }),
              )
              .exactOptional(),
            VideoDescriptions: z
              .intersection(ListOfVideoDescriptionSchema, z.any())
              .exactOptional(),
          })
          .meta({ description: 'Encoder Settings' })
          .exactOptional(),
        inputAttachments: z
          .array(InputAttachmentSchema)
          .meta({ description: 'Placeholder documentation for __listOfInputAttachment' })
          .exactOptional(),
        inputSpecification: z
          .object({
            Codec: z
              .intersection(InputCodecSchema, z.any().meta({ description: 'Input codec' }))
              .exactOptional(),
            MaximumBitrate: z
              .intersection(
                InputMaximumBitrateSchema,
                z.any().meta({ description: 'Maximum input bitrate, categorized coarsely' }),
              )
              .exactOptional(),
            Resolution: z
              .intersection(
                InputResolutionSchema,
                z.any().meta({ description: 'Input resolution, categorized coarsely' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Placeholder documentation for InputSpecification' })
          .exactOptional(),
        logLevel: z
          .enum(['ERROR', 'WARNING', 'INFO', 'DEBUG', 'DISABLED'])
          .meta({ description: 'The log level the user wants for their channel.' })
          .exactOptional(),
        maintenance: z
          .object({
            MaintenanceDay: z
              .intersection(
                MaintenanceDaySchema,
                z
                  .any()
                  .meta({
                    description:
                      'Choose one day of the week for maintenance. The chosen day is used for all future maintenance windows.',
                  }),
              )
              .exactOptional(),
            MaintenanceScheduledDate: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Choose a specific date for maintenance to occur. The chosen date is used for the next maintenance window only.',
                  }),
              )
              .exactOptional(),
            MaintenanceStartTime: z
              .intersection(
                StringPattern010920300Schema,
                z
                  .any()
                  .meta({
                    description:
                      'Choose the hour that maintenance will start. The chosen time is used for all future maintenance windows.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Placeholder documentation for MaintenanceUpdateSettings' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        roleArn: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
      }),
    )
    .output(UpdateChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProdChannelsChannelId: t.procedure
    .input(
      z.object({
        channelId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    )
    .output(DeleteChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdInputsInputId: t.procedure
    .input(
      z.object({
        inputId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    )
    .output(DescribeInputResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProdInputsInputId: t.procedure
    .input(
      z.object({
        inputId: z.string().meta({ description: 'Placeholder documentation for __string' }),
        destinations: z
          .array(InputDestinationRequestSchema)
          .meta({ description: 'Placeholder documentation for __listOfInputDestinationRequest' })
          .exactOptional(),
        inputDevices: z
          .array(InputDeviceRequestSchema)
          .meta({ description: 'Placeholder documentation for __listOfInputDeviceRequest' })
          .exactOptional(),
        inputSecurityGroups: z
          .array(StringSchema)
          .meta({ description: 'Placeholder documentation for __listOf__string' })
          .exactOptional(),
        mediaConnectFlows: z
          .array(MediaConnectFlowRequestSchema)
          .meta({ description: 'Placeholder documentation for __listOfMediaConnectFlowRequest' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        roleArn: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        sources: z
          .array(InputSourceRequestSchema)
          .meta({ description: 'Placeholder documentation for __listOfInputSourceRequest' })
          .exactOptional(),
      }),
    )
    .output(UpdateInputResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProdInputsInputId: t.procedure
    .input(
      z.object({
        inputId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    )
    .output(DeleteInputResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdInputSecurityGroupsInputSecurityGroupId: t.procedure
    .input(
      z.object({
        inputSecurityGroupId: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' }),
      }),
    )
    .output(DescribeInputSecurityGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProdInputSecurityGroupsInputSecurityGroupId: t.procedure
    .input(
      z.object({
        inputSecurityGroupId: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' }),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'Placeholder documentation for Tags' })
          .exactOptional(),
        whitelistRules: z
          .array(InputWhitelistRuleCidrSchema)
          .meta({ description: 'Placeholder documentation for __listOfInputWhitelistRuleCidr' })
          .exactOptional(),
      }),
    )
    .output(UpdateInputSecurityGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProdInputSecurityGroupsInputSecurityGroupId: t.procedure
    .input(
      z.object({
        inputSecurityGroupId: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' }),
      }),
    )
    .output(DeleteInputSecurityGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdMultiplexesMultiplexId: t.procedure
    .input(
      z.object({
        multiplexId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    )
    .output(DescribeMultiplexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProdMultiplexesMultiplexId: t.procedure
    .input(
      z.object({
        multiplexId: z.string().meta({ description: 'Placeholder documentation for __string' }),
        multiplexSettings: z
          .object({
            MaximumVideoBufferDelayMilliseconds: z
              .intersection(
                IntegerMin800Max3000Schema,
                z.any().meta({ description: 'Maximum video buffer delay in milliseconds.' }),
              )
              .exactOptional(),
            TransportStreamBitrate: z
              .intersection(
                IntegerMin1000000Max100000000Schema,
                z.any().meta({ description: 'Transport stream bit rate.' }),
              )
              .exactOptional(),
            TransportStreamId: z
              .intersection(
                IntegerMin0Max65535Schema,
                z.any().meta({ description: 'Transport stream ID.' }),
              )
              .exactOptional(),
            TransportStreamReservedBitrate: z
              .intersection(
                IntegerMin0Max100000000Schema,
                z.any().meta({ description: 'Transport stream reserved bit rate.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains configuration for a Multiplex event' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
      }),
    )
    .output(UpdateMultiplexResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProdMultiplexesMultiplexId: t.procedure
    .input(
      z.object({
        multiplexId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    )
    .output(DeleteMultiplexResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdMultiplexesMultiplexIdProgramsProgramName: t.procedure
    .input(
      z.object({
        multiplexId: z.string().meta({ description: 'Placeholder documentation for __string' }),
        programName: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    )
    .output(DescribeMultiplexProgramResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProdMultiplexesMultiplexIdProgramsProgramName: t.procedure
    .input(
      z.object({
        multiplexId: z.string().meta({ description: 'Placeholder documentation for __string' }),
        programName: z.string().meta({ description: 'Placeholder documentation for __string' }),
        multiplexProgramSettings: z
          .object({
            PreferredChannelPipeline: z
              .intersection(
                PreferredChannelPipelineSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Indicates which pipeline is preferred by the multiplex for program ingest.',
                  }),
              )
              .exactOptional(),
            ProgramNumber: z
              .intersection(
                IntegerMin0Max65535Schema,
                z.any().meta({ description: 'Unique program number.' }),
              )
              .exactOptional(),
            ServiceDescriptor: z
              .intersection(
                MultiplexProgramServiceDescriptorSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Transport stream service descriptor configuration for the Multiplex program.',
                  }),
              )
              .exactOptional(),
            VideoSettings: z
              .intersection(
                MultiplexVideoSettingsSchema,
                z.any().meta({ description: 'Program video settings configuration.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Multiplex Program settings configuration.' })
          .exactOptional(),
      }),
    )
    .output(UpdateMultiplexProgramResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProdMultiplexesMultiplexIdProgramsProgramName: t.procedure
    .input(
      z.object({
        multiplexId: z.string().meta({ description: 'Placeholder documentation for __string' }),
        programName: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    )
    .output(DeleteMultiplexProgramResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdReservationsReservationId: t.procedure
    .input(
      z.object({
        reservationId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    )
    .output(DescribeReservationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProdReservationsReservationId: t.procedure
    .input(
      z.object({
        reservationId: z.string().meta({ description: 'Placeholder documentation for __string' }),
        name: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        renewalSettings: z
          .object({
            AutomaticRenewal: z
              .intersection(
                ReservationAutomaticRenewalSchema,
                z.any().meta({ description: 'Automatic renewal status for the reservation' }),
              )
              .exactOptional(),
            RenewalCount: z
              .intersection(
                IntegerMin1Schema,
                z.any().meta({ description: 'Count for the reservation renewal' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The Renewal settings for Reservations' })
          .exactOptional(),
      }),
    )
    .output(UpdateReservationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProdReservationsReservationId: t.procedure
    .input(
      z.object({
        reservationId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    )
    .output(DeleteReservationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProdTagsResourceArnTagKeys: t.procedure
    .input(
      z.object({
        'resource-arn': z.string().meta({ description: 'Placeholder documentation for __string' }),
        tagKeys: z
          .array(StringSchema)
          .meta({ description: 'Placeholder documentation for __listOf__string' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdInputDevicesInputDeviceId: t.procedure
    .input(
      z.object({
        inputDeviceId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    )
    .output(DescribeInputDeviceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProdInputDevicesInputDeviceId: t.procedure
    .input(
      z.object({
        inputDeviceId: z.string().meta({ description: 'Placeholder documentation for __string' }),
        hdDeviceSettings: z
          .object({
            ConfiguredInput: z
              .intersection(
                InputDeviceConfiguredInputSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The input source that you want to use. If the device has a source connected to only one of its input ports, or if you don't care which source the device sends, specify Auto. If the device has sources connected to both its input ports, and you want to use a specific source, specify the source.",
                  }),
              )
              .exactOptional(),
            MaxBitrate: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The maximum bitrate in bits per second. Set a value here to throttle the bitrate of the source video.',
                  }),
              )
              .exactOptional(),
            LatencyMs: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description: "The Link device's buffer size (latency) in milliseconds (ms).",
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Configurable settings for the input device.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        uhdDeviceSettings: z
          .object({
            ConfiguredInput: z
              .intersection(
                InputDeviceConfiguredInputSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The input source that you want to use. If the device has a source connected to only one of its input ports, or if you don't care which source the device sends, specify Auto. If the device has sources connected to both its input ports, and you want to use a specific source, specify the source.",
                  }),
              )
              .exactOptional(),
            MaxBitrate: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The maximum bitrate in bits per second. Set a value here to throttle the bitrate of the source video.',
                  }),
              )
              .exactOptional(),
            LatencyMs: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description: "The Link device's buffer size (latency) in milliseconds (ms).",
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Configurable settings for the input device.' })
          .exactOptional(),
      }),
    )
    .output(UpdateInputDeviceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdInputDevicesInputDeviceIdThumbnailDataAccept: t.procedure
    .input(
      z.object({
        inputDeviceId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    )
    .output(DescribeInputDeviceThumbnailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdOfferingsOfferingId: t.procedure
    .input(
      z.object({
        offeringId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    )
    .output(DescribeOfferingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdInputDeviceTransfersTransferType: t.procedure
    .input(
      z.object({
        maxResults: z
          .int()
          .min(1)
          .max(1000)
          .meta({ description: 'Placeholder documentation for MaxResults' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        transferType: z.string().meta({ description: 'Placeholder documentation for __string' }),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListInputDeviceTransfersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdInputDevices: t.procedure
    .input(
      z.object({
        maxResults: z
          .int()
          .min(1)
          .max(1000)
          .meta({ description: 'Placeholder documentation for MaxResults' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListInputDevicesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdOfferings: t.procedure
    .input(
      z.object({
        channelClass: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        channelConfiguration: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        codec: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        duration: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        maxResults: z
          .int()
          .min(1)
          .max(1000)
          .meta({ description: 'Placeholder documentation for MaxResults' })
          .exactOptional(),
        maximumBitrate: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        maximumFramerate: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        resolution: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        resourceType: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        specialFeature: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        videoQuality: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListOfferingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdReservations: t.procedure
    .input(
      z.object({
        channelClass: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        codec: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        maxResults: z
          .int()
          .min(1)
          .max(1000)
          .meta({ description: 'Placeholder documentation for MaxResults' })
          .exactOptional(),
        maximumBitrate: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        maximumFramerate: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        resolution: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        resourceType: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        specialFeature: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        videoQuality: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListReservationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdOfferingsOfferingIdPurchase: t.procedure
    .input(
      z.object({
        offeringId: z.string().meta({ description: 'Placeholder documentation for __string' }),
        count: z.int().min(1).meta({ description: 'Placeholder documentation for __integerMin1' }),
        name: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        renewalSettings: z
          .object({
            AutomaticRenewal: z
              .intersection(
                ReservationAutomaticRenewalSchema,
                z.any().meta({ description: 'Automatic renewal status for the reservation' }),
              )
              .exactOptional(),
            RenewalCount: z
              .intersection(
                IntegerMin1Schema,
                z.any().meta({ description: 'Count for the reservation renewal' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The Renewal settings for Reservations' })
          .exactOptional(),
        requestId: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        start: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'Placeholder documentation for Tags' })
          .exactOptional(),
      }),
    )
    .output(PurchaseOfferingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdInputDevicesInputDeviceIdReboot: t.procedure
    .input(
      z.object({
        inputDeviceId: z.string().meta({ description: 'Placeholder documentation for __string' }),
        force: z
          .enum(['NO', 'YES'])
          .meta({ description: 'Whether or not to force reboot the input device.' })
          .exactOptional(),
      }),
    )
    .output(RebootInputDeviceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdInputDevicesInputDeviceIdReject: t.procedure
    .input(
      z.object({
        inputDeviceId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    )
    .output(RejectInputDeviceTransferResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdChannelsChannelIdStart: t.procedure
    .input(
      z.object({
        channelId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    )
    .output(StartChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdInputDevicesInputDeviceIdStartInputDeviceMaintenanceWindow: t.procedure
    .input(
      z.object({
        inputDeviceId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    )
    .output(StartInputDeviceMaintenanceWindowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdMultiplexesMultiplexIdStart: t.procedure
    .input(
      z.object({
        multiplexId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    )
    .output(StartMultiplexResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdChannelsChannelIdStop: t.procedure
    .input(
      z.object({
        channelId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    )
    .output(StopChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdMultiplexesMultiplexIdStop: t.procedure
    .input(
      z.object({
        multiplexId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      }),
    )
    .output(StopMultiplexResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdInputDevicesInputDeviceIdTransfer: t.procedure
    .input(
      z.object({
        inputDeviceId: z.string().meta({ description: 'Placeholder documentation for __string' }),
        targetCustomerId: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        targetRegion: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
        transferMessage: z
          .string()
          .meta({ description: 'Placeholder documentation for __string' })
          .exactOptional(),
      }),
    )
    .output(TransferInputDeviceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProdChannelsChannelIdChannelClass: t.procedure
    .input(
      z.object({
        channelId: z.string().meta({ description: 'Placeholder documentation for __string' }),
        channelClass: z
          .enum(['STANDARD', 'SINGLE_PIPELINE'])
          .meta({
            description:
              'A standard channel has two encoding pipelines and a single pipeline channel only has one.',
          }),
        destinations: z
          .array(OutputDestinationSchema)
          .meta({ description: 'Placeholder documentation for __listOfOutputDestination' })
          .exactOptional(),
      }),
    )
    .output(UpdateChannelClassResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
