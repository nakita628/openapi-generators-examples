import { os } from '@orpc/server'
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

export const postProdInputDevicesInputDeviceIdAccept = os
  .route({
    method: 'POST',
    path: '/prod/inputDevices/{inputDeviceId}/accept',
    description:
      'Accept an incoming input device transfer. The ownership of the device will transfer to your AWS account.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      inputDeviceId: z.string().meta({ description: 'Placeholder documentation for __string' }),
    }),
  )
  .output(AcceptInputDeviceTransferResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProdBatchDelete = os
  .route({
    method: 'POST',
    path: '/prod/batch/delete',
    description: 'Starts delete of resources.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProdBatchStart = os
  .route({
    method: 'POST',
    path: '/prod/batch/start',
    description: 'Starts existing resources',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProdBatchStop = os
  .route({
    method: 'POST',
    path: '/prod/batch/stop',
    description: 'Stops running resources',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProdChannelsChannelIdSchedule = os
  .route({
    method: 'GET',
    path: '/prod/channels/{channelId}/schedule',
    description: 'Get a channel schedule',
    successDescription: 'Success',
  })
  .input(
    z.object({
      channelId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProdChannelsChannelIdSchedule = os
  .route({
    method: 'PUT',
    path: '/prod/channels/{channelId}/schedule',
    description: 'Update a channel schedule',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProdChannelsChannelIdSchedule = os
  .route({
    method: 'DELETE',
    path: '/prod/channels/{channelId}/schedule',
    description: 'Delete all schedule actions on a channel.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      channelId: z.string().meta({ description: 'Placeholder documentation for __string' }),
    }),
  )
  .output(DeleteScheduleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProdInputDevicesInputDeviceIdCancel = os
  .route({
    method: 'POST',
    path: '/prod/inputDevices/{inputDeviceId}/cancel',
    description: 'Cancel an input device transfer that you have requested.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      inputDeviceId: z.string().meta({ description: 'Placeholder documentation for __string' }),
    }),
  )
  .output(CancelInputDeviceTransferResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProdClaimDevice = os
  .route({
    method: 'POST',
    path: '/prod/claimDevice',
    description:
      'Send a request to claim an AWS Elemental device that you have purchased from a third-party vendor. After the request succeeds, you will own the device.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z
        .string()
        .meta({ description: 'Placeholder documentation for __string' })
        .exactOptional(),
    }),
  )
  .output(ClaimDeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProdChannels = os
  .route({
    method: 'GET',
    path: '/prod/channels',
    description: 'Produces list of channels that have been created',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProdChannels = os
  .route({
    method: 'POST',
    path: '/prod/channels',
    description: 'Creates a new channel',
    successStatus: 201,
    successDescription: 'Success',
  })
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
          AudioDescriptions: z.intersection(ListOfAudioDescriptionSchema, z.any()).exactOptional(),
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
                .meta({ description: 'Event-wide configuration settings for ad avail insertion.' }),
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
          VideoDescriptions: z.intersection(ListOfVideoDescriptionSchema, z.any()).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProdInputs = os
  .route({
    method: 'GET',
    path: '/prod/inputs',
    description: 'Produces list of inputs that have been created',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProdInputs = os
  .route({
    method: 'POST',
    path: '/prod/inputs',
    description: 'Create an input',
    successStatus: 201,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProdInputSecurityGroups = os
  .route({
    method: 'GET',
    path: '/prod/inputSecurityGroups',
    description: 'Produces a list of Input Security Groups for an account',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProdInputSecurityGroups = os
  .route({
    method: 'POST',
    path: '/prod/inputSecurityGroups',
    description: 'Creates a Input Security Group',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProdMultiplexes = os
  .route({
    method: 'GET',
    path: '/prod/multiplexes',
    description: 'Retrieve a list of the existing multiplexes.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProdMultiplexes = os
  .route({
    method: 'POST',
    path: '/prod/multiplexes',
    description: 'Create a new multiplex.',
    successStatus: 201,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProdMultiplexesMultiplexIdPrograms = os
  .route({
    method: 'GET',
    path: '/prod/multiplexes/{multiplexId}/programs',
    description: 'List the programs that currently exist for a specific multiplex.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      multiplexId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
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
  .output(ListMultiplexProgramsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProdMultiplexesMultiplexIdPrograms = os
  .route({
    method: 'POST',
    path: '/prod/multiplexes/{multiplexId}/programs',
    description: 'Create a new program in the multiplex.',
    successStatus: 201,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProdInputsInputIdPartners = os
  .route({
    method: 'POST',
    path: '/prod/inputs/{inputId}/partners',
    description: 'Create a partner input',
    successStatus: 201,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProdTagsResourceArn = os
  .route({
    method: 'GET',
    path: '/prod/tags/{resource-arn}',
    description: 'Produces list of tags that have been created for a resource',
    successDescription: 'Success',
  })
  .input(
    z.object({
      'resource-arn': z.string().meta({ description: 'Placeholder documentation for __string' }),
    }),
  )
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProdTagsResourceArn = os
  .route({
    method: 'POST',
    path: '/prod/tags/{resource-arn}',
    description: 'Create tags for a resource',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      'resource-arn': z.string().meta({ description: 'Placeholder documentation for __string' }),
      tags: z
        .record(z.string(), StringSchema)
        .meta({ description: 'Placeholder documentation for Tags' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProdChannelsChannelId = os
  .route({
    method: 'GET',
    path: '/prod/channels/{channelId}',
    description: 'Gets details about a channel',
    successDescription: 'Success',
  })
  .input(
    z.object({
      channelId: z.string().meta({ description: 'Placeholder documentation for __string' }),
    }),
  )
  .output(DescribeChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProdChannelsChannelId = os
  .route({
    method: 'PUT',
    path: '/prod/channels/{channelId}',
    description: 'Updates a channel.',
    successDescription: 'Success',
  })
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
          AudioDescriptions: z.intersection(ListOfAudioDescriptionSchema, z.any()).exactOptional(),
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
                .meta({ description: 'Event-wide configuration settings for ad avail insertion.' }),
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
          VideoDescriptions: z.intersection(ListOfVideoDescriptionSchema, z.any()).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProdChannelsChannelId = os
  .route({
    method: 'DELETE',
    path: '/prod/channels/{channelId}',
    description: 'Starts deletion of channel. The associated outputs are also deleted.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      channelId: z.string().meta({ description: 'Placeholder documentation for __string' }),
    }),
  )
  .output(DeleteChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProdInputsInputId = os
  .route({
    method: 'GET',
    path: '/prod/inputs/{inputId}',
    description: 'Produces details about an input',
    successDescription: 'Success',
  })
  .input(
    z.object({
      inputId: z.string().meta({ description: 'Placeholder documentation for __string' }),
    }),
  )
  .output(DescribeInputResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProdInputsInputId = os
  .route({
    method: 'PUT',
    path: '/prod/inputs/{inputId}',
    description: 'Updates an input.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProdInputsInputId = os
  .route({
    method: 'DELETE',
    path: '/prod/inputs/{inputId}',
    description: 'Deletes the input end point',
    successDescription: 'Success',
  })
  .input(
    z.object({
      inputId: z.string().meta({ description: 'Placeholder documentation for __string' }),
    }),
  )
  .output(DeleteInputResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProdInputSecurityGroupsInputSecurityGroupId = os
  .route({
    method: 'GET',
    path: '/prod/inputSecurityGroups/{inputSecurityGroupId}',
    description: 'Produces a summary of an Input Security Group',
    successDescription: 'Success',
  })
  .input(
    z.object({
      inputSecurityGroupId: z
        .string()
        .meta({ description: 'Placeholder documentation for __string' }),
    }),
  )
  .output(DescribeInputSecurityGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProdInputSecurityGroupsInputSecurityGroupId = os
  .route({
    method: 'PUT',
    path: '/prod/inputSecurityGroups/{inputSecurityGroupId}',
    description: "Update an Input Security Group's Whilelists.",
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProdInputSecurityGroupsInputSecurityGroupId = os
  .route({
    method: 'DELETE',
    path: '/prod/inputSecurityGroups/{inputSecurityGroupId}',
    description: 'Deletes an Input Security Group',
    successDescription: 'Success',
  })
  .input(
    z.object({
      inputSecurityGroupId: z
        .string()
        .meta({ description: 'Placeholder documentation for __string' }),
    }),
  )
  .output(DeleteInputSecurityGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProdMultiplexesMultiplexId = os
  .route({
    method: 'GET',
    path: '/prod/multiplexes/{multiplexId}',
    description: 'Gets details about a multiplex.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      multiplexId: z.string().meta({ description: 'Placeholder documentation for __string' }),
    }),
  )
  .output(DescribeMultiplexResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProdMultiplexesMultiplexId = os
  .route({
    method: 'PUT',
    path: '/prod/multiplexes/{multiplexId}',
    description: 'Updates a multiplex.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProdMultiplexesMultiplexId = os
  .route({
    method: 'DELETE',
    path: '/prod/multiplexes/{multiplexId}',
    description: 'Delete a multiplex. The multiplex must be idle.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    z.object({
      multiplexId: z.string().meta({ description: 'Placeholder documentation for __string' }),
    }),
  )
  .output(DeleteMultiplexResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProdMultiplexesMultiplexIdProgramsProgramName = os
  .route({
    method: 'GET',
    path: '/prod/multiplexes/{multiplexId}/programs/{programName}',
    description: 'Get the details for a program in a multiplex.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      multiplexId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      programName: z.string().meta({ description: 'Placeholder documentation for __string' }),
    }),
  )
  .output(DescribeMultiplexProgramResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProdMultiplexesMultiplexIdProgramsProgramName = os
  .route({
    method: 'PUT',
    path: '/prod/multiplexes/{multiplexId}/programs/{programName}',
    description: 'Update a program in a multiplex.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProdMultiplexesMultiplexIdProgramsProgramName = os
  .route({
    method: 'DELETE',
    path: '/prod/multiplexes/{multiplexId}/programs/{programName}',
    description: 'Delete a program from a multiplex.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      multiplexId: z.string().meta({ description: 'Placeholder documentation for __string' }),
      programName: z.string().meta({ description: 'Placeholder documentation for __string' }),
    }),
  )
  .output(DeleteMultiplexProgramResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProdReservationsReservationId = os
  .route({
    method: 'GET',
    path: '/prod/reservations/{reservationId}',
    description: 'Get details for a reservation.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      reservationId: z.string().meta({ description: 'Placeholder documentation for __string' }),
    }),
  )
  .output(DescribeReservationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProdReservationsReservationId = os
  .route({
    method: 'PUT',
    path: '/prod/reservations/{reservationId}',
    description: 'Update reservation.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProdReservationsReservationId = os
  .route({
    method: 'DELETE',
    path: '/prod/reservations/{reservationId}',
    description: 'Delete an expired reservation.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      reservationId: z.string().meta({ description: 'Placeholder documentation for __string' }),
    }),
  )
  .output(DeleteReservationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProdTagsResourceArnTagKeys = os
  .route({
    method: 'DELETE',
    path: '/prod/tags/{resource-arn}#tagKeys',
    description: 'Removes tags for a resource',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      'resource-arn': z.string().meta({ description: 'Placeholder documentation for __string' }),
      tagKeys: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StringSchema),
        )
        .meta({ description: 'Placeholder documentation for __listOf__string' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProdInputDevicesInputDeviceId = os
  .route({
    method: 'GET',
    path: '/prod/inputDevices/{inputDeviceId}',
    description: 'Gets the details for the input device',
    successDescription: 'Success',
  })
  .input(
    z.object({
      inputDeviceId: z.string().meta({ description: 'Placeholder documentation for __string' }),
    }),
  )
  .output(DescribeInputDeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProdInputDevicesInputDeviceId = os
  .route({
    method: 'PUT',
    path: '/prod/inputDevices/{inputDeviceId}',
    description: 'Updates the parameters for the input device.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProdInputDevicesInputDeviceIdThumbnailDataAccept = os
  .route({
    method: 'GET',
    path: '/prod/inputDevices/{inputDeviceId}/thumbnailData#accept',
    description: 'Get the latest thumbnail data for the input device.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      inputDeviceId: z.string().meta({ description: 'Placeholder documentation for __string' }),
    }),
  )
  .output(DescribeInputDeviceThumbnailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProdOfferingsOfferingId = os
  .route({
    method: 'GET',
    path: '/prod/offerings/{offeringId}',
    description: 'Get details for an offering.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      offeringId: z.string().meta({ description: 'Placeholder documentation for __string' }),
    }),
  )
  .output(DescribeOfferingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProdInputDeviceTransfersTransferType = os
  .route({
    method: 'GET',
    path: '/prod/inputDeviceTransfers#transferType',
    description:
      'List input devices that are currently being transferred. List input devices that you are transferring from your AWS account or input devices that another AWS account is transferring to you.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProdInputDevices = os
  .route({
    method: 'GET',
    path: '/prod/inputDevices',
    description: 'List input devices',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProdOfferings = os
  .route({
    method: 'GET',
    path: '/prod/offerings',
    description: 'List offerings available for purchase.',
    successDescription: 'Success',
  })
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
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProdReservations = os
  .route({
    method: 'GET',
    path: '/prod/reservations',
    description: 'List purchased reservations.',
    successDescription: 'Success',
  })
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
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProdOfferingsOfferingIdPurchase = os
  .route({
    method: 'POST',
    path: '/prod/offerings/{offeringId}/purchase',
    description: 'Purchase an offering and create a reservation.',
    successStatus: 201,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProdInputDevicesInputDeviceIdReboot = os
  .route({
    method: 'POST',
    path: '/prod/inputDevices/{inputDeviceId}/reboot',
    description:
      'Send a reboot command to the specified input device. The device will begin rebooting within a few seconds of sending the command. When the reboot is complete, the device’s connection status will change to connected.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProdInputDevicesInputDeviceIdReject = os
  .route({
    method: 'POST',
    path: '/prod/inputDevices/{inputDeviceId}/reject',
    description: 'Reject the transfer of the specified input device to your AWS account.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      inputDeviceId: z.string().meta({ description: 'Placeholder documentation for __string' }),
    }),
  )
  .output(RejectInputDeviceTransferResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProdChannelsChannelIdStart = os
  .route({
    method: 'POST',
    path: '/prod/channels/{channelId}/start',
    description: 'Starts an existing channel',
    successDescription: 'Success',
  })
  .input(
    z.object({
      channelId: z.string().meta({ description: 'Placeholder documentation for __string' }),
    }),
  )
  .output(StartChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProdInputDevicesInputDeviceIdStartInputDeviceMaintenanceWindow = os
  .route({
    method: 'POST',
    path: '/prod/inputDevices/{inputDeviceId}/startInputDeviceMaintenanceWindow',
    description:
      'Start a maintenance window for the specified input device. Starting a maintenance window will give the device up to two hours to install software. If the device was streaming prior to the maintenance, it will resume streaming when the software is fully installed. Devices automatically install updates while they are powered on and their MediaLive channels are stopped. A maintenance window allows you to update a device without having to stop MediaLive channels that use the device. The device must remain powered on and connected to the internet for the duration of the maintenance.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      inputDeviceId: z.string().meta({ description: 'Placeholder documentation for __string' }),
    }),
  )
  .output(StartInputDeviceMaintenanceWindowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProdMultiplexesMultiplexIdStart = os
  .route({
    method: 'POST',
    path: '/prod/multiplexes/{multiplexId}/start',
    description:
      'Start (run) the multiplex. Starting the multiplex does not start the channels. You must explicitly start each channel.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    z.object({
      multiplexId: z.string().meta({ description: 'Placeholder documentation for __string' }),
    }),
  )
  .output(StartMultiplexResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProdChannelsChannelIdStop = os
  .route({
    method: 'POST',
    path: '/prod/channels/{channelId}/stop',
    description: 'Stops a running channel',
    successDescription: 'Success',
  })
  .input(
    z.object({
      channelId: z.string().meta({ description: 'Placeholder documentation for __string' }),
    }),
  )
  .output(StopChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProdMultiplexesMultiplexIdStop = os
  .route({
    method: 'POST',
    path: '/prod/multiplexes/{multiplexId}/stop',
    description:
      "Stops a running multiplex. If the multiplex isn't running, this action has no effect.",
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    z.object({
      multiplexId: z.string().meta({ description: 'Placeholder documentation for __string' }),
    }),
  )
  .output(StopMultiplexResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProdInputDevicesInputDeviceIdTransfer = os
  .route({
    method: 'POST',
    path: '/prod/inputDevices/{inputDeviceId}/transfer',
    description:
      'Start an input device transfer to another AWS account. After you make the request, the other account must accept or reject the transfer.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProdChannelsChannelIdChannelClass = os
  .route({
    method: 'PUT',
    path: '/prod/channels/{channelId}/channelClass',
    description: 'Changes the class of the channel.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
