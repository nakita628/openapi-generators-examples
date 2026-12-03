import * as z from 'zod'

export const AssociateCertificateResponseSchema = z.object({})

export type AssociateCertificateResponseSchema = z.infer<typeof AssociateCertificateResponseSchema>

export const BadRequestExceptionSchema = z.any()

export type BadRequestExceptionSchema = z.infer<typeof BadRequestExceptionSchema>

export const InternalServerErrorExceptionSchema = z.any()

export type InternalServerErrorExceptionSchema = z.infer<typeof InternalServerErrorExceptionSchema>

export const ForbiddenExceptionSchema = z.any()

export type ForbiddenExceptionSchema = z.infer<typeof ForbiddenExceptionSchema>

export const NotFoundExceptionSchema = z.any()

export type NotFoundExceptionSchema = z.infer<typeof NotFoundExceptionSchema>

export const TooManyRequestsExceptionSchema = z.any()

export type TooManyRequestsExceptionSchema = z.infer<typeof TooManyRequestsExceptionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictExceptionSchema = z.infer<typeof ConflictExceptionSchema>

export const CancelJobResponseSchema = z.object({})

export type CancelJobResponseSchema = z.infer<typeof CancelJobResponseSchema>

export const AccelerationModeSchema = z
  .enum(['DISABLED', 'ENABLED', 'PREFERRED'])
  .meta({
    description:
      "Specify whether the service runs your job with accelerated transcoding. Choose DISABLED if you don't want accelerated transcoding. Choose ENABLED if you want your job to run with accelerated transcoding and to fail if your input files or your job settings aren't compatible with accelerated transcoding. Choose PREFERRED if you want your job to run with accelerated transcoding if the job is compatible with the feature and to run at standard speed if it's not.",
  })

export type AccelerationModeSchema = z.infer<typeof AccelerationModeSchema>

export const AccelerationSettingsSchema = z
  .object({
    Mode: z.intersection(
      AccelerationModeSchema,
      z
        .any()
        .meta({
          description:
            'Specify the conditions when the service will run your job with accelerated transcoding.',
        }),
    ),
  })
  .meta({
    description:
      'Accelerated transcoding can significantly speed up jobs with long, visually complex content.',
  })

export type AccelerationSettingsSchema = z.infer<typeof AccelerationSettingsSchema>

export const AccelerationStatusSchema = z
  .enum(['NOT_APPLICABLE', 'IN_PROGRESS', 'ACCELERATED', 'NOT_ACCELERATED'])
  .meta({
    description:
      "Describes whether the current job is running with accelerated transcoding. For jobs that have Acceleration (AccelerationMode) set to DISABLED, AccelerationStatus is always NOT_APPLICABLE. For jobs that have Acceleration (AccelerationMode) set to ENABLED or PREFERRED, AccelerationStatus is one of the other states. AccelerationStatus is IN_PROGRESS initially, while the service determines whether the input files and job settings are compatible with accelerated transcoding. If they are, AcclerationStatus is ACCELERATED. If your input files and job settings aren't compatible with accelerated transcoding, the service either fails your job or runs it without accelerated transcoding, depending on how you set Acceleration (AccelerationMode). When the service runs your job without accelerated transcoding, AccelerationStatus is NOT_ACCELERATED.",
  })

export type AccelerationStatusSchema = z.infer<typeof AccelerationStatusSchema>

export const StringSchema = z.string()

export type StringSchema = z.infer<typeof StringSchema>

export const BillingTagsSourceSchema = z
  .enum(['QUEUE', 'PRESET', 'JOB_TEMPLATE', 'JOB'])
  .meta({
    description:
      'The tag type that AWS Billing and Cost Management will use to sort your AWS Elemental MediaConvert costs on any billing report that you set up.',
  })

export type BillingTagsSourceSchema = z.infer<typeof BillingTagsSourceSchema>

export const TimestampUnixSchema = z.iso.datetime({ offset: true })

export type TimestampUnixSchema = z.infer<typeof TimestampUnixSchema>

export const JobPhaseSchema = z
  .enum(['PROBING', 'TRANSCODING', 'UPLOADING'])
  .meta({ description: "A job's phase can be PROBING, TRANSCODING OR UPLOADING" })

export type JobPhaseSchema = z.infer<typeof JobPhaseSchema>

export const IntegerSchema = z.int()

export type IntegerSchema = z.infer<typeof IntegerSchema>

export const IntegerMinNegative50Max50Schema = z.int().min(-50).max(50)

export type IntegerMinNegative50Max50Schema = z.infer<typeof IntegerMinNegative50Max50Schema>

export const HopDestinationSchema = z
  .object({
    Priority: z
      .intersection(
        IntegerMinNegative50Max50Schema,
        z
          .any()
          .meta({
            description:
              "Optional. When you set up a job to use queue hopping, you can specify a different relative priority for the job in the destination queue. If you don't specify, the relative priority will remain the same as in the previous queue.",
          }),
      )
      .exactOptional(),
    Queue: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "Optional unless the job is submitted on the default queue. When you set up a job to use queue hopping, you can specify a destination queue. This queue cannot be the original queue to which the job is submitted. If the original queue isn't the default queue and you don't specify the destination queue, the job will move to the default queue.",
          }),
      )
      .exactOptional(),
    WaitMinutes: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Required for setting up a job to use queue hopping. Minimum wait time in minutes until the job can hop to the destination queue. Valid range is 1 to 4320 minutes, inclusive.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Optional. Configuration for a destination queue to which the job can hop once a customer-defined minimum wait time has passed.',
  })

export type HopDestinationSchema = z.infer<typeof HopDestinationSchema>

export const ListOfHopDestinationSchema = z.array(HopDestinationSchema)

export type ListOfHopDestinationSchema = z.infer<typeof ListOfHopDestinationSchema>

export const ListOfStringSchema = z.array(StringSchema)

export type ListOfStringSchema = z.infer<typeof ListOfStringSchema>

export const JobMessagesSchema = z
  .object({
    Info: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              "List of messages that are informational only and don't indicate a problem with your job.",
          }),
      )
      .exactOptional(),
    Warning: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description:
              'List of messages that warn about conditions that might cause your job not to run or to fail.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides messages from the service about jobs that you have already successfully submitted.',
  })

export type JobMessagesSchema = z.infer<typeof JobMessagesSchema>

export const VideoDetailSchema = z
  .object({
    HeightInPx: z
      .intersection(IntegerSchema, z.any().meta({ description: 'Height in pixels for the output' }))
      .exactOptional(),
    WidthInPx: z
      .intersection(IntegerSchema, z.any().meta({ description: 'Width in pixels for the output' }))
      .exactOptional(),
  })
  .meta({ description: "Contains details about the output's video stream" })

export type VideoDetailSchema = z.infer<typeof VideoDetailSchema>

export const OutputDetailSchema = z
  .object({
    DurationInMs: z
      .intersection(IntegerSchema, z.any().meta({ description: 'Duration in milliseconds' }))
      .exactOptional(),
    VideoDetails: z
      .intersection(
        VideoDetailSchema,
        z.any().meta({ description: "Contains details about the output's video stream" }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details regarding output' })

export type OutputDetailSchema = z.infer<typeof OutputDetailSchema>

export const ListOfOutputDetailSchema = z.array(OutputDetailSchema)

export type ListOfOutputDetailSchema = z.infer<typeof ListOfOutputDetailSchema>

export const OutputGroupDetailSchema = z
  .object({
    OutputDetails: z
      .intersection(
        ListOfOutputDetailSchema,
        z.any().meta({ description: 'Details about the output' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains details about the output groups specified in the job settings.' })

export type OutputGroupDetailSchema = z.infer<typeof OutputGroupDetailSchema>

export const ListOfOutputGroupDetailSchema = z.array(OutputGroupDetailSchema)

export type ListOfOutputGroupDetailSchema = z.infer<typeof ListOfOutputGroupDetailSchema>

export const QueueTransitionSchema = z
  .object({
    DestinationQueue: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The queue that the job was on after the transition.' }),
      )
      .exactOptional(),
    SourceQueue: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The queue that the job was on before the transition.' }),
      )
      .exactOptional(),
    Timestamp: z
      .intersection(
        TimestampUnixSchema,
        z
          .any()
          .meta({
            description:
              'The time, in Unix epoch format, that the job moved from the source queue to the destination queue.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Description of the source and destination queues between which the job has moved, along with the timestamp of the move',
  })

export type QueueTransitionSchema = z.infer<typeof QueueTransitionSchema>

export const ListOfQueueTransitionSchema = z.array(QueueTransitionSchema)

export type ListOfQueueTransitionSchema = z.infer<typeof ListOfQueueTransitionSchema>

export const IntegerMinNegative1000Max1000Schema = z.int().min(-1000).max(1000)

export type IntegerMinNegative1000Max1000Schema = z.infer<
  typeof IntegerMinNegative1000Max1000Schema
>

export const StringMin14PatternS3BmpBMPPngPNGHttpsBmpBMPPngPNGSchema = z
  .string()
  .regex(
    /^((s3:\/\/(.*?)\.(bmp|BMP|png|PNG))|(https?:\/\/(.*?)\.(bmp|BMP|png|PNG)(\?([^&=]+=[^&]+&)*[^&=]+=[^&]+)?))$/,
  )
  .min(14)

export type StringMin14PatternS3BmpBMPPngPNGHttpsBmpBMPPngPNGSchema = z.infer<
  typeof StringMin14PatternS3BmpBMPPngPNGHttpsBmpBMPPngPNGSchema
>

export const AvailBlankingSchema = z
  .object({
    AvailBlankingImage: z
      .intersection(
        StringMin14PatternS3BmpBMPPngPNGHttpsBmpBMPPngPNGSchema,
        z
          .any()
          .meta({
            description:
              'Blanking image to be used. Leave empty for solid black. Only bmp and png images are supported.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Use ad avail blanking settings to specify your output content during SCTE-35 triggered ad avails. You can blank your video or overlay it with an image. MediaConvert also removes any audio and embedded captions during the ad avail. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/ad-avail-blanking.html.',
  })

export type AvailBlankingSchema = z.infer<typeof AvailBlankingSchema>

export const StringPatternSNManifestConfirmConditionNotificationNSSchema = z
  .string()
  .regex(/^\s*<(.|\n)*ManifestConfirmConditionNotification(.|\n)*>\s*$/)

export type StringPatternSNManifestConfirmConditionNotificationNSSchema = z.infer<
  typeof StringPatternSNManifestConfirmConditionNotificationNSSchema
>

export const EsamManifestConfirmConditionNotificationSchema = z
  .object({
    MccXml: z
      .intersection(
        StringPatternSNManifestConfirmConditionNotificationNSSchema,
        z
          .any()
          .meta({
            description:
              'Provide your ESAM ManifestConfirmConditionNotification XML document inside your JSON job settings. Form the XML document as per OC-SP-ESAM-API-I03-131025. The transcoder will use the Manifest Conditioning instructions in the message that you supply.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'ESAM ManifestConfirmConditionNotification defined by OC-SP-ESAM-API-I03-131025.',
  })

export type EsamManifestConfirmConditionNotificationSchema = z.infer<
  typeof EsamManifestConfirmConditionNotificationSchema
>

export const IntegerMin0Max30000Schema = z.int().min(0).max(30000)

export type IntegerMin0Max30000Schema = z.infer<typeof IntegerMin0Max30000Schema>

export const StringPatternSNSignalProcessingNotificationNSSchema = z
  .string()
  .regex(/^\s*<(.|\n)*SignalProcessingNotification(.|\n)*>\s*$/)

export type StringPatternSNSignalProcessingNotificationNSSchema = z.infer<
  typeof StringPatternSNSignalProcessingNotificationNSSchema
>

export const EsamSignalProcessingNotificationSchema = z
  .object({
    SccXml: z
      .intersection(
        StringPatternSNSignalProcessingNotificationNSSchema,
        z
          .any()
          .meta({
            description:
              "Provide your ESAM SignalProcessingNotification XML document inside your JSON job settings. Form the XML document as per OC-SP-ESAM-API-I03-131025. The transcoder will use the signal processing instructions in the message that you supply. Provide your ESAM SignalProcessingNotification XML document inside your JSON job settings. For your MPEG2-TS file outputs, if you want the service to place SCTE-35 markers at the insertion points you specify in the XML document, you must also enable SCTE-35 ESAM (scte35Esam). Note that you can either specify an ESAM XML document or enable SCTE-35 passthrough. You can't do both.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'ESAM SignalProcessingNotification data defined by OC-SP-ESAM-API-I03-131025.',
  })

export type EsamSignalProcessingNotificationSchema = z.infer<
  typeof EsamSignalProcessingNotificationSchema
>

export const EsamSettingsSchema = z
  .object({
    ManifestConfirmConditionNotification: z
      .intersection(
        EsamManifestConfirmConditionNotificationSchema,
        z
          .any()
          .meta({
            description:
              'Specifies an ESAM ManifestConfirmConditionNotification XML as per OC-SP-ESAM-API-I03-131025. The transcoder uses the manifest conditioning instructions that you provide in the setting MCC XML (mccXml).',
          }),
      )
      .exactOptional(),
    ResponseSignalPreroll: z
      .intersection(
        IntegerMin0Max30000Schema,
        z
          .any()
          .meta({
            description:
              'Specifies the stream distance, in milliseconds, between the SCTE 35 messages that the transcoder places and the splice points that they refer to. If the time between the start of the asset and the SCTE-35 message is less than this value, then the transcoder places the SCTE-35 marker at the beginning of the stream.',
          }),
      )
      .exactOptional(),
    SignalProcessingNotification: z
      .intersection(
        EsamSignalProcessingNotificationSchema,
        z
          .any()
          .meta({
            description:
              'Specifies an ESAM SignalProcessingNotification XML as per OC-SP-ESAM-API-I03-131025. The transcoder uses the signal processing instructions that you provide in the setting SCC XML (sccXml).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Settings for Event Signaling And Messaging (ESAM). If you don't do ad insertion, you can ignore these settings.",
  })

export type EsamSettingsSchema = z.infer<typeof EsamSettingsSchema>

export const CopyProtectionActionSchema = z
  .enum(['PASSTHROUGH', 'STRIP'])
  .meta({
    description:
      'The action to take on copy and redistribution control XDS packets. If you select PASSTHROUGH, packets will not be changed. If you select STRIP, any packets will be removed in output captions.',
  })

export type CopyProtectionActionSchema = z.infer<typeof CopyProtectionActionSchema>

export const VchipActionSchema = z
  .enum(['PASSTHROUGH', 'STRIP'])
  .meta({
    description:
      'The action to take on content advisory XDS packets. If you select PASSTHROUGH, packets will not be changed. If you select STRIP, any packets will be removed in output captions.',
  })

export type VchipActionSchema = z.infer<typeof VchipActionSchema>

export const ExtendedDataServicesSchema = z
  .object({
    CopyProtectionAction: z
      .intersection(
        CopyProtectionActionSchema,
        z
          .any()
          .meta({
            description:
              'The action to take on copy and redistribution control XDS packets. If you select PASSTHROUGH, packets will not be changed. If you select STRIP, any packets will be removed in output captions.',
          }),
      )
      .exactOptional(),
    VchipAction: z
      .intersection(
        VchipActionSchema,
        z
          .any()
          .meta({
            description:
              'The action to take on content advisory XDS packets. If you select PASSTHROUGH, packets will not be changed. If you select STRIP, any packets will be removed in output captions.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'If your source content has EIA-608 Line 21 Data Services, enable this feature to specify what MediaConvert does with the Extended Data Services (XDS) packets. You can choose to pass through XDS packets, or remove them from the output. For more information about XDS, see EIA-608 Line Data Services, section 9.5.1.5 05h Content Advisory.',
  })

export type ExtendedDataServicesSchema = z.infer<typeof ExtendedDataServicesSchema>

export const StringMin1Schema = z.string().min(1)

export type StringMin1Schema = z.infer<typeof StringMin1Schema>

export const ListOfStringMin1Schema = z.array(StringMin1Schema)

export type ListOfStringMin1Schema = z.infer<typeof ListOfStringMin1Schema>

export const AudioSelectorGroupSchema = z
  .object({
    AudioSelectorNames: z
      .intersection(
        ListOfStringMin1Schema,
        z
          .any()
          .meta({
            description:
              'Name of an Audio Selector within the same input to include in the group. Audio selector names are standardized, based on their order within the input (e.g., "Audio Selector 1"). The audio selector name parameter can be repeated to add any number of audio selectors to the group.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Use audio selector groups to combine multiple sidecar audio inputs so that you can assign them to a single output audio tab (AudioDescription). Note that, if you're working with embedded audio, it's simpler to assign multiple input tracks into a single audio selector rather than use an audio selector group.",
  })

export type AudioSelectorGroupSchema = z.infer<typeof AudioSelectorGroupSchema>

export const MapOfAudioSelectorGroupSchema = z.record(z.string(), AudioSelectorGroupSchema)

export type MapOfAudioSelectorGroupSchema = z.infer<typeof MapOfAudioSelectorGroupSchema>

export const AudioDurationCorrectionSchema = z
  .enum(['DISABLED', 'AUTO', 'TRACK', 'FRAME'])
  .meta({
    description:
      'Apply audio timing corrections to help synchronize audio and video in your output. To apply timing corrections, your input must meet the following requirements: * Container: MP4, or MOV, with an accurate time-to-sample (STTS) table. * Audio track: AAC. Choose from the following audio timing correction settings: * Disabled (Default): Apply no correction. * Auto: Recommended for most inputs. MediaConvert analyzes the audio timing in your input and determines which correction setting to use, if needed. * Track: Adjust the duration of each audio frame by a constant amount to align the audio track length with STTS duration. Track-level correction does not affect pitch, and is recommended for tonal audio content such as music. * Frame: Adjust the duration of each audio frame by a variable amount to align audio frames with STTS timestamps. No corrections are made to already-aligned frames. Frame-level correction may affect the pitch of corrected frames, and is recommended for atonal audio content such as speech or percussion.',
  })

export type AudioDurationCorrectionSchema = z.infer<typeof AudioDurationCorrectionSchema>

export const StringMin3Max3PatternAZaZ3Schema = z
  .string()
  .regex(/^[A-Za-z]{3}$/)
  .length(3)

export type StringMin3Max3PatternAZaZ3Schema = z.infer<typeof StringMin3Max3PatternAZaZ3Schema>

export const AudioDefaultSelectionSchema = z
  .enum(['DEFAULT', 'NOT_DEFAULT'])
  .meta({
    description:
      "Enable this setting on one audio selector to set it as the default for the job. The service uses this default for outputs where it can't find the specified input audio. If you don't set a default, those outputs have no audio.",
  })

export type AudioDefaultSelectionSchema = z.infer<typeof AudioDefaultSelectionSchema>

export const StringPatternS3HttpsSchema = z
  .string()
  .regex(/^s3:\/\/([^\/]+\/+)+((([^\/]*)))|^https?:\/\/[^\/].*[^&]$/)

export type StringPatternS3HttpsSchema = z.infer<typeof StringPatternS3HttpsSchema>

export const LanguageCodeSchema = z
  .enum([
    'ENG',
    'SPA',
    'FRA',
    'DEU',
    'GER',
    'ZHO',
    'ARA',
    'HIN',
    'JPN',
    'RUS',
    'POR',
    'ITA',
    'URD',
    'VIE',
    'KOR',
    'PAN',
    'ABK',
    'AAR',
    'AFR',
    'AKA',
    'SQI',
    'AMH',
    'ARG',
    'HYE',
    'ASM',
    'AVA',
    'AVE',
    'AYM',
    'AZE',
    'BAM',
    'BAK',
    'EUS',
    'BEL',
    'BEN',
    'BIH',
    'BIS',
    'BOS',
    'BRE',
    'BUL',
    'MYA',
    'CAT',
    'KHM',
    'CHA',
    'CHE',
    'NYA',
    'CHU',
    'CHV',
    'COR',
    'COS',
    'CRE',
    'HRV',
    'CES',
    'DAN',
    'DIV',
    'NLD',
    'DZO',
    'ENM',
    'EPO',
    'EST',
    'EWE',
    'FAO',
    'FIJ',
    'FIN',
    'FRM',
    'FUL',
    'GLA',
    'GLG',
    'LUG',
    'KAT',
    'ELL',
    'GRN',
    'GUJ',
    'HAT',
    'HAU',
    'HEB',
    'HER',
    'HMO',
    'HUN',
    'ISL',
    'IDO',
    'IBO',
    'IND',
    'INA',
    'ILE',
    'IKU',
    'IPK',
    'GLE',
    'JAV',
    'KAL',
    'KAN',
    'KAU',
    'KAS',
    'KAZ',
    'KIK',
    'KIN',
    'KIR',
    'KOM',
    'KON',
    'KUA',
    'KUR',
    'LAO',
    'LAT',
    'LAV',
    'LIM',
    'LIN',
    'LIT',
    'LUB',
    'LTZ',
    'MKD',
    'MLG',
    'MSA',
    'MAL',
    'MLT',
    'GLV',
    'MRI',
    'MAR',
    'MAH',
    'MON',
    'NAU',
    'NAV',
    'NDE',
    'NBL',
    'NDO',
    'NEP',
    'SME',
    'NOR',
    'NOB',
    'NNO',
    'OCI',
    'OJI',
    'ORI',
    'ORM',
    'OSS',
    'PLI',
    'FAS',
    'POL',
    'PUS',
    'QUE',
    'QAA',
    'RON',
    'ROH',
    'RUN',
    'SMO',
    'SAG',
    'SAN',
    'SRD',
    'SRB',
    'SNA',
    'III',
    'SND',
    'SIN',
    'SLK',
    'SLV',
    'SOM',
    'SOT',
    'SUN',
    'SWA',
    'SSW',
    'SWE',
    'TGL',
    'TAH',
    'TGK',
    'TAM',
    'TAT',
    'TEL',
    'THA',
    'BOD',
    'TIR',
    'TON',
    'TSO',
    'TSN',
    'TUR',
    'TUK',
    'TWI',
    'UIG',
    'UKR',
    'UZB',
    'VEN',
    'VOL',
    'WLN',
    'CYM',
    'FRY',
    'WOL',
    'XHO',
    'YID',
    'YOR',
    'ZHA',
    'ZUL',
    'ORJ',
    'QPC',
    'TNG',
    'SRP',
  ])
  .meta({
    description:
      'Specify the language, using the ISO 639-2 three-letter code listed at https://www.loc.gov/standards/iso639-2/php/code_list.php.',
  })

export type LanguageCodeSchema = z.infer<typeof LanguageCodeSchema>

export const HlsRenditionGroupSettingsSchema = z
  .object({
    RenditionGroupId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Optional. Specify alternative group ID' }),
      )
      .exactOptional(),
    RenditionLanguageCode: z
      .intersection(
        LanguageCodeSchema,
        z
          .any()
          .meta({
            description: 'Optional. Specify ISO 639-2 or ISO 639-3 code in the language property',
          }),
      )
      .exactOptional(),
    RenditionName: z
      .intersection(StringSchema, z.any().meta({ description: 'Optional. Specify media name' }))
      .exactOptional(),
  })
  .meta({
    description:
      'Settings specific to audio sources in an HLS alternate rendition group. Specify the properties (renditionGroupId, renditionName or renditionLanguageCode) to identify the unique audio track among the alternative rendition groups present in the HLS manifest. If no unique track is found, or multiple tracks match the properties provided, the job fails. If no properties in hlsRenditionGroupSettings are specified, the default audio track within the video segment is chosen. If there is no audio within video segment, the alternative audio with DEFAULT=YES is chosen instead.',
  })

export type HlsRenditionGroupSettingsSchema = z.infer<typeof HlsRenditionGroupSettingsSchema>

export const IntegerMinNegative2147483648Max2147483647Schema = z
  .int()
  .min(-2147483648)
  .max(2147483647)

export type IntegerMinNegative2147483648Max2147483647Schema = z.infer<
  typeof IntegerMinNegative2147483648Max2147483647Schema
>

export const IntegerMin1Max2147483647Schema = z.int().min(1).max(2147483647)

export type IntegerMin1Max2147483647Schema = z.infer<typeof IntegerMin1Max2147483647Schema>

export const ListOfIntegerMin1Max2147483647Schema = z.array(IntegerMin1Max2147483647Schema)

export type ListOfIntegerMin1Max2147483647Schema = z.infer<
  typeof ListOfIntegerMin1Max2147483647Schema
>

export const IntegerMin0Max8Schema = z.int().min(0).max(8)

export type IntegerMin0Max8Schema = z.infer<typeof IntegerMin0Max8Schema>

export const IntegerMinNegative60Max6Schema = z.int().min(-60).max(6)

export type IntegerMinNegative60Max6Schema = z.infer<typeof IntegerMinNegative60Max6Schema>

export const ListOfIntegerMinNegative60Max6Schema = z.array(IntegerMinNegative60Max6Schema)

export type ListOfIntegerMinNegative60Max6Schema = z.infer<
  typeof ListOfIntegerMinNegative60Max6Schema
>

export const DoubleMinNegative60Max6Schema = z.number()

export type DoubleMinNegative60Max6Schema = z.infer<typeof DoubleMinNegative60Max6Schema>

export const ListOfDoubleMinNegative60Max6Schema = z.array(DoubleMinNegative60Max6Schema)

export type ListOfDoubleMinNegative60Max6Schema = z.infer<
  typeof ListOfDoubleMinNegative60Max6Schema
>

export const OutputChannelMappingSchema = z
  .object({
    InputChannels: z
      .intersection(
        ListOfIntegerMinNegative60Max6Schema,
        z
          .any()
          .meta({
            description:
              'Use this setting to specify your remix values when they are integers, such as -10, 0, or 4.',
          }),
      )
      .exactOptional(),
    InputChannelsFineTune: z
      .intersection(
        ListOfDoubleMinNegative60Max6Schema,
        z
          .any()
          .meta({
            description:
              'Use this setting to specify your remix values when they have a decimal component, such as -10.312, 0.08, or 4.9. MediaConvert rounds your remixing values to the nearest thousandth.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'OutputChannel mapping settings.' })

export type OutputChannelMappingSchema = z.infer<typeof OutputChannelMappingSchema>

export const ListOfOutputChannelMappingSchema = z.array(OutputChannelMappingSchema)

export type ListOfOutputChannelMappingSchema = z.infer<typeof ListOfOutputChannelMappingSchema>

export const ChannelMappingSchema = z
  .object({
    OutputChannels: z
      .intersection(
        ListOfOutputChannelMappingSchema,
        z
          .any()
          .meta({
            description:
              'In your JSON job specification, include one child of OutputChannels for each audio channel that you want in your output. Each child should contain one instance of InputChannels or InputChannelsFineTune.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Channel mapping (ChannelMapping) contains the group of fields that hold the remixing value for each channel, in dB. Specify remix values to indicate how much of the content from your input audio channel you want in your output audio channels. Each instance of the InputChannels or InputChannelsFineTune array specifies these values for one output channel. Use one instance of this array for each output channel. In the console, each array corresponds to a column in the graphical depiction of the mapping matrix. The rows of the graphical matrix correspond to input channels. Valid values are within the range from -60 (mute) through 6. A setting of 0 passes the input channel unchanged to the output channel (no attenuation or amplification). Use InputChannels or InputChannelsFineTune to specify your remix values. Don't use both.",
  })

export type ChannelMappingSchema = z.infer<typeof ChannelMappingSchema>

export const IntegerMin1Max64Schema = z.int().min(1).max(64)

export type IntegerMin1Max64Schema = z.infer<typeof IntegerMin1Max64Schema>

export const RemixSettingsSchema = z
  .object({
    ChannelMapping: z
      .intersection(
        ChannelMappingSchema,
        z
          .any()
          .meta({
            description:
              "Channel mapping (ChannelMapping) contains the group of fields that hold the remixing value for each channel, in dB. Specify remix values to indicate how much of the content from your input audio channel you want in your output audio channels. Each instance of the InputChannels or InputChannelsFineTune array specifies these values for one output channel. Use one instance of this array for each output channel. In the console, each array corresponds to a column in the graphical depiction of the mapping matrix. The rows of the graphical matrix correspond to input channels. Valid values are within the range from -60 (mute) through 6. A setting of 0 passes the input channel unchanged to the output channel (no attenuation or amplification). Use InputChannels or InputChannelsFineTune to specify your remix values. Don't use both.",
          }),
      )
      .exactOptional(),
    ChannelsIn: z
      .intersection(
        IntegerMin1Max64Schema,
        z
          .any()
          .meta({
            description:
              'Specify the number of audio channels from your input that you want to use in your output. With remixing, you might combine or split the data in these channels, so the number of channels in your final output might be different. If you are doing both input channel mapping and output channel mapping, the number of output channels in your input mapping must be the same as the number of input channels in your output mapping.',
          }),
      )
      .exactOptional(),
    ChannelsOut: z
      .intersection(
        IntegerMin1Max64Schema,
        z
          .any()
          .meta({
            description:
              'Specify the number of channels in this output after remixing. Valid values: 1, 2, 4, 6, 8... 64. (1 and even numbers to 64.) If you are doing both input channel mapping and output channel mapping, the number of output channels in your input mapping must be the same as the number of input channels in your output mapping.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Use Manual audio remixing (RemixSettings) to adjust audio levels for each audio channel in each output of your job. With audio remixing, you can output more or fewer audio channels than your input audio source provides.',
  })

export type RemixSettingsSchema = z.infer<typeof RemixSettingsSchema>

export const AudioSelectorTypeSchema = z
  .enum(['PID', 'TRACK', 'LANGUAGE_CODE', 'HLS_RENDITION_GROUP'])
  .meta({ description: 'Specifies the type of the audio selector.' })

export type AudioSelectorTypeSchema = z.infer<typeof AudioSelectorTypeSchema>

export const AudioSelectorSchema = z
  .object({
    AudioDurationCorrection: z
      .intersection(
        AudioDurationCorrectionSchema,
        z
          .any()
          .meta({
            description:
              'Apply audio timing corrections to help synchronize audio and video in your output. To apply timing corrections, your input must meet the following requirements: * Container: MP4, or MOV, with an accurate time-to-sample (STTS) table. * Audio track: AAC. Choose from the following audio timing correction settings: * Disabled (Default): Apply no correction. * Auto: Recommended for most inputs. MediaConvert analyzes the audio timing in your input and determines which correction setting to use, if needed. * Track: Adjust the duration of each audio frame by a constant amount to align the audio track length with STTS duration. Track-level correction does not affect pitch, and is recommended for tonal audio content such as music. * Frame: Adjust the duration of each audio frame by a variable amount to align audio frames with STTS timestamps. No corrections are made to already-aligned frames. Frame-level correction may affect the pitch of corrected frames, and is recommended for atonal audio content such as speech or percussion.',
          }),
      )
      .exactOptional(),
    CustomLanguageCode: z
      .intersection(
        StringMin3Max3PatternAZaZ3Schema,
        z
          .any()
          .meta({
            description:
              'Selects a specific language code from within an audio source, using the ISO 639-2 or ISO 639-3 three-letter language code',
          }),
      )
      .exactOptional(),
    DefaultSelection: z
      .intersection(
        AudioDefaultSelectionSchema,
        z
          .any()
          .meta({
            description:
              "Enable this setting on one audio selector to set it as the default for the job. The service uses this default for outputs where it can't find the specified input audio. If you don't set a default, those outputs have no audio.",
          }),
      )
      .exactOptional(),
    ExternalAudioFileInput: z
      .intersection(
        StringPatternS3HttpsSchema,
        z.any().meta({ description: 'Specifies audio data from an external file source.' }),
      )
      .exactOptional(),
    HlsRenditionGroupSettings: z
      .intersection(
        HlsRenditionGroupSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings specific to audio sources in an HLS alternate rendition group. Specify the properties (renditionGroupId, renditionName or renditionLanguageCode) to identify the unique audio track among the alternative rendition groups present in the HLS manifest. If no unique track is found, or multiple tracks match the properties provided, the job fails. If no properties in hlsRenditionGroupSettings are specified, the default audio track within the video segment is chosen. If there is no audio within video segment, the alternative audio with DEFAULT=YES is chosen instead.',
          }),
      )
      .exactOptional(),
    LanguageCode: z
      .intersection(
        LanguageCodeSchema,
        z
          .any()
          .meta({ description: 'Selects a specific language code from within an audio source.' }),
      )
      .exactOptional(),
    Offset: z
      .intersection(
        IntegerMinNegative2147483648Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Specifies a time delta in milliseconds to offset the audio from the input video.',
          }),
      )
      .exactOptional(),
    Pids: z
      .intersection(
        ListOfIntegerMin1Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Selects a specific PID from within an audio source (e.g. 257 selects PID 0x101).',
          }),
      )
      .exactOptional(),
    ProgramSelection: z
      .intersection(
        IntegerMin0Max8Schema,
        z
          .any()
          .meta({
            description:
              'Use this setting for input streams that contain Dolby E, to have the service extract specific program data from the track. To select multiple programs, create multiple selectors with the same Track and different Program numbers. In the console, this setting is visible when you set Selector type to Track. Choose the program number from the dropdown list. If you are sending a JSON file, provide the program ID, which is part of the audio metadata. If your input file has incorrect metadata, you can choose All channels instead of a program number to have the service ignore the program IDs and include all the programs in the track.',
          }),
      )
      .exactOptional(),
    RemixSettings: z
      .intersection(
        RemixSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Use these settings to reorder the audio channels of one input to match those of another input. This allows you to combine the two files into a single output, one after the other.',
          }),
      )
      .exactOptional(),
    SelectorType: z
      .intersection(
        AudioSelectorTypeSchema,
        z.any().meta({ description: 'Specifies the type of the audio selector.' }),
      )
      .exactOptional(),
    Tracks: z
      .intersection(
        ListOfIntegerMin1Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Identify a track from the input audio to include in this selector by entering the track index number. To include several tracks in a single audio selector, specify multiple tracks as follows. Using the console, enter a comma-separated list. For examle, type "1,2,3" to include tracks 1 through 3. Specifying directly in your JSON job file, provide the track numbers in an array. For example, "tracks": [1,2,3].',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Use Audio selectors (AudioSelectors) to specify a track or set of tracks from the input that you will use in your outputs. You can use multiple Audio selectors per input.',
  })

export type AudioSelectorSchema = z.infer<typeof AudioSelectorSchema>

export const MapOfAudioSelectorSchema = z.record(z.string(), AudioSelectorSchema)

export type MapOfAudioSelectorSchema = z.infer<typeof MapOfAudioSelectorSchema>

export const AncillaryConvert608To708Schema = z
  .enum(['UPCONVERT', 'DISABLED'])
  .meta({
    description:
      'Specify whether this set of input captions appears in your outputs in both 608 and 708 format. If you choose Upconvert (UPCONVERT), MediaConvert includes the captions data in two ways: it passes the 608 data through using the 608 compatibility bytes fields of the 708 wrapper, and it also translates the 608 data into 708.',
  })

export type AncillaryConvert608To708Schema = z.infer<typeof AncillaryConvert608To708Schema>

export const IntegerMin1Max4Schema = z.int().min(1).max(4)

export type IntegerMin1Max4Schema = z.infer<typeof IntegerMin1Max4Schema>

export const AncillaryTerminateCaptionsSchema = z
  .enum(['END_OF_INPUT', 'DISABLED'])
  .meta({
    description:
      'By default, the service terminates any unterminated captions at the end of each input. If you want the caption to continue onto your next input, disable this setting.',
  })

export type AncillaryTerminateCaptionsSchema = z.infer<typeof AncillaryTerminateCaptionsSchema>

export const AncillarySourceSettingsSchema = z
  .object({
    Convert608To708: z
      .intersection(
        AncillaryConvert608To708Schema,
        z
          .any()
          .meta({
            description:
              'Specify whether this set of input captions appears in your outputs in both 608 and 708 format. If you choose Upconvert (UPCONVERT), MediaConvert includes the captions data in two ways: it passes the 608 data through using the 608 compatibility bytes fields of the 708 wrapper, and it also translates the 608 data into 708.',
          }),
      )
      .exactOptional(),
    SourceAncillaryChannelNumber: z
      .intersection(
        IntegerMin1Max4Schema,
        z
          .any()
          .meta({
            description:
              'Specifies the 608 channel number in the ancillary data track from which to extract captions. Unused for passthrough.',
          }),
      )
      .exactOptional(),
    TerminateCaptions: z
      .intersection(
        AncillaryTerminateCaptionsSchema,
        z
          .any()
          .meta({
            description:
              'By default, the service terminates any unterminated captions at the end of each input. If you want the caption to continue onto your next input, disable this setting.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Settings for ancillary captions source.' })

export type AncillarySourceSettingsSchema = z.infer<typeof AncillarySourceSettingsSchema>

export const DvbSubSourceSettingsSchema = z
  .object({
    Pid: z
      .intersection(
        IntegerMin1Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'When using DVB-Sub with Burn-In or SMPTE-TT, use this PID for the source content. Unused for DVB-Sub passthrough. All DVB-Sub content is passed through, regardless of selectors.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'DVB Sub Source Settings' })

export type DvbSubSourceSettingsSchema = z.infer<typeof DvbSubSourceSettingsSchema>

export const EmbeddedConvert608To708Schema = z
  .enum(['UPCONVERT', 'DISABLED'])
  .meta({
    description:
      'Specify whether this set of input captions appears in your outputs in both 608 and 708 format. If you choose Upconvert (UPCONVERT), MediaConvert includes the captions data in two ways: it passes the 608 data through using the 608 compatibility bytes fields of the 708 wrapper, and it also translates the 608 data into 708.',
  })

export type EmbeddedConvert608To708Schema = z.infer<typeof EmbeddedConvert608To708Schema>

export const IntegerMin1Max1Schema = z.int().min(1).max(1)

export type IntegerMin1Max1Schema = z.infer<typeof IntegerMin1Max1Schema>

export const EmbeddedTerminateCaptionsSchema = z
  .enum(['END_OF_INPUT', 'DISABLED'])
  .meta({
    description:
      'By default, the service terminates any unterminated captions at the end of each input. If you want the caption to continue onto your next input, disable this setting.',
  })

export type EmbeddedTerminateCaptionsSchema = z.infer<typeof EmbeddedTerminateCaptionsSchema>

export const EmbeddedSourceSettingsSchema = z
  .object({
    Convert608To708: z
      .intersection(
        EmbeddedConvert608To708Schema,
        z
          .any()
          .meta({
            description:
              'Specify whether this set of input captions appears in your outputs in both 608 and 708 format. If you choose Upconvert (UPCONVERT), MediaConvert includes the captions data in two ways: it passes the 608 data through using the 608 compatibility bytes fields of the 708 wrapper, and it also translates the 608 data into 708.',
          }),
      )
      .exactOptional(),
    Source608ChannelNumber: z
      .intersection(
        IntegerMin1Max4Schema,
        z
          .any()
          .meta({
            description:
              'Specifies the 608/708 channel number within the video track from which to extract captions. Unused for passthrough.',
          }),
      )
      .exactOptional(),
    Source608TrackNumber: z
      .intersection(
        IntegerMin1Max1Schema,
        z
          .any()
          .meta({
            description:
              "Specifies the video track index used for extracting captions. The system only supports one input video track, so this should always be set to '1'.",
          }),
      )
      .exactOptional(),
    TerminateCaptions: z
      .intersection(
        EmbeddedTerminateCaptionsSchema,
        z
          .any()
          .meta({
            description:
              'By default, the service terminates any unterminated captions at the end of each input. If you want the caption to continue onto your next input, disable this setting.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Settings for embedded captions Source' })

export type EmbeddedSourceSettingsSchema = z.infer<typeof EmbeddedSourceSettingsSchema>

export const FileSourceConvert608To708Schema = z
  .enum(['UPCONVERT', 'DISABLED'])
  .meta({
    description:
      'Specify whether this set of input captions appears in your outputs in both 608 and 708 format. If you choose Upconvert (UPCONVERT), MediaConvert includes the captions data in two ways: it passes the 608 data through using the 608 compatibility bytes fields of the 708 wrapper, and it also translates the 608 data into 708.',
  })

export type FileSourceConvert608To708Schema = z.infer<typeof FileSourceConvert608To708Schema>

export const IntegerMin1Max1001Schema = z.int().min(1).max(1001)

export type IntegerMin1Max1001Schema = z.infer<typeof IntegerMin1Max1001Schema>

export const IntegerMin1Max60000Schema = z.int().min(1).max(60000)

export type IntegerMin1Max60000Schema = z.infer<typeof IntegerMin1Max60000Schema>

export const CaptionSourceFramerateSchema = z
  .object({
    FramerateDenominator: z
      .intersection(
        IntegerMin1Max1001Schema,
        z
          .any()
          .meta({
            description:
              'Specify the denominator of the fraction that represents the frame rate for the setting Caption source frame rate (CaptionSourceFramerate). Use this setting along with the setting Framerate numerator (framerateNumerator).',
          }),
      )
      .exactOptional(),
    FramerateNumerator: z
      .intersection(
        IntegerMin1Max60000Schema,
        z
          .any()
          .meta({
            description:
              'Specify the numerator of the fraction that represents the frame rate for the setting Caption source frame rate (CaptionSourceFramerate). Use this setting along with the setting Framerate denominator (framerateDenominator).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Ignore this setting unless your input captions format is SCC. To have the service compensate for differing frame rates between your input captions and input video, specify the frame rate of the captions file. Specify this value as a fraction. When you work directly in your JSON job specification, use the settings framerateNumerator and framerateDenominator. For example, you might specify 24 / 1 for 24 fps, 25 / 1 for 25 fps, 24000 / 1001 for 23.976 fps, or 30000 / 1001 for 29.97 fps.',
  })

export type CaptionSourceFramerateSchema = z.infer<typeof CaptionSourceFramerateSchema>

export const StringMin14PatternS3SccSCCTtmlTTMLDfxpDFXPStlSTLSrtSRTXmlXMLSmiSMIVttVTTWebvttWEBVTTHttpsSccSCCTtmlTTMLDfxpDFXPStlSTLSrtSRTXmlXMLSmiSMIVttVTTWebvttWEBVTTSchema =
  z
    .string()
    .regex(
      /^((s3:\/\/(.*?)\.(scc|SCC|ttml|TTML|dfxp|DFXP|stl|STL|srt|SRT|xml|XML|smi|SMI|vtt|VTT|webvtt|WEBVTT))|(https?:\/\/(.*?)\.(scc|SCC|ttml|TTML|dfxp|DFXP|stl|STL|srt|SRT|xml|XML|smi|SMI|vtt|VTT|webvtt|WEBVTT)(\?([^&=]+=[^&]+&)*[^&=]+=[^&]+)?))$/,
    )
    .min(14)

export type StringMin14PatternS3SccSCCTtmlTTMLDfxpDFXPStlSTLSrtSRTXmlXMLSmiSMIVttVTTWebvttWEBVTTHttpsSccSCCTtmlTTMLDfxpDFXPStlSTLSrtSRTXmlXMLSmiSMIVttVTTWebvttWEBVTTSchema =
  z.infer<
    typeof StringMin14PatternS3SccSCCTtmlTTMLDfxpDFXPStlSTLSrtSRTXmlXMLSmiSMIVttVTTWebvttWEBVTTHttpsSccSCCTtmlTTMLDfxpDFXPStlSTLSrtSRTXmlXMLSmiSMIVttVTTWebvttWEBVTTSchema
  >

export const FileSourceTimeDeltaUnitsSchema = z
  .enum(['SECONDS', 'MILLISECONDS'])
  .meta({
    description:
      "When you use the setting Time delta (TimeDelta) to adjust the sync between your sidecar captions and your video, use this setting to specify the units for the delta that you specify. When you don't specify a value for Time delta units (TimeDeltaUnits), MediaConvert uses seconds by default.",
  })

export type FileSourceTimeDeltaUnitsSchema = z.infer<typeof FileSourceTimeDeltaUnitsSchema>

export const FileSourceSettingsSchema = z
  .object({
    Convert608To708: z
      .intersection(
        FileSourceConvert608To708Schema,
        z
          .any()
          .meta({
            description:
              'Specify whether this set of input captions appears in your outputs in both 608 and 708 format. If you choose Upconvert (UPCONVERT), MediaConvert includes the captions data in two ways: it passes the 608 data through using the 608 compatibility bytes fields of the 708 wrapper, and it also translates the 608 data into 708.',
          }),
      )
      .exactOptional(),
    Framerate: z
      .intersection(
        CaptionSourceFramerateSchema,
        z
          .any()
          .meta({
            description:
              'Ignore this setting unless your input captions format is SCC. To have the service compensate for differing frame rates between your input captions and input video, specify the frame rate of the captions file. Specify this value as a fraction. When you work directly in your JSON job specification, use the settings framerateNumerator and framerateDenominator. For example, you might specify 24 / 1 for 24 fps, 25 / 1 for 25 fps, 24000 / 1001 for 23.976 fps, or 30000 / 1001 for 29.97 fps.',
          }),
      )
      .exactOptional(),
    SourceFile: z
      .intersection(
        StringMin14PatternS3SccSCCTtmlTTMLDfxpDFXPStlSTLSrtSRTXmlXMLSmiSMIVttVTTWebvttWEBVTTHttpsSccSCCTtmlTTMLDfxpDFXPStlSTLSrtSRTXmlXMLSmiSMIVttVTTWebvttWEBVTTSchema,
        z
          .any()
          .meta({
            description:
              "External caption file used for loading captions. Accepted file extensions are 'scc', 'ttml', 'dfxp', 'stl', 'srt', 'xml', 'smi', 'webvtt', and 'vtt'.",
          }),
      )
      .exactOptional(),
    TimeDelta: z
      .intersection(
        IntegerMinNegative2147483648Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              "Optional. Use this setting when you need to adjust the sync between your sidecar captions and your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/time-delta-use-cases.html. Enter a positive or negative number to modify the times in the captions file. For example, type 15 to add 15 seconds to all the times in the captions file. Type -5 to subtract 5 seconds from the times in the captions file. You can optionally specify your time delta in milliseconds instead of seconds. When you do so, set the related setting, Time delta units (TimeDeltaUnits) to Milliseconds (MILLISECONDS). Note that, when you specify a time delta for timecode-based caption sources, such as SCC and STL, and your time delta isn't a multiple of the input frame rate, MediaConvert snaps the captions to the nearest frame. For example, when your input video frame rate is 25 fps and you specify 1010ms for time delta, MediaConvert delays your captions by 1000 ms.",
          }),
      )
      .exactOptional(),
    TimeDeltaUnits: z
      .intersection(
        FileSourceTimeDeltaUnitsSchema,
        z
          .any()
          .meta({
            description:
              "When you use the setting Time delta (TimeDelta) to adjust the sync between your sidecar captions and your video, use this setting to specify the units for the delta that you specify. When you don't specify a value for Time delta units (TimeDeltaUnits), MediaConvert uses seconds by default.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'If your input captions are SCC, SMI, SRT, STL, TTML, WebVTT, or IMSC 1.1 in an xml file, specify the URI of the input caption source file. If your caption source is IMSC in an IMF package, use TrackSourceSettings instead of FileSoureSettings.',
  })

export type FileSourceSettingsSchema = z.infer<typeof FileSourceSettingsSchema>

export const CaptionSourceTypeSchema = z
  .enum([
    'ANCILLARY',
    'DVB_SUB',
    'EMBEDDED',
    'SCTE20',
    'SCC',
    'TTML',
    'STL',
    'SRT',
    'SMI',
    'SMPTE_TT',
    'TELETEXT',
    'NULL_SOURCE',
    'IMSC',
    'WEBVTT',
  ])
  .meta({
    description:
      'Use Source (SourceType) to identify the format of your input captions. The service cannot auto-detect caption format.',
  })

export type CaptionSourceTypeSchema = z.infer<typeof CaptionSourceTypeSchema>

export const StringMin3Max3Pattern1809aFAF09aEAESchema = z
  .string()
  .regex(/^[1-8][0-9a-fA-F][0-9a-eA-E]$/)
  .length(3)

export type StringMin3Max3Pattern1809aFAF09aEAESchema = z.infer<
  typeof StringMin3Max3Pattern1809aFAF09aEAESchema
>

export const TeletextSourceSettingsSchema = z
  .object({
    PageNumber: z
      .intersection(
        StringMin3Max3Pattern1809aFAF09aEAESchema,
        z
          .any()
          .meta({
            description:
              'Use Page Number (PageNumber) to specify the three-digit hexadecimal page number that will be used for Teletext captions. Do not use this setting if you are passing through teletext from the input source to output.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Settings specific to Teletext caption sources, including Page number.' })

export type TeletextSourceSettingsSchema = z.infer<typeof TeletextSourceSettingsSchema>

export const TrackSourceSettingsSchema = z
  .object({
    TrackNumber: z
      .intersection(
        IntegerMin1Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Use this setting to select a single captions track from a source. Track numbers correspond to the order in the captions source file. For IMF sources, track numbering is based on the order that the captions appear in the CPL. For example, use 1 to select the captions asset that is listed first in the CPL. To include more than one captions track in your job outputs, create multiple input captions selectors. Specify one track per selector.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Settings specific to caption sources that are specified by track number. Currently, this is only IMSC captions in an IMF package. If your caption source is IMSC 1.1 in a separate xml file, use FileSourceSettings instead of TrackSourceSettings.',
  })

export type TrackSourceSettingsSchema = z.infer<typeof TrackSourceSettingsSchema>

export const WebvttHlsSourceSettingsSchema = z
  .object({
    RenditionGroupId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Optional. Specify alternative group ID' }),
      )
      .exactOptional(),
    RenditionLanguageCode: z
      .intersection(
        LanguageCodeSchema,
        z
          .any()
          .meta({
            description: 'Optional. Specify ISO 639-2 or ISO 639-3 code in the language property',
          }),
      )
      .exactOptional(),
    RenditionName: z
      .intersection(StringSchema, z.any().meta({ description: 'Optional. Specify media name' }))
      .exactOptional(),
  })
  .meta({
    description:
      'Settings specific to WebVTT sources in HLS alternative rendition group. Specify the properties (renditionGroupId, renditionName or renditionLanguageCode) to identify the unique subtitle track among the alternative rendition groups present in the HLS manifest. If no unique track is found, or multiple tracks match the specified properties, the job fails. If there is only one subtitle track in the rendition group, the settings can be left empty and the default subtitle track will be chosen. If your caption source is a sidecar file, use FileSourceSettings instead of WebvttHlsSourceSettings.',
  })

export type WebvttHlsSourceSettingsSchema = z.infer<typeof WebvttHlsSourceSettingsSchema>

export const CaptionSourceSettingsSchema = z
  .object({
    AncillarySourceSettings: z
      .intersection(
        AncillarySourceSettingsSchema,
        z.any().meta({ description: 'Settings for ancillary captions source.' }),
      )
      .exactOptional(),
    DvbSubSourceSettings: z
      .intersection(
        DvbSubSourceSettingsSchema,
        z.any().meta({ description: 'DVB Sub Source Settings' }),
      )
      .exactOptional(),
    EmbeddedSourceSettings: z
      .intersection(
        EmbeddedSourceSettingsSchema,
        z.any().meta({ description: 'Settings for embedded captions Source' }),
      )
      .exactOptional(),
    FileSourceSettings: z
      .intersection(
        FileSourceSettingsSchema,
        z
          .any()
          .meta({
            description:
              'If your input captions are SCC, SMI, SRT, STL, TTML, WebVTT, or IMSC 1.1 in an xml file, specify the URI of the input caption source file. If your caption source is IMSC in an IMF package, use TrackSourceSettings instead of FileSoureSettings.',
          }),
      )
      .exactOptional(),
    SourceType: z
      .intersection(
        CaptionSourceTypeSchema,
        z
          .any()
          .meta({
            description:
              'Use Source (SourceType) to identify the format of your input captions. The service cannot auto-detect caption format.',
          }),
      )
      .exactOptional(),
    TeletextSourceSettings: z
      .intersection(
        TeletextSourceSettingsSchema,
        z
          .any()
          .meta({
            description: 'Settings specific to Teletext caption sources, including Page number.',
          }),
      )
      .exactOptional(),
    TrackSourceSettings: z
      .intersection(
        TrackSourceSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings specific to caption sources that are specified by track number. Currently, this is only IMSC captions in an IMF package. If your caption source is IMSC 1.1 in a separate xml file, use FileSourceSettings instead of TrackSourceSettings.',
          }),
      )
      .exactOptional(),
    WebvttHlsSourceSettings: z
      .intersection(
        WebvttHlsSourceSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings specific to WebVTT sources in HLS alternative rendition group. Specify the properties (renditionGroupId, renditionName or renditionLanguageCode) to identify the unique subtitle track among the alternative rendition groups present in the HLS manifest. If no unique track is found, or multiple tracks match the specified properties, the job fails. If there is only one subtitle track in the rendition group, the settings can be left empty and the default subtitle track will be chosen. If your caption source is a sidecar file, use FileSourceSettings instead of WebvttHlsSourceSettings.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'If your input captions are SCC, TTML, STL, SMI, SRT, or IMSC in an xml file, specify the URI of the input captions source file. If your input captions are IMSC in an IMF package, use TrackSourceSettings instead of FileSoureSettings.',
  })

export type CaptionSourceSettingsSchema = z.infer<typeof CaptionSourceSettingsSchema>

export const CaptionSelectorSchema = z
  .object({
    CustomLanguageCode: z
      .intersection(
        StringMin3Max3PatternAZaZ3Schema,
        z
          .any()
          .meta({
            description:
              'The specific language to extract from source, using the ISO 639-2 or ISO 639-3 three-letter language code. If input is SCTE-27, complete this field and/or PID to select the caption language to extract. If input is DVB-Sub and output is Burn-in or SMPTE-TT, complete this field and/or PID to select the caption language to extract. If input is DVB-Sub that is being passed through, omit this field (and PID field); there is no way to extract a specific language with pass-through captions.',
          }),
      )
      .exactOptional(),
    LanguageCode: z
      .intersection(
        LanguageCodeSchema,
        z
          .any()
          .meta({
            description:
              'The specific language to extract from source. If input is SCTE-27, complete this field and/or PID to select the caption language to extract. If input is DVB-Sub and output is Burn-in or SMPTE-TT, complete this field and/or PID to select the caption language to extract. If input is DVB-Sub that is being passed through, omit this field (and PID field); there is no way to extract a specific language with pass-through captions.',
          }),
      )
      .exactOptional(),
    SourceSettings: z
      .intersection(
        CaptionSourceSettingsSchema,
        z
          .any()
          .meta({
            description:
              'If your input captions are SCC, TTML, STL, SMI, SRT, or IMSC in an xml file, specify the URI of the input captions source file. If your input captions are IMSC in an IMF package, use TrackSourceSettings instead of FileSoureSettings.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Use captions selectors to specify the captions data from your input that you use in your outputs. You can use up to 20 captions selectors per input.',
  })

export type CaptionSelectorSchema = z.infer<typeof CaptionSelectorSchema>

export const MapOfCaptionSelectorSchema = z.record(z.string(), CaptionSelectorSchema)

export type MapOfCaptionSelectorSchema = z.infer<typeof MapOfCaptionSelectorSchema>

export const IntegerMin2Max2147483647Schema = z.int().min(2).max(2147483647)

export type IntegerMin2Max2147483647Schema = z.infer<typeof IntegerMin2Max2147483647Schema>

export const IntegerMin0Max2147483647Schema = z.int().min(0).max(2147483647)

export type IntegerMin0Max2147483647Schema = z.infer<typeof IntegerMin0Max2147483647Schema>

export const RectangleSchema = z
  .object({
    Height: z
      .intersection(
        IntegerMin2Max2147483647Schema,
        z.any().meta({ description: 'Height of rectangle in pixels. Specify only even numbers.' }),
      )
      .exactOptional(),
    Width: z
      .intersection(
        IntegerMin2Max2147483647Schema,
        z.any().meta({ description: 'Width of rectangle in pixels. Specify only even numbers.' }),
      )
      .exactOptional(),
    X: z
      .intersection(
        IntegerMin0Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'The distance, in pixels, between the rectangle and the left edge of the video frame. Specify only even numbers.',
          }),
      )
      .exactOptional(),
    Y: z
      .intersection(
        IntegerMin0Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'The distance, in pixels, between the rectangle and the top edge of the video frame. Specify only even numbers.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Use Rectangle to identify a specific area of the video frame.' })

export type RectangleSchema = z.infer<typeof RectangleSchema>

export const InputDeblockFilterSchema = z
  .enum(['ENABLED', 'DISABLED'])
  .meta({
    description:
      'Enable Deblock (InputDeblockFilter) to produce smoother motion in the output. Default is disabled. Only manually controllable for MPEG2 and uncompressed video inputs.',
  })

export type InputDeblockFilterSchema = z.infer<typeof InputDeblockFilterSchema>

export const DecryptionModeSchema = z
  .enum(['AES_CTR', 'AES_CBC', 'AES_GCM'])
  .meta({ description: 'Specify the encryption mode that you used to encrypt your input files.' })

export type DecryptionModeSchema = z.infer<typeof DecryptionModeSchema>

export const StringMin24Max512PatternAZaZ0902Schema = z
  .string()
  .regex(/^[A-Za-z0-9+\/]+={0,2}$/)
  .min(24)
  .max(512)

export type StringMin24Max512PatternAZaZ0902Schema = z.infer<
  typeof StringMin24Max512PatternAZaZ0902Schema
>

export const StringMin16Max24PatternAZaZ0922AZaZ0916Schema = z
  .string()
  .regex(/^[A-Za-z0-9+\/]{22}==$|^[A-Za-z0-9+\/]{16}$/)
  .min(16)
  .max(24)

export type StringMin16Max24PatternAZaZ0922AZaZ0916Schema = z.infer<
  typeof StringMin16Max24PatternAZaZ0922AZaZ0916Schema
>

export const StringMin9Max19PatternAZ26EastWestCentralNorthSouthEastWest1912Schema = z
  .string()
  .regex(/^[a-z-]{2,6}-(east|west|central|((north|south)(east|west)?))-[1-9]{1,2}$/)
  .min(9)
  .max(19)

export type StringMin9Max19PatternAZ26EastWestCentralNorthSouthEastWest1912Schema = z.infer<
  typeof StringMin9Max19PatternAZ26EastWestCentralNorthSouthEastWest1912Schema
>

export const InputDecryptionSettingsSchema = z
  .object({
    DecryptionMode: z
      .intersection(
        DecryptionModeSchema,
        z
          .any()
          .meta({
            description: 'Specify the encryption mode that you used to encrypt your input files.',
          }),
      )
      .exactOptional(),
    EncryptedDecryptionKey: z
      .intersection(
        StringMin24Max512PatternAZaZ0902Schema,
        z
          .any()
          .meta({
            description:
              "Warning! Don't provide your encryption key in plaintext. Your job settings could be intercepted, making your encrypted content vulnerable. Specify the encrypted version of the data key that you used to encrypt your content. The data key must be encrypted by AWS Key Management Service (KMS). The key can be 128, 192, or 256 bits.",
          }),
      )
      .exactOptional(),
    InitializationVector: z
      .intersection(
        StringMin16Max24PatternAZaZ0922AZaZ0916Schema,
        z
          .any()
          .meta({
            description:
              'Specify the initialization vector that you used when you encrypted your content before uploading it to Amazon S3. You can use a 16-byte initialization vector with any encryption mode. Or, you can use a 12-byte initialization vector with GCM or CTR. MediaConvert accepts only initialization vectors that are base64-encoded.',
          }),
      )
      .exactOptional(),
    KmsKeyRegion: z
      .intersection(
        StringMin9Max19PatternAZ26EastWestCentralNorthSouthEastWest1912Schema,
        z
          .any()
          .meta({
            description:
              'Specify the AWS Region for AWS Key Management Service (KMS) that you used to encrypt your data key, if that Region is different from the one you are using for AWS Elemental MediaConvert.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Settings for decrypting any input files that you encrypt before you upload them to Amazon S3. MediaConvert can decrypt files only when you use AWS Key Management Service (KMS) to encrypt the data key that you use to encrypt your content.',
  })

export type InputDecryptionSettingsSchema = z.infer<typeof InputDecryptionSettingsSchema>

export const InputDenoiseFilterSchema = z
  .enum(['ENABLED', 'DISABLED'])
  .meta({
    description:
      'Enable Denoise (InputDenoiseFilter) to filter noise from the input. Default is disabled. Only applicable to MPEG2, H.264, H.265, and uncompressed video inputs.',
  })

export type InputDenoiseFilterSchema = z.infer<typeof InputDenoiseFilterSchema>

export const StringMin14PatternS3XmlXMLHttpsXmlXMLSchema = z
  .string()
  .regex(
    /^((s3:\/\/(.*?)\.(xml|XML))|(https?:\/\/(.*?)\.(xml|XML)(\?([^&=]+=[^&]+&)*[^&=]+=[^&]+)?))$/,
  )
  .min(14)

export type StringMin14PatternS3XmlXMLHttpsXmlXMLSchema = z.infer<
  typeof StringMin14PatternS3XmlXMLHttpsXmlXMLSchema
>

export const InputFilterEnableSchema = z
  .enum(['AUTO', 'DISABLE', 'FORCE'])
  .meta({
    description:
      'Specify how the transcoding service applies the denoise and deblock filters. You must also enable the filters separately, with Denoise (InputDenoiseFilter) and Deblock (InputDeblockFilter). * Auto - The transcoding service determines whether to apply filtering, depending on input type and quality. * Disable - The input is not filtered. This is true even if you use the API to enable them in (InputDeblockFilter) and (InputDeblockFilter). * Force - The input is filtered regardless of input type.',
  })

export type InputFilterEnableSchema = z.infer<typeof InputFilterEnableSchema>

export const IntegerMin0Max5Schema = z.int().min(0).max(5)

export type IntegerMin0Max5Schema = z.infer<typeof IntegerMin0Max5Schema>

export const StringMin14PatternS3BmpBMPPngPNGTgaTGAHttpsBmpBMPPngPNGTgaTGASchema = z
  .string()
  .regex(
    /^((s3:\/\/(.*?)\.(bmp|BMP|png|PNG|tga|TGA))|(https?:\/\/(.*?)\.(bmp|BMP|png|PNG|tga|TGA)(\?([^&=]+=[^&]+&)*[^&=]+=[^&]+)?))$/,
  )
  .min(14)

export type StringMin14PatternS3BmpBMPPngPNGTgaTGAHttpsBmpBMPPngPNGTgaTGASchema = z.infer<
  typeof StringMin14PatternS3BmpBMPPngPNGTgaTGAHttpsBmpBMPPngPNGTgaTGASchema
>

export const IntegerMin0Max99Schema = z.int().min(0).max(99)

export type IntegerMin0Max99Schema = z.infer<typeof IntegerMin0Max99Schema>

export const IntegerMin0Max100Schema = z.int().min(0).max(100)

export type IntegerMin0Max100Schema = z.infer<typeof IntegerMin0Max100Schema>

export const StringPattern01D20305D205DSchema = z
  .string()
  .regex(/^((([0-1]\d)|(2[0-3]))(:[0-5]\d){2}([:;][0-5]\d))$/)

export type StringPattern01D20305D205DSchema = z.infer<typeof StringPattern01D20305D205DSchema>

export const InsertableImageSchema = z
  .object({
    Duration: z
      .intersection(
        IntegerMin0Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Specify the time, in milliseconds, for the image to remain on the output video. This duration includes fade-in time but not fade-out time.',
          }),
      )
      .exactOptional(),
    FadeIn: z
      .intersection(
        IntegerMin0Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              "Specify the length of time, in milliseconds, between the Start time that you specify for the image insertion and the time that the image appears at full opacity. Full opacity is the level that you specify for the opacity setting. If you don't specify a value for Fade-in, the image will appear abruptly at the overlay start time.",
          }),
      )
      .exactOptional(),
    FadeOut: z
      .intersection(
        IntegerMin0Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              "Specify the length of time, in milliseconds, between the end of the time that you have specified for the image overlay Duration and when the overlaid image has faded to total transparency. If you don't specify a value for Fade-out, the image will disappear abruptly at the end of the inserted image duration.",
          }),
      )
      .exactOptional(),
    Height: z
      .intersection(
        IntegerMin0Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              "Specify the height of the inserted image in pixels. If you specify a value that's larger than the video resolution height, the service will crop your overlaid image to fit. To use the native height of the image, keep this setting blank.",
          }),
      )
      .exactOptional(),
    ImageInserterInput: z
      .intersection(
        StringMin14PatternS3BmpBMPPngPNGTgaTGAHttpsBmpBMPPngPNGTgaTGASchema,
        z
          .any()
          .meta({
            description:
              'Specify the HTTP, HTTPS, or Amazon S3 location of the image that you want to overlay on the video. Use a PNG or TGA file.',
          }),
      )
      .exactOptional(),
    ImageX: z
      .intersection(
        IntegerMin0Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Specify the distance, in pixels, between the inserted image and the left edge of the video frame. Required for any image overlay that you specify.',
          }),
      )
      .exactOptional(),
    ImageY: z
      .intersection(
        IntegerMin0Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Specify the distance, in pixels, between the overlaid image and the top edge of the video frame. Required for any image overlay that you specify.',
          }),
      )
      .exactOptional(),
    Layer: z
      .intersection(
        IntegerMin0Max99Schema,
        z
          .any()
          .meta({
            description:
              'Specify how overlapping inserted images appear. Images with higher values for Layer appear on top of images with lower values for Layer.',
          }),
      )
      .exactOptional(),
    Opacity: z
      .intersection(
        IntegerMin0Max100Schema,
        z
          .any()
          .meta({
            description:
              'Use Opacity (Opacity) to specify how much of the underlying video shows through the inserted image. 0 is transparent and 100 is fully opaque. Default is 50.',
          }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        StringPattern01D20305D205DSchema,
        z
          .any()
          .meta({
            description:
              'Specify the timecode of the frame that you want the overlay to first appear on. This must be in timecode (HH:MM:SS:FF or HH:MM:SS;FF) format. Remember to take into account your timecode source settings.',
          }),
      )
      .exactOptional(),
    Width: z
      .intersection(
        IntegerMin0Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              "Specify the width of the inserted image in pixels. If you specify a value that's larger than the video resolution width, the service will crop your overlaid image to fit. To use the native width of the image, keep this setting blank.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'These settings apply to a specific graphic overlay. You can include multiple overlays in your job.',
  })

export type InsertableImageSchema = z.infer<typeof InsertableImageSchema>

export const ListOfInsertableImageSchema = z.array(InsertableImageSchema)

export type ListOfInsertableImageSchema = z.infer<typeof ListOfInsertableImageSchema>

export const IntegerMin100Max1000Schema = z.int().min(100).max(1000)

export type IntegerMin100Max1000Schema = z.infer<typeof IntegerMin100Max1000Schema>

export const ImageInserterSchema = z
  .object({
    InsertableImages: z
      .intersection(
        ListOfInsertableImageSchema,
        z
          .any()
          .meta({
            description:
              'Specify the images that you want to overlay on your video. The images must be PNG or TGA files.',
          }),
      )
      .exactOptional(),
    SdrReferenceWhiteLevel: z
      .intersection(
        IntegerMin100Max1000Schema,
        z
          .any()
          .meta({
            description:
              'Specify the reference white level, in nits, for all of your image inserter images. Use to correct brightness levels within HDR10 outputs. For 1,000 nit peak brightness displays, we recommend that you set SDR reference white level to 203 (according to ITU-R BT.2408). Leave blank to use the default value of 100, or specify an integer from 100 to 1000.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Use the image inserter feature to include a graphic overlay on your video. Enable or disable this feature for each input or output individually. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/graphic-overlay.html. This setting is disabled by default.',
  })

export type ImageInserterSchema = z.infer<typeof ImageInserterSchema>

export const StringPattern010920405090509092Schema = z
  .string()
  .regex(/^([01][0-9]|2[0-4]):[0-5][0-9]:[0-5][0-9][:;][0-9]{2}$/)

export type StringPattern010920405090509092Schema = z.infer<
  typeof StringPattern010920405090509092Schema
>

export const InputClippingSchema = z
  .object({
    EndTimecode: z
      .intersection(
        StringPattern010920405090509092Schema,
        z
          .any()
          .meta({
            description:
              'Set End timecode (EndTimecode) to the end of the portion of the input you are clipping. The frame corresponding to the End timecode value is included in the clip. Start timecode or End timecode may be left blank, but not both. Use the format HH:MM:SS:FF or HH:MM:SS;FF, where HH is the hour, MM is the minute, SS is the second, and FF is the frame number. When choosing this value, take into account your setting for timecode source under input settings (InputTimecodeSource). For example, if you have embedded timecodes that start at 01:00:00:00 and you want your clip to end six minutes into the video, use 01:06:00:00.',
          }),
      )
      .exactOptional(),
    StartTimecode: z
      .intersection(
        StringPattern010920405090509092Schema,
        z
          .any()
          .meta({
            description:
              'Set Start timecode (StartTimecode) to the beginning of the portion of the input you are clipping. The frame corresponding to the Start timecode value is included in the clip. Start timecode or End timecode may be left blank, but not both. Use the format HH:MM:SS:FF or HH:MM:SS;FF, where HH is the hour, MM is the minute, SS is the second, and FF is the frame number. When choosing this value, take into account your setting for Input timecode source. For example, if you have embedded timecodes that start at 01:00:00:00 and you want your clip to begin five minutes into the video, use 01:05:00:00.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'To transcode only portions of your input, include one input clip for each part of your input that you want in your output. All input clips that you specify will be included in every output of the job. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/assembling-multiple-inputs-and-input-clips.html.',
  })

export type InputClippingSchema = z.infer<typeof InputClippingSchema>

export const ListOfInputClippingSchema = z.array(InputClippingSchema)

export type ListOfInputClippingSchema = z.infer<typeof ListOfInputClippingSchema>

export const InputScanTypeSchema = z
  .enum(['AUTO', 'PSF'])
  .meta({
    description:
      "When you have a progressive segmented frame (PsF) input, use this setting to flag the input as PsF. MediaConvert doesn't automatically detect PsF. Therefore, flagging your input as PsF results in better preservation of video quality when you do deinterlacing and frame rate conversion. If you don't specify, the default value is Auto (AUTO). Auto is the correct setting for all inputs that are not PsF. Don't set this value to PsF when your input is interlaced. Doing so creates horizontal interlacing artifacts.",
  })

export type InputScanTypeSchema = z.infer<typeof InputScanTypeSchema>

export const InputPsiControlSchema = z
  .enum(['IGNORE_PSI', 'USE_PSI'])
  .meta({
    description:
      'Set PSI control (InputPsiControl) for transport stream inputs to specify which data the demux process to scans. * Ignore PSI - Scan all PIDs for audio and video. * Use PSI - Scan only PSI data.',
  })

export type InputPsiControlSchema = z.infer<typeof InputPsiControlSchema>

export const StringPatternS3ASSETMAPXmlSchema = z.string().regex(/^s3:\/\/.*\/(ASSETMAP.xml)?$/)

export type StringPatternS3ASSETMAPXmlSchema = z.infer<typeof StringPatternS3ASSETMAPXmlSchema>

export const ListOfStringPatternS3ASSETMAPXmlSchema = z.array(StringPatternS3ASSETMAPXmlSchema)

export type ListOfStringPatternS3ASSETMAPXmlSchema = z.infer<
  typeof ListOfStringPatternS3ASSETMAPXmlSchema
>

export const InputTimecodeSourceSchema = z
  .enum(['EMBEDDED', 'ZEROBASED', 'SPECIFIEDSTART'])
  .meta({
    description:
      "Use this Timecode source setting, located under the input settings (InputTimecodeSource), to specify how the service counts input video frames. This input frame count affects only the behavior of features that apply to a single input at a time, such as input clipping and synchronizing some captions formats. Choose Embedded (EMBEDDED) to use the timecodes in your input video. Choose Start at zero (ZEROBASED) to start the first frame at zero. Choose Specified start (SPECIFIEDSTART) to start the first frame at the timecode that you specify in the setting Start timecode (timecodeStart). If you don't specify a value for Timecode source, the service will use Embedded by default. For more information about timecodes, see https://docs.aws.amazon.com/console/mediaconvert/timecode.",
  })

export type InputTimecodeSourceSchema = z.infer<typeof InputTimecodeSourceSchema>

export const StringMin11Max11Pattern01D20305D205DSchema = z
  .string()
  .regex(/^((([0-1]\d)|(2[0-3]))(:[0-5]\d){2}([:;][0-5]\d))$/)
  .length(11)

export type StringMin11Max11Pattern01D20305D205DSchema = z.infer<
  typeof StringMin11Max11Pattern01D20305D205DSchema
>

export const IntegerMin50Max86400000Schema = z.int().min(50).max(86400000)

export type IntegerMin50Max86400000Schema = z.infer<typeof IntegerMin50Max86400000Schema>

export const InputVideoGeneratorSchema = z
  .object({
    Duration: z
      .intersection(
        IntegerMin50Max86400000Schema,
        z
          .any()
          .meta({
            description:
              'Specify an integer value for Black video duration from 50 to 86400000 to generate a black video input for that many milliseconds. Required when you include Video generator.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'When you include Video generator, MediaConvert creates a video input with black frames. Use this setting if you do not have a video input or if you want to add black video frames before, or after, other inputs. You can specify Video generator, or you can specify an Input file, but you cannot specify both. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/video-generator.html',
  })

export type InputVideoGeneratorSchema = z.infer<typeof InputVideoGeneratorSchema>

export const AlphaBehaviorSchema = z
  .enum(['DISCARD', 'REMAP_TO_LUMA'])
  .meta({
    description:
      'Ignore this setting unless this input is a QuickTime animation with an alpha channel. Use this setting to create separate Key and Fill outputs. In each output, specify which part of the input MediaConvert uses. Leave this setting at the default value DISCARD to delete the alpha channel and preserve the video. Set it to REMAP_TO_LUMA to delete the video and map the alpha channel to the luma channel of your outputs.',
  })

export type AlphaBehaviorSchema = z.infer<typeof AlphaBehaviorSchema>

export const ColorSpaceSchema = z
  .enum(['FOLLOW', 'REC_601', 'REC_709', 'HDR10', 'HLG_2020', 'P3DCI', 'P3D65_SDR', 'P3D65_HDR'])
  .meta({
    description:
      "If your input video has accurate color space metadata, or if you don't know about color space: Keep the default value, Follow. MediaConvert will automatically detect your input color space. If your input video has metadata indicating the wrong color space, or has missing metadata: Specify the accurate color space here. If your input video is HDR 10 and the SMPTE ST 2086 Mastering Display Color Volume static metadata isn't present in your video stream, or if that metadata is present but not accurate: Choose Force HDR 10. Specify correct values in the input HDR 10 metadata settings. For more information about HDR jobs, see https://docs.aws.amazon.com/console/mediaconvert/hdr. When you specify an input color space, MediaConvert uses the following color space metadata, which includes color primaries, transfer characteristics, and matrix coefficients:\n * HDR 10: BT.2020, PQ, BT.2020 non-constant\n * HLG 2020: BT.2020, HLG, BT.2020 non-constant\n * P3DCI (Theater): DCIP3, SMPTE 428M, BT.709\n * P3D65 (SDR): Display P3, sRGB, BT.709\n * P3D65 (HDR): Display P3, PQ, BT.709",
  })

export type ColorSpaceSchema = z.infer<typeof ColorSpaceSchema>

export const ColorSpaceUsageSchema = z
  .enum(['FORCE', 'FALLBACK'])
  .meta({
    description:
      "There are two sources for color metadata, the input file and the job input settings Color space (ColorSpace) and HDR master display information settings(Hdr10Metadata). The Color space usage setting determines which takes precedence. Choose Force (FORCE) to use color metadata from the input job settings. If you don't specify values for those settings, the service defaults to using metadata from your input. FALLBACK - Choose Fallback (FALLBACK) to use color metadata from the source when it is present. If there's no color metadata in your input file, the service defaults to using values you specify in the input settings.",
  })

export type ColorSpaceUsageSchema = z.infer<typeof ColorSpaceUsageSchema>

export const EmbeddedTimecodeOverrideSchema = z
  .enum(['NONE', 'USE_MDPM'])
  .meta({
    description:
      'Set Embedded timecode override (embeddedTimecodeOverride) to Use MDPM (USE_MDPM) when your AVCHD input contains timecode tag data in the Modified Digital Video Pack Metadata (MDPM). When you do, we recommend you also set Timecode source (inputTimecodeSource) to Embedded (EMBEDDED). Leave Embedded timecode override blank, or set to None (NONE), when your input does not contain MDPM timecode.',
  })

export type EmbeddedTimecodeOverrideSchema = z.infer<typeof EmbeddedTimecodeOverrideSchema>

export const IntegerMin0Max50000Schema = z.int().min(0).max(50000)

export type IntegerMin0Max50000Schema = z.infer<typeof IntegerMin0Max50000Schema>

export const IntegerMin0Max65535Schema = z.int().min(0).max(65535)

export type IntegerMin0Max65535Schema = z.infer<typeof IntegerMin0Max65535Schema>

export const Hdr10MetadataSchema = z
  .object({
    BluePrimaryX: z
      .intersection(
        IntegerMin0Max50000Schema,
        z
          .any()
          .meta({
            description:
              'HDR Master Display Information must be provided by a color grader, using color grading tools. Range is 0 to 50,000, each increment represents 0.00002 in CIE1931 color coordinate. Note that this setting is not for color correction.',
          }),
      )
      .exactOptional(),
    BluePrimaryY: z
      .intersection(
        IntegerMin0Max50000Schema,
        z
          .any()
          .meta({
            description:
              'HDR Master Display Information must be provided by a color grader, using color grading tools. Range is 0 to 50,000, each increment represents 0.00002 in CIE1931 color coordinate. Note that this setting is not for color correction.',
          }),
      )
      .exactOptional(),
    GreenPrimaryX: z
      .intersection(
        IntegerMin0Max50000Schema,
        z
          .any()
          .meta({
            description:
              'HDR Master Display Information must be provided by a color grader, using color grading tools. Range is 0 to 50,000, each increment represents 0.00002 in CIE1931 color coordinate. Note that this setting is not for color correction.',
          }),
      )
      .exactOptional(),
    GreenPrimaryY: z
      .intersection(
        IntegerMin0Max50000Schema,
        z
          .any()
          .meta({
            description:
              'HDR Master Display Information must be provided by a color grader, using color grading tools. Range is 0 to 50,000, each increment represents 0.00002 in CIE1931 color coordinate. Note that this setting is not for color correction.',
          }),
      )
      .exactOptional(),
    MaxContentLightLevel: z
      .intersection(
        IntegerMin0Max65535Schema,
        z
          .any()
          .meta({
            description:
              "Maximum light level among all samples in the coded video sequence, in units of candelas per square meter. This setting doesn't have a default value; you must specify a value that is suitable for the content.",
          }),
      )
      .exactOptional(),
    MaxFrameAverageLightLevel: z
      .intersection(
        IntegerMin0Max65535Schema,
        z
          .any()
          .meta({
            description:
              "Maximum average light level of any frame in the coded video sequence, in units of candelas per square meter. This setting doesn't have a default value; you must specify a value that is suitable for the content.",
          }),
      )
      .exactOptional(),
    MaxLuminance: z
      .intersection(
        IntegerMin0Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Nominal maximum mastering display luminance in units of of 0.0001 candelas per square meter.',
          }),
      )
      .exactOptional(),
    MinLuminance: z
      .intersection(
        IntegerMin0Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Nominal minimum mastering display luminance in units of of 0.0001 candelas per square meter',
          }),
      )
      .exactOptional(),
    RedPrimaryX: z
      .intersection(
        IntegerMin0Max50000Schema,
        z
          .any()
          .meta({
            description:
              'HDR Master Display Information must be provided by a color grader, using color grading tools. Range is 0 to 50,000, each increment represents 0.00002 in CIE1931 color coordinate. Note that this setting is not for color correction.',
          }),
      )
      .exactOptional(),
    RedPrimaryY: z
      .intersection(
        IntegerMin0Max50000Schema,
        z
          .any()
          .meta({
            description:
              'HDR Master Display Information must be provided by a color grader, using color grading tools. Range is 0 to 50,000, each increment represents 0.00002 in CIE1931 color coordinate. Note that this setting is not for color correction.',
          }),
      )
      .exactOptional(),
    WhitePointX: z
      .intersection(
        IntegerMin0Max50000Schema,
        z
          .any()
          .meta({
            description:
              'HDR Master Display Information must be provided by a color grader, using color grading tools. Range is 0 to 50,000, each increment represents 0.00002 in CIE1931 color coordinate. Note that this setting is not for color correction.',
          }),
      )
      .exactOptional(),
    WhitePointY: z
      .intersection(
        IntegerMin0Max50000Schema,
        z
          .any()
          .meta({
            description:
              'HDR Master Display Information must be provided by a color grader, using color grading tools. Range is 0 to 50,000, each increment represents 0.00002 in CIE1931 color coordinate. Note that this setting is not for color correction.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Use these settings to specify static color calibration metadata, as defined by SMPTE ST 2086. These values don't affect the pixel values that are encoded in the video stream. They are intended to help the downstream video player display content in a way that reflects the intentions of the the content creator.",
  })

export type Hdr10MetadataSchema = z.infer<typeof Hdr10MetadataSchema>

export const PadVideoSchema = z
  .enum(['DISABLED', 'BLACK'])
  .meta({
    description:
      "Use this setting if your input has video and audio durations that don't align, and your output or player has strict alignment requirements. Examples: Input audio track has a delayed start. Input video track ends before audio ends. When you set Pad video (padVideo) to Black (BLACK), MediaConvert generates black video frames so that output video and audio durations match. Black video frames are added at the beginning or end, depending on your input. To keep the default behavior and not generate black video, set Pad video to Disabled (DISABLED) or leave blank.",
  })

export type PadVideoSchema = z.infer<typeof PadVideoSchema>

export const InputRotateSchema = z
  .enum(['DEGREE_0', 'DEGREES_90', 'DEGREES_180', 'DEGREES_270', 'AUTO'])
  .meta({
    description:
      "Use Rotate (InputRotate) to specify how the service rotates your video. You can choose automatic rotation or specify a rotation. You can specify a clockwise rotation of 0, 90, 180, or 270 degrees. If your input video container is .mov or .mp4 and your input has rotation metadata, you can choose Automatic to have the service rotate your video according to the rotation specified in the metadata. The rotation must be within one degree of 90, 180, or 270 degrees. If the rotation metadata specifies any other rotation, the service will default to no rotation. By default, the service does no rotation, even if your input video has rotation metadata. The service doesn't pass through rotation metadata.",
  })

export type InputRotateSchema = z.infer<typeof InputRotateSchema>

export const InputSampleRangeSchema = z
  .enum(['FOLLOW', 'FULL_RANGE', 'LIMITED_RANGE'])
  .meta({
    description:
      "If the sample range metadata in your input video is accurate, or if you don't know about sample range, keep the default value, Follow (FOLLOW), for this setting. When you do, the service automatically detects your input sample range. If your input video has metadata indicating the wrong sample range, specify the accurate sample range here. When you do, MediaConvert ignores any sample range information in the input metadata. Regardless of whether MediaConvert uses the input sample range or the sample range that you specify, MediaConvert uses the sample range for transcoding and also writes it to the output metadata.",
  })

export type InputSampleRangeSchema = z.infer<typeof InputSampleRangeSchema>

export const VideoSelectorSchema = z
  .object({
    AlphaBehavior: z
      .intersection(
        AlphaBehaviorSchema,
        z
          .any()
          .meta({
            description:
              'Ignore this setting unless this input is a QuickTime animation with an alpha channel. Use this setting to create separate Key and Fill outputs. In each output, specify which part of the input MediaConvert uses. Leave this setting at the default value DISCARD to delete the alpha channel and preserve the video. Set it to REMAP_TO_LUMA to delete the video and map the alpha channel to the luma channel of your outputs.',
          }),
      )
      .exactOptional(),
    ColorSpace: z
      .intersection(
        ColorSpaceSchema,
        z
          .any()
          .meta({
            description:
              "If your input video has accurate color space metadata, or if you don't know about color space: Keep the default value, Follow. MediaConvert will automatically detect your input color space. If your input video has metadata indicating the wrong color space, or has missing metadata: Specify the accurate color space here. If your input video is HDR 10 and the SMPTE ST 2086 Mastering Display Color Volume static metadata isn't present in your video stream, or if that metadata is present but not accurate: Choose Force HDR 10. Specify correct values in the input HDR 10 metadata settings. For more information about HDR jobs, see https://docs.aws.amazon.com/console/mediaconvert/hdr. When you specify an input color space, MediaConvert uses the following color space metadata, which includes color primaries, transfer characteristics, and matrix coefficients:\n * HDR 10: BT.2020, PQ, BT.2020 non-constant\n * HLG 2020: BT.2020, HLG, BT.2020 non-constant\n * P3DCI (Theater): DCIP3, SMPTE 428M, BT.709\n * P3D65 (SDR): Display P3, sRGB, BT.709\n * P3D65 (HDR): Display P3, PQ, BT.709",
          }),
      )
      .exactOptional(),
    ColorSpaceUsage: z
      .intersection(
        ColorSpaceUsageSchema,
        z
          .any()
          .meta({
            description:
              "There are two sources for color metadata, the input file and the job input settings Color space (ColorSpace) and HDR master display information settings(Hdr10Metadata). The Color space usage setting determines which takes precedence. Choose Force (FORCE) to use color metadata from the input job settings. If you don't specify values for those settings, the service defaults to using metadata from your input. FALLBACK - Choose Fallback (FALLBACK) to use color metadata from the source when it is present. If there's no color metadata in your input file, the service defaults to using values you specify in the input settings.",
          }),
      )
      .exactOptional(),
    EmbeddedTimecodeOverride: z
      .intersection(
        EmbeddedTimecodeOverrideSchema,
        z
          .any()
          .meta({
            description:
              'Set Embedded timecode override (embeddedTimecodeOverride) to Use MDPM (USE_MDPM) when your AVCHD input contains timecode tag data in the Modified Digital Video Pack Metadata (MDPM). When you do, we recommend you also set Timecode source (inputTimecodeSource) to Embedded (EMBEDDED). Leave Embedded timecode override blank, or set to None (NONE), when your input does not contain MDPM timecode.',
          }),
      )
      .exactOptional(),
    Hdr10Metadata: z
      .intersection(
        Hdr10MetadataSchema,
        z
          .any()
          .meta({
            description:
              'Use these settings to provide HDR 10 metadata that is missing or inaccurate in your input video. Appropriate values vary depending on the input video and must be provided by a color grader. The color grader generates these values during the HDR 10 mastering process. The valid range for each of these settings is 0 to 50,000. Each increment represents 0.00002 in CIE1931 color coordinate. Related settings - When you specify these values, you must also set Color space (ColorSpace) to HDR 10 (HDR10). To specify whether the the values you specify here take precedence over the values in the metadata of your input file, set Color space usage (ColorSpaceUsage). To specify whether color metadata is included in an output, set Color metadata (ColorMetadata). For more information about MediaConvert HDR jobs, see https://docs.aws.amazon.com/console/mediaconvert/hdr.',
          }),
      )
      .exactOptional(),
    PadVideo: z
      .intersection(
        PadVideoSchema,
        z
          .any()
          .meta({
            description:
              "Use this setting if your input has video and audio durations that don't align, and your output or player has strict alignment requirements. Examples: Input audio track has a delayed start. Input video track ends before audio ends. When you set Pad video (padVideo) to Black (BLACK), MediaConvert generates black video frames so that output video and audio durations match. Black video frames are added at the beginning or end, depending on your input. To keep the default behavior and not generate black video, set Pad video to Disabled (DISABLED) or leave blank.",
          }),
      )
      .exactOptional(),
    Pid: z
      .intersection(
        IntegerMin1Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Use PID (Pid) to select specific video data from an input file. Specify this value as an integer; the system automatically converts it to the hexidecimal value. For example, 257 selects PID 0x101. A PID, or packet identifier, is an identifier for a set of data in an MPEG-2 transport stream container.',
          }),
      )
      .exactOptional(),
    ProgramNumber: z
      .intersection(
        IntegerMinNegative2147483648Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Selects a specific program from within a multi-program transport stream. Note that Quad 4K is not currently supported.',
          }),
      )
      .exactOptional(),
    Rotate: z
      .intersection(
        InputRotateSchema,
        z
          .any()
          .meta({
            description:
              "Use Rotate (InputRotate) to specify how the service rotates your video. You can choose automatic rotation or specify a rotation. You can specify a clockwise rotation of 0, 90, 180, or 270 degrees. If your input video container is .mov or .mp4 and your input has rotation metadata, you can choose Automatic to have the service rotate your video according to the rotation specified in the metadata. The rotation must be within one degree of 90, 180, or 270 degrees. If the rotation metadata specifies any other rotation, the service will default to no rotation. By default, the service does no rotation, even if your input video has rotation metadata. The service doesn't pass through rotation metadata.",
          }),
      )
      .exactOptional(),
    SampleRange: z
      .intersection(
        InputSampleRangeSchema,
        z
          .any()
          .meta({
            description:
              "If the sample range metadata in your input video is accurate, or if you don't know about sample range, keep the default value, Follow (FOLLOW), for this setting. When you do, the service automatically detects your input sample range. If your input video has metadata indicating the wrong sample range, specify the accurate sample range here. When you do, MediaConvert ignores any sample range information in the input metadata. Regardless of whether MediaConvert uses the input sample range or the sample range that you specify, MediaConvert uses the sample range for transcoding and also writes it to the output metadata.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Input video selectors contain the video settings for the input. Each of your inputs can have up to one video selector.',
  })

export type VideoSelectorSchema = z.infer<typeof VideoSelectorSchema>

export const InputSchema = z
  .object({
    AudioSelectorGroups: z
      .intersection(
        MapOfAudioSelectorGroupSchema,
        z
          .any()
          .meta({
            description:
              "Use audio selector groups to combine multiple sidecar audio inputs so that you can assign them to a single output audio tab (AudioDescription). Note that, if you're working with embedded audio, it's simpler to assign multiple input tracks into a single audio selector rather than use an audio selector group.",
          }),
      )
      .exactOptional(),
    AudioSelectors: z
      .intersection(
        MapOfAudioSelectorSchema,
        z
          .any()
          .meta({
            description:
              'Use Audio selectors (AudioSelectors) to specify a track or set of tracks from the input that you will use in your outputs. You can use multiple Audio selectors per input.',
          }),
      )
      .exactOptional(),
    CaptionSelectors: z
      .intersection(
        MapOfCaptionSelectorSchema,
        z
          .any()
          .meta({
            description:
              'Use captions selectors to specify the captions data from your input that you use in your outputs. You can use up to 20 captions selectors per input.',
          }),
      )
      .exactOptional(),
    Crop: z
      .intersection(
        RectangleSchema,
        z
          .any()
          .meta({
            description:
              'Use Cropping selection (crop) to specify the video area that the service will include in the output video frame. If you specify a value here, it will override any value that you specify in the output setting Cropping selection (crop).',
          }),
      )
      .exactOptional(),
    DeblockFilter: z
      .intersection(
        InputDeblockFilterSchema,
        z
          .any()
          .meta({
            description:
              'Enable Deblock (InputDeblockFilter) to produce smoother motion in the output. Default is disabled. Only manually controllable for MPEG2 and uncompressed video inputs.',
          }),
      )
      .exactOptional(),
    DecryptionSettings: z
      .intersection(
        InputDecryptionSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings for decrypting any input files that you encrypt before you upload them to Amazon S3. MediaConvert can decrypt files only when you use AWS Key Management Service (KMS) to encrypt the data key that you use to encrypt your content.',
          }),
      )
      .exactOptional(),
    DenoiseFilter: z
      .intersection(
        InputDenoiseFilterSchema,
        z
          .any()
          .meta({
            description:
              'Enable Denoise (InputDenoiseFilter) to filter noise from the input. Default is disabled. Only applicable to MPEG2, H.264, H.265, and uncompressed video inputs.',
          }),
      )
      .exactOptional(),
    DolbyVisionMetadataXml: z
      .intersection(
        StringMin14PatternS3XmlXMLHttpsXmlXMLSchema,
        z
          .any()
          .meta({
            description:
              'Use this setting only when your video source has Dolby Vision studio mastering metadata that is carried in a separate XML file. Specify the Amazon S3 location for the metadata XML file. MediaConvert uses this file to provide global and frame-level metadata for Dolby Vision preprocessing. When you specify a file here and your input also has interleaved global and frame level metadata, MediaConvert ignores the interleaved metadata and uses only the the metadata from this external XML file. Note that your IAM service role must grant MediaConvert read permissions to this file. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/iam-role.html.',
          }),
      )
      .exactOptional(),
    FileInput: z
      .intersection(
        StringPatternS3HttpsSchema,
        z
          .any()
          .meta({
            description:
              'Specify the source file for your transcoding job. You can use multiple inputs in a single job. The service concatenates these inputs, in the order that you specify them in the job, to create the outputs. If your input format is IMF, specify your input by providing the path to your CPL. For example, "s3://bucket/vf/cpl.xml". If the CPL is in an incomplete IMP, make sure to use *Supplemental IMPs* (SupplementalImps) to specify any supplemental IMPs that contain assets referenced by the CPL.',
          }),
      )
      .exactOptional(),
    FilterEnable: z
      .intersection(
        InputFilterEnableSchema,
        z
          .any()
          .meta({
            description:
              'Specify how the transcoding service applies the denoise and deblock filters. You must also enable the filters separately, with Denoise (InputDenoiseFilter) and Deblock (InputDeblockFilter). * Auto - The transcoding service determines whether to apply filtering, depending on input type and quality. * Disable - The input is not filtered. This is true even if you use the API to enable them in (InputDeblockFilter) and (InputDeblockFilter). * Force - The input is filtered regardless of input type.',
          }),
      )
      .exactOptional(),
    FilterStrength: z
      .intersection(
        IntegerMin0Max5Schema,
        z
          .any()
          .meta({
            description:
              'Use Filter strength (FilterStrength) to adjust the magnitude the input filter settings (Deblock and Denoise). The range is 0 to 5. Default is 0.',
          }),
      )
      .exactOptional(),
    ImageInserter: z
      .intersection(
        ImageInserterSchema,
        z
          .any()
          .meta({
            description:
              'Enable the image inserter feature to include a graphic overlay on your video. Enable or disable this feature for each input individually. This setting is disabled by default.',
          }),
      )
      .exactOptional(),
    InputClippings: z
      .intersection(
        ListOfInputClippingSchema,
        z
          .any()
          .meta({
            description:
              '(InputClippings) contains sets of start and end times that together specify a portion of the input to be used in the outputs. If you provide only a start time, the clip will be the entire input from that point to the end. If you provide only an end time, it will be the entire input up to that point. When you specify more than one input clip, the transcoding service creates the job outputs by stringing the clips together in the order you specify them.',
          }),
      )
      .exactOptional(),
    InputScanType: z
      .intersection(
        InputScanTypeSchema,
        z
          .any()
          .meta({
            description:
              "When you have a progressive segmented frame (PsF) input, use this setting to flag the input as PsF. MediaConvert doesn't automatically detect PsF. Therefore, flagging your input as PsF results in better preservation of video quality when you do deinterlacing and frame rate conversion. If you don't specify, the default value is Auto (AUTO). Auto is the correct setting for all inputs that are not PsF. Don't set this value to PsF when your input is interlaced. Doing so creates horizontal interlacing artifacts.",
          }),
      )
      .exactOptional(),
    Position: z
      .intersection(
        RectangleSchema,
        z
          .any()
          .meta({
            description:
              'Use Selection placement (position) to define the video area in your output frame. The area outside of the rectangle that you specify here is black. If you specify a value here, it will override any value that you specify in the output setting Selection placement (position). If you specify a value here, this will override any AFD values in your input, even if you set Respond to AFD (RespondToAfd) to Respond (RESPOND). If you specify a value here, this will ignore anything that you specify for the setting Scaling Behavior (scalingBehavior).',
          }),
      )
      .exactOptional(),
    ProgramNumber: z
      .intersection(
        IntegerMin1Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              "Use Program (programNumber) to select a specific program from within a multi-program transport stream. Note that Quad 4K is not currently supported. Default is the first program within the transport stream. If the program you specify doesn't exist, the transcoding service will use this default.",
          }),
      )
      .exactOptional(),
    PsiControl: z
      .intersection(
        InputPsiControlSchema,
        z
          .any()
          .meta({
            description:
              'Set PSI control (InputPsiControl) for transport stream inputs to specify which data the demux process to scans. * Ignore PSI - Scan all PIDs for audio and video. * Use PSI - Scan only PSI data.',
          }),
      )
      .exactOptional(),
    SupplementalImps: z
      .intersection(
        ListOfStringPatternS3ASSETMAPXmlSchema,
        z
          .any()
          .meta({
            description:
              'Provide a list of any necessary supplemental IMPs. You need supplemental IMPs if the CPL that you\'re using for your input is in an incomplete IMP. Specify either the supplemental IMP directories with a trailing slash or the ASSETMAP.xml files. For example ["s3://bucket/ov/", "s3://bucket/vf2/ASSETMAP.xml"]. You don\'t need to specify the IMP that contains your input CPL, because the service automatically detects it.',
          }),
      )
      .exactOptional(),
    TimecodeSource: z
      .intersection(
        InputTimecodeSourceSchema,
        z
          .any()
          .meta({
            description:
              "Use this Timecode source setting, located under the input settings (InputTimecodeSource), to specify how the service counts input video frames. This input frame count affects only the behavior of features that apply to a single input at a time, such as input clipping and synchronizing some captions formats. Choose Embedded (EMBEDDED) to use the timecodes in your input video. Choose Start at zero (ZEROBASED) to start the first frame at zero. Choose Specified start (SPECIFIEDSTART) to start the first frame at the timecode that you specify in the setting Start timecode (timecodeStart). If you don't specify a value for Timecode source, the service will use Embedded by default. For more information about timecodes, see https://docs.aws.amazon.com/console/mediaconvert/timecode.",
          }),
      )
      .exactOptional(),
    TimecodeStart: z
      .intersection(
        StringMin11Max11Pattern01D20305D205DSchema,
        z
          .any()
          .meta({
            description:
              "Specify the timecode that you want the service to use for this input's initial frame. To use this setting, you must set the Timecode source setting, located under the input settings (InputTimecodeSource), to Specified start (SPECIFIEDSTART). For more information about timecodes, see https://docs.aws.amazon.com/console/mediaconvert/timecode.",
          }),
      )
      .exactOptional(),
    VideoGenerator: z
      .intersection(
        InputVideoGeneratorSchema,
        z
          .any()
          .meta({
            description:
              'When you include Video generator, MediaConvert creates a video input with black frames. Use this setting if you do not have a video input or if you want to add black video frames before, or after, other inputs. You can specify Video generator, or you can specify an Input file, but you cannot specify both. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/video-generator.html',
          }),
      )
      .exactOptional(),
    VideoSelector: z
      .intersection(
        VideoSelectorSchema,
        z
          .any()
          .meta({
            description:
              'Input video selectors contain the video settings for the input. Each of your inputs can have up to one video selector.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Use inputs to define the source files used in your transcoding job. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/specify-input-settings.html. You can use multiple video inputs to do input stitching. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/assembling-multiple-inputs-and-input-clips.html',
  })

export type InputSchema = z.infer<typeof InputSchema>

export const ListOfInputSchema = z.array(InputSchema)

export type ListOfInputSchema = z.infer<typeof ListOfInputSchema>

export const StringMin1Max20Schema = z.string().min(1).max(20)

export type StringMin1Max20Schema = z.infer<typeof StringMin1Max20Schema>

export const StringMin1Max50PatternAZAZ09Schema = z
  .string()
  .regex(/^[a-zA-Z0-9_\/_+=.@-]*$/)
  .min(1)
  .max(50)

export type StringMin1Max50PatternAZAZ09Schema = z.infer<typeof StringMin1Max50PatternAZAZ09Schema>

export const StringMin1Max512PatternAZAZ09Schema = z
  .string()
  .regex(/^[a-zA-Z0-9_\/_+=.@-]*$/)
  .min(1)
  .max(512)

export type StringMin1Max512PatternAZAZ09Schema = z.infer<
  typeof StringMin1Max512PatternAZAZ09Schema
>

export const DoubleMin0Schema = z.number()

export type DoubleMin0Schema = z.infer<typeof DoubleMin0Schema>

export const StringPatternHttpsKantarmediaComSchema = z
  .string()
  .regex(/^https:\/\/.*.kantarmedia.com$/)

export type StringPatternHttpsKantarmediaComSchema = z.infer<
  typeof StringPatternHttpsKantarmediaComSchema
>

export const StringPatternS3Schema = z.string().regex(/^s3:\/\//)

export type StringPatternS3Schema = z.infer<typeof StringPatternS3Schema>

export const StringMin1Max50Schema = z.string().min(1).max(50)

export type StringMin1Max50Schema = z.infer<typeof StringMin1Max50Schema>

export const KantarWatermarkSettingsSchema = z
  .object({
    ChannelName: z
      .intersection(
        StringMin1Max20Schema,
        z
          .any()
          .meta({ description: 'Provide an audio channel name from your Kantar audio license.' }),
      )
      .exactOptional(),
    ContentReference: z
      .intersection(
        StringMin1Max50PatternAZAZ09Schema,
        z
          .any()
          .meta({
            description: 'Specify a unique identifier for Kantar to use for this piece of content.',
          }),
      )
      .exactOptional(),
    CredentialsSecretName: z
      .intersection(
        StringMin1Max512PatternAZAZ09Schema,
        z
          .any()
          .meta({
            description:
              'Provide the name of the AWS Secrets Manager secret where your Kantar credentials are stored. Note that your MediaConvert service role must provide access to this secret. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/granting-permissions-for-mediaconvert-to-access-secrets-manager-secret.html. For instructions on creating a secret, see https://docs.aws.amazon.com/secretsmanager/latest/userguide/tutorials_basic.html, in the AWS Secrets Manager User Guide.',
          }),
      )
      .exactOptional(),
    FileOffset: z
      .intersection(
        DoubleMin0Schema,
        z
          .any()
          .meta({
            description:
              "Optional. Specify an offset, in whole seconds, from the start of your output and the beginning of the watermarking. When you don't specify an offset, Kantar defaults to zero.",
          }),
      )
      .exactOptional(),
    KantarLicenseId: z
      .intersection(
        IntegerMin0Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Provide your Kantar license ID number. You should get this number from Kantar.',
          }),
      )
      .exactOptional(),
    KantarServerUrl: z
      .intersection(
        StringPatternHttpsKantarmediaComSchema,
        z
          .any()
          .meta({
            description:
              'Provide the HTTPS endpoint to the Kantar server. You should get this endpoint from Kantar.',
          }),
      )
      .exactOptional(),
    LogDestination: z
      .intersection(
        StringPatternS3Schema,
        z
          .any()
          .meta({
            description:
              "Optional. Specify the Amazon S3 bucket where you want MediaConvert to store your Kantar watermark XML logs. When you don't specify a bucket, MediaConvert doesn't save these logs. Note that your MediaConvert service role must provide access to this location. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/iam-role.html",
          }),
      )
      .exactOptional(),
    Metadata3: z
      .intersection(
        StringMin1Max50Schema,
        z
          .any()
          .meta({
            description:
              'You can optionally use this field to specify the first timestamp that Kantar embeds during watermarking. Kantar suggests that you be very cautious when using this Kantar feature, and that you use it only on channels that are managed specifically for use with this feature by your Audience Measurement Operator. For more information about this feature, contact Kantar technical support.',
          }),
      )
      .exactOptional(),
    Metadata4: z
      .intersection(
        StringMin1Max50Schema,
        z
          .any()
          .meta({
            description:
              'Additional metadata that MediaConvert sends to Kantar. Maximum length is 50 characters.',
          }),
      )
      .exactOptional(),
    Metadata5: z
      .intersection(
        StringMin1Max50Schema,
        z
          .any()
          .meta({
            description:
              'Additional metadata that MediaConvert sends to Kantar. Maximum length is 50 characters.',
          }),
      )
      .exactOptional(),
    Metadata6: z
      .intersection(
        StringMin1Max50Schema,
        z
          .any()
          .meta({
            description:
              'Additional metadata that MediaConvert sends to Kantar. Maximum length is 50 characters.',
          }),
      )
      .exactOptional(),
    Metadata7: z
      .intersection(
        StringMin1Max50Schema,
        z
          .any()
          .meta({
            description:
              'Additional metadata that MediaConvert sends to Kantar. Maximum length is 50 characters.',
          }),
      )
      .exactOptional(),
    Metadata8: z
      .intersection(
        StringMin1Max50Schema,
        z
          .any()
          .meta({
            description:
              'Additional metadata that MediaConvert sends to Kantar. Maximum length is 50 characters.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Use these settings only when you use Kantar watermarking. Specify the values that MediaConvert uses to generate and place Kantar watermarks in your output audio. These settings apply to every output in your job. In addition to specifying these values, you also need to store your Kantar credentials in AWS Secrets Manager. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/kantar-watermarking.html.',
  })

export type KantarWatermarkSettingsSchema = z.infer<typeof KantarWatermarkSettingsSchema>

export const IntegerMin1Max17895697Schema = z.int().min(1).max(17895697)

export type IntegerMin1Max17895697Schema = z.infer<typeof IntegerMin1Max17895697Schema>

export const IntegerMin1Max2147483640Schema = z.int().min(1).max(2147483640)

export type IntegerMin1Max2147483640Schema = z.infer<typeof IntegerMin1Max2147483640Schema>

export const MotionImageInsertionFramerateSchema = z
  .object({
    FramerateDenominator: z
      .intersection(
        IntegerMin1Max17895697Schema,
        z
          .any()
          .meta({
            description:
              'The bottom of the fraction that expresses your overlay frame rate. For example, if your frame rate is 24 fps, set this value to 1.',
          }),
      )
      .exactOptional(),
    FramerateNumerator: z
      .intersection(
        IntegerMin1Max2147483640Schema,
        z
          .any()
          .meta({
            description:
              'The top of the fraction that expresses your overlay frame rate. For example, if your frame rate is 24 fps, set this value to 24.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "For motion overlays that don't have a built-in frame rate, specify the frame rate of the overlay in frames per second, as a fraction. For example, specify 24 fps as 24/1. The overlay frame rate doesn't need to match the frame rate of the underlying video.",
  })

export type MotionImageInsertionFramerateSchema = z.infer<
  typeof MotionImageInsertionFramerateSchema
>

export const StringMin14PatternS3Mov09PngHttpsMov09PngSchema = z
  .string()
  .regex(
    /^((s3:\/\/(.*)(\.mov|[0-9]+\.png))|(https?:\/\/(.*)(\.mov|[0-9]+\.png)(\?([^&=]+=[^&]+&)*[^&=]+=[^&]+)?))$/,
  )
  .min(14)

export type StringMin14PatternS3Mov09PngHttpsMov09PngSchema = z.infer<
  typeof StringMin14PatternS3Mov09PngHttpsMov09PngSchema
>

export const MotionImageInsertionModeSchema = z
  .enum(['MOV', 'PNG'])
  .meta({
    description:
      'Choose the type of motion graphic asset that you are providing for your overlay. You can choose either a .mov file or a series of .png files.',
  })

export type MotionImageInsertionModeSchema = z.infer<typeof MotionImageInsertionModeSchema>

export const MotionImageInsertionOffsetSchema = z
  .object({
    ImageX: z
      .intersection(
        IntegerMin0Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Set the distance, in pixels, between the overlay and the left edge of the video frame.',
          }),
      )
      .exactOptional(),
    ImageY: z
      .intersection(
        IntegerMin0Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Set the distance, in pixels, between the overlay and the top edge of the video frame.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specify the offset between the upper-left corner of the video frame and the top left corner of the overlay.',
  })

export type MotionImageInsertionOffsetSchema = z.infer<typeof MotionImageInsertionOffsetSchema>

export const MotionImagePlaybackSchema = z
  .enum(['ONCE', 'REPEAT'])
  .meta({
    description:
      'Specify whether your motion graphic overlay repeats on a loop or plays only once.',
  })

export type MotionImagePlaybackSchema = z.infer<typeof MotionImagePlaybackSchema>

export const MotionImageInserterSchema = z
  .object({
    Framerate: z
      .intersection(
        MotionImageInsertionFramerateSchema,
        z
          .any()
          .meta({
            description:
              "If your motion graphic asset is a .mov file, keep this setting unspecified. If your motion graphic asset is a series of .png files, specify the frame rate of the overlay in frames per second, as a fraction. For example, specify 24 fps as 24/1. Make sure that the number of images in your series matches the frame rate and your intended overlay duration. For example, if you want a 30-second overlay at 30 fps, you should have 900 .png images. This overlay frame rate doesn't need to match the frame rate of the underlying video.",
          }),
      )
      .exactOptional(),
    Input: z
      .intersection(
        StringMin14PatternS3Mov09PngHttpsMov09PngSchema,
        z
          .any()
          .meta({
            description:
              'Specify the .mov file or series of .png files that you want to overlay on your video. For .png files, provide the file name of the first file in the series. Make sure that the names of the .png files end with sequential numbers that specify the order that they are played in. For example, overlay_000.png, overlay_001.png, overlay_002.png, and so on. The sequence must start at zero, and each image file name must have the same number of digits. Pad your initial file names with enough zeros to complete the sequence. For example, if the first image is overlay_0.png, there can be only 10 images in the sequence, with the last image being overlay_9.png. But if the first image is overlay_00.png, there can be 100 images in the sequence.',
          }),
      )
      .exactOptional(),
    InsertionMode: z
      .intersection(
        MotionImageInsertionModeSchema,
        z
          .any()
          .meta({
            description:
              'Choose the type of motion graphic asset that you are providing for your overlay. You can choose either a .mov file or a series of .png files.',
          }),
      )
      .exactOptional(),
    Offset: z
      .intersection(
        MotionImageInsertionOffsetSchema,
        z
          .any()
          .meta({
            description:
              "Use Offset to specify the placement of your motion graphic overlay on the video frame. Specify in pixels, from the upper-left corner of the frame. If you don't specify an offset, the service scales your overlay to the full size of the frame. Otherwise, the service inserts the overlay at its native resolution and scales the size up or down with any video scaling.",
          }),
      )
      .exactOptional(),
    Playback: z
      .intersection(
        MotionImagePlaybackSchema,
        z
          .any()
          .meta({
            description:
              'Specify whether your motion graphic overlay repeats on a loop or plays only once.',
          }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        StringMin11Max11Pattern01D20305D205DSchema,
        z
          .any()
          .meta({
            description:
              "Specify when the motion overlay begins. Use timecode format (HH:MM:SS:FF or HH:MM:SS;FF). Make sure that the timecode you provide here takes into account how you have set up your timecode configuration under both job settings and input settings. The simplest way to do that is to set both to start at 0. If you need to set up your job to follow timecodes embedded in your source that don't start at zero, make sure that you specify a start time that is after the first embedded timecode. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/setting-up-timecode.html Find job-wide and input timecode configuration settings in your JSON job settings specification at settings>timecodeConfig>source and settings>inputs>timecodeSource.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Overlay motion graphics on top of your video. The motion graphics that you specify here appear on all outputs in all output groups. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/motion-graphic-overlay.html.',
  })

export type MotionImageInserterSchema = z.infer<typeof MotionImageInserterSchema>

export const IntegerMin0Max0Schema = z.int().min(0).max(0)

export type IntegerMin0Max0Schema = z.infer<typeof IntegerMin0Max0Schema>

export const NielsenConfigurationSchema = z
  .object({
    BreakoutCode: z
      .intersection(
        IntegerMin0Max0Schema,
        z
          .any()
          .meta({
            description:
              'Nielsen has discontinued the use of breakout code functionality. If you must include this property, set the value to zero.',
          }),
      )
      .exactOptional(),
    DistributorId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Use Distributor ID (DistributorID) to specify the distributor ID that is assigned to your organization by Neilsen.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Settings for your Nielsen configuration. If you don't do Nielsen measurement and analytics, ignore these settings. When you enable Nielsen configuration (nielsenConfiguration), MediaConvert enables PCM to ID3 tagging for all outputs in the job. To enable Nielsen configuration programmatically, include an instance of nielsenConfiguration in your JSON job specification. Even if you don't include any children of nielsenConfiguration, you still enable the setting.",
  })

export type NielsenConfigurationSchema = z.infer<typeof NielsenConfigurationSchema>

export const NielsenActiveWatermarkProcessTypeSchema = z
  .enum(['NAES2_AND_NW', 'CBET', 'NAES2_AND_NW_AND_CBET'])
  .meta({
    description:
      'Choose the type of Nielsen watermarks that you want in your outputs. When you choose NAES 2 and NW (NAES2_AND_NW), you must provide a value for the setting SID (sourceId). When you choose CBET (CBET), you must provide a value for the setting CSID (cbetSourceId). When you choose NAES 2, NW, and CBET (NAES2_AND_NW_AND_CBET), you must provide values for both of these settings.',
  })

export type NielsenActiveWatermarkProcessTypeSchema = z.infer<
  typeof NielsenActiveWatermarkProcessTypeSchema
>

export const StringPattern0xAFaF0908190908Schema = z
  .string()
  .regex(/(^0x[A-Fa-f0-9]{0,8}$|^[1-9][0-9]{0,8}$)/)

export type StringPattern0xAFaF0908190908Schema = z.infer<
  typeof StringPattern0xAFaF0908190908Schema
>

export const IntegerMin0Max65534Schema = z.int().min(0).max(65534)

export type IntegerMin0Max65534Schema = z.infer<typeof IntegerMin0Max65534Schema>

export const NielsenSourceWatermarkStatusTypeSchema = z
  .enum(['CLEAN', 'WATERMARKED'])
  .meta({
    description:
      "Required. Specify whether your source content already contains Nielsen non-linear watermarks. When you set this value to Watermarked (WATERMARKED), the service fails the job. Nielsen requires that you add non-linear watermarking to only clean content that doesn't already have non-linear Nielsen watermarks.",
  })

export type NielsenSourceWatermarkStatusTypeSchema = z.infer<
  typeof NielsenSourceWatermarkStatusTypeSchema
>

export const StringPatternHttpsSchema = z.string().regex(/^https:\/\//)

export type StringPatternHttpsSchema = z.infer<typeof StringPatternHttpsSchema>

export const NielsenUniqueTicPerAudioTrackTypeSchema = z
  .enum(['RESERVE_UNIQUE_TICS_PER_TRACK', 'SAME_TICS_PER_TRACK'])
  .meta({
    description:
      'To create assets that have the same TIC values in each audio track, keep the default value Share TICs (SAME_TICS_PER_TRACK). To create assets that have unique TIC values for each audio track, choose Use unique TICs (RESERVE_UNIQUE_TICS_PER_TRACK).',
  })

export type NielsenUniqueTicPerAudioTrackTypeSchema = z.infer<
  typeof NielsenUniqueTicPerAudioTrackTypeSchema
>

export const NielsenNonLinearWatermarkSettingsSchema = z
  .object({
    ActiveWatermarkProcess: z
      .intersection(
        NielsenActiveWatermarkProcessTypeSchema,
        z
          .any()
          .meta({
            description:
              'Choose the type of Nielsen watermarks that you want in your outputs. When you choose NAES 2 and NW (NAES2_AND_NW), you must provide a value for the setting SID (sourceId). When you choose CBET (CBET), you must provide a value for the setting CSID (cbetSourceId). When you choose NAES 2, NW, and CBET (NAES2_AND_NW_AND_CBET), you must provide values for both of these settings.',
          }),
      )
      .exactOptional(),
    AdiFilename: z
      .intersection(
        StringPatternS3Schema,
        z
          .any()
          .meta({
            description:
              'Optional. Use this setting when you want the service to include an ADI file in the Nielsen metadata .zip file. To provide an ADI file, store it in Amazon S3 and provide a URL to it here. The URL should be in the following format: S3://bucket/path/ADI-file. For more information about the metadata .zip file, see the setting Metadata destination (metadataDestination).',
          }),
      )
      .exactOptional(),
    AssetId: z
      .intersection(
        StringMin1Max20Schema,
        z
          .any()
          .meta({
            description:
              'Use the asset ID that you provide to Nielsen to uniquely identify this asset. Required for all Nielsen non-linear watermarking.',
          }),
      )
      .exactOptional(),
    AssetName: z
      .intersection(
        StringMin1Max50Schema,
        z
          .any()
          .meta({
            description:
              'Use the asset name that you provide to Nielsen for this asset. Required for all Nielsen non-linear watermarking.',
          }),
      )
      .exactOptional(),
    CbetSourceId: z
      .intersection(
        StringPattern0xAFaF0908190908Schema,
        z
          .any()
          .meta({
            description:
              'Use the CSID that Nielsen provides to you. This CBET source ID should be unique to your Nielsen account but common to all of your output assets that have CBET watermarking. Required when you choose a value for the setting Watermark types (ActiveWatermarkProcess) that includes CBET.',
          }),
      )
      .exactOptional(),
    EpisodeId: z
      .intersection(
        StringMin1Max20Schema,
        z
          .any()
          .meta({
            description:
              'Optional. If this asset uses an episode ID with Nielsen, provide it here.',
          }),
      )
      .exactOptional(),
    MetadataDestination: z
      .intersection(
        StringPatternS3Schema,
        z
          .any()
          .meta({
            description:
              "Specify the Amazon S3 location where you want MediaConvert to save your Nielsen non-linear metadata .zip file. This Amazon S3 bucket must be in the same Region as the one where you do your MediaConvert transcoding. If you want to include an ADI file in this .zip file, use the setting ADI file (adiFilename) to specify it. MediaConvert delivers the Nielsen metadata .zip files only to your metadata destination Amazon S3 bucket. It doesn't deliver the .zip files to Nielsen. You are responsible for delivering the metadata .zip files to Nielsen.",
          }),
      )
      .exactOptional(),
    SourceId: z
      .intersection(
        IntegerMin0Max65534Schema,
        z
          .any()
          .meta({
            description:
              'Use the SID that Nielsen provides to you. This source ID should be unique to your Nielsen account but common to all of your output assets. Required for all Nielsen non-linear watermarking. This ID should be unique to your Nielsen account but common to all of your output assets. Required for all Nielsen non-linear watermarking.',
          }),
      )
      .exactOptional(),
    SourceWatermarkStatus: z
      .intersection(
        NielsenSourceWatermarkStatusTypeSchema,
        z
          .any()
          .meta({
            description:
              "Required. Specify whether your source content already contains Nielsen non-linear watermarks. When you set this value to Watermarked (WATERMARKED), the service fails the job. Nielsen requires that you add non-linear watermarking to only clean content that doesn't already have non-linear Nielsen watermarks.",
          }),
      )
      .exactOptional(),
    TicServerUrl: z
      .intersection(
        StringPatternHttpsSchema,
        z
          .any()
          .meta({
            description:
              "Specify the endpoint for the TIC server that you have deployed and configured in the AWS Cloud. Required for all Nielsen non-linear watermarking. MediaConvert can't connect directly to a TIC server. Instead, you must use API Gateway to provide a RESTful interface between MediaConvert and a TIC server that you deploy in your AWS account. For more information on deploying a TIC server in your AWS account and the required API Gateway, contact Nielsen support.",
          }),
      )
      .exactOptional(),
    UniqueTicPerAudioTrack: z
      .intersection(
        NielsenUniqueTicPerAudioTrackTypeSchema,
        z
          .any()
          .meta({
            description:
              'To create assets that have the same TIC values in each audio track, keep the default value Share TICs (SAME_TICS_PER_TRACK). To create assets that have unique TIC values for each audio track, choose Use unique TICs (RESERVE_UNIQUE_TICS_PER_TRACK).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Ignore these settings unless you are using Nielsen non-linear watermarking. Specify the values that MediaConvert uses to generate and place Nielsen watermarks in your output audio. In addition to specifying these values, you also need to set up your cloud TIC server. These settings apply to every output in your job. The MediaConvert implementation is currently with the following Nielsen versions: Nielsen Watermark SDK Version 5.2.1 Nielsen NLM Watermark Engine Version 1.2.7 Nielsen Watermark Authenticator [SID_TIC] Version [5.0.0]',
  })

export type NielsenNonLinearWatermarkSettingsSchema = z.infer<
  typeof NielsenNonLinearWatermarkSettingsSchema
>

export const IntegerMin100000Max100000000Schema = z.int().min(100000).max(100000000)

export type IntegerMin100000Max100000000Schema = z.infer<typeof IntegerMin100000Max100000000Schema>

export const IntegerMin3Max15Schema = z.int().min(3).max(15)

export type IntegerMin3Max15Schema = z.infer<typeof IntegerMin3Max15Schema>

export const IntegerMin32Max8192Schema = z.int().min(32).max(8192)

export type IntegerMin32Max8192Schema = z.infer<typeof IntegerMin32Max8192Schema>

export const RequiredFlagSchema = z
  .enum(['ENABLED', 'DISABLED'])
  .meta({ description: 'Set to ENABLED to force a rendition to be included.' })

export type RequiredFlagSchema = z.infer<typeof RequiredFlagSchema>

export const AllowedRenditionSizeSchema = z
  .object({
    Height: z
      .intersection(
        IntegerMin32Max8192Schema,
        z
          .any()
          .meta({
            description:
              'Use Height to define the video resolution height, in pixels, for this rule.',
          }),
      )
      .exactOptional(),
    Required: z
      .intersection(
        RequiredFlagSchema,
        z.any().meta({ description: 'Set to ENABLED to force a rendition to be included.' }),
      )
      .exactOptional(),
    Width: z
      .intersection(
        IntegerMin32Max8192Schema,
        z
          .any()
          .meta({
            description:
              'Use Width to define the video resolution width, in pixels, for this rule.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Use Allowed renditions to specify a list of possible resolutions in your ABR stack. * MediaConvert will create an ABR stack exclusively from the list of resolutions that you specify. * Some resolutions in the Allowed renditions list may not be included, however you can force a resolution to be included by setting Required to ENABLED. * You must specify at least one resolution that is greater than or equal to any resolutions that you specify in Min top rendition size or Min bottom rendition size. * If you specify Allowed renditions, you must not specify a separate rule for Force include renditions.',
  })

export type AllowedRenditionSizeSchema = z.infer<typeof AllowedRenditionSizeSchema>

export const ListOfAllowedRenditionSizeSchema = z.array(AllowedRenditionSizeSchema)

export type ListOfAllowedRenditionSizeSchema = z.infer<typeof ListOfAllowedRenditionSizeSchema>

export const ForceIncludeRenditionSizeSchema = z
  .object({
    Height: z
      .intersection(
        IntegerMin32Max8192Schema,
        z
          .any()
          .meta({
            description:
              'Use Height to define the video resolution height, in pixels, for this rule.',
          }),
      )
      .exactOptional(),
    Width: z
      .intersection(
        IntegerMin32Max8192Schema,
        z
          .any()
          .meta({
            description:
              'Use Width to define the video resolution width, in pixels, for this rule.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Use Force include renditions to specify one or more resolutions to include your ABR stack. * (Recommended) To optimize automated ABR, specify as few resolutions as possible. * (Required) The number of resolutions that you specify must be equal to, or less than, the Max renditions setting. * If you specify a Min top rendition size rule, specify at least one resolution that is equal to, or greater than, Min top rendition size. * If you specify a Min bottom rendition size rule, only specify resolutions that are equal to, or greater than, Min bottom rendition size. * If you specify a Force include renditions rule, do not specify a separate rule for Allowed renditions. * Note: The ABR stack may include other resolutions that you do not specify here, depending on the Max renditions setting.',
  })

export type ForceIncludeRenditionSizeSchema = z.infer<typeof ForceIncludeRenditionSizeSchema>

export const ListOfForceIncludeRenditionSizeSchema = z.array(ForceIncludeRenditionSizeSchema)

export type ListOfForceIncludeRenditionSizeSchema = z.infer<
  typeof ListOfForceIncludeRenditionSizeSchema
>

export const MinBottomRenditionSizeSchema = z
  .object({
    Height: z
      .intersection(
        IntegerMin32Max8192Schema,
        z
          .any()
          .meta({
            description:
              'Use Height to define the video resolution height, in pixels, for this rule.',
          }),
      )
      .exactOptional(),
    Width: z
      .intersection(
        IntegerMin32Max8192Schema,
        z
          .any()
          .meta({
            description:
              'Use Width to define the video resolution width, in pixels, for this rule.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Use Min bottom rendition size to specify a minimum size for the lowest resolution in your ABR stack. * The lowest resolution in your ABR stack will be equal to or greater than the value that you enter. For example: If you specify 640x360 the lowest resolution in your ABR stack will be equal to or greater than to 640x360. * If you specify a Min top rendition size rule, the value that you specify for Min bottom rendition size must be less than, or equal to, Min top rendition size.',
  })

export type MinBottomRenditionSizeSchema = z.infer<typeof MinBottomRenditionSizeSchema>

export const MinTopRenditionSizeSchema = z
  .object({
    Height: z
      .intersection(
        IntegerMin32Max8192Schema,
        z
          .any()
          .meta({
            description:
              'Use Height to define the video resolution height, in pixels, for this rule.',
          }),
      )
      .exactOptional(),
    Width: z
      .intersection(
        IntegerMin32Max8192Schema,
        z
          .any()
          .meta({
            description:
              'Use Width to define the video resolution width, in pixels, for this rule.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Use Min top rendition size to specify a minimum size for the highest resolution in your ABR stack. * The highest resolution in your ABR stack will be equal to or greater than the value that you enter. For example: If you specify 1280x720 the highest resolution in your ABR stack will be equal to or greater than 1280x720. * If you specify a value for Max resolution, the value that you specify for Min top rendition size must be less than, or equal to, Max resolution.',
  })

export type MinTopRenditionSizeSchema = z.infer<typeof MinTopRenditionSizeSchema>

export const RuleTypeSchema = z
  .enum([
    'MIN_TOP_RENDITION_SIZE',
    'MIN_BOTTOM_RENDITION_SIZE',
    'FORCE_INCLUDE_RENDITIONS',
    'ALLOWED_RENDITIONS',
  ])
  .meta({
    description:
      'Use Min top rendition size to specify a minimum size for the highest resolution in your ABR stack. * The highest resolution in your ABR stack will be equal to or greater than the value that you enter. For example: If you specify 1280x720 the highest resolution in your ABR stack will be equal to or greater than 1280x720. * If you specify a value for Max resolution, the value that you specify for Min top rendition size must be less than, or equal to, Max resolution. Use Min bottom rendition size to specify a minimum size for the lowest resolution in your ABR stack. * The lowest resolution in your ABR stack will be equal to or greater than the value that you enter. For example: If you specify 640x360 the lowest resolution in your ABR stack will be equal to or greater than to 640x360. * If you specify a Min top rendition size rule, the value that you specify for Min bottom rendition size must be less than, or equal to, Min top rendition size. Use Force include renditions to specify one or more resolutions to include your ABR stack. * (Recommended) To optimize automated ABR, specify as few resolutions as possible. * (Required) The number of resolutions that you specify must be equal to, or less than, the Max renditions setting. * If you specify a Min top rendition size rule, specify at least one resolution that is equal to, or greater than, Min top rendition size. * If you specify a Min bottom rendition size rule, only specify resolutions that are equal to, or greater than, Min bottom rendition size. * If you specify a Force include renditions rule, do not specify a separate rule for Allowed renditions. * Note: The ABR stack may include other resolutions that you do not specify here, depending on the Max renditions setting. Use Allowed renditions to specify a list of possible resolutions in your ABR stack. * (Required) The number of resolutions that you specify must be equal to, or greater than, the Max renditions setting. * MediaConvert will create an ABR stack exclusively from the list of resolutions that you specify. * Some resolutions in the Allowed renditions list may not be included, however you can force a resolution to be included by setting Required to ENABLED. * You must specify at least one resolution that is greater than or equal to any resolutions that you specify in Min top rendition size or Min bottom rendition size. * If you specify Allowed renditions, you must not specify a separate rule for Force include renditions.',
  })

export type RuleTypeSchema = z.infer<typeof RuleTypeSchema>

export const AutomatedAbrRuleSchema = z
  .object({
    AllowedRenditions: z
      .intersection(
        ListOfAllowedRenditionSizeSchema,
        z
          .any()
          .meta({
            description:
              'When customer adds the allowed renditions rule for auto ABR ladder, they are required to add at leat one rendition to allowedRenditions list',
          }),
      )
      .exactOptional(),
    ForceIncludeRenditions: z
      .intersection(
        ListOfForceIncludeRenditionSizeSchema,
        z
          .any()
          .meta({
            description:
              'When customer adds the force include renditions rule for auto ABR ladder, they are required to add at leat one rendition to forceIncludeRenditions list',
          }),
      )
      .exactOptional(),
    MinBottomRenditionSize: z
      .intersection(
        MinBottomRenditionSizeSchema,
        z
          .any()
          .meta({
            description:
              'Use Min bottom rendition size to specify a minimum size for the lowest resolution in your ABR stack. * The lowest resolution in your ABR stack will be equal to or greater than the value that you enter. For example: If you specify 640x360 the lowest resolution in your ABR stack will be equal to or greater than to 640x360. * If you specify a Min top rendition size rule, the value that you specify for Min bottom rendition size must be less than, or equal to, Min top rendition size.',
          }),
      )
      .exactOptional(),
    MinTopRenditionSize: z
      .intersection(
        MinTopRenditionSizeSchema,
        z
          .any()
          .meta({
            description:
              'Use Min top rendition size to specify a minimum size for the highest resolution in your ABR stack. * The highest resolution in your ABR stack will be equal to or greater than the value that you enter. For example: If you specify 1280x720 the highest resolution in your ABR stack will be equal to or greater than 1280x720. * If you specify a value for Max resolution, the value that you specify for Min top rendition size must be less than, or equal to, Max resolution.',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        RuleTypeSchema,
        z
          .any()
          .meta({
            description:
              'Use Min top rendition size to specify a minimum size for the highest resolution in your ABR stack. * The highest resolution in your ABR stack will be equal to or greater than the value that you enter. For example: If you specify 1280x720 the highest resolution in your ABR stack will be equal to or greater than 1280x720. * If you specify a value for Max resolution, the value that you specify for Min top rendition size must be less than, or equal to, Max resolution. Use Min bottom rendition size to specify a minimum size for the lowest resolution in your ABR stack. * The lowest resolution in your ABR stack will be equal to or greater than the value that you enter. For example: If you specify 640x360 the lowest resolution in your ABR stack will be equal to or greater than to 640x360. * If you specify a Min top rendition size rule, the value that you specify for Min bottom rendition size must be less than, or equal to, Min top rendition size. Use Force include renditions to specify one or more resolutions to include your ABR stack. * (Recommended) To optimize automated ABR, specify as few resolutions as possible. * (Required) The number of resolutions that you specify must be equal to, or less than, the Max renditions setting. * If you specify a Min top rendition size rule, specify at least one resolution that is equal to, or greater than, Min top rendition size. * If you specify a Min bottom rendition size rule, only specify resolutions that are equal to, or greater than, Min bottom rendition size. * If you specify a Force include renditions rule, do not specify a separate rule for Allowed renditions. * Note: The ABR stack may include other resolutions that you do not specify here, depending on the Max renditions setting. Use Allowed renditions to specify a list of possible resolutions in your ABR stack. * (Required) The number of resolutions that you specify must be equal to, or greater than, the Max renditions setting. * MediaConvert will create an ABR stack exclusively from the list of resolutions that you specify. * Some resolutions in the Allowed renditions list may not be included, however you can force a resolution to be included by setting Required to ENABLED. * You must specify at least one resolution that is greater than or equal to any resolutions that you specify in Min top rendition size or Min bottom rendition size. * If you specify Allowed renditions, you must not specify a separate rule for Force include renditions.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specify one or more Automated ABR rule types. Note: Force include and Allowed renditions are mutually exclusive.',
  })

export type AutomatedAbrRuleSchema = z.infer<typeof AutomatedAbrRuleSchema>

export const ListOfAutomatedAbrRuleSchema = z.array(AutomatedAbrRuleSchema)

export type ListOfAutomatedAbrRuleSchema = z.infer<typeof ListOfAutomatedAbrRuleSchema>

export const AutomatedAbrSettingsSchema = z
  .object({
    MaxAbrBitrate: z
      .intersection(
        IntegerMin100000Max100000000Schema,
        z
          .any()
          .meta({
            description:
              "Optional. The maximum target bit rate used in your automated ABR stack. Use this value to set an upper limit on the bandwidth consumed by the highest-quality rendition. This is the rendition that is delivered to viewers with the fastest internet connections. If you don't specify a value, MediaConvert uses 8,000,000 (8 mb/s) by default.",
          }),
      )
      .exactOptional(),
    MaxRenditions: z
      .intersection(
        IntegerMin3Max15Schema,
        z
          .any()
          .meta({
            description:
              'Optional. The maximum number of renditions that MediaConvert will create in your automated ABR stack. The number of renditions is determined automatically, based on analysis of each job, but will never exceed this limit. When you set this to Auto in the console, which is equivalent to excluding it from your JSON job specification, MediaConvert defaults to a limit of 15.',
          }),
      )
      .exactOptional(),
    MinAbrBitrate: z
      .intersection(
        IntegerMin100000Max100000000Schema,
        z
          .any()
          .meta({
            description:
              "Optional. The minimum target bitrate used in your automated ABR stack. Use this value to set a lower limit on the bitrate of video delivered to viewers with slow internet connections. If you don't specify a value, MediaConvert uses 600,000 (600 kb/s) by default.",
          }),
      )
      .exactOptional(),
    Rules: z
      .intersection(
        ListOfAutomatedAbrRuleSchema,
        z
          .any()
          .meta({
            description:
              'Optional. Use Automated ABR rules to specify restrictions for the rendition sizes MediaConvert will create in your ABR stack. You can use these rules if your ABR workflow has specific rendition size requirements, but you still want MediaConvert to optimize for video quality and overall file size.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Use automated ABR to have MediaConvert set up the renditions in your ABR package for you automatically, based on characteristics of your input video. This feature optimizes video quality while minimizing the overall size of your ABR package.',
  })

export type AutomatedAbrSettingsSchema = z.infer<typeof AutomatedAbrSettingsSchema>

export const AutomatedEncodingSettingsSchema = z
  .object({
    AbrSettings: z
      .intersection(
        AutomatedAbrSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Use automated ABR to have MediaConvert set up the renditions in your ABR package for you automatically, based on characteristics of your input video. This feature optimizes video quality while minimizing the overall size of your ABR package.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Use automated encoding to have MediaConvert choose your encoding settings for you, based on characteristics of your input video.',
  })

export type AutomatedEncodingSettingsSchema = z.infer<typeof AutomatedEncodingSettingsSchema>

export const CmafAdditionalManifestSchema = z
  .object({
    ManifestNameModifier: z
      .intersection(
        StringMin1Schema,
        z
          .any()
          .meta({
            description:
              'Specify a name modifier that the service adds to the name of this manifest to make it different from the file names of the other main manifests in the output group. For example, say that the default main manifest for your HLS group is film-name.m3u8. If you enter "-no-premium" for this setting, then the file name the service generates for this top-level manifest is film-name-no-premium.m3u8. For HLS output groups, specify a manifestNameModifier that is different from the nameModifier of the output. The service uses the output name modifier to create unique names for the individual variant manifests.',
          }),
      )
      .exactOptional(),
    SelectedOutputs: z
      .intersection(
        ListOfStringMin1Schema,
        z
          .any()
          .meta({
            description:
              'Specify the outputs that you want this additional top-level manifest to reference.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specify the details for each pair of HLS and DASH additional manifests that you want the service to generate for this CMAF output group. Each pair of manifests can reference a different subset of outputs in the group.',
  })

export type CmafAdditionalManifestSchema = z.infer<typeof CmafAdditionalManifestSchema>

export const ListOfCmafAdditionalManifestSchema = z.array(CmafAdditionalManifestSchema)

export type ListOfCmafAdditionalManifestSchema = z.infer<typeof ListOfCmafAdditionalManifestSchema>

export const CmafClientCacheSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({
    description:
      'Disable this setting only when your workflow requires the #EXT-X-ALLOW-CACHE:no tag. Otherwise, keep the default value Enabled (ENABLED) and control caching in your video distribution set up. For example, use the Cache-Control http header.',
  })

export type CmafClientCacheSchema = z.infer<typeof CmafClientCacheSchema>

export const CmafCodecSpecificationSchema = z
  .enum(['RFC_6381', 'RFC_4281'])
  .meta({
    description:
      'Specification to use (RFC-6381 or the default RFC-4281) during m3u8 playlist generation.',
  })

export type CmafCodecSpecificationSchema = z.infer<typeof CmafCodecSpecificationSchema>

export const DashManifestStyleSchema = z
  .enum(['BASIC', 'COMPACT', 'DISTINCT'])
  .meta({
    description:
      'Specify how MediaConvert writes SegmentTimeline in your output DASH manifest. To write a SegmentTimeline in each video Representation: Keep the default value, Basic. To write a common SegmentTimeline in the video AdaptationSet: Choose Compact. Note that MediaConvert will still write a SegmentTimeline in any Representation that does not share a common timeline. To write a video AdaptationSet for each different output framerate, and a common SegmentTimeline in each AdaptationSet: Choose Distinct.',
  })

export type DashManifestStyleSchema = z.infer<typeof DashManifestStyleSchema>

export const S3ObjectCannedAclSchema = z
  .enum(['PUBLIC_READ', 'AUTHENTICATED_READ', 'BUCKET_OWNER_READ', 'BUCKET_OWNER_FULL_CONTROL'])
  .meta({ description: 'Choose an Amazon S3 canned ACL for MediaConvert to apply to this output.' })

export type S3ObjectCannedAclSchema = z.infer<typeof S3ObjectCannedAclSchema>

export const S3DestinationAccessControlSchema = z
  .object({
    CannedAcl: z
      .intersection(
        S3ObjectCannedAclSchema,
        z
          .any()
          .meta({
            description: 'Choose an Amazon S3 canned ACL for MediaConvert to apply to this output.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Optional. Have MediaConvert automatically apply Amazon S3 access control for the outputs in this output group. When you don't use this setting, S3 automatically applies the default access control list PRIVATE.",
  })

export type S3DestinationAccessControlSchema = z.infer<typeof S3DestinationAccessControlSchema>

export const S3ServerSideEncryptionTypeSchema = z
  .enum(['SERVER_SIDE_ENCRYPTION_S3', 'SERVER_SIDE_ENCRYPTION_KMS'])
  .meta({
    description:
      'Specify how you want your data keys managed. AWS uses data keys to encrypt your content. AWS also encrypts the data keys themselves, using a customer master key (CMK), and then stores the encrypted data keys alongside your encrypted content. Use this setting to specify which AWS service manages the CMK. For simplest set up, choose Amazon S3 (SERVER_SIDE_ENCRYPTION_S3). If you want your master key to be managed by AWS Key Management Service (KMS), choose AWS KMS (SERVER_SIDE_ENCRYPTION_KMS). By default, when you choose AWS KMS, KMS uses the AWS managed customer master key (CMK) associated with Amazon S3 to encrypt your data keys. You can optionally choose to specify a different, customer managed CMK. Do so by specifying the Amazon Resource Name (ARN) of the key for the setting KMS ARN (kmsKeyArn).',
  })

export type S3ServerSideEncryptionTypeSchema = z.infer<typeof S3ServerSideEncryptionTypeSchema>

export const StringPatternAZaZ0902Schema = z.string().regex(/^[A-Za-z0-9+\/]+={0,2}$/)

export type StringPatternAZaZ0902Schema = z.infer<typeof StringPatternAZaZ0902Schema>

export const StringPatternArnAwsUsGovCnKmsAZ26EastWestCentralNorthSouthEastWest1912D12KeyAFAF098AFAF094AFAF094AFAF094AFAF0912MrkAFAF0932Schema =
  z
    .string()
    .regex(
      /^arn:aws(-us-gov|-cn)?:kms:[a-z-]{2,6}-(east|west|central|((north|south)(east|west)?))-[1-9]{1,2}:\d{12}:key\/([a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}|mrk-[a-fA-F0-9]{32})$/,
    )

export type StringPatternArnAwsUsGovCnKmsAZ26EastWestCentralNorthSouthEastWest1912D12KeyAFAF098AFAF094AFAF094AFAF094AFAF0912MrkAFAF0932Schema =
  z.infer<
    typeof StringPatternArnAwsUsGovCnKmsAZ26EastWestCentralNorthSouthEastWest1912D12KeyAFAF098AFAF094AFAF094AFAF094AFAF0912MrkAFAF0932Schema
  >

export const S3EncryptionSettingsSchema = z
  .object({
    EncryptionType: z
      .intersection(
        S3ServerSideEncryptionTypeSchema,
        z
          .any()
          .meta({
            description:
              'Specify how you want your data keys managed. AWS uses data keys to encrypt your content. AWS also encrypts the data keys themselves, using a customer master key (CMK), and then stores the encrypted data keys alongside your encrypted content. Use this setting to specify which AWS service manages the CMK. For simplest set up, choose Amazon S3 (SERVER_SIDE_ENCRYPTION_S3). If you want your master key to be managed by AWS Key Management Service (KMS), choose AWS KMS (SERVER_SIDE_ENCRYPTION_KMS). By default, when you choose AWS KMS, KMS uses the AWS managed customer master key (CMK) associated with Amazon S3 to encrypt your data keys. You can optionally choose to specify a different, customer managed CMK. Do so by specifying the Amazon Resource Name (ARN) of the key for the setting KMS ARN (kmsKeyArn).',
          }),
      )
      .exactOptional(),
    KmsEncryptionContext: z
      .intersection(
        StringPatternAZaZ0902Schema,
        z
          .any()
          .meta({
            description:
              'Optionally, specify the encryption context that you want to use alongside your KMS key. AWS KMS uses this encryption context as additional authenticated data (AAD) to support authenticated encryption. This value must be a base64-encoded UTF-8 string holding JSON which represents a string-string map. To use this setting, you must also set Server-side encryption (S3ServerSideEncryptionType) to AWS KMS (SERVER_SIDE_ENCRYPTION_KMS). For more information about encryption context, see: https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#encrypt_context.',
          }),
      )
      .exactOptional(),
    KmsKeyArn: z
      .intersection(
        StringPatternArnAwsUsGovCnKmsAZ26EastWestCentralNorthSouthEastWest1912D12KeyAFAF098AFAF094AFAF094AFAF094AFAF0912MrkAFAF0932Schema,
        z
          .any()
          .meta({
            description:
              "Optionally, specify the customer master key (CMK) that you want to use to encrypt the data key that AWS uses to encrypt your output content. Enter the Amazon Resource Name (ARN) of the CMK. To use this setting, you must also set Server-side encryption (S3ServerSideEncryptionType) to AWS KMS (SERVER_SIDE_ENCRYPTION_KMS). If you set Server-side encryption to AWS KMS but don't specify a CMK here, AWS uses the AWS managed CMK associated with Amazon S3.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Settings for how your job outputs are encrypted as they are uploaded to Amazon S3.',
  })

export type S3EncryptionSettingsSchema = z.infer<typeof S3EncryptionSettingsSchema>

export const S3DestinationSettingsSchema = z
  .object({
    AccessControl: z
      .intersection(
        S3DestinationAccessControlSchema,
        z
          .any()
          .meta({
            description:
              "Optional. Have MediaConvert automatically apply Amazon S3 access control for the outputs in this output group. When you don't use this setting, S3 automatically applies the default access control list PRIVATE.",
          }),
      )
      .exactOptional(),
    Encryption: z
      .intersection(
        S3EncryptionSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings for how your job outputs are encrypted as they are uploaded to Amazon S3.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Settings associated with S3 destination' })

export type S3DestinationSettingsSchema = z.infer<typeof S3DestinationSettingsSchema>

export const DestinationSettingsSchema = z
  .object({
    S3Settings: z
      .intersection(
        S3DestinationSettingsSchema,
        z.any().meta({ description: 'Settings associated with S3 destination' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Settings associated with the destination. Will vary based on the type of destination',
  })

export type DestinationSettingsSchema = z.infer<typeof DestinationSettingsSchema>

export const StringMin32Max32Pattern09aFAF32Schema = z
  .string()
  .regex(/^[0-9a-fA-F]{32}$/)
  .length(32)

export type StringMin32Max32Pattern09aFAF32Schema = z.infer<
  typeof StringMin32Max32Pattern09aFAF32Schema
>

export const CmafEncryptionTypeSchema = z
  .enum(['SAMPLE_AES', 'AES_CTR'])
  .meta({
    description:
      'Specify the encryption scheme that you want the service to use when encrypting your CMAF segments. Choose AES-CBC subsample (SAMPLE-AES) or AES_CTR (AES-CTR).',
  })

export type CmafEncryptionTypeSchema = z.infer<typeof CmafEncryptionTypeSchema>

export const CmafInitializationVectorInManifestSchema = z
  .enum(['INCLUDE', 'EXCLUDE'])
  .meta({
    description:
      'When you use DRM with CMAF outputs, choose whether the service writes the 128-bit encryption initialization vector in the HLS and DASH manifests.',
  })

export type CmafInitializationVectorInManifestSchema = z.infer<
  typeof CmafInitializationVectorInManifestSchema
>

export const StringPatternArnAwsUsGovAcmSchema = z.string().regex(/^arn:aws(-us-gov)?:acm:/)

export type StringPatternArnAwsUsGovAcmSchema = z.infer<typeof StringPatternArnAwsUsGovAcmSchema>

export const StringMin36Max36Pattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema = z
  .string()
  .regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)
  .length(36)

export type StringMin36Max36Pattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema = z.infer<
  typeof StringMin36Max36Pattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema
>

export const ListOfStringMin36Max36Pattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema = z.array(
  StringMin36Max36Pattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema,
)

export type ListOfStringMin36Max36Pattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema = z.infer<
  typeof ListOfStringMin36Max36Pattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema
>

export const StringPatternWSchema = z.string().regex(/^[\w-]+$/)

export type StringPatternWSchema = z.infer<typeof StringPatternWSchema>

export const SpekeKeyProviderCmafSchema = z
  .object({
    CertificateArn: z
      .intersection(
        StringPatternArnAwsUsGovAcmSchema,
        z
          .any()
          .meta({
            description:
              "If you want your key provider to encrypt the content keys that it provides to MediaConvert, set up a certificate with a master key using AWS Certificate Manager. Specify the certificate's Amazon Resource Name (ARN) here.",
          }),
      )
      .exactOptional(),
    DashSignaledSystemIds: z
      .intersection(
        ListOfStringMin36Max36Pattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema,
        z
          .any()
          .meta({
            description:
              'Specify the DRM system IDs that you want signaled in the DASH manifest that MediaConvert creates as part of this CMAF package. The DASH manifest can currently signal up to three system IDs. For more information, see https://dashif.org/identifiers/content_protection/.',
          }),
      )
      .exactOptional(),
    HlsSignaledSystemIds: z
      .intersection(
        ListOfStringMin36Max36Pattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema,
        z
          .any()
          .meta({
            description:
              'Specify the DRM system ID that you want signaled in the HLS manifest that MediaConvert creates as part of this CMAF package. The HLS manifest can currently signal only one system ID. For more information, see https://dashif.org/identifiers/content_protection/.',
          }),
      )
      .exactOptional(),
    ResourceId: z
      .intersection(
        StringPatternWSchema,
        z
          .any()
          .meta({
            description:
              'Specify the resource ID that your SPEKE-compliant key provider uses to identify this content.',
          }),
      )
      .exactOptional(),
    Url: z
      .intersection(
        StringPatternHttpsSchema,
        z
          .any()
          .meta({
            description:
              'Specify the URL to the key server that your SPEKE-compliant DRM key provider uses to provide keys for encrypting your content.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'If your output group type is CMAF, use these settings when doing DRM encryption with a SPEKE-compliant key provider. If your output group type is HLS, DASH, or Microsoft Smooth, use the SpekeKeyProvider settings instead.',
  })

export type SpekeKeyProviderCmafSchema = z.infer<typeof SpekeKeyProviderCmafSchema>

export const StringPatternIdentityAZaZ26AZaZ09163Schema = z
  .string()
  .regex(/^(identity|[A-Za-z]{2,6}(\.[A-Za-z0-9-]{1,63})+)$/)

export type StringPatternIdentityAZaZ26AZaZ09163Schema = z.infer<
  typeof StringPatternIdentityAZaZ26AZaZ09163Schema
>

export const StringPatternDDSchema = z.string().regex(/^(\d+(\/\d+)*)$/)

export type StringPatternDDSchema = z.infer<typeof StringPatternDDSchema>

export const StringPatternAZaZ0932Schema = z.string().regex(/^[A-Za-z0-9]{32}$/)

export type StringPatternAZaZ0932Schema = z.infer<typeof StringPatternAZaZ0932Schema>

export const StaticKeyProviderSchema = z
  .object({
    KeyFormat: z
      .intersection(
        StringPatternIdentityAZaZ26AZaZ09163Schema,
        z
          .any()
          .meta({
            description:
              "Relates to DRM implementation. Sets the value of the KEYFORMAT attribute. Must be 'identity' or a reverse DNS string. May be omitted to indicate an implicit value of 'identity'.",
          }),
      )
      .exactOptional(),
    KeyFormatVersions: z
      .intersection(
        StringPatternDDSchema,
        z
          .any()
          .meta({
            description:
              'Relates to DRM implementation. Either a single positive integer version value or a slash delimited list of version values (1/2/3).',
          }),
      )
      .exactOptional(),
    StaticKeyValue: z
      .intersection(
        StringPatternAZaZ0932Schema,
        z
          .any()
          .meta({
            description:
              'Relates to DRM implementation. Use a 32-character hexidecimal string to specify Key Value (StaticKeyValue).',
          }),
      )
      .exactOptional(),
    Url: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Relates to DRM implementation. The location of the license server used for protecting content.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Use these settings to set up encryption with a static key provider.' })

export type StaticKeyProviderSchema = z.infer<typeof StaticKeyProviderSchema>

export const CmafKeyProviderTypeSchema = z
  .enum(['SPEKE', 'STATIC_KEY'])
  .meta({
    description:
      'Specify whether your DRM encryption key is static or from a key provider that follows the SPEKE standard. For more information about SPEKE, see https://docs.aws.amazon.com/speke/latest/documentation/what-is-speke.html.',
  })

export type CmafKeyProviderTypeSchema = z.infer<typeof CmafKeyProviderTypeSchema>

export const CmafEncryptionSettingsSchema = z
  .object({
    ConstantInitializationVector: z
      .intersection(
        StringMin32Max32Pattern09aFAF32Schema,
        z
          .any()
          .meta({
            description:
              'This is a 128-bit, 16-byte hex value represented by a 32-character text string. If this parameter is not set then the Initialization Vector will follow the segment number by default.',
          }),
      )
      .exactOptional(),
    EncryptionMethod: z
      .intersection(
        CmafEncryptionTypeSchema,
        z
          .any()
          .meta({
            description:
              'Specify the encryption scheme that you want the service to use when encrypting your CMAF segments. Choose AES-CBC subsample (SAMPLE-AES) or AES_CTR (AES-CTR).',
          }),
      )
      .exactOptional(),
    InitializationVectorInManifest: z
      .intersection(
        CmafInitializationVectorInManifestSchema,
        z
          .any()
          .meta({
            description:
              'When you use DRM with CMAF outputs, choose whether the service writes the 128-bit encryption initialization vector in the HLS and DASH manifests.',
          }),
      )
      .exactOptional(),
    SpekeKeyProvider: z
      .intersection(
        SpekeKeyProviderCmafSchema,
        z
          .any()
          .meta({
            description:
              'If your output group type is CMAF, use these settings when doing DRM encryption with a SPEKE-compliant key provider. If your output group type is HLS, DASH, or Microsoft Smooth, use the SpekeKeyProvider settings instead.',
          }),
      )
      .exactOptional(),
    StaticKeyProvider: z
      .intersection(
        StaticKeyProviderSchema,
        z
          .any()
          .meta({
            description: 'Use these settings to set up encryption with a static key provider.',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        CmafKeyProviderTypeSchema,
        z
          .any()
          .meta({
            description:
              'Specify whether your DRM encryption key is static or from a key provider that follows the SPEKE standard. For more information about SPEKE, see https://docs.aws.amazon.com/speke/latest/documentation/what-is-speke.html.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Settings for CMAF encryption' })

export type CmafEncryptionSettingsSchema = z.infer<typeof CmafEncryptionSettingsSchema>

export const CmafImageBasedTrickPlaySchema = z
  .enum(['NONE', 'THUMBNAIL', 'THUMBNAIL_AND_FULLFRAME', 'ADVANCED'])
  .meta({
    description:
      'Specify whether MediaConvert generates images for trick play. Keep the default value, None (NONE), to not generate any images. Choose Thumbnail (THUMBNAIL) to generate tiled thumbnails. Choose Thumbnail and full frame (THUMBNAIL_AND_FULLFRAME) to generate tiled thumbnails and full-resolution images of single frames. When you enable Write HLS manifest (WriteHlsManifest), MediaConvert creates a child manifest for each set of images that you generate and adds corresponding entries to the parent manifest. When you enable Write DASH manifest (WriteDashManifest), MediaConvert adds an entry in the .mpd manifest for each set of images that you generate. A common application for these images is Roku trick mode. The thumbnails and full-frame images that MediaConvert creates with this feature are compatible with this Roku specification: https://developer.roku.com/docs/developer-program/media-playback/trick-mode/hls-and-dash.md',
  })

export type CmafImageBasedTrickPlaySchema = z.infer<typeof CmafImageBasedTrickPlaySchema>

export const CmafIntervalCadenceSchema = z
  .enum(['FOLLOW_IFRAME', 'FOLLOW_CUSTOM'])
  .meta({
    description:
      'The cadence MediaConvert follows for generating thumbnails. If set to FOLLOW_IFRAME, MediaConvert generates thumbnails for each IDR frame in the output (matching the GOP cadence). If set to FOLLOW_CUSTOM, MediaConvert generates thumbnails according to the interval you specify in thumbnailInterval.',
  })

export type CmafIntervalCadenceSchema = z.infer<typeof CmafIntervalCadenceSchema>

export const IntegerMin2Max4096Schema = z.int().min(2).max(4096)

export type IntegerMin2Max4096Schema = z.infer<typeof IntegerMin2Max4096Schema>

export const DoubleMin0Max2147483647Schema = z.number()

export type DoubleMin0Max2147483647Schema = z.infer<typeof DoubleMin0Max2147483647Schema>

export const IntegerMin8Max4096Schema = z.int().min(8).max(4096)

export type IntegerMin8Max4096Schema = z.infer<typeof IntegerMin8Max4096Schema>

export const IntegerMin1Max2048Schema = z.int().min(1).max(2048)

export type IntegerMin1Max2048Schema = z.infer<typeof IntegerMin1Max2048Schema>

export const IntegerMin1Max512Schema = z.int().min(1).max(512)

export type IntegerMin1Max512Schema = z.infer<typeof IntegerMin1Max512Schema>

export const CmafImageBasedTrickPlaySettingsSchema = z
  .object({
    IntervalCadence: z
      .intersection(
        CmafIntervalCadenceSchema,
        z
          .any()
          .meta({
            description:
              'The cadence MediaConvert follows for generating thumbnails. If set to FOLLOW_IFRAME, MediaConvert generates thumbnails for each IDR frame in the output (matching the GOP cadence). If set to FOLLOW_CUSTOM, MediaConvert generates thumbnails according to the interval you specify in thumbnailInterval.',
          }),
      )
      .exactOptional(),
    ThumbnailHeight: z
      .intersection(
        IntegerMin2Max4096Schema,
        z
          .any()
          .meta({
            description:
              'Height of each thumbnail within each tile image, in pixels. Leave blank to maintain aspect ratio with thumbnail width. If following the aspect ratio would lead to a total tile height greater than 4096, then the job will be rejected. Must be divisible by 2.',
          }),
      )
      .exactOptional(),
    ThumbnailInterval: z
      .intersection(
        DoubleMin0Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              "Enter the interval, in seconds, that MediaConvert uses to generate thumbnails. If the interval you enter doesn't align with the output frame rate, MediaConvert automatically rounds the interval to align with the output frame rate. For example, if the output frame rate is 29.97 frames per second and you enter 5, MediaConvert uses a 150 frame interval to generate thumbnails.",
          }),
      )
      .exactOptional(),
    ThumbnailWidth: z
      .intersection(
        IntegerMin8Max4096Schema,
        z
          .any()
          .meta({
            description:
              'Width of each thumbnail within each tile image, in pixels. Default is 312. Must be divisible by 8.',
          }),
      )
      .exactOptional(),
    TileHeight: z
      .intersection(
        IntegerMin1Max2048Schema,
        z
          .any()
          .meta({
            description:
              'Number of thumbnails in each column of a tile image. Set a value between 2 and 2048. Must be divisible by 2.',
          }),
      )
      .exactOptional(),
    TileWidth: z
      .intersection(
        IntegerMin1Max512Schema,
        z
          .any()
          .meta({
            description:
              'Number of thumbnails in each row of a tile image. Set a value between 1 and 512.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Tile and thumbnail settings applicable when imageBasedTrickPlay is ADVANCED',
  })

export type CmafImageBasedTrickPlaySettingsSchema = z.infer<
  typeof CmafImageBasedTrickPlaySettingsSchema
>

export const CmafManifestCompressionSchema = z
  .enum(['GZIP', 'NONE'])
  .meta({ description: 'When set to GZIP, compresses HLS playlist.' })

export type CmafManifestCompressionSchema = z.infer<typeof CmafManifestCompressionSchema>

export const CmafManifestDurationFormatSchema = z
  .enum(['FLOATING_POINT', 'INTEGER'])
  .meta({
    description:
      'Indicates whether the output manifest should use floating point values for segment duration.',
  })

export type CmafManifestDurationFormatSchema = z.infer<typeof CmafManifestDurationFormatSchema>

export const CmafMpdManifestBandwidthTypeSchema = z
  .enum(['AVERAGE', 'MAX'])
  .meta({
    description:
      'Specify how the value for bandwidth is determined for each video Representation in your output MPD manifest. We recommend that you choose a MPD manifest bandwidth type that is compatible with your downstream player configuration. Max: Use the same value that you specify for Max bitrate in the video output, in bits per second. Average: Use the calculated average bitrate of the encoded video output, in bits per second.',
  })

export type CmafMpdManifestBandwidthTypeSchema = z.infer<typeof CmafMpdManifestBandwidthTypeSchema>

export const CmafMpdProfileSchema = z
  .enum(['MAIN_PROFILE', 'ON_DEMAND_PROFILE'])
  .meta({
    description:
      'Specify whether your DASH profile is on-demand or main. When you choose Main profile (MAIN_PROFILE), the service signals urn:mpeg:dash:profile:isoff-main:2011 in your .mpd DASH manifest. When you choose On-demand (ON_DEMAND_PROFILE), the service signals urn:mpeg:dash:profile:isoff-on-demand:2011 in your .mpd. When you choose On-demand, you must also set the output group setting Segment control (SegmentControl) to Single file (SINGLE_FILE).',
  })

export type CmafMpdProfileSchema = z.infer<typeof CmafMpdProfileSchema>

export const CmafPtsOffsetHandlingForBFramesSchema = z
  .enum(['ZERO_BASED', 'MATCH_INITIAL_PTS'])
  .meta({
    description:
      "Use this setting only when your output video stream has B-frames, which causes the initial presentation time stamp (PTS) to be offset from the initial decode time stamp (DTS). Specify how MediaConvert handles PTS when writing time stamps in output DASH manifests. Choose Match initial PTS (MATCH_INITIAL_PTS) when you want MediaConvert to use the initial PTS as the first time stamp in the manifest. Choose Zero-based (ZERO_BASED) to have MediaConvert ignore the initial PTS in the video stream and instead write the initial time stamp as zero in the manifest. For outputs that don't have B-frames, the time stamps in your DASH manifests start at zero regardless of your choice here.",
  })

export type CmafPtsOffsetHandlingForBFramesSchema = z.infer<
  typeof CmafPtsOffsetHandlingForBFramesSchema
>

export const CmafSegmentControlSchema = z
  .enum(['SINGLE_FILE', 'SEGMENTED_FILES'])
  .meta({
    description:
      'When set to SINGLE_FILE, a single output file is generated, which is internally segmented using the Fragment Length and Segment Length. When set to SEGMENTED_FILES, separate segment files will be created.',
  })

export type CmafSegmentControlSchema = z.infer<typeof CmafSegmentControlSchema>

export const CmafSegmentLengthControlSchema = z
  .enum(['EXACT', 'GOP_MULTIPLE'])
  .meta({
    description:
      'Specify how you want MediaConvert to determine the segment length. Choose Exact (EXACT) to have the encoder use the exact length that you specify with the setting Segment length (SegmentLength). This might result in extra I-frames. Choose Multiple of GOP (GOP_MULTIPLE) to have the encoder round up the segment lengths to match the next GOP boundary.',
  })

export type CmafSegmentLengthControlSchema = z.infer<typeof CmafSegmentLengthControlSchema>

export const CmafStreamInfResolutionSchema = z
  .enum(['INCLUDE', 'EXCLUDE'])
  .meta({
    description:
      'Include or exclude RESOLUTION attribute for video in EXT-X-STREAM-INF tag of variant manifest.',
  })

export type CmafStreamInfResolutionSchema = z.infer<typeof CmafStreamInfResolutionSchema>

export const CmafTargetDurationCompatibilityModeSchema = z
  .enum(['LEGACY', 'SPEC_COMPLIANT'])
  .meta({
    description:
      'When set to LEGACY, the segment target duration is always rounded up to the nearest integer value above its current value in seconds. When set to SPEC\\\\_COMPLIANT, the segment target duration is rounded up to the nearest integer value if fraction seconds are greater than or equal to 0.5 (>= 0.5) and rounded down if less than 0.5 (< 0.5). You may need to use LEGACY if your client needs to ensure that the target duration is always longer than the actual duration of the segment. Some older players may experience interrupted playback when the actual duration of a track in a segment is longer than the target duration.',
  })

export type CmafTargetDurationCompatibilityModeSchema = z.infer<
  typeof CmafTargetDurationCompatibilityModeSchema
>

export const CmafVideoCompositionOffsetsSchema = z
  .enum(['SIGNED', 'UNSIGNED'])
  .meta({
    description:
      'Specify the video sample composition time offset mode in the output fMP4 TRUN box. For wider player compatibility, set Video composition offsets to Unsigned or leave blank. The earliest presentation time may be greater than zero, and sample composition time offsets will increment using unsigned integers. For strict fMP4 video and audio timing, set Video composition offsets to Signed. The earliest presentation time will be equal to zero, and sample composition time offsets will increment using signed integers.',
  })

export type CmafVideoCompositionOffsetsSchema = z.infer<typeof CmafVideoCompositionOffsetsSchema>

export const CmafWriteDASHManifestSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({
    description: 'When set to ENABLED, a DASH MPD manifest will be generated for this output.',
  })

export type CmafWriteDASHManifestSchema = z.infer<typeof CmafWriteDASHManifestSchema>

export const CmafWriteHLSManifestSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({
    description: 'When set to ENABLED, an Apple HLS manifest will be generated for this output.',
  })

export type CmafWriteHLSManifestSchema = z.infer<typeof CmafWriteHLSManifestSchema>

export const CmafWriteSegmentTimelineInRepresentationSchema = z
  .enum(['ENABLED', 'DISABLED'])
  .meta({
    description:
      "When you enable Precise segment duration in DASH manifests (writeSegmentTimelineInRepresentation), your DASH manifest shows precise segment durations. The segment duration information appears inside the SegmentTimeline element, inside SegmentTemplate at the Representation level. When this feature isn't enabled, the segment durations in your DASH manifest are approximate. The segment duration information appears in the duration attribute of the SegmentTemplate element.",
  })

export type CmafWriteSegmentTimelineInRepresentationSchema = z.infer<
  typeof CmafWriteSegmentTimelineInRepresentationSchema
>

export const CmafGroupSettingsSchema = z
  .object({
    AdditionalManifests: z
      .intersection(
        ListOfCmafAdditionalManifestSchema,
        z
          .any()
          .meta({
            description:
              'By default, the service creates one top-level .m3u8 HLS manifest and one top -level .mpd DASH manifest for each CMAF output group in your job. These default manifests reference every output in the output group. To create additional top-level manifests that reference a subset of the outputs in the output group, specify a list of them here. For each additional manifest that you specify, the service creates one HLS manifest and one DASH manifest.',
          }),
      )
      .exactOptional(),
    BaseUrl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A partial URI prefix that will be put in the manifest file at the top level BaseURL element. Can be used if streams are delivered from a different URL than the manifest file.',
          }),
      )
      .exactOptional(),
    ClientCache: z
      .intersection(
        CmafClientCacheSchema,
        z
          .any()
          .meta({
            description:
              'Disable this setting only when your workflow requires the #EXT-X-ALLOW-CACHE:no tag. Otherwise, keep the default value Enabled (ENABLED) and control caching in your video distribution set up. For example, use the Cache-Control http header.',
          }),
      )
      .exactOptional(),
    CodecSpecification: z
      .intersection(
        CmafCodecSpecificationSchema,
        z
          .any()
          .meta({
            description:
              'Specification to use (RFC-6381 or the default RFC-4281) during m3u8 playlist generation.',
          }),
      )
      .exactOptional(),
    DashManifestStyle: z
      .intersection(
        DashManifestStyleSchema,
        z
          .any()
          .meta({
            description:
              'Specify how MediaConvert writes SegmentTimeline in your output DASH manifest. To write a SegmentTimeline in each video Representation: Keep the default value, Basic. To write a common SegmentTimeline in the video AdaptationSet: Choose Compact. Note that MediaConvert will still write a SegmentTimeline in any Representation that does not share a common timeline. To write a video AdaptationSet for each different output framerate, and a common SegmentTimeline in each AdaptationSet: Choose Distinct.',
          }),
      )
      .exactOptional(),
    Destination: z
      .intersection(
        StringPatternS3Schema,
        z
          .any()
          .meta({
            description:
              'Use Destination (Destination) to specify the S3 output location and the output filename base. Destination accepts format identifiers. If you do not specify the base filename in the URI, the service will use the filename of the input file. If your job has multiple inputs, the service uses the filename of the first input file.',
          }),
      )
      .exactOptional(),
    DestinationSettings: z
      .intersection(
        DestinationSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings associated with the destination. Will vary based on the type of destination',
          }),
      )
      .exactOptional(),
    Encryption: z
      .intersection(CmafEncryptionSettingsSchema, z.any().meta({ description: 'DRM settings.' }))
      .exactOptional(),
    FragmentLength: z
      .intersection(
        IntegerMin1Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              "Specify the length, in whole seconds, of the mp4 fragments. When you don't specify a value, MediaConvert defaults to 2. Related setting: Use Fragment length control (FragmentLengthControl) to specify whether the encoder enforces this value strictly.",
          }),
      )
      .exactOptional(),
    ImageBasedTrickPlay: z
      .intersection(
        CmafImageBasedTrickPlaySchema,
        z
          .any()
          .meta({
            description:
              'Specify whether MediaConvert generates images for trick play. Keep the default value, None (NONE), to not generate any images. Choose Thumbnail (THUMBNAIL) to generate tiled thumbnails. Choose Thumbnail and full frame (THUMBNAIL_AND_FULLFRAME) to generate tiled thumbnails and full-resolution images of single frames. When you enable Write HLS manifest (WriteHlsManifest), MediaConvert creates a child manifest for each set of images that you generate and adds corresponding entries to the parent manifest. When you enable Write DASH manifest (WriteDashManifest), MediaConvert adds an entry in the .mpd manifest for each set of images that you generate. A common application for these images is Roku trick mode. The thumbnails and full-frame images that MediaConvert creates with this feature are compatible with this Roku specification: https://developer.roku.com/docs/developer-program/media-playback/trick-mode/hls-and-dash.md',
          }),
      )
      .exactOptional(),
    ImageBasedTrickPlaySettings: z
      .intersection(
        CmafImageBasedTrickPlaySettingsSchema,
        z
          .any()
          .meta({
            description:
              'Tile and thumbnail settings applicable when imageBasedTrickPlay is ADVANCED',
          }),
      )
      .exactOptional(),
    ManifestCompression: z
      .intersection(
        CmafManifestCompressionSchema,
        z.any().meta({ description: 'When set to GZIP, compresses HLS playlist.' }),
      )
      .exactOptional(),
    ManifestDurationFormat: z
      .intersection(
        CmafManifestDurationFormatSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the output manifest should use floating point values for segment duration.',
          }),
      )
      .exactOptional(),
    MinBufferTime: z
      .intersection(
        IntegerMin0Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Minimum time of initially buffered media that is needed to ensure smooth playout.',
          }),
      )
      .exactOptional(),
    MinFinalSegmentLength: z
      .intersection(
        DoubleMin0Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Keep this setting at the default value of 0, unless you are troubleshooting a problem with how devices play back the end of your video asset. If you know that player devices are hanging on the final segment of your video because the length of your final segment is too short, use this setting to specify a minimum final segment length, in seconds. Choose a value that is greater than or equal to 1 and less than your segment length. When you specify a value for this setting, the encoder will combine any final segment that is shorter than the length that you specify with the previous segment. For example, your segment length is 3 seconds and your final segment is .5 seconds without a minimum final segment length; when you set the minimum final segment length to 1, your final segment is 3.5 seconds.',
          }),
      )
      .exactOptional(),
    MpdManifestBandwidthType: z
      .intersection(
        CmafMpdManifestBandwidthTypeSchema,
        z
          .any()
          .meta({
            description:
              'Specify how the value for bandwidth is determined for each video Representation in your output MPD manifest. We recommend that you choose a MPD manifest bandwidth type that is compatible with your downstream player configuration. Max: Use the same value that you specify for Max bitrate in the video output, in bits per second. Average: Use the calculated average bitrate of the encoded video output, in bits per second.',
          }),
      )
      .exactOptional(),
    MpdProfile: z
      .intersection(
        CmafMpdProfileSchema,
        z
          .any()
          .meta({
            description:
              'Specify whether your DASH profile is on-demand or main. When you choose Main profile (MAIN_PROFILE), the service signals urn:mpeg:dash:profile:isoff-main:2011 in your .mpd DASH manifest. When you choose On-demand (ON_DEMAND_PROFILE), the service signals urn:mpeg:dash:profile:isoff-on-demand:2011 in your .mpd. When you choose On-demand, you must also set the output group setting Segment control (SegmentControl) to Single file (SINGLE_FILE).',
          }),
      )
      .exactOptional(),
    PtsOffsetHandlingForBFrames: z
      .intersection(
        CmafPtsOffsetHandlingForBFramesSchema,
        z
          .any()
          .meta({
            description:
              "Use this setting only when your output video stream has B-frames, which causes the initial presentation time stamp (PTS) to be offset from the initial decode time stamp (DTS). Specify how MediaConvert handles PTS when writing time stamps in output DASH manifests. Choose Match initial PTS (MATCH_INITIAL_PTS) when you want MediaConvert to use the initial PTS as the first time stamp in the manifest. Choose Zero-based (ZERO_BASED) to have MediaConvert ignore the initial PTS in the video stream and instead write the initial time stamp as zero in the manifest. For outputs that don't have B-frames, the time stamps in your DASH manifests start at zero regardless of your choice here.",
          }),
      )
      .exactOptional(),
    SegmentControl: z
      .intersection(
        CmafSegmentControlSchema,
        z
          .any()
          .meta({
            description:
              'When set to SINGLE_FILE, a single output file is generated, which is internally segmented using the Fragment Length and Segment Length. When set to SEGMENTED_FILES, separate segment files will be created.',
          }),
      )
      .exactOptional(),
    SegmentLength: z
      .intersection(
        IntegerMin1Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              "Specify the length, in whole seconds, of each segment. When you don't specify a value, MediaConvert defaults to 10. Related settings: Use Segment length control (SegmentLengthControl) to specify whether the encoder enforces this value strictly. Use Segment control (CmafSegmentControl) to specify whether MediaConvert creates separate segment files or one content file that has metadata to mark the segment boundaries.",
          }),
      )
      .exactOptional(),
    SegmentLengthControl: z
      .intersection(
        CmafSegmentLengthControlSchema,
        z
          .any()
          .meta({
            description:
              'Specify how you want MediaConvert to determine the segment length. Choose Exact (EXACT) to have the encoder use the exact length that you specify with the setting Segment length (SegmentLength). This might result in extra I-frames. Choose Multiple of GOP (GOP_MULTIPLE) to have the encoder round up the segment lengths to match the next GOP boundary.',
          }),
      )
      .exactOptional(),
    StreamInfResolution: z
      .intersection(
        CmafStreamInfResolutionSchema,
        z
          .any()
          .meta({
            description:
              'Include or exclude RESOLUTION attribute for video in EXT-X-STREAM-INF tag of variant manifest.',
          }),
      )
      .exactOptional(),
    TargetDurationCompatibilityMode: z
      .intersection(
        CmafTargetDurationCompatibilityModeSchema,
        z
          .any()
          .meta({
            description:
              'When set to LEGACY, the segment target duration is always rounded up to the nearest integer value above its current value in seconds. When set to SPEC\\\\_COMPLIANT, the segment target duration is rounded up to the nearest integer value if fraction seconds are greater than or equal to 0.5 (>= 0.5) and rounded down if less than 0.5 (< 0.5). You may need to use LEGACY if your client needs to ensure that the target duration is always longer than the actual duration of the segment. Some older players may experience interrupted playback when the actual duration of a track in a segment is longer than the target duration.',
          }),
      )
      .exactOptional(),
    VideoCompositionOffsets: z
      .intersection(
        CmafVideoCompositionOffsetsSchema,
        z
          .any()
          .meta({
            description:
              'Specify the video sample composition time offset mode in the output fMP4 TRUN box. For wider player compatibility, set Video composition offsets to Unsigned or leave blank. The earliest presentation time may be greater than zero, and sample composition time offsets will increment using unsigned integers. For strict fMP4 video and audio timing, set Video composition offsets to Signed. The earliest presentation time will be equal to zero, and sample composition time offsets will increment using signed integers.',
          }),
      )
      .exactOptional(),
    WriteDashManifest: z
      .intersection(
        CmafWriteDASHManifestSchema,
        z
          .any()
          .meta({
            description:
              'When set to ENABLED, a DASH MPD manifest will be generated for this output.',
          }),
      )
      .exactOptional(),
    WriteHlsManifest: z
      .intersection(
        CmafWriteHLSManifestSchema,
        z
          .any()
          .meta({
            description:
              'When set to ENABLED, an Apple HLS manifest will be generated for this output.',
          }),
      )
      .exactOptional(),
    WriteSegmentTimelineInRepresentation: z
      .intersection(
        CmafWriteSegmentTimelineInRepresentationSchema,
        z
          .any()
          .meta({
            description:
              "When you enable Precise segment duration in DASH manifests (writeSegmentTimelineInRepresentation), your DASH manifest shows precise segment durations. The segment duration information appears inside the SegmentTimeline element, inside SegmentTemplate at the Representation level. When this feature isn't enabled, the segment durations in your DASH manifest are approximate. The segment duration information appears in the duration attribute of the SegmentTemplate element.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Settings related to your CMAF output package. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/outputs-file-ABR.html. When you work directly in your JSON job specification, include this object and any required children when you set Type, under OutputGroupSettings, to CMAF_GROUP_SETTINGS.',
  })

export type CmafGroupSettingsSchema = z.infer<typeof CmafGroupSettingsSchema>

export const DashAdditionalManifestSchema = z
  .object({
    ManifestNameModifier: z
      .intersection(
        StringMin1Schema,
        z
          .any()
          .meta({
            description:
              'Specify a name modifier that the service adds to the name of this manifest to make it different from the file names of the other main manifests in the output group. For example, say that the default main manifest for your DASH group is film-name.mpd. If you enter "-no-premium" for this setting, then the file name the service generates for this top-level manifest is film-name-no-premium.mpd.',
          }),
      )
      .exactOptional(),
    SelectedOutputs: z
      .intersection(
        ListOfStringMin1Schema,
        z
          .any()
          .meta({
            description:
              'Specify the outputs that you want this additional top-level manifest to reference.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specify the details for each additional DASH manifest that you want the service to generate for this output group. Each manifest can reference a different subset of outputs in the group.',
  })

export type DashAdditionalManifestSchema = z.infer<typeof DashAdditionalManifestSchema>

export const ListOfDashAdditionalManifestSchema = z.array(DashAdditionalManifestSchema)

export type ListOfDashAdditionalManifestSchema = z.infer<typeof ListOfDashAdditionalManifestSchema>

export const DashIsoGroupAudioChannelConfigSchemeIdUriSchema = z
  .enum(['MPEG_CHANNEL_CONFIGURATION', 'DOLBY_CHANNEL_CONFIGURATION'])
  .meta({
    description:
      'Use this setting only when your audio codec is a Dolby one (AC3, EAC3, or Atmos) and your downstream workflow requires that your DASH manifest use the Dolby channel configuration tag, rather than the MPEG one. For example, you might need to use this to make dynamic ad insertion work. Specify which audio channel configuration scheme ID URI MediaConvert writes in your DASH manifest. Keep the default value, MPEG channel configuration (MPEG_CHANNEL_CONFIGURATION), to have MediaConvert write this: urn:mpeg:mpegB:cicp:ChannelConfiguration. Choose Dolby channel configuration (DOLBY_CHANNEL_CONFIGURATION) to have MediaConvert write this instead: tag:dolby.com,2014:dash:audio_channel_configuration:2011.',
  })

export type DashIsoGroupAudioChannelConfigSchemeIdUriSchema = z.infer<
  typeof DashIsoGroupAudioChannelConfigSchemeIdUriSchema
>

export const DashIsoPlaybackDeviceCompatibilitySchema = z
  .enum(['CENC_V1', 'UNENCRYPTED_SEI'])
  .meta({
    description:
      'This setting can improve the compatibility of your output with video players on obsolete devices. It applies only to DASH H.264 outputs with DRM encryption. Choose Unencrypted SEI (UNENCRYPTED_SEI) only to correct problems with playback on older devices. Otherwise, keep the default setting CENC v1 (CENC_V1). If you choose Unencrypted SEI, for that output, the service will exclude the access unit delimiter and will leave the SEI NAL units unencrypted.',
  })

export type DashIsoPlaybackDeviceCompatibilitySchema = z.infer<
  typeof DashIsoPlaybackDeviceCompatibilitySchema
>

export const StringPattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema = z
  .string()
  .regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)

export type StringPattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema = z.infer<
  typeof StringPattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema
>

export const ListOfStringPattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema = z.array(
  StringPattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema,
)

export type ListOfStringPattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema = z.infer<
  typeof ListOfStringPattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema
>

export const SpekeKeyProviderSchema = z
  .object({
    CertificateArn: z
      .intersection(
        StringPatternArnAwsUsGovAcmSchema,
        z
          .any()
          .meta({
            description:
              "If you want your key provider to encrypt the content keys that it provides to MediaConvert, set up a certificate with a master key using AWS Certificate Manager. Specify the certificate's Amazon Resource Name (ARN) here.",
          }),
      )
      .exactOptional(),
    ResourceId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specify the resource ID that your SPEKE-compliant key provider uses to identify this content.',
          }),
      )
      .exactOptional(),
    SystemIds: z
      .intersection(
        ListOfStringPattern09aFAF809aFAF409aFAF409aFAF409aFAF12Schema,
        z
          .any()
          .meta({
            description:
              'Relates to SPEKE implementation. DRM system identifiers. DASH output groups support a max of two system ids. Other group types support one system id. See\n https://dashif.org/identifiers/content_protection/ for more details.',
          }),
      )
      .exactOptional(),
    Url: z
      .intersection(
        StringPatternHttpsSchema,
        z
          .any()
          .meta({
            description:
              'Specify the URL to the key server that your SPEKE-compliant DRM key provider uses to provide keys for encrypting your content.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'If your output group type is HLS, DASH, or Microsoft Smooth, use these settings when doing DRM encryption with a SPEKE-compliant key provider. If your output group type is CMAF, use the SpekeKeyProviderCmaf settings instead.',
  })

export type SpekeKeyProviderSchema = z.infer<typeof SpekeKeyProviderSchema>

export const DashIsoEncryptionSettingsSchema = z
  .object({
    PlaybackDeviceCompatibility: z
      .intersection(
        DashIsoPlaybackDeviceCompatibilitySchema,
        z
          .any()
          .meta({
            description:
              'This setting can improve the compatibility of your output with video players on obsolete devices. It applies only to DASH H.264 outputs with DRM encryption. Choose Unencrypted SEI (UNENCRYPTED_SEI) only to correct problems with playback on older devices. Otherwise, keep the default setting CENC v1 (CENC_V1). If you choose Unencrypted SEI, for that output, the service will exclude the access unit delimiter and will leave the SEI NAL units unencrypted.',
          }),
      )
      .exactOptional(),
    SpekeKeyProvider: z
      .intersection(
        SpekeKeyProviderSchema,
        z
          .any()
          .meta({
            description:
              'If your output group type is HLS, DASH, or Microsoft Smooth, use these settings when doing DRM encryption with a SPEKE-compliant key provider. If your output group type is CMAF, use the SpekeKeyProviderCmaf settings instead.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies DRM settings for DASH outputs.' })

export type DashIsoEncryptionSettingsSchema = z.infer<typeof DashIsoEncryptionSettingsSchema>

export const DashIsoHbbtvComplianceSchema = z
  .enum(['HBBTV_1_5', 'NONE'])
  .meta({ description: 'Supports HbbTV specification as indicated' })

export type DashIsoHbbtvComplianceSchema = z.infer<typeof DashIsoHbbtvComplianceSchema>

export const DashIsoImageBasedTrickPlaySchema = z
  .enum(['NONE', 'THUMBNAIL', 'THUMBNAIL_AND_FULLFRAME', 'ADVANCED'])
  .meta({
    description:
      'Specify whether MediaConvert generates images for trick play. Keep the default value, None (NONE), to not generate any images. Choose Thumbnail (THUMBNAIL) to generate tiled thumbnails. Choose Thumbnail and full frame (THUMBNAIL_AND_FULLFRAME) to generate tiled thumbnails and full-resolution images of single frames. MediaConvert adds an entry in the .mpd manifest for each set of images that you generate. A common application for these images is Roku trick mode. The thumbnails and full-frame images that MediaConvert creates with this feature are compatible with this Roku specification: https://developer.roku.com/docs/developer-program/media-playback/trick-mode/hls-and-dash.md',
  })

export type DashIsoImageBasedTrickPlaySchema = z.infer<typeof DashIsoImageBasedTrickPlaySchema>

export const DashIsoIntervalCadenceSchema = z
  .enum(['FOLLOW_IFRAME', 'FOLLOW_CUSTOM'])
  .meta({
    description:
      'The cadence MediaConvert follows for generating thumbnails. If set to FOLLOW_IFRAME, MediaConvert generates thumbnails for each IDR frame in the output (matching the GOP cadence). If set to FOLLOW_CUSTOM, MediaConvert generates thumbnails according to the interval you specify in thumbnailInterval.',
  })

export type DashIsoIntervalCadenceSchema = z.infer<typeof DashIsoIntervalCadenceSchema>

export const IntegerMin1Max4096Schema = z.int().min(1).max(4096)

export type IntegerMin1Max4096Schema = z.infer<typeof IntegerMin1Max4096Schema>

export const DashIsoImageBasedTrickPlaySettingsSchema = z
  .object({
    IntervalCadence: z
      .intersection(
        DashIsoIntervalCadenceSchema,
        z
          .any()
          .meta({
            description:
              'The cadence MediaConvert follows for generating thumbnails. If set to FOLLOW_IFRAME, MediaConvert generates thumbnails for each IDR frame in the output (matching the GOP cadence). If set to FOLLOW_CUSTOM, MediaConvert generates thumbnails according to the interval you specify in thumbnailInterval.',
          }),
      )
      .exactOptional(),
    ThumbnailHeight: z
      .intersection(
        IntegerMin1Max4096Schema,
        z
          .any()
          .meta({
            description:
              'Height of each thumbnail within each tile image, in pixels. Leave blank to maintain aspect ratio with thumbnail width. If following the aspect ratio would lead to a total tile height greater than 4096, then the job will be rejected. Must be divisible by 2.',
          }),
      )
      .exactOptional(),
    ThumbnailInterval: z
      .intersection(
        DoubleMin0Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              "Enter the interval, in seconds, that MediaConvert uses to generate thumbnails. If the interval you enter doesn't align with the output frame rate, MediaConvert automatically rounds the interval to align with the output frame rate. For example, if the output frame rate is 29.97 frames per second and you enter 5, MediaConvert uses a 150 frame interval to generate thumbnails.",
          }),
      )
      .exactOptional(),
    ThumbnailWidth: z
      .intersection(
        IntegerMin8Max4096Schema,
        z
          .any()
          .meta({
            description:
              'Width of each thumbnail within each tile image, in pixels. Default is 312. Must be divisible by 8.',
          }),
      )
      .exactOptional(),
    TileHeight: z
      .intersection(
        IntegerMin1Max2048Schema,
        z
          .any()
          .meta({
            description:
              'Number of thumbnails in each column of a tile image. Set a value between 2 and 2048. Must be divisible by 2.',
          }),
      )
      .exactOptional(),
    TileWidth: z
      .intersection(
        IntegerMin1Max512Schema,
        z
          .any()
          .meta({
            description:
              'Number of thumbnails in each row of a tile image. Set a value between 1 and 512.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Tile and thumbnail settings applicable when imageBasedTrickPlay is ADVANCED',
  })

export type DashIsoImageBasedTrickPlaySettingsSchema = z.infer<
  typeof DashIsoImageBasedTrickPlaySettingsSchema
>

export const DashIsoMpdManifestBandwidthTypeSchema = z
  .enum(['AVERAGE', 'MAX'])
  .meta({
    description:
      'Specify how the value for bandwidth is determined for each video Representation in your output MPD manifest. We recommend that you choose a MPD manifest bandwidth type that is compatible with your downstream player configuration. Max: Use the same value that you specify for Max bitrate in the video output, in bits per second. Average: Use the calculated average bitrate of the encoded video output, in bits per second.',
  })

export type DashIsoMpdManifestBandwidthTypeSchema = z.infer<
  typeof DashIsoMpdManifestBandwidthTypeSchema
>

export const DashIsoMpdProfileSchema = z
  .enum(['MAIN_PROFILE', 'ON_DEMAND_PROFILE'])
  .meta({
    description:
      'Specify whether your DASH profile is on-demand or main. When you choose Main profile (MAIN_PROFILE), the service signals urn:mpeg:dash:profile:isoff-main:2011 in your .mpd DASH manifest. When you choose On-demand (ON_DEMAND_PROFILE), the service signals urn:mpeg:dash:profile:isoff-on-demand:2011 in your .mpd. When you choose On-demand, you must also set the output group setting Segment control (SegmentControl) to Single file (SINGLE_FILE).',
  })

export type DashIsoMpdProfileSchema = z.infer<typeof DashIsoMpdProfileSchema>

export const DashIsoPtsOffsetHandlingForBFramesSchema = z
  .enum(['ZERO_BASED', 'MATCH_INITIAL_PTS'])
  .meta({
    description:
      "Use this setting only when your output video stream has B-frames, which causes the initial presentation time stamp (PTS) to be offset from the initial decode time stamp (DTS). Specify how MediaConvert handles PTS when writing time stamps in output DASH manifests. Choose Match initial PTS (MATCH_INITIAL_PTS) when you want MediaConvert to use the initial PTS as the first time stamp in the manifest. Choose Zero-based (ZERO_BASED) to have MediaConvert ignore the initial PTS in the video stream and instead write the initial time stamp as zero in the manifest. For outputs that don't have B-frames, the time stamps in your DASH manifests start at zero regardless of your choice here.",
  })

export type DashIsoPtsOffsetHandlingForBFramesSchema = z.infer<
  typeof DashIsoPtsOffsetHandlingForBFramesSchema
>

export const DashIsoSegmentControlSchema = z
  .enum(['SINGLE_FILE', 'SEGMENTED_FILES'])
  .meta({
    description:
      'When set to SINGLE_FILE, a single output file is generated, which is internally segmented using the Fragment Length and Segment Length. When set to SEGMENTED_FILES, separate segment files will be created.',
  })

export type DashIsoSegmentControlSchema = z.infer<typeof DashIsoSegmentControlSchema>

export const DashIsoSegmentLengthControlSchema = z
  .enum(['EXACT', 'GOP_MULTIPLE'])
  .meta({
    description:
      'Specify how you want MediaConvert to determine the segment length. Choose Exact (EXACT) to have the encoder use the exact length that you specify with the setting Segment length (SegmentLength). This might result in extra I-frames. Choose Multiple of GOP (GOP_MULTIPLE) to have the encoder round up the segment lengths to match the next GOP boundary.',
  })

export type DashIsoSegmentLengthControlSchema = z.infer<typeof DashIsoSegmentLengthControlSchema>

export const DashIsoVideoCompositionOffsetsSchema = z
  .enum(['SIGNED', 'UNSIGNED'])
  .meta({
    description:
      'Specify the video sample composition time offset mode in the output fMP4 TRUN box. For wider player compatibility, set Video composition offsets to Unsigned or leave blank. The earliest presentation time may be greater than zero, and sample composition time offsets will increment using unsigned integers. For strict fMP4 video and audio timing, set Video composition offsets to Signed. The earliest presentation time will be equal to zero, and sample composition time offsets will increment using signed integers.',
  })

export type DashIsoVideoCompositionOffsetsSchema = z.infer<
  typeof DashIsoVideoCompositionOffsetsSchema
>

export const DashIsoWriteSegmentTimelineInRepresentationSchema = z
  .enum(['ENABLED', 'DISABLED'])
  .meta({
    description:
      "When you enable Precise segment duration in manifests (writeSegmentTimelineInRepresentation), your DASH manifest shows precise segment durations. The segment duration information appears inside the SegmentTimeline element, inside SegmentTemplate at the Representation level. When this feature isn't enabled, the segment durations in your DASH manifest are approximate. The segment duration information appears in the duration attribute of the SegmentTemplate element.",
  })

export type DashIsoWriteSegmentTimelineInRepresentationSchema = z.infer<
  typeof DashIsoWriteSegmentTimelineInRepresentationSchema
>

export const DashIsoGroupSettingsSchema = z
  .object({
    AdditionalManifests: z
      .intersection(
        ListOfDashAdditionalManifestSchema,
        z
          .any()
          .meta({
            description:
              'By default, the service creates one .mpd DASH manifest for each DASH ISO output group in your job. This default manifest references every output in the output group. To create additional DASH manifests that reference a subset of the outputs in the output group, specify a list of them here.',
          }),
      )
      .exactOptional(),
    AudioChannelConfigSchemeIdUri: z
      .intersection(
        DashIsoGroupAudioChannelConfigSchemeIdUriSchema,
        z
          .any()
          .meta({
            description:
              'Use this setting only when your audio codec is a Dolby one (AC3, EAC3, or Atmos) and your downstream workflow requires that your DASH manifest use the Dolby channel configuration tag, rather than the MPEG one. For example, you might need to use this to make dynamic ad insertion work. Specify which audio channel configuration scheme ID URI MediaConvert writes in your DASH manifest. Keep the default value, MPEG channel configuration (MPEG_CHANNEL_CONFIGURATION), to have MediaConvert write this: urn:mpeg:mpegB:cicp:ChannelConfiguration. Choose Dolby channel configuration (DOLBY_CHANNEL_CONFIGURATION) to have MediaConvert write this instead: tag:dolby.com,2014:dash:audio_channel_configuration:2011.',
          }),
      )
      .exactOptional(),
    BaseUrl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A partial URI prefix that will be put in the manifest (.mpd) file at the top level BaseURL element. Can be used if streams are delivered from a different URL than the manifest file.',
          }),
      )
      .exactOptional(),
    DashManifestStyle: z
      .intersection(
        DashManifestStyleSchema,
        z
          .any()
          .meta({
            description:
              'Specify how MediaConvert writes SegmentTimeline in your output DASH manifest. To write a SegmentTimeline in each video Representation: Keep the default value, Basic. To write a common SegmentTimeline in the video AdaptationSet: Choose Compact. Note that MediaConvert will still write a SegmentTimeline in any Representation that does not share a common timeline. To write a video AdaptationSet for each different output framerate, and a common SegmentTimeline in each AdaptationSet: Choose Distinct.',
          }),
      )
      .exactOptional(),
    Destination: z
      .intersection(
        StringPatternS3Schema,
        z
          .any()
          .meta({
            description:
              'Use Destination (Destination) to specify the S3 output location and the output filename base. Destination accepts format identifiers. If you do not specify the base filename in the URI, the service will use the filename of the input file. If your job has multiple inputs, the service uses the filename of the first input file.',
          }),
      )
      .exactOptional(),
    DestinationSettings: z
      .intersection(
        DestinationSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings associated with the destination. Will vary based on the type of destination',
          }),
      )
      .exactOptional(),
    Encryption: z
      .intersection(DashIsoEncryptionSettingsSchema, z.any().meta({ description: 'DRM settings.' }))
      .exactOptional(),
    FragmentLength: z
      .intersection(
        IntegerMin1Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Length of fragments to generate (in seconds). Fragment length must be compatible with GOP size and Framerate. Note that fragments will end on the next keyframe after this number of seconds, so actual fragment length may be longer. When Emit Single File is checked, the fragmentation is internal to a single output file and it does not cause the creation of many output files as in other output types.',
          }),
      )
      .exactOptional(),
    HbbtvCompliance: z
      .intersection(
        DashIsoHbbtvComplianceSchema,
        z.any().meta({ description: 'Supports HbbTV specification as indicated' }),
      )
      .exactOptional(),
    ImageBasedTrickPlay: z
      .intersection(
        DashIsoImageBasedTrickPlaySchema,
        z
          .any()
          .meta({
            description:
              'Specify whether MediaConvert generates images for trick play. Keep the default value, None (NONE), to not generate any images. Choose Thumbnail (THUMBNAIL) to generate tiled thumbnails. Choose Thumbnail and full frame (THUMBNAIL_AND_FULLFRAME) to generate tiled thumbnails and full-resolution images of single frames. MediaConvert adds an entry in the .mpd manifest for each set of images that you generate. A common application for these images is Roku trick mode. The thumbnails and full-frame images that MediaConvert creates with this feature are compatible with this Roku specification: https://developer.roku.com/docs/developer-program/media-playback/trick-mode/hls-and-dash.md',
          }),
      )
      .exactOptional(),
    ImageBasedTrickPlaySettings: z
      .intersection(
        DashIsoImageBasedTrickPlaySettingsSchema,
        z
          .any()
          .meta({
            description:
              'Tile and thumbnail settings applicable when imageBasedTrickPlay is ADVANCED',
          }),
      )
      .exactOptional(),
    MinBufferTime: z
      .intersection(
        IntegerMin0Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Minimum time of initially buffered media that is needed to ensure smooth playout.',
          }),
      )
      .exactOptional(),
    MinFinalSegmentLength: z
      .intersection(
        DoubleMin0Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Keep this setting at the default value of 0, unless you are troubleshooting a problem with how devices play back the end of your video asset. If you know that player devices are hanging on the final segment of your video because the length of your final segment is too short, use this setting to specify a minimum final segment length, in seconds. Choose a value that is greater than or equal to 1 and less than your segment length. When you specify a value for this setting, the encoder will combine any final segment that is shorter than the length that you specify with the previous segment. For example, your segment length is 3 seconds and your final segment is .5 seconds without a minimum final segment length; when you set the minimum final segment length to 1, your final segment is 3.5 seconds.',
          }),
      )
      .exactOptional(),
    MpdManifestBandwidthType: z
      .intersection(
        DashIsoMpdManifestBandwidthTypeSchema,
        z
          .any()
          .meta({
            description:
              'Specify how the value for bandwidth is determined for each video Representation in your output MPD manifest. We recommend that you choose a MPD manifest bandwidth type that is compatible with your downstream player configuration. Max: Use the same value that you specify for Max bitrate in the video output, in bits per second. Average: Use the calculated average bitrate of the encoded video output, in bits per second.',
          }),
      )
      .exactOptional(),
    MpdProfile: z
      .intersection(
        DashIsoMpdProfileSchema,
        z
          .any()
          .meta({
            description:
              'Specify whether your DASH profile is on-demand or main. When you choose Main profile (MAIN_PROFILE), the service signals urn:mpeg:dash:profile:isoff-main:2011 in your .mpd DASH manifest. When you choose On-demand (ON_DEMAND_PROFILE), the service signals urn:mpeg:dash:profile:isoff-on-demand:2011 in your .mpd. When you choose On-demand, you must also set the output group setting Segment control (SegmentControl) to Single file (SINGLE_FILE).',
          }),
      )
      .exactOptional(),
    PtsOffsetHandlingForBFrames: z
      .intersection(
        DashIsoPtsOffsetHandlingForBFramesSchema,
        z
          .any()
          .meta({
            description:
              "Use this setting only when your output video stream has B-frames, which causes the initial presentation time stamp (PTS) to be offset from the initial decode time stamp (DTS). Specify how MediaConvert handles PTS when writing time stamps in output DASH manifests. Choose Match initial PTS (MATCH_INITIAL_PTS) when you want MediaConvert to use the initial PTS as the first time stamp in the manifest. Choose Zero-based (ZERO_BASED) to have MediaConvert ignore the initial PTS in the video stream and instead write the initial time stamp as zero in the manifest. For outputs that don't have B-frames, the time stamps in your DASH manifests start at zero regardless of your choice here.",
          }),
      )
      .exactOptional(),
    SegmentControl: z
      .intersection(
        DashIsoSegmentControlSchema,
        z
          .any()
          .meta({
            description:
              'When set to SINGLE_FILE, a single output file is generated, which is internally segmented using the Fragment Length and Segment Length. When set to SEGMENTED_FILES, separate segment files will be created.',
          }),
      )
      .exactOptional(),
    SegmentLength: z
      .intersection(
        IntegerMin1Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              "Specify the length, in whole seconds, of each segment. When you don't specify a value, MediaConvert defaults to 30. Related settings: Use Segment length control (SegmentLengthControl) to specify whether the encoder enforces this value strictly. Use Segment control (DashIsoSegmentControl) to specify whether MediaConvert creates separate segment files or one content file that has metadata to mark the segment boundaries.",
          }),
      )
      .exactOptional(),
    SegmentLengthControl: z
      .intersection(
        DashIsoSegmentLengthControlSchema,
        z
          .any()
          .meta({
            description:
              'Specify how you want MediaConvert to determine the segment length. Choose Exact (EXACT) to have the encoder use the exact length that you specify with the setting Segment length (SegmentLength). This might result in extra I-frames. Choose Multiple of GOP (GOP_MULTIPLE) to have the encoder round up the segment lengths to match the next GOP boundary.',
          }),
      )
      .exactOptional(),
    VideoCompositionOffsets: z
      .intersection(
        DashIsoVideoCompositionOffsetsSchema,
        z
          .any()
          .meta({
            description:
              'Specify the video sample composition time offset mode in the output fMP4 TRUN box. For wider player compatibility, set Video composition offsets to Unsigned or leave blank. The earliest presentation time may be greater than zero, and sample composition time offsets will increment using unsigned integers. For strict fMP4 video and audio timing, set Video composition offsets to Signed. The earliest presentation time will be equal to zero, and sample composition time offsets will increment using signed integers.',
          }),
      )
      .exactOptional(),
    WriteSegmentTimelineInRepresentation: z
      .intersection(
        DashIsoWriteSegmentTimelineInRepresentationSchema,
        z
          .any()
          .meta({
            description:
              "If you get an HTTP error in the 400 range when you play back your DASH output, enable this setting and run your transcoding job again. When you enable this setting, the service writes precise segment durations in the DASH manifest. The segment duration information appears inside the SegmentTimeline element, inside SegmentTemplate at the Representation level. When you don't enable this setting, the service writes approximate segment durations in your DASH manifest.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Settings related to your DASH output package. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/outputs-file-ABR.html. When you work directly in your JSON job specification, include this object and any required children when you set Type, under OutputGroupSettings, to DASH_ISO_GROUP_SETTINGS.',
  })

export type DashIsoGroupSettingsSchema = z.infer<typeof DashIsoGroupSettingsSchema>

export const FileGroupSettingsSchema = z
  .object({
    Destination: z
      .intersection(
        StringPatternS3Schema,
        z
          .any()
          .meta({
            description:
              'Use Destination (Destination) to specify the S3 output location and the output filename base. Destination accepts format identifiers. If you do not specify the base filename in the URI, the service will use the filename of the input file. If your job has multiple inputs, the service uses the filename of the first input file.',
          }),
      )
      .exactOptional(),
    DestinationSettings: z
      .intersection(
        DestinationSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings associated with the destination. Will vary based on the type of destination',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Settings related to your File output group. MediaConvert uses this group of settings to generate a single standalone file, rather than a streaming package. When you work directly in your JSON job specification, include this object and any required children when you set Type, under OutputGroupSettings, to FILE_GROUP_SETTINGS.',
  })

export type FileGroupSettingsSchema = z.infer<typeof FileGroupSettingsSchema>

export const HlsAdMarkersSchema = z
  .enum(['ELEMENTAL', 'ELEMENTAL_SCTE35'])
  .meta({ description: 'Ad marker for Apple HLS manifest.' })

export type HlsAdMarkersSchema = z.infer<typeof HlsAdMarkersSchema>

export const ListOfHlsAdMarkersSchema = z.array(HlsAdMarkersSchema)

export type ListOfHlsAdMarkersSchema = z.infer<typeof ListOfHlsAdMarkersSchema>

export const HlsAdditionalManifestSchema = z
  .object({
    ManifestNameModifier: z
      .intersection(
        StringMin1Schema,
        z
          .any()
          .meta({
            description:
              'Specify a name modifier that the service adds to the name of this manifest to make it different from the file names of the other main manifests in the output group. For example, say that the default main manifest for your HLS group is film-name.m3u8. If you enter "-no-premium" for this setting, then the file name the service generates for this top-level manifest is film-name-no-premium.m3u8. For HLS output groups, specify a manifestNameModifier that is different from the nameModifier of the output. The service uses the output name modifier to create unique names for the individual variant manifests.',
          }),
      )
      .exactOptional(),
    SelectedOutputs: z
      .intersection(
        ListOfStringMin1Schema,
        z
          .any()
          .meta({
            description:
              'Specify the outputs that you want this additional top-level manifest to reference.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specify the details for each additional HLS manifest that you want the service to generate for this output group. Each manifest can reference a different subset of outputs in the group.',
  })

export type HlsAdditionalManifestSchema = z.infer<typeof HlsAdditionalManifestSchema>

export const ListOfHlsAdditionalManifestSchema = z.array(HlsAdditionalManifestSchema)

export type ListOfHlsAdditionalManifestSchema = z.infer<typeof ListOfHlsAdditionalManifestSchema>

export const HlsAudioOnlyHeaderSchema = z
  .enum(['INCLUDE', 'EXCLUDE'])
  .meta({
    description:
      'Ignore this setting unless you are using FairPlay DRM with Verimatrix and you encounter playback issues. Keep the default value, Include (INCLUDE), to output audio-only headers. Choose Exclude (EXCLUDE) to remove the audio-only headers from your audio segments.',
  })

export type HlsAudioOnlyHeaderSchema = z.infer<typeof HlsAudioOnlyHeaderSchema>

export const HlsCaptionLanguageMappingSchema = z
  .object({
    CaptionChannel: z
      .intersection(
        IntegerMinNegative2147483648Max2147483647Schema,
        z.any().meta({ description: 'Caption channel.' }),
      )
      .exactOptional(),
    CustomLanguageCode: z
      .intersection(
        StringMin3Max3PatternAZaZ3Schema,
        z
          .any()
          .meta({
            description:
              'Specify the language for this captions channel, using the ISO 639-2 or ISO 639-3 three-letter language code',
          }),
      )
      .exactOptional(),
    LanguageCode: z
      .intersection(
        LanguageCodeSchema,
        z
          .any()
          .meta({
            description:
              'Specify the language, using the ISO 639-2 three-letter code listed at https://www.loc.gov/standards/iso639-2/php/code_list.php.',
          }),
      )
      .exactOptional(),
    LanguageDescription: z
      .intersection(StringSchema, z.any().meta({ description: 'Caption language description.' }))
      .exactOptional(),
  })
  .meta({ description: 'Caption Language Mapping' })

export type HlsCaptionLanguageMappingSchema = z.infer<typeof HlsCaptionLanguageMappingSchema>

export const ListOfHlsCaptionLanguageMappingSchema = z.array(HlsCaptionLanguageMappingSchema)

export type ListOfHlsCaptionLanguageMappingSchema = z.infer<
  typeof ListOfHlsCaptionLanguageMappingSchema
>

export const HlsCaptionLanguageSettingSchema = z
  .enum(['INSERT', 'OMIT', 'NONE'])
  .meta({
    description:
      'Applies only to 608 Embedded output captions. Insert: Include CLOSED-CAPTIONS lines in the manifest. Specify at least one language in the CC1 Language Code field. One CLOSED-CAPTION line is added for each Language Code you specify. Make sure to specify the languages in the order in which they appear in the original source (if the source is embedded format) or the order of the caption selectors (if the source is other than embedded). Otherwise, languages in the manifest will not match up properly with the output captions. None: Include CLOSED-CAPTIONS=NONE line in the manifest. Omit: Omit any CLOSED-CAPTIONS line from the manifest.',
  })

export type HlsCaptionLanguageSettingSchema = z.infer<typeof HlsCaptionLanguageSettingSchema>

export const HlsCaptionSegmentLengthControlSchema = z
  .enum(['LARGE_SEGMENTS', 'MATCH_VIDEO'])
  .meta({
    description:
      'Set Caption segment length control (CaptionSegmentLengthControl) to Match video (MATCH_VIDEO) to create caption segments that align with the video segments from the first video output in this output group. For example, if the video segments are 2 seconds long, your WebVTT segments will also be 2 seconds long. Keep the default setting, Large segments (LARGE_SEGMENTS) to create caption segments that are 300 seconds long.',
  })

export type HlsCaptionSegmentLengthControlSchema = z.infer<
  typeof HlsCaptionSegmentLengthControlSchema
>

export const HlsClientCacheSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({
    description:
      'Disable this setting only when your workflow requires the #EXT-X-ALLOW-CACHE:no tag. Otherwise, keep the default value Enabled (ENABLED) and control caching in your video distribution set up. For example, use the Cache-Control http header.',
  })

export type HlsClientCacheSchema = z.infer<typeof HlsClientCacheSchema>

export const HlsCodecSpecificationSchema = z
  .enum(['RFC_6381', 'RFC_4281'])
  .meta({
    description:
      'Specification to use (RFC-6381 or the default RFC-4281) during m3u8 playlist generation.',
  })

export type HlsCodecSpecificationSchema = z.infer<typeof HlsCodecSpecificationSchema>

export const HlsDirectoryStructureSchema = z
  .enum(['SINGLE_DIRECTORY', 'SUBDIRECTORY_PER_STREAM'])
  .meta({ description: 'Indicates whether segments should be placed in subdirectories.' })

export type HlsDirectoryStructureSchema = z.infer<typeof HlsDirectoryStructureSchema>

export const HlsEncryptionTypeSchema = z
  .enum(['AES128', 'SAMPLE_AES'])
  .meta({
    description:
      "Encrypts the segments with the given encryption scheme. Leave blank to disable. Selecting 'Disabled' in the web interface also disables encryption.",
  })

export type HlsEncryptionTypeSchema = z.infer<typeof HlsEncryptionTypeSchema>

export const HlsInitializationVectorInManifestSchema = z
  .enum(['INCLUDE', 'EXCLUDE'])
  .meta({
    description:
      'The Initialization Vector is a 128-bit number used in conjunction with the key for encrypting blocks. If set to INCLUDE, Initialization Vector is listed in the manifest. Otherwise Initialization Vector is not in the manifest.',
  })

export type HlsInitializationVectorInManifestSchema = z.infer<
  typeof HlsInitializationVectorInManifestSchema
>

export const HlsOfflineEncryptedSchema = z
  .enum(['ENABLED', 'DISABLED'])
  .meta({
    description:
      'Enable this setting to insert the EXT-X-SESSION-KEY element into the master playlist. This allows for offline Apple HLS FairPlay content protection.',
  })

export type HlsOfflineEncryptedSchema = z.infer<typeof HlsOfflineEncryptedSchema>

export const HlsKeyProviderTypeSchema = z
  .enum(['SPEKE', 'STATIC_KEY'])
  .meta({
    description:
      'Specify whether your DRM encryption key is static or from a key provider that follows the SPEKE standard. For more information about SPEKE, see https://docs.aws.amazon.com/speke/latest/documentation/what-is-speke.html.',
  })

export type HlsKeyProviderTypeSchema = z.infer<typeof HlsKeyProviderTypeSchema>

export const HlsEncryptionSettingsSchema = z
  .object({
    ConstantInitializationVector: z
      .intersection(
        StringMin32Max32Pattern09aFAF32Schema,
        z
          .any()
          .meta({
            description:
              'This is a 128-bit, 16-byte hex value represented by a 32-character text string. If this parameter is not set then the Initialization Vector will follow the segment number by default.',
          }),
      )
      .exactOptional(),
    EncryptionMethod: z
      .intersection(
        HlsEncryptionTypeSchema,
        z
          .any()
          .meta({
            description:
              "Encrypts the segments with the given encryption scheme. Leave blank to disable. Selecting 'Disabled' in the web interface also disables encryption.",
          }),
      )
      .exactOptional(),
    InitializationVectorInManifest: z
      .intersection(
        HlsInitializationVectorInManifestSchema,
        z
          .any()
          .meta({
            description:
              'The Initialization Vector is a 128-bit number used in conjunction with the key for encrypting blocks. If set to INCLUDE, Initialization Vector is listed in the manifest. Otherwise Initialization Vector is not in the manifest.',
          }),
      )
      .exactOptional(),
    OfflineEncrypted: z
      .intersection(
        HlsOfflineEncryptedSchema,
        z
          .any()
          .meta({
            description:
              'Enable this setting to insert the EXT-X-SESSION-KEY element into the master playlist. This allows for offline Apple HLS FairPlay content protection.',
          }),
      )
      .exactOptional(),
    SpekeKeyProvider: z
      .intersection(
        SpekeKeyProviderSchema,
        z
          .any()
          .meta({
            description:
              'If your output group type is HLS, DASH, or Microsoft Smooth, use these settings when doing DRM encryption with a SPEKE-compliant key provider. If your output group type is CMAF, use the SpekeKeyProviderCmaf settings instead.',
          }),
      )
      .exactOptional(),
    StaticKeyProvider: z
      .intersection(
        StaticKeyProviderSchema,
        z
          .any()
          .meta({
            description: 'Use these settings to set up encryption with a static key provider.',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        HlsKeyProviderTypeSchema,
        z
          .any()
          .meta({
            description:
              'Specify whether your DRM encryption key is static or from a key provider that follows the SPEKE standard. For more information about SPEKE, see https://docs.aws.amazon.com/speke/latest/documentation/what-is-speke.html.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Settings for HLS encryption' })

export type HlsEncryptionSettingsSchema = z.infer<typeof HlsEncryptionSettingsSchema>

export const HlsImageBasedTrickPlaySchema = z
  .enum(['NONE', 'THUMBNAIL', 'THUMBNAIL_AND_FULLFRAME', 'ADVANCED'])
  .meta({
    description:
      'Specify whether MediaConvert generates images for trick play. Keep the default value, None (NONE), to not generate any images. Choose Thumbnail (THUMBNAIL) to generate tiled thumbnails. Choose Thumbnail and full frame (THUMBNAIL_AND_FULLFRAME) to generate tiled thumbnails and full-resolution images of single frames. MediaConvert creates a child manifest for each set of images that you generate and adds corresponding entries to the parent manifest. A common application for these images is Roku trick mode. The thumbnails and full-frame images that MediaConvert creates with this feature are compatible with this Roku specification: https://developer.roku.com/docs/developer-program/media-playback/trick-mode/hls-and-dash.md',
  })

export type HlsImageBasedTrickPlaySchema = z.infer<typeof HlsImageBasedTrickPlaySchema>

export const HlsIntervalCadenceSchema = z
  .enum(['FOLLOW_IFRAME', 'FOLLOW_CUSTOM'])
  .meta({
    description:
      'The cadence MediaConvert follows for generating thumbnails. If set to FOLLOW_IFRAME, MediaConvert generates thumbnails for each IDR frame in the output (matching the GOP cadence). If set to FOLLOW_CUSTOM, MediaConvert generates thumbnails according to the interval you specify in thumbnailInterval.',
  })

export type HlsIntervalCadenceSchema = z.infer<typeof HlsIntervalCadenceSchema>

export const HlsImageBasedTrickPlaySettingsSchema = z
  .object({
    IntervalCadence: z
      .intersection(
        HlsIntervalCadenceSchema,
        z
          .any()
          .meta({
            description:
              'The cadence MediaConvert follows for generating thumbnails. If set to FOLLOW_IFRAME, MediaConvert generates thumbnails for each IDR frame in the output (matching the GOP cadence). If set to FOLLOW_CUSTOM, MediaConvert generates thumbnails according to the interval you specify in thumbnailInterval.',
          }),
      )
      .exactOptional(),
    ThumbnailHeight: z
      .intersection(
        IntegerMin2Max4096Schema,
        z
          .any()
          .meta({
            description:
              'Height of each thumbnail within each tile image, in pixels. Leave blank to maintain aspect ratio with thumbnail width. If following the aspect ratio would lead to a total tile height greater than 4096, then the job will be rejected. Must be divisible by 2.',
          }),
      )
      .exactOptional(),
    ThumbnailInterval: z
      .intersection(
        DoubleMin0Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              "Enter the interval, in seconds, that MediaConvert uses to generate thumbnails. If the interval you enter doesn't align with the output frame rate, MediaConvert automatically rounds the interval to align with the output frame rate. For example, if the output frame rate is 29.97 frames per second and you enter 5, MediaConvert uses a 150 frame interval to generate thumbnails.",
          }),
      )
      .exactOptional(),
    ThumbnailWidth: z
      .intersection(
        IntegerMin8Max4096Schema,
        z
          .any()
          .meta({
            description:
              'Width of each thumbnail within each tile image, in pixels. Default is 312. Must be divisible by 8.',
          }),
      )
      .exactOptional(),
    TileHeight: z
      .intersection(
        IntegerMin1Max2048Schema,
        z
          .any()
          .meta({
            description:
              'Number of thumbnails in each column of a tile image. Set a value between 2 and 2048. Must be divisible by 2.',
          }),
      )
      .exactOptional(),
    TileWidth: z
      .intersection(
        IntegerMin1Max512Schema,
        z
          .any()
          .meta({
            description:
              'Number of thumbnails in each row of a tile image. Set a value between 1 and 512.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Tile and thumbnail settings applicable when imageBasedTrickPlay is ADVANCED',
  })

export type HlsImageBasedTrickPlaySettingsSchema = z.infer<
  typeof HlsImageBasedTrickPlaySettingsSchema
>

export const HlsManifestCompressionSchema = z
  .enum(['GZIP', 'NONE'])
  .meta({ description: 'When set to GZIP, compresses HLS playlist.' })

export type HlsManifestCompressionSchema = z.infer<typeof HlsManifestCompressionSchema>

export const HlsManifestDurationFormatSchema = z
  .enum(['FLOATING_POINT', 'INTEGER'])
  .meta({
    description:
      'Indicates whether the output manifest should use floating point values for segment duration.',
  })

export type HlsManifestDurationFormatSchema = z.infer<typeof HlsManifestDurationFormatSchema>

export const HlsOutputSelectionSchema = z
  .enum(['MANIFESTS_AND_SEGMENTS', 'SEGMENTS_ONLY'])
  .meta({
    description:
      'Indicates whether the .m3u8 manifest file should be generated for this HLS output group.',
  })

export type HlsOutputSelectionSchema = z.infer<typeof HlsOutputSelectionSchema>

export const HlsProgramDateTimeSchema = z
  .enum(['INCLUDE', 'EXCLUDE'])
  .meta({
    description:
      'Includes or excludes EXT-X-PROGRAM-DATE-TIME tag in .m3u8 manifest files. The value is calculated as follows: either the program date and time are initialized using the input timecode source, or the time is initialized using the input timecode source and the date is initialized using the timestamp_offset.',
  })

export type HlsProgramDateTimeSchema = z.infer<typeof HlsProgramDateTimeSchema>

export const IntegerMin0Max3600Schema = z.int().min(0).max(3600)

export type IntegerMin0Max3600Schema = z.infer<typeof IntegerMin0Max3600Schema>

export const HlsSegmentControlSchema = z
  .enum(['SINGLE_FILE', 'SEGMENTED_FILES'])
  .meta({
    description:
      'When set to SINGLE_FILE, emits program as a single media resource (.ts) file, uses #EXT-X-BYTERANGE tags to index segment for playback.',
  })

export type HlsSegmentControlSchema = z.infer<typeof HlsSegmentControlSchema>

export const HlsSegmentLengthControlSchema = z
  .enum(['EXACT', 'GOP_MULTIPLE'])
  .meta({
    description:
      'Specify how you want MediaConvert to determine the segment length. Choose Exact (EXACT) to have the encoder use the exact length that you specify with the setting Segment length (SegmentLength). This might result in extra I-frames. Choose Multiple of GOP (GOP_MULTIPLE) to have the encoder round up the segment lengths to match the next GOP boundary.',
  })

export type HlsSegmentLengthControlSchema = z.infer<typeof HlsSegmentLengthControlSchema>

export const HlsStreamInfResolutionSchema = z
  .enum(['INCLUDE', 'EXCLUDE'])
  .meta({
    description:
      'Include or exclude RESOLUTION attribute for video in EXT-X-STREAM-INF tag of variant manifest.',
  })

export type HlsStreamInfResolutionSchema = z.infer<typeof HlsStreamInfResolutionSchema>

export const HlsTargetDurationCompatibilityModeSchema = z
  .enum(['LEGACY', 'SPEC_COMPLIANT'])
  .meta({
    description:
      'When set to LEGACY, the segment target duration is always rounded up to the nearest integer value above its current value in seconds. When set to SPEC\\\\_COMPLIANT, the segment target duration is rounded up to the nearest integer value if fraction seconds are greater than or equal to 0.5 (>= 0.5) and rounded down if less than 0.5 (< 0.5). You may need to use LEGACY if your client needs to ensure that the target duration is always longer than the actual duration of the segment. Some older players may experience interrupted playback when the actual duration of a track in a segment is longer than the target duration.',
  })

export type HlsTargetDurationCompatibilityModeSchema = z.infer<
  typeof HlsTargetDurationCompatibilityModeSchema
>

export const HlsTimedMetadataId3FrameSchema = z
  .enum(['NONE', 'PRIV', 'TDRL'])
  .meta({
    description:
      'Specify the type of the ID3 frame (timedMetadataId3Frame) to use for ID3 timestamps (timedMetadataId3Period) in your output. To include ID3 timestamps: Specify PRIV (PRIV) or TDRL (TDRL) and set ID3 metadata (timedMetadata) to Passthrough (PASSTHROUGH). To exclude ID3 timestamps: Set ID3 timestamp frame type to None (NONE).',
  })

export type HlsTimedMetadataId3FrameSchema = z.infer<typeof HlsTimedMetadataId3FrameSchema>

export const HlsGroupSettingsSchema = z
  .object({
    AdMarkers: z
      .intersection(
        ListOfHlsAdMarkersSchema,
        z
          .any()
          .meta({
            description:
              'Choose one or more ad marker types to decorate your Apple HLS manifest. This setting does not determine whether SCTE-35 markers appear in the outputs themselves.',
          }),
      )
      .exactOptional(),
    AdditionalManifests: z
      .intersection(
        ListOfHlsAdditionalManifestSchema,
        z
          .any()
          .meta({
            description:
              'By default, the service creates one top-level .m3u8 HLS manifest for each HLS output group in your job. This default manifest references every output in the output group. To create additional top-level manifests that reference a subset of the outputs in the output group, specify a list of them here.',
          }),
      )
      .exactOptional(),
    AudioOnlyHeader: z
      .intersection(
        HlsAudioOnlyHeaderSchema,
        z
          .any()
          .meta({
            description:
              'Ignore this setting unless you are using FairPlay DRM with Verimatrix and you encounter playback issues. Keep the default value, Include (INCLUDE), to output audio-only headers. Choose Exclude (EXCLUDE) to remove the audio-only headers from your audio segments.',
          }),
      )
      .exactOptional(),
    BaseUrl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A partial URI prefix that will be prepended to each output in the media .m3u8 file. Can be used if base manifest is delivered from a different URL than the main .m3u8 file.',
          }),
      )
      .exactOptional(),
    CaptionLanguageMappings: z
      .intersection(
        ListOfHlsCaptionLanguageMappingSchema,
        z.any().meta({ description: 'Language to be used on Caption outputs' }),
      )
      .exactOptional(),
    CaptionLanguageSetting: z
      .intersection(
        HlsCaptionLanguageSettingSchema,
        z
          .any()
          .meta({
            description:
              'Applies only to 608 Embedded output captions. Insert: Include CLOSED-CAPTIONS lines in the manifest. Specify at least one language in the CC1 Language Code field. One CLOSED-CAPTION line is added for each Language Code you specify. Make sure to specify the languages in the order in which they appear in the original source (if the source is embedded format) or the order of the caption selectors (if the source is other than embedded). Otherwise, languages in the manifest will not match up properly with the output captions. None: Include CLOSED-CAPTIONS=NONE line in the manifest. Omit: Omit any CLOSED-CAPTIONS line from the manifest.',
          }),
      )
      .exactOptional(),
    CaptionSegmentLengthControl: z
      .intersection(
        HlsCaptionSegmentLengthControlSchema,
        z
          .any()
          .meta({
            description:
              'Set Caption segment length control (CaptionSegmentLengthControl) to Match video (MATCH_VIDEO) to create caption segments that align with the video segments from the first video output in this output group. For example, if the video segments are 2 seconds long, your WebVTT segments will also be 2 seconds long. Keep the default setting, Large segments (LARGE_SEGMENTS) to create caption segments that are 300 seconds long.',
          }),
      )
      .exactOptional(),
    ClientCache: z
      .intersection(
        HlsClientCacheSchema,
        z
          .any()
          .meta({
            description:
              'Disable this setting only when your workflow requires the #EXT-X-ALLOW-CACHE:no tag. Otherwise, keep the default value Enabled (ENABLED) and control caching in your video distribution set up. For example, use the Cache-Control http header.',
          }),
      )
      .exactOptional(),
    CodecSpecification: z
      .intersection(
        HlsCodecSpecificationSchema,
        z
          .any()
          .meta({
            description:
              'Specification to use (RFC-6381 or the default RFC-4281) during m3u8 playlist generation.',
          }),
      )
      .exactOptional(),
    Destination: z
      .intersection(
        StringPatternS3Schema,
        z
          .any()
          .meta({
            description:
              'Use Destination (Destination) to specify the S3 output location and the output filename base. Destination accepts format identifiers. If you do not specify the base filename in the URI, the service will use the filename of the input file. If your job has multiple inputs, the service uses the filename of the first input file.',
          }),
      )
      .exactOptional(),
    DestinationSettings: z
      .intersection(
        DestinationSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings associated with the destination. Will vary based on the type of destination',
          }),
      )
      .exactOptional(),
    DirectoryStructure: z
      .intersection(
        HlsDirectoryStructureSchema,
        z
          .any()
          .meta({ description: 'Indicates whether segments should be placed in subdirectories.' }),
      )
      .exactOptional(),
    Encryption: z
      .intersection(HlsEncryptionSettingsSchema, z.any().meta({ description: 'DRM settings.' }))
      .exactOptional(),
    ImageBasedTrickPlay: z
      .intersection(
        HlsImageBasedTrickPlaySchema,
        z
          .any()
          .meta({
            description:
              'Specify whether MediaConvert generates images for trick play. Keep the default value, None (NONE), to not generate any images. Choose Thumbnail (THUMBNAIL) to generate tiled thumbnails. Choose Thumbnail and full frame (THUMBNAIL_AND_FULLFRAME) to generate tiled thumbnails and full-resolution images of single frames. MediaConvert creates a child manifest for each set of images that you generate and adds corresponding entries to the parent manifest. A common application for these images is Roku trick mode. The thumbnails and full-frame images that MediaConvert creates with this feature are compatible with this Roku specification: https://developer.roku.com/docs/developer-program/media-playback/trick-mode/hls-and-dash.md',
          }),
      )
      .exactOptional(),
    ImageBasedTrickPlaySettings: z
      .intersection(
        HlsImageBasedTrickPlaySettingsSchema,
        z
          .any()
          .meta({
            description:
              'Tile and thumbnail settings applicable when imageBasedTrickPlay is ADVANCED',
          }),
      )
      .exactOptional(),
    ManifestCompression: z
      .intersection(
        HlsManifestCompressionSchema,
        z.any().meta({ description: 'When set to GZIP, compresses HLS playlist.' }),
      )
      .exactOptional(),
    ManifestDurationFormat: z
      .intersection(
        HlsManifestDurationFormatSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the output manifest should use floating point values for segment duration.',
          }),
      )
      .exactOptional(),
    MinFinalSegmentLength: z
      .intersection(
        DoubleMin0Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Keep this setting at the default value of 0, unless you are troubleshooting a problem with how devices play back the end of your video asset. If you know that player devices are hanging on the final segment of your video because the length of your final segment is too short, use this setting to specify a minimum final segment length, in seconds. Choose a value that is greater than or equal to 1 and less than your segment length. When you specify a value for this setting, the encoder will combine any final segment that is shorter than the length that you specify with the previous segment. For example, your segment length is 3 seconds and your final segment is .5 seconds without a minimum final segment length; when you set the minimum final segment length to 1, your final segment is 3.5 seconds.',
          }),
      )
      .exactOptional(),
    MinSegmentLength: z
      .intersection(
        IntegerMin0Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'When set, Minimum Segment Size is enforced by looking ahead and back within the specified range for a nearby avail and extending the segment size if needed.',
          }),
      )
      .exactOptional(),
    OutputSelection: z
      .intersection(
        HlsOutputSelectionSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the .m3u8 manifest file should be generated for this HLS output group.',
          }),
      )
      .exactOptional(),
    ProgramDateTime: z
      .intersection(
        HlsProgramDateTimeSchema,
        z
          .any()
          .meta({
            description:
              'Includes or excludes EXT-X-PROGRAM-DATE-TIME tag in .m3u8 manifest files. The value is calculated as follows: either the program date and time are initialized using the input timecode source, or the time is initialized using the input timecode source and the date is initialized using the timestamp_offset.',
          }),
      )
      .exactOptional(),
    ProgramDateTimePeriod: z
      .intersection(
        IntegerMin0Max3600Schema,
        z
          .any()
          .meta({
            description: 'Period of insertion of EXT-X-PROGRAM-DATE-TIME entry, in seconds.',
          }),
      )
      .exactOptional(),
    SegmentControl: z
      .intersection(
        HlsSegmentControlSchema,
        z
          .any()
          .meta({
            description:
              'When set to SINGLE_FILE, emits program as a single media resource (.ts) file, uses #EXT-X-BYTERANGE tags to index segment for playback.',
          }),
      )
      .exactOptional(),
    SegmentLength: z
      .intersection(
        IntegerMin1Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              "Specify the length, in whole seconds, of each segment. When you don't specify a value, MediaConvert defaults to 10. Related settings: Use Segment length control (SegmentLengthControl) to specify whether the encoder enforces this value strictly. Use Segment control (HlsSegmentControl) to specify whether MediaConvert creates separate segment files or one content file that has metadata to mark the segment boundaries.",
          }),
      )
      .exactOptional(),
    SegmentLengthControl: z
      .intersection(
        HlsSegmentLengthControlSchema,
        z
          .any()
          .meta({
            description:
              'Specify how you want MediaConvert to determine the segment length. Choose Exact (EXACT) to have the encoder use the exact length that you specify with the setting Segment length (SegmentLength). This might result in extra I-frames. Choose Multiple of GOP (GOP_MULTIPLE) to have the encoder round up the segment lengths to match the next GOP boundary.',
          }),
      )
      .exactOptional(),
    SegmentsPerSubdirectory: z
      .intersection(
        IntegerMin1Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Number of segments to write to a subdirectory before starting a new one. directoryStructure must be SINGLE_DIRECTORY for this setting to have an effect.',
          }),
      )
      .exactOptional(),
    StreamInfResolution: z
      .intersection(
        HlsStreamInfResolutionSchema,
        z
          .any()
          .meta({
            description:
              'Include or exclude RESOLUTION attribute for video in EXT-X-STREAM-INF tag of variant manifest.',
          }),
      )
      .exactOptional(),
    TargetDurationCompatibilityMode: z
      .intersection(
        HlsTargetDurationCompatibilityModeSchema,
        z
          .any()
          .meta({
            description:
              'When set to LEGACY, the segment target duration is always rounded up to the nearest integer value above its current value in seconds. When set to SPEC\\\\_COMPLIANT, the segment target duration is rounded up to the nearest integer value if fraction seconds are greater than or equal to 0.5 (>= 0.5) and rounded down if less than 0.5 (< 0.5). You may need to use LEGACY if your client needs to ensure that the target duration is always longer than the actual duration of the segment. Some older players may experience interrupted playback when the actual duration of a track in a segment is longer than the target duration.',
          }),
      )
      .exactOptional(),
    TimedMetadataId3Frame: z
      .intersection(
        HlsTimedMetadataId3FrameSchema,
        z
          .any()
          .meta({
            description:
              'Specify the type of the ID3 frame (timedMetadataId3Frame) to use for ID3 timestamps (timedMetadataId3Period) in your output. To include ID3 timestamps: Specify PRIV (PRIV) or TDRL (TDRL) and set ID3 metadata (timedMetadata) to Passthrough (PASSTHROUGH). To exclude ID3 timestamps: Set ID3 timestamp frame type to None (NONE).',
          }),
      )
      .exactOptional(),
    TimedMetadataId3Period: z
      .intersection(
        IntegerMinNegative2147483648Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Specify the interval in seconds to write ID3 timestamps in your output. The first timestamp starts at the output timecode and date, and increases incrementally with each ID3 timestamp. To use the default interval of 10 seconds: Leave blank. To include this metadata in your output: Set ID3 timestamp frame type (timedMetadataId3Frame) to PRIV (PRIV) or TDRL (TDRL), and set ID3 metadata (timedMetadata) to Passthrough (PASSTHROUGH).',
          }),
      )
      .exactOptional(),
    TimestampDeltaMilliseconds: z
      .intersection(
        IntegerMinNegative2147483648Max2147483647Schema,
        z
          .any()
          .meta({
            description: 'Provides an extra millisecond delta offset to fine tune the timestamps.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Settings related to your HLS output package. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/outputs-file-ABR.html. When you work directly in your JSON job specification, include this object and any required children when you set Type, under OutputGroupSettings, to HLS_GROUP_SETTINGS.',
  })

export type HlsGroupSettingsSchema = z.infer<typeof HlsGroupSettingsSchema>

export const MsSmoothAdditionalManifestSchema = z
  .object({
    ManifestNameModifier: z
      .intersection(
        StringMin1Schema,
        z
          .any()
          .meta({
            description:
              'Specify a name modifier that the service adds to the name of this manifest to make it different from the file names of the other main manifests in the output group. For example, say that the default main manifest for your Microsoft Smooth group is film-name.ismv. If you enter "-no-premium" for this setting, then the file name the service generates for this top-level manifest is film-name-no-premium.ismv.',
          }),
      )
      .exactOptional(),
    SelectedOutputs: z
      .intersection(
        ListOfStringMin1Schema,
        z
          .any()
          .meta({
            description:
              'Specify the outputs that you want this additional top-level manifest to reference.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specify the details for each additional Microsoft Smooth Streaming manifest that you want the service to generate for this output group. Each manifest can reference a different subset of outputs in the group.',
  })

export type MsSmoothAdditionalManifestSchema = z.infer<typeof MsSmoothAdditionalManifestSchema>

export const ListOfMsSmoothAdditionalManifestSchema = z.array(MsSmoothAdditionalManifestSchema)

export type ListOfMsSmoothAdditionalManifestSchema = z.infer<
  typeof ListOfMsSmoothAdditionalManifestSchema
>

export const MsSmoothAudioDeduplicationSchema = z
  .enum(['COMBINE_DUPLICATE_STREAMS', 'NONE'])
  .meta({
    description:
      'COMBINE_DUPLICATE_STREAMS combines identical audio encoding settings across a Microsoft Smooth output group into a single audio stream.',
  })

export type MsSmoothAudioDeduplicationSchema = z.infer<typeof MsSmoothAudioDeduplicationSchema>

export const MsSmoothEncryptionSettingsSchema = z
  .object({
    SpekeKeyProvider: z
      .intersection(
        SpekeKeyProviderSchema,
        z
          .any()
          .meta({
            description:
              'If your output group type is HLS, DASH, or Microsoft Smooth, use these settings when doing DRM encryption with a SPEKE-compliant key provider. If your output group type is CMAF, use the SpekeKeyProviderCmaf settings instead.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'If you are using DRM, set DRM System (MsSmoothEncryptionSettings) to specify the value SpekeKeyProvider.',
  })

export type MsSmoothEncryptionSettingsSchema = z.infer<typeof MsSmoothEncryptionSettingsSchema>

export const MsSmoothFragmentLengthControlSchema = z
  .enum(['EXACT', 'GOP_MULTIPLE'])
  .meta({
    description:
      'Specify how you want MediaConvert to determine the fragment length. Choose Exact (EXACT) to have the encoder use the exact length that you specify with the setting Fragment length (FragmentLength). This might result in extra I-frames. Choose Multiple of GOP (GOP_MULTIPLE) to have the encoder round up the segment lengths to match the next GOP boundary.',
  })

export type MsSmoothFragmentLengthControlSchema = z.infer<
  typeof MsSmoothFragmentLengthControlSchema
>

export const MsSmoothManifestEncodingSchema = z
  .enum(['UTF8', 'UTF16'])
  .meta({
    description:
      'Use Manifest encoding (MsSmoothManifestEncoding) to specify the encoding format for the server and client manifest. Valid options are utf8 and utf16.',
  })

export type MsSmoothManifestEncodingSchema = z.infer<typeof MsSmoothManifestEncodingSchema>

export const MsSmoothGroupSettingsSchema = z
  .object({
    AdditionalManifests: z
      .intersection(
        ListOfMsSmoothAdditionalManifestSchema,
        z
          .any()
          .meta({
            description:
              'By default, the service creates one .ism Microsoft Smooth Streaming manifest for each Microsoft Smooth Streaming output group in your job. This default manifest references every output in the output group. To create additional manifests that reference a subset of the outputs in the output group, specify a list of them here.',
          }),
      )
      .exactOptional(),
    AudioDeduplication: z
      .intersection(
        MsSmoothAudioDeduplicationSchema,
        z
          .any()
          .meta({
            description:
              'COMBINE_DUPLICATE_STREAMS combines identical audio encoding settings across a Microsoft Smooth output group into a single audio stream.',
          }),
      )
      .exactOptional(),
    Destination: z
      .intersection(
        StringPatternS3Schema,
        z
          .any()
          .meta({
            description:
              'Use Destination (Destination) to specify the S3 output location and the output filename base. Destination accepts format identifiers. If you do not specify the base filename in the URI, the service will use the filename of the input file. If your job has multiple inputs, the service uses the filename of the first input file.',
          }),
      )
      .exactOptional(),
    DestinationSettings: z
      .intersection(
        DestinationSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings associated with the destination. Will vary based on the type of destination',
          }),
      )
      .exactOptional(),
    Encryption: z
      .intersection(
        MsSmoothEncryptionSettingsSchema,
        z
          .any()
          .meta({
            description:
              'If you are using DRM, set DRM System (MsSmoothEncryptionSettings) to specify the value SpekeKeyProvider.',
          }),
      )
      .exactOptional(),
    FragmentLength: z
      .intersection(
        IntegerMin1Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Specify how you want MediaConvert to determine the fragment length. Choose Exact (EXACT) to have the encoder use the exact length that you specify with the setting Fragment length (FragmentLength). This might result in extra I-frames. Choose Multiple of GOP (GOP_MULTIPLE) to have the encoder round up the segment lengths to match the next GOP boundary.',
          }),
      )
      .exactOptional(),
    FragmentLengthControl: z
      .intersection(
        MsSmoothFragmentLengthControlSchema,
        z
          .any()
          .meta({
            description:
              'Specify how you want MediaConvert to determine the fragment length. Choose Exact (EXACT) to have the encoder use the exact length that you specify with the setting Fragment length (FragmentLength). This might result in extra I-frames. Choose Multiple of GOP (GOP_MULTIPLE) to have the encoder round up the segment lengths to match the next GOP boundary.',
          }),
      )
      .exactOptional(),
    ManifestEncoding: z
      .intersection(
        MsSmoothManifestEncodingSchema,
        z
          .any()
          .meta({
            description:
              'Use Manifest encoding (MsSmoothManifestEncoding) to specify the encoding format for the server and client manifest. Valid options are utf8 and utf16.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Settings related to your Microsoft Smooth Streaming output package. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/outputs-file-ABR.html. When you work directly in your JSON job specification, include this object and any required children when you set Type, under OutputGroupSettings, to MS_SMOOTH_GROUP_SETTINGS.',
  })

export type MsSmoothGroupSettingsSchema = z.infer<typeof MsSmoothGroupSettingsSchema>

export const OutputGroupTypeSchema = z
  .enum([
    'HLS_GROUP_SETTINGS',
    'DASH_ISO_GROUP_SETTINGS',
    'FILE_GROUP_SETTINGS',
    'MS_SMOOTH_GROUP_SETTINGS',
    'CMAF_GROUP_SETTINGS',
  ])
  .meta({
    description:
      'Type of output group (File group, Apple HLS, DASH ISO, Microsoft Smooth Streaming, CMAF)',
  })

export type OutputGroupTypeSchema = z.infer<typeof OutputGroupTypeSchema>

export const OutputGroupSettingsSchema = z
  .object({
    CmafGroupSettings: z
      .intersection(
        CmafGroupSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings related to your CMAF output package. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/outputs-file-ABR.html. When you work directly in your JSON job specification, include this object and any required children when you set Type, under OutputGroupSettings, to CMAF_GROUP_SETTINGS.',
          }),
      )
      .exactOptional(),
    DashIsoGroupSettings: z
      .intersection(
        DashIsoGroupSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings related to your DASH output package. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/outputs-file-ABR.html. When you work directly in your JSON job specification, include this object and any required children when you set Type, under OutputGroupSettings, to DASH_ISO_GROUP_SETTINGS.',
          }),
      )
      .exactOptional(),
    FileGroupSettings: z
      .intersection(
        FileGroupSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings related to your File output group. MediaConvert uses this group of settings to generate a single standalone file, rather than a streaming package. When you work directly in your JSON job specification, include this object and any required children when you set Type, under OutputGroupSettings, to FILE_GROUP_SETTINGS.',
          }),
      )
      .exactOptional(),
    HlsGroupSettings: z
      .intersection(
        HlsGroupSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings related to your HLS output package. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/outputs-file-ABR.html. When you work directly in your JSON job specification, include this object and any required children when you set Type, under OutputGroupSettings, to HLS_GROUP_SETTINGS.',
          }),
      )
      .exactOptional(),
    MsSmoothGroupSettings: z
      .intersection(
        MsSmoothGroupSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings related to your Microsoft Smooth Streaming output package. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/outputs-file-ABR.html. When you work directly in your JSON job specification, include this object and any required children when you set Type, under OutputGroupSettings, to MS_SMOOTH_GROUP_SETTINGS.',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        OutputGroupTypeSchema,
        z
          .any()
          .meta({
            description:
              'Type of output group (File group, Apple HLS, DASH ISO, Microsoft Smooth Streaming, CMAF)',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Output Group settings, including type' })

export type OutputGroupSettingsSchema = z.infer<typeof OutputGroupSettingsSchema>

export const AudioChannelTagSchema = z
  .enum([
    'L',
    'R',
    'C',
    'LFE',
    'LS',
    'RS',
    'LC',
    'RC',
    'CS',
    'LSD',
    'RSD',
    'TCS',
    'VHL',
    'VHC',
    'VHR',
  ])
  .meta({
    description:
      'You can add a tag for this mono-channel audio track to mimic its placement in a multi-channel layout. For example, if this track is the left surround channel, choose Left surround (LS).',
  })

export type AudioChannelTagSchema = z.infer<typeof AudioChannelTagSchema>

export const AudioChannelTaggingSettingsSchema = z
  .object({
    ChannelTag: z
      .intersection(
        AudioChannelTagSchema,
        z
          .any()
          .meta({
            description:
              'You can add a tag for this mono-channel audio track to mimic its placement in a multi-channel layout. For example, if this track is the left surround channel, choose Left surround (LS).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "When you mimic a multi-channel audio layout with multiple mono-channel tracks, you can tag each channel layout manually. For example, you would tag the tracks that contain your left, right, and center audio with Left (L), Right (R), and Center (C), respectively. When you don't specify a value, MediaConvert labels your track as Center (C) by default. To use audio layout tagging, your output must be in a QuickTime (.mov) container; your audio codec must be AAC, WAV, or AIFF; and you must set up your audio track to have only one channel.",
  })

export type AudioChannelTaggingSettingsSchema = z.infer<typeof AudioChannelTaggingSettingsSchema>

export const AudioNormalizationAlgorithmSchema = z
  .enum(['ITU_BS_1770_1', 'ITU_BS_1770_2', 'ITU_BS_1770_3', 'ITU_BS_1770_4'])
  .meta({
    description:
      'Choose one of the following audio normalization algorithms: ITU-R BS.1770-1: Ungated loudness. A measurement of ungated average loudness for an entire piece of content, suitable for measurement of short-form content under ATSC recommendation A/85. Supports up to 5.1 audio channels. ITU-R BS.1770-2: Gated loudness. A measurement of gated average loudness compliant with the requirements of EBU-R128. Supports up to 5.1 audio channels. ITU-R BS.1770-3: Modified peak. The same loudness measurement algorithm as 1770-2, with an updated true peak measurement. ITU-R BS.1770-4: Higher channel count. Allows for more audio channels than the other algorithms, including configurations such as 7.1.',
  })

export type AudioNormalizationAlgorithmSchema = z.infer<typeof AudioNormalizationAlgorithmSchema>

export const AudioNormalizationAlgorithmControlSchema = z
  .enum(['CORRECT_AUDIO', 'MEASURE_ONLY'])
  .meta({
    description:
      'When enabled the output audio is corrected using the chosen algorithm. If disabled, the audio will be measured but not adjusted.',
  })

export type AudioNormalizationAlgorithmControlSchema = z.infer<
  typeof AudioNormalizationAlgorithmControlSchema
>

export const IntegerMinNegative70Max0Schema = z.int().min(-70).max(0)

export type IntegerMinNegative70Max0Schema = z.infer<typeof IntegerMinNegative70Max0Schema>

export const AudioNormalizationLoudnessLoggingSchema = z
  .enum(['LOG', 'DONT_LOG'])
  .meta({ description: "If set to LOG, log each output's audio track loudness to a CSV file." })

export type AudioNormalizationLoudnessLoggingSchema = z.infer<
  typeof AudioNormalizationLoudnessLoggingSchema
>

export const AudioNormalizationPeakCalculationSchema = z
  .enum(['TRUE_PEAK', 'NONE'])
  .meta({
    description:
      "If set to TRUE_PEAK, calculate and log the TruePeak for each output's audio track loudness.",
  })

export type AudioNormalizationPeakCalculationSchema = z.infer<
  typeof AudioNormalizationPeakCalculationSchema
>

export const DoubleMinNegative59Max0Schema = z.number()

export type DoubleMinNegative59Max0Schema = z.infer<typeof DoubleMinNegative59Max0Schema>

export const DoubleMinNegative20Max0Schema = z.number()

export type DoubleMinNegative20Max0Schema = z.infer<typeof DoubleMinNegative20Max0Schema>

export const AudioNormalizationSettingsSchema = z
  .object({
    Algorithm: z
      .intersection(
        AudioNormalizationAlgorithmSchema,
        z
          .any()
          .meta({
            description:
              'Choose one of the following audio normalization algorithms: ITU-R BS.1770-1: Ungated loudness. A measurement of ungated average loudness for an entire piece of content, suitable for measurement of short-form content under ATSC recommendation A/85. Supports up to 5.1 audio channels. ITU-R BS.1770-2: Gated loudness. A measurement of gated average loudness compliant with the requirements of EBU-R128. Supports up to 5.1 audio channels. ITU-R BS.1770-3: Modified peak. The same loudness measurement algorithm as 1770-2, with an updated true peak measurement. ITU-R BS.1770-4: Higher channel count. Allows for more audio channels than the other algorithms, including configurations such as 7.1.',
          }),
      )
      .exactOptional(),
    AlgorithmControl: z
      .intersection(
        AudioNormalizationAlgorithmControlSchema,
        z
          .any()
          .meta({
            description:
              'When enabled the output audio is corrected using the chosen algorithm. If disabled, the audio will be measured but not adjusted.',
          }),
      )
      .exactOptional(),
    CorrectionGateLevel: z
      .intersection(
        IntegerMinNegative70Max0Schema,
        z
          .any()
          .meta({
            description:
              'Content measuring above this level will be corrected to the target level. Content measuring below this level will not be corrected.',
          }),
      )
      .exactOptional(),
    LoudnessLogging: z
      .intersection(
        AudioNormalizationLoudnessLoggingSchema,
        z
          .any()
          .meta({
            description: "If set to LOG, log each output's audio track loudness to a CSV file.",
          }),
      )
      .exactOptional(),
    PeakCalculation: z
      .intersection(
        AudioNormalizationPeakCalculationSchema,
        z
          .any()
          .meta({
            description:
              "If set to TRUE_PEAK, calculate and log the TruePeak for each output's audio track loudness.",
          }),
      )
      .exactOptional(),
    TargetLkfs: z
      .intersection(
        DoubleMinNegative59Max0Schema,
        z
          .any()
          .meta({
            description:
              "When you use Audio normalization (AudioNormalizationSettings), optionally use this setting to specify a target loudness. If you don't specify a value here, the encoder chooses a value for you, based on the algorithm that you choose for Algorithm (algorithm). If you choose algorithm 1770-1, the encoder will choose -24 LKFS; otherwise, the encoder will choose -23 LKFS.",
          }),
      )
      .exactOptional(),
    TruePeakLimiterThreshold: z
      .intersection(
        DoubleMinNegative20Max0Schema,
        z
          .any()
          .meta({
            description:
              'Specify the True-peak limiter threshold in decibels relative to full scale (dBFS). The peak inter-audio sample loudness in your output will be limited to the value that you specify, without affecting the overall target LKFS. Enter a value from 0 to -20. Leave blank to use the default value 0.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Advanced audio normalization settings. Ignore these settings unless you need to comply with a loudness standard.',
  })

export type AudioNormalizationSettingsSchema = z.infer<typeof AudioNormalizationSettingsSchema>

export const IntegerMin0Max255Schema = z.int().min(0).max(255)

export type IntegerMin0Max255Schema = z.infer<typeof IntegerMin0Max255Schema>

export const AudioTypeControlSchema = z
  .enum(['FOLLOW_INPUT', 'USE_CONFIGURED'])
  .meta({
    description:
      'When set to FOLLOW_INPUT, if the input contains an ISO 639 audio_type, then that value is passed through to the output. If the input contains no ISO 639 audio_type, the value in Audio Type is included in the output. Otherwise the value in Audio Type is included in the output. Note that this field and audioType are both ignored if audioDescriptionBroadcasterMix is set to BROADCASTER_MIXED_AD.',
  })

export type AudioTypeControlSchema = z.infer<typeof AudioTypeControlSchema>

export const AacAudioDescriptionBroadcasterMixSchema = z
  .enum(['BROADCASTER_MIXED_AD', 'NORMAL'])
  .meta({
    description:
      'Choose BROADCASTER_MIXED_AD when the input contains pre-mixed main audio + audio description (AD) as a stereo pair. The value for AudioType will be set to 3, which signals to downstream systems that this stream contains "broadcaster mixed AD". Note that the input received by the encoder must contain pre-mixed audio; the encoder does not perform the mixing. When you choose BROADCASTER_MIXED_AD, the encoder ignores any values you provide in AudioType and FollowInputAudioType. Choose NORMAL when the input does not contain pre-mixed audio + audio description (AD). In this case, the encoder will use any values you provide for AudioType and FollowInputAudioType.',
  })

export type AacAudioDescriptionBroadcasterMixSchema = z.infer<
  typeof AacAudioDescriptionBroadcasterMixSchema
>

export const IntegerMin6000Max1024000Schema = z.int().min(6000).max(1024000)

export type IntegerMin6000Max1024000Schema = z.infer<typeof IntegerMin6000Max1024000Schema>

export const AacCodecProfileSchema = z
  .enum(['LC', 'HEV1', 'HEV2'])
  .meta({ description: 'AAC Profile.' })

export type AacCodecProfileSchema = z.infer<typeof AacCodecProfileSchema>

export const AacCodingModeSchema = z
  .enum([
    'AD_RECEIVER_MIX',
    'CODING_MODE_1_0',
    'CODING_MODE_1_1',
    'CODING_MODE_2_0',
    'CODING_MODE_5_1',
  ])
  .meta({
    description:
      'The Coding mode that you specify determines the number of audio channels and the audio channel layout metadata in your AAC output. Valid coding modes depend on the Rate control mode and Profile that you select. The following list shows the number of audio channels and channel layout for each coding mode. * 1.0 Audio Description (Receiver Mix): One channel, C. Includes audio description data from your stereo input. For more information see ETSI TS 101 154 Annex E. * 1.0 Mono: One channel, C. * 2.0 Stereo: Two channels, L, R. * 5.1 Surround: Five channels, C, L, R, Ls, Rs, LFE.',
  })

export type AacCodingModeSchema = z.infer<typeof AacCodingModeSchema>

export const AacRateControlModeSchema = z
  .enum(['CBR', 'VBR'])
  .meta({ description: 'Rate Control Mode.' })

export type AacRateControlModeSchema = z.infer<typeof AacRateControlModeSchema>

export const AacRawFormatSchema = z
  .enum(['LATM_LOAS', 'NONE'])
  .meta({
    description:
      'Enables LATM/LOAS AAC output. Note that if you use LATM/LOAS AAC in an output, you must choose "No container" for the output container.',
  })

export type AacRawFormatSchema = z.infer<typeof AacRawFormatSchema>

export const IntegerMin8000Max96000Schema = z.int().min(8000).max(96000)

export type IntegerMin8000Max96000Schema = z.infer<typeof IntegerMin8000Max96000Schema>

export const AacSpecificationSchema = z
  .enum(['MPEG2', 'MPEG4'])
  .meta({
    description:
      'Use MPEG-2 AAC instead of MPEG-4 AAC audio for raw or MPEG-2 Transport Stream containers.',
  })

export type AacSpecificationSchema = z.infer<typeof AacSpecificationSchema>

export const AacVbrQualitySchema = z
  .enum(['LOW', 'MEDIUM_LOW', 'MEDIUM_HIGH', 'HIGH'])
  .meta({ description: 'VBR Quality Level - Only used if rate_control_mode is VBR.' })

export type AacVbrQualitySchema = z.infer<typeof AacVbrQualitySchema>

export const AacSettingsSchema = z
  .object({
    AudioDescriptionBroadcasterMix: z
      .intersection(
        AacAudioDescriptionBroadcasterMixSchema,
        z
          .any()
          .meta({
            description:
              'Choose BROADCASTER_MIXED_AD when the input contains pre-mixed main audio + audio description (AD) as a stereo pair. The value for AudioType will be set to 3, which signals to downstream systems that this stream contains "broadcaster mixed AD". Note that the input received by the encoder must contain pre-mixed audio; the encoder does not perform the mixing. When you choose BROADCASTER_MIXED_AD, the encoder ignores any values you provide in AudioType and FollowInputAudioType. Choose NORMAL when the input does not contain pre-mixed audio + audio description (AD). In this case, the encoder will use any values you provide for AudioType and FollowInputAudioType.',
          }),
      )
      .exactOptional(),
    Bitrate: z
      .intersection(
        IntegerMin6000Max1024000Schema,
        z
          .any()
          .meta({
            description:
              'Specify the average bitrate in bits per second. The set of valid values for this setting is: 6000, 8000, 10000, 12000, 14000, 16000, 20000, 24000, 28000, 32000, 40000, 48000, 56000, 64000, 80000, 96000, 112000, 128000, 160000, 192000, 224000, 256000, 288000, 320000, 384000, 448000, 512000, 576000, 640000, 768000, 896000, 1024000. The value you set is also constrained by the values that you choose for Profile (codecProfile), Bitrate control mode (codingMode), and Sample rate (sampleRate). Default values depend on Bitrate control mode and Profile.',
          }),
      )
      .exactOptional(),
    CodecProfile: z
      .intersection(AacCodecProfileSchema, z.any().meta({ description: 'AAC Profile.' }))
      .exactOptional(),
    CodingMode: z
      .intersection(
        AacCodingModeSchema,
        z
          .any()
          .meta({
            description:
              'The Coding mode that you specify determines the number of audio channels and the audio channel layout metadata in your AAC output. Valid coding modes depend on the Rate control mode and Profile that you select. The following list shows the number of audio channels and channel layout for each coding mode. * 1.0 Audio Description (Receiver Mix): One channel, C. Includes audio description data from your stereo input. For more information see ETSI TS 101 154 Annex E. * 1.0 Mono: One channel, C. * 2.0 Stereo: Two channels, L, R. * 5.1 Surround: Five channels, C, L, R, Ls, Rs, LFE.',
          }),
      )
      .exactOptional(),
    RateControlMode: z
      .intersection(AacRateControlModeSchema, z.any().meta({ description: 'Rate Control Mode.' }))
      .exactOptional(),
    RawFormat: z
      .intersection(
        AacRawFormatSchema,
        z
          .any()
          .meta({
            description:
              'Enables LATM/LOAS AAC output. Note that if you use LATM/LOAS AAC in an output, you must choose "No container" for the output container.',
          }),
      )
      .exactOptional(),
    SampleRate: z
      .intersection(
        IntegerMin8000Max96000Schema,
        z
          .any()
          .meta({
            description:
              'Specify the Sample rate in Hz. Valid sample rates depend on the Profile and Coding mode that you select. The following list shows valid sample rates for each Profile and Coding mode. * LC Profile, Coding mode 1.0, 2.0, and Receiver Mix: 8000, 12000, 16000, 22050, 24000, 32000, 44100, 48000, 88200, 96000. * LC Profile, Coding mode 5.1: 32000, 44100, 48000, 96000. * HEV1 Profile, Coding mode 1.0 and Receiver Mix: 22050, 24000, 32000, 44100, 48000. * HEV1 Profile, Coding mode 2.0 and 5.1: 32000, 44100, 48000, 96000. * HEV2 Profile, Coding mode 2.0: 22050, 24000, 32000, 44100, 48000.',
          }),
      )
      .exactOptional(),
    Specification: z
      .intersection(
        AacSpecificationSchema,
        z
          .any()
          .meta({
            description:
              'Use MPEG-2 AAC instead of MPEG-4 AAC audio for raw or MPEG-2 Transport Stream containers.',
          }),
      )
      .exactOptional(),
    VbrQuality: z
      .intersection(
        AacVbrQualitySchema,
        z.any().meta({ description: 'VBR Quality Level - Only used if rate_control_mode is VBR.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Required when you set (Codec) under (AudioDescriptions)>(CodecSettings) to the value AAC. The service accepts one of two mutually exclusive groups of AAC settings--VBR and CBR. To select one of these modes, set the value of Bitrate control mode (rateControlMode) to "VBR" or "CBR". In VBR mode, you control the audio quality with the setting VBR quality (vbrQuality). In CBR mode, you use the setting Bitrate (bitrate). Defaults and valid values depend on the rate control mode.',
  })

export type AacSettingsSchema = z.infer<typeof AacSettingsSchema>

export const IntegerMin64000Max640000Schema = z.int().min(64000).max(640000)

export type IntegerMin64000Max640000Schema = z.infer<typeof IntegerMin64000Max640000Schema>

export const Ac3BitstreamModeSchema = z
  .enum([
    'COMPLETE_MAIN',
    'COMMENTARY',
    'DIALOGUE',
    'EMERGENCY',
    'HEARING_IMPAIRED',
    'MUSIC_AND_EFFECTS',
    'VISUALLY_IMPAIRED',
    'VOICE_OVER',
  ])
  .meta({
    description:
      'Specify the bitstream mode for the AC-3 stream that the encoder emits. For more information about the AC3 bitstream mode, see ATSC A/52-2012 (Annex E).',
  })

export type Ac3BitstreamModeSchema = z.infer<typeof Ac3BitstreamModeSchema>

export const Ac3CodingModeSchema = z
  .enum(['CODING_MODE_1_0', 'CODING_MODE_1_1', 'CODING_MODE_2_0', 'CODING_MODE_3_2_LFE'])
  .meta({ description: 'Dolby Digital coding mode. Determines number of channels.' })

export type Ac3CodingModeSchema = z.infer<typeof Ac3CodingModeSchema>

export const IntegerMin1Max31Schema = z.int().min(1).max(31)

export type IntegerMin1Max31Schema = z.infer<typeof IntegerMin1Max31Schema>

export const Ac3DynamicRangeCompressionLineSchema = z
  .enum(['FILM_STANDARD', 'FILM_LIGHT', 'MUSIC_STANDARD', 'MUSIC_LIGHT', 'SPEECH', 'NONE'])
  .meta({
    description:
      'Choose the Dolby Digital dynamic range control (DRC) profile that MediaConvert uses when encoding the metadata in the Dolby Digital stream for the line operating mode. Related setting: When you use this setting, MediaConvert ignores any value you provide for Dynamic range compression profile (DynamicRangeCompressionProfile). For information about the Dolby Digital DRC operating modes and profiles, see the Dynamic Range Control chapter of the Dolby Metadata Guide at https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guide.pdf.',
  })

export type Ac3DynamicRangeCompressionLineSchema = z.infer<
  typeof Ac3DynamicRangeCompressionLineSchema
>

export const Ac3DynamicRangeCompressionProfileSchema = z
  .enum(['FILM_STANDARD', 'NONE'])
  .meta({
    description:
      "When you want to add Dolby dynamic range compression (DRC) signaling to your output stream, we recommend that you use the mode-specific settings instead of Dynamic range compression profile (DynamicRangeCompressionProfile). The mode-specific settings are Dynamic range compression profile, line mode (dynamicRangeCompressionLine) and Dynamic range compression profile, RF mode (dynamicRangeCompressionRf). Note that when you specify values for all three settings, MediaConvert ignores the value of this setting in favor of the mode-specific settings. If you do use this setting instead of the mode-specific settings, choose None (NONE) to leave out DRC signaling. Keep the default Film standard (FILM_STANDARD) to set the profile to Dolby's film standard profile for all operating modes.",
  })

export type Ac3DynamicRangeCompressionProfileSchema = z.infer<
  typeof Ac3DynamicRangeCompressionProfileSchema
>

export const Ac3DynamicRangeCompressionRfSchema = z
  .enum(['FILM_STANDARD', 'FILM_LIGHT', 'MUSIC_STANDARD', 'MUSIC_LIGHT', 'SPEECH', 'NONE'])
  .meta({
    description:
      'Choose the Dolby Digital dynamic range control (DRC) profile that MediaConvert uses when encoding the metadata in the Dolby Digital stream for the RF operating mode. Related setting: When you use this setting, MediaConvert ignores any value you provide for Dynamic range compression profile (DynamicRangeCompressionProfile). For information about the Dolby Digital DRC operating modes and profiles, see the Dynamic Range Control chapter of the Dolby Metadata Guide at https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guide.pdf.',
  })

export type Ac3DynamicRangeCompressionRfSchema = z.infer<typeof Ac3DynamicRangeCompressionRfSchema>

export const Ac3LfeFilterSchema = z
  .enum(['ENABLED', 'DISABLED'])
  .meta({
    description:
      'Applies a 120Hz lowpass filter to the LFE channel prior to encoding. Only valid with 3_2_LFE coding mode.',
  })

export type Ac3LfeFilterSchema = z.infer<typeof Ac3LfeFilterSchema>

export const Ac3MetadataControlSchema = z
  .enum(['FOLLOW_INPUT', 'USE_CONFIGURED'])
  .meta({
    description:
      'When set to FOLLOW_INPUT, encoder metadata will be sourced from the DD, DD+, or DolbyE decoder that supplied this audio data. If audio was not supplied from one of these streams, then the static metadata settings will be used.',
  })

export type Ac3MetadataControlSchema = z.infer<typeof Ac3MetadataControlSchema>

export const IntegerMin48000Max48000Schema = z.int().min(48000).max(48000)

export type IntegerMin48000Max48000Schema = z.infer<typeof IntegerMin48000Max48000Schema>

export const Ac3SettingsSchema = z
  .object({
    Bitrate: z
      .intersection(
        IntegerMin64000Max640000Schema,
        z
          .any()
          .meta({
            description:
              'Specify the average bitrate in bits per second. The bitrate that you specify must be a multiple of 8000 within the allowed minimum and maximum values. Leave blank to use the default bitrate for the coding mode you select according ETSI TS 102 366. Valid bitrates for coding mode 1/0: Default: 96000. Minimum: 64000. Maximum: 128000. Valid bitrates for coding mode 1/1: Default: 192000. Minimum: 128000. Maximum: 384000. Valid bitrates for coding mode 2/0: Default: 192000. Minimum: 128000. Maximum: 384000. Valid bitrates for coding mode 3/2 with FLE: Default: 384000. Minimum: 384000. Maximum: 640000.',
          }),
      )
      .exactOptional(),
    BitstreamMode: z
      .intersection(
        Ac3BitstreamModeSchema,
        z
          .any()
          .meta({
            description:
              'Specify the bitstream mode for the AC-3 stream that the encoder emits. For more information about the AC3 bitstream mode, see ATSC A/52-2012 (Annex E).',
          }),
      )
      .exactOptional(),
    CodingMode: z
      .intersection(
        Ac3CodingModeSchema,
        z.any().meta({ description: 'Dolby Digital coding mode. Determines number of channels.' }),
      )
      .exactOptional(),
    Dialnorm: z
      .intersection(
        IntegerMin1Max31Schema,
        z
          .any()
          .meta({
            description:
              'Sets the dialnorm for the output. If blank and input audio is Dolby Digital, dialnorm will be passed through.',
          }),
      )
      .exactOptional(),
    DynamicRangeCompressionLine: z
      .intersection(
        Ac3DynamicRangeCompressionLineSchema,
        z
          .any()
          .meta({
            description:
              'Choose the Dolby Digital dynamic range control (DRC) profile that MediaConvert uses when encoding the metadata in the Dolby Digital stream for the line operating mode. Related setting: When you use this setting, MediaConvert ignores any value you provide for Dynamic range compression profile (DynamicRangeCompressionProfile). For information about the Dolby Digital DRC operating modes and profiles, see the Dynamic Range Control chapter of the Dolby Metadata Guide at https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guide.pdf.',
          }),
      )
      .exactOptional(),
    DynamicRangeCompressionProfile: z
      .intersection(
        Ac3DynamicRangeCompressionProfileSchema,
        z
          .any()
          .meta({
            description:
              "When you want to add Dolby dynamic range compression (DRC) signaling to your output stream, we recommend that you use the mode-specific settings instead of Dynamic range compression profile (DynamicRangeCompressionProfile). The mode-specific settings are Dynamic range compression profile, line mode (dynamicRangeCompressionLine) and Dynamic range compression profile, RF mode (dynamicRangeCompressionRf). Note that when you specify values for all three settings, MediaConvert ignores the value of this setting in favor of the mode-specific settings. If you do use this setting instead of the mode-specific settings, choose None (NONE) to leave out DRC signaling. Keep the default Film standard (FILM_STANDARD) to set the profile to Dolby's film standard profile for all operating modes.",
          }),
      )
      .exactOptional(),
    DynamicRangeCompressionRf: z
      .intersection(
        Ac3DynamicRangeCompressionRfSchema,
        z
          .any()
          .meta({
            description:
              'Choose the Dolby Digital dynamic range control (DRC) profile that MediaConvert uses when encoding the metadata in the Dolby Digital stream for the RF operating mode. Related setting: When you use this setting, MediaConvert ignores any value you provide for Dynamic range compression profile (DynamicRangeCompressionProfile). For information about the Dolby Digital DRC operating modes and profiles, see the Dynamic Range Control chapter of the Dolby Metadata Guide at https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guide.pdf.',
          }),
      )
      .exactOptional(),
    LfeFilter: z
      .intersection(
        Ac3LfeFilterSchema,
        z
          .any()
          .meta({
            description:
              'Applies a 120Hz lowpass filter to the LFE channel prior to encoding. Only valid with 3_2_LFE coding mode.',
          }),
      )
      .exactOptional(),
    MetadataControl: z
      .intersection(
        Ac3MetadataControlSchema,
        z
          .any()
          .meta({
            description:
              'When set to FOLLOW_INPUT, encoder metadata will be sourced from the DD, DD+, or DolbyE decoder that supplied this audio data. If audio was not supplied from one of these streams, then the static metadata settings will be used.',
          }),
      )
      .exactOptional(),
    SampleRate: z
      .intersection(
        IntegerMin48000Max48000Schema,
        z
          .any()
          .meta({
            description: 'This value is always 48000. It represents the sample rate in Hz.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Required when you set (Codec) under (AudioDescriptions)>(CodecSettings) to the value AC3.',
  })

export type Ac3SettingsSchema = z.infer<typeof Ac3SettingsSchema>

export const IntegerMin16Max24Schema = z.int().min(16).max(24)

export type IntegerMin16Max24Schema = z.infer<typeof IntegerMin16Max24Schema>

export const IntegerMin8000Max192000Schema = z.int().min(8000).max(192000)

export type IntegerMin8000Max192000Schema = z.infer<typeof IntegerMin8000Max192000Schema>

export const AiffSettingsSchema = z
  .object({
    BitDepth: z
      .intersection(
        IntegerMin16Max24Schema,
        z
          .any()
          .meta({
            description:
              'Specify Bit depth (BitDepth), in bits per sample, to choose the encoding quality for this audio track.',
          }),
      )
      .exactOptional(),
    Channels: z
      .intersection(
        IntegerMin1Max64Schema,
        z
          .any()
          .meta({
            description:
              'Specify the number of channels in this output audio track. Valid values are 1 and even numbers up to 64. For example, 1, 2, 4, 6, and so on, up to 64.',
          }),
      )
      .exactOptional(),
    SampleRate: z
      .intersection(
        IntegerMin8000Max192000Schema,
        z.any().meta({ description: 'Sample rate in hz.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Required when you set (Codec) under (AudioDescriptions)>(CodecSettings) to the value AIFF.',
  })

export type AiffSettingsSchema = z.infer<typeof AiffSettingsSchema>

export const AudioCodecSchema = z
  .enum([
    'AAC',
    'MP2',
    'MP3',
    'WAV',
    'AIFF',
    'AC3',
    'EAC3',
    'EAC3_ATMOS',
    'VORBIS',
    'OPUS',
    'PASSTHROUGH',
  ])
  .meta({
    description:
      "Choose the audio codec for this output. Note that the option Dolby Digital passthrough (PASSTHROUGH) applies only to Dolby Digital and Dolby Digital Plus audio inputs. Make sure that you choose a codec that's supported with your output container: https://docs.aws.amazon.com/mediaconvert/latest/ug/reference-codecs-containers.html#reference-codecs-containers-output-audio For audio-only outputs, make sure that both your input audio codec and your output audio codec are supported for audio-only workflows. For more information, see: https://docs.aws.amazon.com/mediaconvert/latest/ug/reference-codecs-containers-input.html#reference-codecs-containers-input-audio-only and https://docs.aws.amazon.com/mediaconvert/latest/ug/reference-codecs-containers.html#audio-only-output",
  })

export type AudioCodecSchema = z.infer<typeof AudioCodecSchema>

export const IntegerMin384000Max1024000Schema = z.int().min(384000).max(1024000)

export type IntegerMin384000Max1024000Schema = z.infer<typeof IntegerMin384000Max1024000Schema>

export const Eac3AtmosBitstreamModeSchema = z
  .literal('COMPLETE_MAIN')
  .meta({
    description:
      'Specify the bitstream mode for the E-AC-3 stream that the encoder emits. For more information about the EAC3 bitstream mode, see ATSC A/52-2012 (Annex E).',
  })

export type Eac3AtmosBitstreamModeSchema = z.infer<typeof Eac3AtmosBitstreamModeSchema>

export const Eac3AtmosCodingModeSchema = z
  .enum(['CODING_MODE_AUTO', 'CODING_MODE_5_1_4', 'CODING_MODE_7_1_4', 'CODING_MODE_9_1_6'])
  .meta({ description: 'The coding mode for Dolby Digital Plus JOC (Atmos).' })

export type Eac3AtmosCodingModeSchema = z.infer<typeof Eac3AtmosCodingModeSchema>

export const Eac3AtmosDialogueIntelligenceSchema = z
  .enum(['ENABLED', 'DISABLED'])
  .meta({
    description:
      'Enable Dolby Dialogue Intelligence to adjust loudness based on dialogue analysis.',
  })

export type Eac3AtmosDialogueIntelligenceSchema = z.infer<
  typeof Eac3AtmosDialogueIntelligenceSchema
>

export const Eac3AtmosDownmixControlSchema = z
  .enum(['SPECIFIED', 'INITIALIZE_FROM_SOURCE'])
  .meta({
    description:
      "Specify whether MediaConvert should use any downmix metadata from your input file. Keep the default value, Custom (SPECIFIED) to provide downmix values in your job settings. Choose Follow source (INITIALIZE_FROM_SOURCE) to use the metadata from your input. Related settings--Use these settings to specify your downmix values: Left only/Right only surround (LoRoSurroundMixLevel), Left total/Right total surround (LtRtSurroundMixLevel), Left total/Right total center (LtRtCenterMixLevel), Left only/Right only center (LoRoCenterMixLevel), and Stereo downmix (StereoDownmix). When you keep Custom (SPECIFIED) for Downmix control (DownmixControl) and you don't specify values for the related settings, MediaConvert uses default values for those settings.",
  })

export type Eac3AtmosDownmixControlSchema = z.infer<typeof Eac3AtmosDownmixControlSchema>

export const Eac3AtmosDynamicRangeCompressionLineSchema = z
  .enum(['NONE', 'FILM_STANDARD', 'FILM_LIGHT', 'MUSIC_STANDARD', 'MUSIC_LIGHT', 'SPEECH'])
  .meta({
    description:
      'Choose the Dolby dynamic range control (DRC) profile that MediaConvert uses when encoding the metadata in the Dolby stream for the line operating mode. Default value: Film light (ATMOS_STORAGE_DDP_COMPR_FILM_LIGHT) Related setting: To have MediaConvert use the value you specify here, keep the default value, Custom (SPECIFIED) for the setting Dynamic range control (DynamicRangeControl). Otherwise, MediaConvert ignores Dynamic range compression line (DynamicRangeCompressionLine). For information about the Dolby DRC operating modes and profiles, see the Dynamic Range Control chapter of the Dolby Metadata Guide at https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guide.pdf.',
  })

export type Eac3AtmosDynamicRangeCompressionLineSchema = z.infer<
  typeof Eac3AtmosDynamicRangeCompressionLineSchema
>

export const Eac3AtmosDynamicRangeCompressionRfSchema = z
  .enum(['NONE', 'FILM_STANDARD', 'FILM_LIGHT', 'MUSIC_STANDARD', 'MUSIC_LIGHT', 'SPEECH'])
  .meta({
    description:
      'Choose the Dolby dynamic range control (DRC) profile that MediaConvert uses when encoding the metadata in the Dolby stream for the RF operating mode. Default value: Film light (ATMOS_STORAGE_DDP_COMPR_FILM_LIGHT) Related setting: To have MediaConvert use the value you specify here, keep the default value, Custom (SPECIFIED) for the setting Dynamic range control (DynamicRangeControl). Otherwise, MediaConvert ignores Dynamic range compression RF (DynamicRangeCompressionRf). For information about the Dolby DRC operating modes and profiles, see the Dynamic Range Control chapter of the Dolby Metadata Guide at https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guide.pdf.',
  })

export type Eac3AtmosDynamicRangeCompressionRfSchema = z.infer<
  typeof Eac3AtmosDynamicRangeCompressionRfSchema
>

export const Eac3AtmosDynamicRangeControlSchema = z
  .enum(['SPECIFIED', 'INITIALIZE_FROM_SOURCE'])
  .meta({
    description:
      "Specify whether MediaConvert should use any dynamic range control metadata from your input file. Keep the default value, Custom (SPECIFIED), to provide dynamic range control values in your job settings. Choose Follow source (INITIALIZE_FROM_SOURCE) to use the metadata from your input. Related settings--Use these settings to specify your dynamic range control values: Dynamic range compression line (DynamicRangeCompressionLine) and Dynamic range compression RF (DynamicRangeCompressionRf). When you keep the value Custom (SPECIFIED) for Dynamic range control (DynamicRangeControl) and you don't specify values for the related settings, MediaConvert uses default values for those settings.",
  })

export type Eac3AtmosDynamicRangeControlSchema = z.infer<typeof Eac3AtmosDynamicRangeControlSchema>

export const DoubleMinNegative6Max3Schema = z.number()

export type DoubleMinNegative6Max3Schema = z.infer<typeof DoubleMinNegative6Max3Schema>

export const DoubleMinNegative60MaxNegative1Schema = z.number()

export type DoubleMinNegative60MaxNegative1Schema = z.infer<
  typeof DoubleMinNegative60MaxNegative1Schema
>

export const Eac3AtmosMeteringModeSchema = z
  .enum(['LEQ_A', 'ITU_BS_1770_1', 'ITU_BS_1770_2', 'ITU_BS_1770_3', 'ITU_BS_1770_4'])
  .meta({ description: 'Choose how the service meters the loudness of your audio.' })

export type Eac3AtmosMeteringModeSchema = z.infer<typeof Eac3AtmosMeteringModeSchema>

export const Eac3AtmosStereoDownmixSchema = z
  .enum(['NOT_INDICATED', 'STEREO', 'SURROUND', 'DPL2'])
  .meta({
    description:
      'Choose how the service does stereo downmixing. Default value: Not indicated (ATMOS_STORAGE_DDP_DMIXMOD_NOT_INDICATED) Related setting: To have MediaConvert use this value, keep the default value, Custom (SPECIFIED) for the setting Downmix control (DownmixControl). Otherwise, MediaConvert ignores Stereo downmix (StereoDownmix).',
  })

export type Eac3AtmosStereoDownmixSchema = z.infer<typeof Eac3AtmosStereoDownmixSchema>

export const Eac3AtmosSurroundExModeSchema = z
  .enum(['NOT_INDICATED', 'ENABLED', 'DISABLED'])
  .meta({
    description:
      'Specify whether your input audio has an additional center rear surround channel matrix encoded into your left and right surround channels.',
  })

export type Eac3AtmosSurroundExModeSchema = z.infer<typeof Eac3AtmosSurroundExModeSchema>

export const Eac3AtmosSettingsSchema = z
  .object({
    Bitrate: z
      .intersection(
        IntegerMin384000Max1024000Schema,
        z
          .any()
          .meta({
            description:
              'Specify the average bitrate for this output in bits per second. Valid values: 384k, 448k, 576k, 640k, 768k, 1024k Default value: 448k Note that MediaConvert supports 384k only with channel-based immersive (CBI) 7.1.4 and 5.1.4 inputs. For CBI 9.1.6 and other input types, MediaConvert automatically increases your output bitrate to 448k.',
          }),
      )
      .exactOptional(),
    BitstreamMode: z
      .intersection(
        Eac3AtmosBitstreamModeSchema,
        z
          .any()
          .meta({
            description:
              'Specify the bitstream mode for the E-AC-3 stream that the encoder emits. For more information about the EAC3 bitstream mode, see ATSC A/52-2012 (Annex E).',
          }),
      )
      .exactOptional(),
    CodingMode: z
      .intersection(
        Eac3AtmosCodingModeSchema,
        z.any().meta({ description: 'The coding mode for Dolby Digital Plus JOC (Atmos).' }),
      )
      .exactOptional(),
    DialogueIntelligence: z
      .intersection(
        Eac3AtmosDialogueIntelligenceSchema,
        z
          .any()
          .meta({
            description:
              'Enable Dolby Dialogue Intelligence to adjust loudness based on dialogue analysis.',
          }),
      )
      .exactOptional(),
    DownmixControl: z
      .intersection(
        Eac3AtmosDownmixControlSchema,
        z
          .any()
          .meta({
            description:
              "Specify whether MediaConvert should use any downmix metadata from your input file. Keep the default value, Custom (SPECIFIED) to provide downmix values in your job settings. Choose Follow source (INITIALIZE_FROM_SOURCE) to use the metadata from your input. Related settings--Use these settings to specify your downmix values: Left only/Right only surround (LoRoSurroundMixLevel), Left total/Right total surround (LtRtSurroundMixLevel), Left total/Right total center (LtRtCenterMixLevel), Left only/Right only center (LoRoCenterMixLevel), and Stereo downmix (StereoDownmix). When you keep Custom (SPECIFIED) for Downmix control (DownmixControl) and you don't specify values for the related settings, MediaConvert uses default values for those settings.",
          }),
      )
      .exactOptional(),
    DynamicRangeCompressionLine: z
      .intersection(
        Eac3AtmosDynamicRangeCompressionLineSchema,
        z
          .any()
          .meta({
            description:
              'Choose the Dolby dynamic range control (DRC) profile that MediaConvert uses when encoding the metadata in the Dolby stream for the line operating mode. Default value: Film light (ATMOS_STORAGE_DDP_COMPR_FILM_LIGHT) Related setting: To have MediaConvert use the value you specify here, keep the default value, Custom (SPECIFIED) for the setting Dynamic range control (DynamicRangeControl). Otherwise, MediaConvert ignores Dynamic range compression line (DynamicRangeCompressionLine). For information about the Dolby DRC operating modes and profiles, see the Dynamic Range Control chapter of the Dolby Metadata Guide at https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guide.pdf.',
          }),
      )
      .exactOptional(),
    DynamicRangeCompressionRf: z
      .intersection(
        Eac3AtmosDynamicRangeCompressionRfSchema,
        z
          .any()
          .meta({
            description:
              'Choose the Dolby dynamic range control (DRC) profile that MediaConvert uses when encoding the metadata in the Dolby stream for the RF operating mode. Default value: Film light (ATMOS_STORAGE_DDP_COMPR_FILM_LIGHT) Related setting: To have MediaConvert use the value you specify here, keep the default value, Custom (SPECIFIED) for the setting Dynamic range control (DynamicRangeControl). Otherwise, MediaConvert ignores Dynamic range compression RF (DynamicRangeCompressionRf). For information about the Dolby DRC operating modes and profiles, see the Dynamic Range Control chapter of the Dolby Metadata Guide at https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guide.pdf.',
          }),
      )
      .exactOptional(),
    DynamicRangeControl: z
      .intersection(
        Eac3AtmosDynamicRangeControlSchema,
        z
          .any()
          .meta({
            description:
              "Specify whether MediaConvert should use any dynamic range control metadata from your input file. Keep the default value, Custom (SPECIFIED), to provide dynamic range control values in your job settings. Choose Follow source (INITIALIZE_FROM_SOURCE) to use the metadata from your input. Related settings--Use these settings to specify your dynamic range control values: Dynamic range compression line (DynamicRangeCompressionLine) and Dynamic range compression RF (DynamicRangeCompressionRf). When you keep the value Custom (SPECIFIED) for Dynamic range control (DynamicRangeControl) and you don't specify values for the related settings, MediaConvert uses default values for those settings.",
          }),
      )
      .exactOptional(),
    LoRoCenterMixLevel: z
      .intersection(
        DoubleMinNegative6Max3Schema,
        z
          .any()
          .meta({
            description:
              'Specify a value for the following Dolby Atmos setting: Left only/Right only center mix (Lo/Ro center). MediaConvert uses this value for downmixing. Default value: -3 dB (ATMOS_STORAGE_DDP_MIXLEV_MINUS_3_DB). Valid values: 3.0, 1.5, 0.0, -1.5, -3.0, -4.5, and -6.0. Related setting: How the service uses this value depends on the value that you choose for Stereo downmix (Eac3AtmosStereoDownmix). Related setting: To have MediaConvert use this value, keep the default value, Custom (SPECIFIED) for the setting Downmix control (DownmixControl). Otherwise, MediaConvert ignores Left only/Right only center (LoRoCenterMixLevel).',
          }),
      )
      .exactOptional(),
    LoRoSurroundMixLevel: z
      .intersection(
        DoubleMinNegative60MaxNegative1Schema,
        z
          .any()
          .meta({
            description:
              'Specify a value for the following Dolby Atmos setting: Left only/Right only (Lo/Ro surround). MediaConvert uses this value for downmixing. Default value: -3 dB (ATMOS_STORAGE_DDP_MIXLEV_MINUS_3_DB). Valid values: -1.5, -3.0, -4.5, -6.0, and -60. The value -60 mutes the channel. Related setting: How the service uses this value depends on the value that you choose for Stereo downmix (Eac3AtmosStereoDownmix). Related setting: To have MediaConvert use this value, keep the default value, Custom (SPECIFIED) for the setting Downmix control (DownmixControl). Otherwise, MediaConvert ignores Left only/Right only surround (LoRoSurroundMixLevel).',
          }),
      )
      .exactOptional(),
    LtRtCenterMixLevel: z
      .intersection(
        DoubleMinNegative6Max3Schema,
        z
          .any()
          .meta({
            description:
              'Specify a value for the following Dolby Atmos setting: Left total/Right total center mix (Lt/Rt center). MediaConvert uses this value for downmixing. Default value: -3 dB (ATMOS_STORAGE_DDP_MIXLEV_MINUS_3_DB) Valid values: 3.0, 1.5, 0.0, -1.5, -3.0, -4.5, and -6.0. Related setting: How the service uses this value depends on the value that you choose for Stereo downmix (Eac3AtmosStereoDownmix). Related setting: To have MediaConvert use this value, keep the default value, Custom (SPECIFIED) for the setting Downmix control (DownmixControl). Otherwise, MediaConvert ignores Left total/Right total center (LtRtCenterMixLevel).',
          }),
      )
      .exactOptional(),
    LtRtSurroundMixLevel: z
      .intersection(
        DoubleMinNegative60MaxNegative1Schema,
        z
          .any()
          .meta({
            description:
              'Specify a value for the following Dolby Atmos setting: Left total/Right total surround mix (Lt/Rt surround). MediaConvert uses this value for downmixing. Default value: -3 dB (ATMOS_STORAGE_DDP_MIXLEV_MINUS_3_DB) Valid values: -1.5, -3.0, -4.5, -6.0, and -60. The value -60 mutes the channel. Related setting: How the service uses this value depends on the value that you choose for Stereo downmix (Eac3AtmosStereoDownmix). Related setting: To have MediaConvert use this value, keep the default value, Custom (SPECIFIED) for the setting Downmix control (DownmixControl). Otherwise, the service ignores Left total/Right total surround (LtRtSurroundMixLevel).',
          }),
      )
      .exactOptional(),
    MeteringMode: z
      .intersection(
        Eac3AtmosMeteringModeSchema,
        z.any().meta({ description: 'Choose how the service meters the loudness of your audio.' }),
      )
      .exactOptional(),
    SampleRate: z
      .intersection(
        IntegerMin48000Max48000Schema,
        z
          .any()
          .meta({
            description: 'This value is always 48000. It represents the sample rate in Hz.',
          }),
      )
      .exactOptional(),
    SpeechThreshold: z
      .intersection(
        IntegerMin0Max100Schema,
        z
          .any()
          .meta({
            description:
              'Specify the percentage of audio content, from 0% to 100%, that must be speech in order for the encoder to use the measured speech loudness as the overall program loudness. Default value: 15%',
          }),
      )
      .exactOptional(),
    StereoDownmix: z
      .intersection(
        Eac3AtmosStereoDownmixSchema,
        z
          .any()
          .meta({
            description:
              'Choose how the service does stereo downmixing. Default value: Not indicated (ATMOS_STORAGE_DDP_DMIXMOD_NOT_INDICATED) Related setting: To have MediaConvert use this value, keep the default value, Custom (SPECIFIED) for the setting Downmix control (DownmixControl). Otherwise, MediaConvert ignores Stereo downmix (StereoDownmix).',
          }),
      )
      .exactOptional(),
    SurroundExMode: z
      .intersection(
        Eac3AtmosSurroundExModeSchema,
        z
          .any()
          .meta({
            description:
              'Specify whether your input audio has an additional center rear surround channel matrix encoded into your left and right surround channels.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Required when you set (Codec) under (AudioDescriptions)>(CodecSettings) to the value EAC3_ATMOS.',
  })

export type Eac3AtmosSettingsSchema = z.infer<typeof Eac3AtmosSettingsSchema>

export const Eac3AttenuationControlSchema = z
  .enum(['ATTENUATE_3_DB', 'NONE'])
  .meta({
    description:
      'If set to ATTENUATE_3_DB, applies a 3 dB attenuation to the surround channels. Only used for 3/2 coding mode.',
  })

export type Eac3AttenuationControlSchema = z.infer<typeof Eac3AttenuationControlSchema>

export const IntegerMin32000Max3024000Schema = z.int().min(32000).max(3024000)

export type IntegerMin32000Max3024000Schema = z.infer<typeof IntegerMin32000Max3024000Schema>

export const Eac3BitstreamModeSchema = z
  .enum(['COMPLETE_MAIN', 'COMMENTARY', 'EMERGENCY', 'HEARING_IMPAIRED', 'VISUALLY_IMPAIRED'])
  .meta({
    description:
      'Specify the bitstream mode for the E-AC-3 stream that the encoder emits. For more information about the EAC3 bitstream mode, see ATSC A/52-2012 (Annex E).',
  })

export type Eac3BitstreamModeSchema = z.infer<typeof Eac3BitstreamModeSchema>

export const Eac3CodingModeSchema = z
  .enum(['CODING_MODE_1_0', 'CODING_MODE_2_0', 'CODING_MODE_3_2'])
  .meta({ description: 'Dolby Digital Plus coding mode. Determines number of channels.' })

export type Eac3CodingModeSchema = z.infer<typeof Eac3CodingModeSchema>

export const Eac3DcFilterSchema = z
  .enum(['ENABLED', 'DISABLED'])
  .meta({ description: 'Activates a DC highpass filter for all input channels.' })

export type Eac3DcFilterSchema = z.infer<typeof Eac3DcFilterSchema>

export const Eac3DynamicRangeCompressionLineSchema = z
  .enum(['NONE', 'FILM_STANDARD', 'FILM_LIGHT', 'MUSIC_STANDARD', 'MUSIC_LIGHT', 'SPEECH'])
  .meta({
    description:
      'Choose the Dolby Digital dynamic range control (DRC) profile that MediaConvert uses when encoding the metadata in the Dolby Digital stream for the line operating mode. Related setting: When you use this setting, MediaConvert ignores any value you provide for Dynamic range compression profile (DynamicRangeCompressionProfile). For information about the Dolby Digital DRC operating modes and profiles, see the Dynamic Range Control chapter of the Dolby Metadata Guide at https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guide.pdf.',
  })

export type Eac3DynamicRangeCompressionLineSchema = z.infer<
  typeof Eac3DynamicRangeCompressionLineSchema
>

export const Eac3DynamicRangeCompressionRfSchema = z
  .enum(['NONE', 'FILM_STANDARD', 'FILM_LIGHT', 'MUSIC_STANDARD', 'MUSIC_LIGHT', 'SPEECH'])
  .meta({
    description:
      'Choose the Dolby Digital dynamic range control (DRC) profile that MediaConvert uses when encoding the metadata in the Dolby Digital stream for the RF operating mode. Related setting: When you use this setting, MediaConvert ignores any value you provide for Dynamic range compression profile (DynamicRangeCompressionProfile). For information about the Dolby Digital DRC operating modes and profiles, see the Dynamic Range Control chapter of the Dolby Metadata Guide at https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guide.pdf.',
  })

export type Eac3DynamicRangeCompressionRfSchema = z.infer<
  typeof Eac3DynamicRangeCompressionRfSchema
>

export const Eac3LfeControlSchema = z
  .enum(['LFE', 'NO_LFE'])
  .meta({ description: 'When encoding 3/2 audio, controls whether the LFE channel is enabled' })

export type Eac3LfeControlSchema = z.infer<typeof Eac3LfeControlSchema>

export const Eac3LfeFilterSchema = z
  .enum(['ENABLED', 'DISABLED'])
  .meta({
    description:
      'Applies a 120Hz lowpass filter to the LFE channel prior to encoding. Only valid with 3_2_LFE coding mode.',
  })

export type Eac3LfeFilterSchema = z.infer<typeof Eac3LfeFilterSchema>

export const DoubleMinNegative60Max3Schema = z.number()

export type DoubleMinNegative60Max3Schema = z.infer<typeof DoubleMinNegative60Max3Schema>

export const Eac3MetadataControlSchema = z
  .enum(['FOLLOW_INPUT', 'USE_CONFIGURED'])
  .meta({
    description:
      'When set to FOLLOW_INPUT, encoder metadata will be sourced from the DD, DD+, or DolbyE decoder that supplied this audio data. If audio was not supplied from one of these streams, then the static metadata settings will be used.',
  })

export type Eac3MetadataControlSchema = z.infer<typeof Eac3MetadataControlSchema>

export const Eac3PassthroughControlSchema = z
  .enum(['WHEN_POSSIBLE', 'NO_PASSTHROUGH'])
  .meta({
    description:
      'When set to WHEN_POSSIBLE, input DD+ audio will be passed through if it is present on the input. this detection is dynamic over the life of the transcode. Inputs that alternate between DD+ and non-DD+ content will have a consistent DD+ output as the system alternates between passthrough and encoding.',
  })

export type Eac3PassthroughControlSchema = z.infer<typeof Eac3PassthroughControlSchema>

export const Eac3PhaseControlSchema = z
  .enum(['SHIFT_90_DEGREES', 'NO_SHIFT'])
  .meta({
    description:
      'Controls the amount of phase-shift applied to the surround channels. Only used for 3/2 coding mode.',
  })

export type Eac3PhaseControlSchema = z.infer<typeof Eac3PhaseControlSchema>

export const Eac3StereoDownmixSchema = z
  .enum(['NOT_INDICATED', 'LO_RO', 'LT_RT', 'DPL2'])
  .meta({
    description:
      'Choose how the service does stereo downmixing. This setting only applies if you keep the default value of 3/2 - L, R, C, Ls, Rs (CODING_MODE_3_2) for the setting Coding mode (Eac3CodingMode). If you choose a different value for Coding mode, the service ignores Stereo downmix (Eac3StereoDownmix).',
  })

export type Eac3StereoDownmixSchema = z.infer<typeof Eac3StereoDownmixSchema>

export const Eac3SurroundExModeSchema = z
  .enum(['NOT_INDICATED', 'ENABLED', 'DISABLED'])
  .meta({
    description:
      'When encoding 3/2 audio, sets whether an extra center back surround channel is matrix encoded into the left and right surround channels.',
  })

export type Eac3SurroundExModeSchema = z.infer<typeof Eac3SurroundExModeSchema>

export const Eac3SurroundModeSchema = z
  .enum(['NOT_INDICATED', 'ENABLED', 'DISABLED'])
  .meta({
    description:
      'When encoding 2/0 audio, sets whether Dolby Surround is matrix encoded into the two channels.',
  })

export type Eac3SurroundModeSchema = z.infer<typeof Eac3SurroundModeSchema>

export const Eac3SettingsSchema = z
  .object({
    AttenuationControl: z
      .intersection(
        Eac3AttenuationControlSchema,
        z
          .any()
          .meta({
            description:
              'If set to ATTENUATE_3_DB, applies a 3 dB attenuation to the surround channels. Only used for 3/2 coding mode.',
          }),
      )
      .exactOptional(),
    Bitrate: z
      .intersection(
        IntegerMin32000Max3024000Schema,
        z
          .any()
          .meta({
            description:
              'Specify the average bitrate in bits per second. The bitrate that you specify must be a multiple of 8000 within the allowed minimum and maximum values. Leave blank to use the default bitrate for the coding mode you select according ETSI TS 102 366. Valid bitrates for coding mode 1/0: Default: 96000. Minimum: 32000. Maximum: 3024000. Valid bitrates for coding mode 2/0: Default: 192000. Minimum: 96000. Maximum: 3024000. Valid bitrates for coding mode 3/2: Default: 384000. Minimum: 192000. Maximum: 3024000.',
          }),
      )
      .exactOptional(),
    BitstreamMode: z
      .intersection(
        Eac3BitstreamModeSchema,
        z
          .any()
          .meta({
            description:
              'Specify the bitstream mode for the E-AC-3 stream that the encoder emits. For more information about the EAC3 bitstream mode, see ATSC A/52-2012 (Annex E).',
          }),
      )
      .exactOptional(),
    CodingMode: z
      .intersection(
        Eac3CodingModeSchema,
        z
          .any()
          .meta({ description: 'Dolby Digital Plus coding mode. Determines number of channels.' }),
      )
      .exactOptional(),
    DcFilter: z
      .intersection(
        Eac3DcFilterSchema,
        z.any().meta({ description: 'Activates a DC highpass filter for all input channels.' }),
      )
      .exactOptional(),
    Dialnorm: z
      .intersection(
        IntegerMin1Max31Schema,
        z
          .any()
          .meta({
            description:
              'Sets the dialnorm for the output. If blank and input audio is Dolby Digital Plus, dialnorm will be passed through.',
          }),
      )
      .exactOptional(),
    DynamicRangeCompressionLine: z
      .intersection(
        Eac3DynamicRangeCompressionLineSchema,
        z
          .any()
          .meta({
            description:
              'Choose the Dolby Digital dynamic range control (DRC) profile that MediaConvert uses when encoding the metadata in the Dolby Digital stream for the line operating mode. Related setting: When you use this setting, MediaConvert ignores any value you provide for Dynamic range compression profile (DynamicRangeCompressionProfile). For information about the Dolby Digital DRC operating modes and profiles, see the Dynamic Range Control chapter of the Dolby Metadata Guide at https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guide.pdf.',
          }),
      )
      .exactOptional(),
    DynamicRangeCompressionRf: z
      .intersection(
        Eac3DynamicRangeCompressionRfSchema,
        z
          .any()
          .meta({
            description:
              'Choose the Dolby Digital dynamic range control (DRC) profile that MediaConvert uses when encoding the metadata in the Dolby Digital stream for the RF operating mode. Related setting: When you use this setting, MediaConvert ignores any value you provide for Dynamic range compression profile (DynamicRangeCompressionProfile). For information about the Dolby Digital DRC operating modes and profiles, see the Dynamic Range Control chapter of the Dolby Metadata Guide at https://developer.dolby.com/globalassets/professional/documents/dolby-metadata-guide.pdf.',
          }),
      )
      .exactOptional(),
    LfeControl: z
      .intersection(
        Eac3LfeControlSchema,
        z
          .any()
          .meta({
            description: 'When encoding 3/2 audio, controls whether the LFE channel is enabled',
          }),
      )
      .exactOptional(),
    LfeFilter: z
      .intersection(
        Eac3LfeFilterSchema,
        z
          .any()
          .meta({
            description:
              'Applies a 120Hz lowpass filter to the LFE channel prior to encoding. Only valid with 3_2_LFE coding mode.',
          }),
      )
      .exactOptional(),
    LoRoCenterMixLevel: z
      .intersection(
        DoubleMinNegative60Max3Schema,
        z
          .any()
          .meta({
            description:
              'Specify a value for the following Dolby Digital Plus setting: Left only/Right only center mix (Lo/Ro center). MediaConvert uses this value for downmixing. How the service uses this value depends on the value that you choose for Stereo downmix (Eac3StereoDownmix). Valid values: 3.0, 1.5, 0.0, -1.5, -3.0, -4.5, -6.0, and -60. The value -60 mutes the channel. This setting applies only if you keep the default value of 3/2 - L, R, C, Ls, Rs (CODING_MODE_3_2) for the setting Coding mode (Eac3CodingMode). If you choose a different value for Coding mode, the service ignores Left only/Right only center (loRoCenterMixLevel).',
          }),
      )
      .exactOptional(),
    LoRoSurroundMixLevel: z
      .intersection(
        DoubleMinNegative60MaxNegative1Schema,
        z
          .any()
          .meta({
            description:
              'Specify a value for the following Dolby Digital Plus setting: Left only/Right only (Lo/Ro surround). MediaConvert uses this value for downmixing. How the service uses this value depends on the value that you choose for Stereo downmix (Eac3StereoDownmix). Valid values: -1.5, -3.0, -4.5, -6.0, and -60. The value -60 mutes the channel. This setting applies only if you keep the default value of 3/2 - L, R, C, Ls, Rs (CODING_MODE_3_2) for the setting Coding mode (Eac3CodingMode). If you choose a different value for Coding mode, the service ignores Left only/Right only surround (loRoSurroundMixLevel).',
          }),
      )
      .exactOptional(),
    LtRtCenterMixLevel: z
      .intersection(
        DoubleMinNegative60Max3Schema,
        z
          .any()
          .meta({
            description:
              'Specify a value for the following Dolby Digital Plus setting: Left total/Right total center mix (Lt/Rt center). MediaConvert uses this value for downmixing. How the service uses this value depends on the value that you choose for Stereo downmix (Eac3StereoDownmix). Valid values: 3.0, 1.5, 0.0, -1.5, -3.0, -4.5, -6.0, and -60. The value -60 mutes the channel. This setting applies only if you keep the default value of 3/2 - L, R, C, Ls, Rs (CODING_MODE_3_2) for the setting Coding mode (Eac3CodingMode). If you choose a different value for Coding mode, the service ignores Left total/Right total center (ltRtCenterMixLevel).',
          }),
      )
      .exactOptional(),
    LtRtSurroundMixLevel: z
      .intersection(
        DoubleMinNegative60MaxNegative1Schema,
        z
          .any()
          .meta({
            description:
              'Specify a value for the following Dolby Digital Plus setting: Left total/Right total surround mix (Lt/Rt surround). MediaConvert uses this value for downmixing. How the service uses this value depends on the value that you choose for Stereo downmix (Eac3StereoDownmix). Valid values: -1.5, -3.0, -4.5, -6.0, and -60. The value -60 mutes the channel. This setting applies only if you keep the default value of 3/2 - L, R, C, Ls, Rs (CODING_MODE_3_2) for the setting Coding mode (Eac3CodingMode). If you choose a different value for Coding mode, the service ignores Left total/Right total surround (ltRtSurroundMixLevel).',
          }),
      )
      .exactOptional(),
    MetadataControl: z
      .intersection(
        Eac3MetadataControlSchema,
        z
          .any()
          .meta({
            description:
              'When set to FOLLOW_INPUT, encoder metadata will be sourced from the DD, DD+, or DolbyE decoder that supplied this audio data. If audio was not supplied from one of these streams, then the static metadata settings will be used.',
          }),
      )
      .exactOptional(),
    PassthroughControl: z
      .intersection(
        Eac3PassthroughControlSchema,
        z
          .any()
          .meta({
            description:
              'When set to WHEN_POSSIBLE, input DD+ audio will be passed through if it is present on the input. this detection is dynamic over the life of the transcode. Inputs that alternate between DD+ and non-DD+ content will have a consistent DD+ output as the system alternates between passthrough and encoding.',
          }),
      )
      .exactOptional(),
    PhaseControl: z
      .intersection(
        Eac3PhaseControlSchema,
        z
          .any()
          .meta({
            description:
              'Controls the amount of phase-shift applied to the surround channels. Only used for 3/2 coding mode.',
          }),
      )
      .exactOptional(),
    SampleRate: z
      .intersection(
        IntegerMin48000Max48000Schema,
        z
          .any()
          .meta({
            description: 'This value is always 48000. It represents the sample rate in Hz.',
          }),
      )
      .exactOptional(),
    StereoDownmix: z
      .intersection(
        Eac3StereoDownmixSchema,
        z
          .any()
          .meta({
            description:
              'Choose how the service does stereo downmixing. This setting only applies if you keep the default value of 3/2 - L, R, C, Ls, Rs (CODING_MODE_3_2) for the setting Coding mode (Eac3CodingMode). If you choose a different value for Coding mode, the service ignores Stereo downmix (Eac3StereoDownmix).',
          }),
      )
      .exactOptional(),
    SurroundExMode: z
      .intersection(
        Eac3SurroundExModeSchema,
        z
          .any()
          .meta({
            description:
              'When encoding 3/2 audio, sets whether an extra center back surround channel is matrix encoded into the left and right surround channels.',
          }),
      )
      .exactOptional(),
    SurroundMode: z
      .intersection(
        Eac3SurroundModeSchema,
        z
          .any()
          .meta({
            description:
              'When encoding 2/0 audio, sets whether Dolby Surround is matrix encoded into the two channels.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Required when you set (Codec) under (AudioDescriptions)>(CodecSettings) to the value EAC3.',
  })

export type Eac3SettingsSchema = z.infer<typeof Eac3SettingsSchema>

export const IntegerMin32000Max384000Schema = z.int().min(32000).max(384000)

export type IntegerMin32000Max384000Schema = z.infer<typeof IntegerMin32000Max384000Schema>

export const IntegerMin1Max2Schema = z.int().min(1).max(2)

export type IntegerMin1Max2Schema = z.infer<typeof IntegerMin1Max2Schema>

export const IntegerMin32000Max48000Schema = z.int().min(32000).max(48000)

export type IntegerMin32000Max48000Schema = z.infer<typeof IntegerMin32000Max48000Schema>

export const Mp2SettingsSchema = z
  .object({
    Bitrate: z
      .intersection(
        IntegerMin32000Max384000Schema,
        z.any().meta({ description: 'Specify the average bitrate in bits per second.' }),
      )
      .exactOptional(),
    Channels: z
      .intersection(
        IntegerMin1Max2Schema,
        z
          .any()
          .meta({
            description:
              'Set Channels to specify the number of channels in this output audio track. Choosing Mono in the console will give you 1 output channel; choosing Stereo will give you 2. In the API, valid values are 1 and 2.',
          }),
      )
      .exactOptional(),
    SampleRate: z
      .intersection(
        IntegerMin32000Max48000Schema,
        z.any().meta({ description: 'Sample rate in hz.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Required when you set (Codec) under (AudioDescriptions)>(CodecSettings) to the value MP2.',
  })

export type Mp2SettingsSchema = z.infer<typeof Mp2SettingsSchema>

export const IntegerMin16000Max320000Schema = z.int().min(16000).max(320000)

export type IntegerMin16000Max320000Schema = z.infer<typeof IntegerMin16000Max320000Schema>

export const Mp3RateControlModeSchema = z
  .enum(['CBR', 'VBR'])
  .meta({
    description:
      'Specify whether the service encodes this MP3 audio output with a constant bitrate (CBR) or a variable bitrate (VBR).',
  })

export type Mp3RateControlModeSchema = z.infer<typeof Mp3RateControlModeSchema>

export const IntegerMin22050Max48000Schema = z.int().min(22050).max(48000)

export type IntegerMin22050Max48000Schema = z.infer<typeof IntegerMin22050Max48000Schema>

export const IntegerMin0Max9Schema = z.int().min(0).max(9)

export type IntegerMin0Max9Schema = z.infer<typeof IntegerMin0Max9Schema>

export const Mp3SettingsSchema = z
  .object({
    Bitrate: z
      .intersection(
        IntegerMin16000Max320000Schema,
        z.any().meta({ description: 'Specify the average bitrate in bits per second.' }),
      )
      .exactOptional(),
    Channels: z
      .intersection(
        IntegerMin1Max2Schema,
        z
          .any()
          .meta({
            description:
              'Specify the number of channels in this output audio track. Choosing Mono on the console gives you 1 output channel; choosing Stereo gives you 2. In the API, valid values are 1 and 2.',
          }),
      )
      .exactOptional(),
    RateControlMode: z
      .intersection(
        Mp3RateControlModeSchema,
        z
          .any()
          .meta({
            description:
              'Specify whether the service encodes this MP3 audio output with a constant bitrate (CBR) or a variable bitrate (VBR).',
          }),
      )
      .exactOptional(),
    SampleRate: z
      .intersection(
        IntegerMin22050Max48000Schema,
        z.any().meta({ description: 'Sample rate in hz.' }),
      )
      .exactOptional(),
    VbrQuality: z
      .intersection(
        IntegerMin0Max9Schema,
        z
          .any()
          .meta({
            description:
              'Required when you set Bitrate control mode (rateControlMode) to VBR. Specify the audio quality of this MP3 output from 0 (highest quality) to 9 (lowest quality).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Required when you set Codec, under AudioDescriptions>CodecSettings, to the value MP3.',
  })

export type Mp3SettingsSchema = z.infer<typeof Mp3SettingsSchema>

export const IntegerMin32000Max192000Schema = z.int().min(32000).max(192000)

export type IntegerMin32000Max192000Schema = z.infer<typeof IntegerMin32000Max192000Schema>

export const IntegerMin16000Max48000Schema = z.int().min(16000).max(48000)

export type IntegerMin16000Max48000Schema = z.infer<typeof IntegerMin16000Max48000Schema>

export const OpusSettingsSchema = z
  .object({
    Bitrate: z
      .intersection(
        IntegerMin32000Max192000Schema,
        z
          .any()
          .meta({
            description:
              'Optional. Specify the average bitrate in bits per second. Valid values are multiples of 8000, from 32000 through 192000. The default value is 96000, which we recommend for quality and bandwidth.',
          }),
      )
      .exactOptional(),
    Channels: z
      .intersection(
        IntegerMin1Max2Schema,
        z
          .any()
          .meta({
            description:
              'Specify the number of channels in this output audio track. Choosing Mono on the console gives you 1 output channel; choosing Stereo gives you 2. In the API, valid values are 1 and 2.',
          }),
      )
      .exactOptional(),
    SampleRate: z
      .intersection(
        IntegerMin16000Max48000Schema,
        z
          .any()
          .meta({
            description:
              'Optional. Sample rate in hz. Valid values are 16000, 24000, and 48000. The default value is 48000.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Required when you set Codec, under AudioDescriptions>CodecSettings, to the value OPUS.',
  })

export type OpusSettingsSchema = z.infer<typeof OpusSettingsSchema>

export const IntegerMinNegative1Max10Schema = z.int().min(-1).max(10)

export type IntegerMinNegative1Max10Schema = z.infer<typeof IntegerMinNegative1Max10Schema>

export const VorbisSettingsSchema = z
  .object({
    Channels: z
      .intersection(
        IntegerMin1Max2Schema,
        z
          .any()
          .meta({
            description:
              'Optional. Specify the number of channels in this output audio track. Choosing Mono on the console gives you 1 output channel; choosing Stereo gives you 2. In the API, valid values are 1 and 2. The default value is 2.',
          }),
      )
      .exactOptional(),
    SampleRate: z
      .intersection(
        IntegerMin22050Max48000Schema,
        z
          .any()
          .meta({
            description:
              'Optional. Specify the audio sample rate in Hz. Valid values are 22050, 32000, 44100, and 48000. The default value is 48000.',
          }),
      )
      .exactOptional(),
    VbrQuality: z
      .intersection(
        IntegerMinNegative1Max10Schema,
        z
          .any()
          .meta({
            description:
              'Optional. Specify the variable audio quality of this Vorbis output from -1 (lowest quality, ~45 kbit/s) to 10 (highest quality, ~500 kbit/s). The default value is 4 (~128 kbit/s). Values 5 and 6 are approximately 160 and 192 kbit/s, respectively.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Required when you set Codec, under AudioDescriptions>CodecSettings, to the value Vorbis.',
  })

export type VorbisSettingsSchema = z.infer<typeof VorbisSettingsSchema>

export const WavFormatSchema = z
  .enum(['RIFF', 'RF64'])
  .meta({
    description:
      'The service defaults to using RIFF for WAV outputs. If your output audio is likely to exceed 4 GB in file size, or if you otherwise need the extended support of the RF64 format, set your output WAV file format to RF64.',
  })

export type WavFormatSchema = z.infer<typeof WavFormatSchema>

export const WavSettingsSchema = z
  .object({
    BitDepth: z
      .intersection(
        IntegerMin16Max24Schema,
        z
          .any()
          .meta({
            description:
              'Specify Bit depth (BitDepth), in bits per sample, to choose the encoding quality for this audio track.',
          }),
      )
      .exactOptional(),
    Channels: z
      .intersection(
        IntegerMin1Max64Schema,
        z
          .any()
          .meta({
            description:
              'Specify the number of channels in this output audio track. Valid values are 1 and even numbers up to 64. For example, 1, 2, 4, 6, and so on, up to 64.',
          }),
      )
      .exactOptional(),
    Format: z
      .intersection(
        WavFormatSchema,
        z
          .any()
          .meta({
            description:
              'The service defaults to using RIFF for WAV outputs. If your output audio is likely to exceed 4 GB in file size, or if you otherwise need the extended support of the RF64 format, set your output WAV file format to RF64.',
          }),
      )
      .exactOptional(),
    SampleRate: z
      .intersection(
        IntegerMin8000Max192000Schema,
        z.any().meta({ description: 'Sample rate in Hz.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Required when you set (Codec) under (AudioDescriptions)>(CodecSettings) to the value WAV.',
  })

export type WavSettingsSchema = z.infer<typeof WavSettingsSchema>

export const AudioCodecSettingsSchema = z
  .object({
    AacSettings: z
      .intersection(
        AacSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Required when you set (Codec) under (AudioDescriptions)>(CodecSettings) to the value AAC. The service accepts one of two mutually exclusive groups of AAC settings--VBR and CBR. To select one of these modes, set the value of Bitrate control mode (rateControlMode) to "VBR" or "CBR". In VBR mode, you control the audio quality with the setting VBR quality (vbrQuality). In CBR mode, you use the setting Bitrate (bitrate). Defaults and valid values depend on the rate control mode.',
          }),
      )
      .exactOptional(),
    Ac3Settings: z
      .intersection(
        Ac3SettingsSchema,
        z
          .any()
          .meta({
            description:
              'Required when you set (Codec) under (AudioDescriptions)>(CodecSettings) to the value AC3.',
          }),
      )
      .exactOptional(),
    AiffSettings: z
      .intersection(
        AiffSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Required when you set (Codec) under (AudioDescriptions)>(CodecSettings) to the value AIFF.',
          }),
      )
      .exactOptional(),
    Codec: z
      .intersection(
        AudioCodecSchema,
        z
          .any()
          .meta({
            description:
              "Choose the audio codec for this output. Note that the option Dolby Digital passthrough (PASSTHROUGH) applies only to Dolby Digital and Dolby Digital Plus audio inputs. Make sure that you choose a codec that's supported with your output container: https://docs.aws.amazon.com/mediaconvert/latest/ug/reference-codecs-containers.html#reference-codecs-containers-output-audio For audio-only outputs, make sure that both your input audio codec and your output audio codec are supported for audio-only workflows. For more information, see: https://docs.aws.amazon.com/mediaconvert/latest/ug/reference-codecs-containers-input.html#reference-codecs-containers-input-audio-only and https://docs.aws.amazon.com/mediaconvert/latest/ug/reference-codecs-containers.html#audio-only-output",
          }),
      )
      .exactOptional(),
    Eac3AtmosSettings: z
      .intersection(
        Eac3AtmosSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Required when you set (Codec) under (AudioDescriptions)>(CodecSettings) to the value EAC3_ATMOS.',
          }),
      )
      .exactOptional(),
    Eac3Settings: z
      .intersection(
        Eac3SettingsSchema,
        z
          .any()
          .meta({
            description:
              'Required when you set (Codec) under (AudioDescriptions)>(CodecSettings) to the value EAC3.',
          }),
      )
      .exactOptional(),
    Mp2Settings: z
      .intersection(
        Mp2SettingsSchema,
        z
          .any()
          .meta({
            description:
              'Required when you set (Codec) under (AudioDescriptions)>(CodecSettings) to the value MP2.',
          }),
      )
      .exactOptional(),
    Mp3Settings: z
      .intersection(
        Mp3SettingsSchema,
        z
          .any()
          .meta({
            description:
              'Required when you set Codec, under AudioDescriptions>CodecSettings, to the value MP3.',
          }),
      )
      .exactOptional(),
    OpusSettings: z
      .intersection(
        OpusSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Required when you set Codec, under AudioDescriptions>CodecSettings, to the value OPUS.',
          }),
      )
      .exactOptional(),
    VorbisSettings: z
      .intersection(
        VorbisSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Required when you set Codec, under AudioDescriptions>CodecSettings, to the value Vorbis.',
          }),
      )
      .exactOptional(),
    WavSettings: z
      .intersection(
        WavSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Required when you set (Codec) under (AudioDescriptions)>(CodecSettings) to the value WAV.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Settings related to audio encoding. The settings in this group vary depending on the value that you choose for your audio codec.',
  })

export type AudioCodecSettingsSchema = z.infer<typeof AudioCodecSettingsSchema>

export const StringPatternAZaZ23AZaZSchema = z.string().regex(/^[A-Za-z]{2,3}(-[A-Za-z-]+)?$/)

export type StringPatternAZaZ23AZaZSchema = z.infer<typeof StringPatternAZaZ23AZaZSchema>

export const AudioLanguageCodeControlSchema = z
  .enum(['FOLLOW_INPUT', 'USE_CONFIGURED'])
  .meta({
    description:
      "Specify which source for language code takes precedence for this audio track. When you choose Follow input (FOLLOW_INPUT), the service uses the language code from the input track if it's present. If there's no languge code on the input track, the service uses the code that you specify in the setting Language code (languageCode or customLanguageCode). When you choose Use configured (USE_CONFIGURED), the service uses the language code that you specify.",
  })

export type AudioLanguageCodeControlSchema = z.infer<typeof AudioLanguageCodeControlSchema>

export const StringPatternWSSchema = z.string().regex(/^[\w\s]*$/)

export type StringPatternWSSchema = z.infer<typeof StringPatternWSSchema>

export const AudioDescriptionSchema = z
  .object({
    AudioChannelTaggingSettings: z
      .intersection(
        AudioChannelTaggingSettingsSchema,
        z
          .any()
          .meta({
            description:
              "When you mimic a multi-channel audio layout with multiple mono-channel tracks, you can tag each channel layout manually. For example, you would tag the tracks that contain your left, right, and center audio with Left (L), Right (R), and Center (C), respectively. When you don't specify a value, MediaConvert labels your track as Center (C) by default. To use audio layout tagging, your output must be in a QuickTime (.mov) container; your audio codec must be AAC, WAV, or AIFF; and you must set up your audio track to have only one channel.",
          }),
      )
      .exactOptional(),
    AudioNormalizationSettings: z
      .intersection(
        AudioNormalizationSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Advanced audio normalization settings. Ignore these settings unless you need to comply with a loudness standard.',
          }),
      )
      .exactOptional(),
    AudioSourceName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies which audio data to use from each input. In the simplest case, specify an "Audio Selector":#inputs-audio_selector by name based on its order within each input. For example if you specify "Audio Selector 3", then the third audio selector will be used from each input. If an input does not have an "Audio Selector 3", then the audio selector marked as "default" in that input will be used. If there is no audio selector marked as "default", silence will be inserted for the duration of that input. Alternatively, an "Audio Selector Group":#inputs-audio_selector_group name may be specified, with similar default/silence behavior. If no audio_source_name is specified, then "Audio Selector 1" will be chosen automatically.',
          }),
      )
      .exactOptional(),
    AudioType: z
      .intersection(
        IntegerMin0Max255Schema,
        z
          .any()
          .meta({
            description:
              'Applies only if Follow Input Audio Type is unchecked (false). A number between 0 and 255. The following are defined in ISO-IEC 13818-1: 0 = Undefined, 1 = Clean Effects, 2 = Hearing Impaired, 3 = Visually Impaired Commentary, 4-255 = Reserved.',
          }),
      )
      .exactOptional(),
    AudioTypeControl: z
      .intersection(
        AudioTypeControlSchema,
        z
          .any()
          .meta({
            description:
              'When set to FOLLOW_INPUT, if the input contains an ISO 639 audio_type, then that value is passed through to the output. If the input contains no ISO 639 audio_type, the value in Audio Type is included in the output. Otherwise the value in Audio Type is included in the output. Note that this field and audioType are both ignored if audioDescriptionBroadcasterMix is set to BROADCASTER_MIXED_AD.',
          }),
      )
      .exactOptional(),
    CodecSettings: z
      .intersection(
        AudioCodecSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings related to audio encoding. The settings in this group vary depending on the value that you choose for your audio codec.',
          }),
      )
      .exactOptional(),
    CustomLanguageCode: z
      .intersection(
        StringPatternAZaZ23AZaZSchema,
        z
          .any()
          .meta({
            description:
              "Specify the language for this audio output track. The service puts this language code into your output audio track when you set Language code control (AudioLanguageCodeControl) to Use configured (USE_CONFIGURED). The service also uses your specified custom language code when you set Language code control (AudioLanguageCodeControl) to Follow input (FOLLOW_INPUT), but your input file doesn't specify a language code. For all outputs, you can use an ISO 639-2 or ISO 639-3 code. For streaming outputs, you can also use any other code in the full RFC-5646 specification. Streaming outputs are those that are in one of the following output groups: CMAF, DASH ISO, Apple HLS, or Microsoft Smooth Streaming.",
          }),
      )
      .exactOptional(),
    LanguageCode: z
      .intersection(
        LanguageCodeSchema,
        z
          .any()
          .meta({
            description:
              "Indicates the language of the audio output track. The ISO 639 language specified in the 'Language Code' drop down will be used when 'Follow Input Language Code' is not selected or when 'Follow Input Language Code' is selected but there is no ISO 639 language code specified by the input.",
          }),
      )
      .exactOptional(),
    LanguageCodeControl: z
      .intersection(
        AudioLanguageCodeControlSchema,
        z
          .any()
          .meta({
            description:
              "Specify which source for language code takes precedence for this audio track. When you choose Follow input (FOLLOW_INPUT), the service uses the language code from the input track if it's present. If there's no languge code on the input track, the service uses the code that you specify in the setting Language code (languageCode or customLanguageCode). When you choose Use configured (USE_CONFIGURED), the service uses the language code that you specify.",
          }),
      )
      .exactOptional(),
    RemixSettings: z
      .intersection(
        RemixSettingsSchema,
        z.any().meta({ description: 'Advanced audio remixing settings.' }),
      )
      .exactOptional(),
    StreamName: z
      .intersection(
        StringPatternWSSchema,
        z
          .any()
          .meta({
            description:
              'Specify a label for this output audio stream. For example, "English", "Director commentary", or "track_2". For streaming outputs, MediaConvert passes this information into destination manifests for display on the end-viewer\'s player device. For outputs in other output groups, the service ignores this setting.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Settings related to one audio tab on the MediaConvert console. In your job JSON, an instance of AudioDescription is equivalent to one audio tab in the console. Usually, one audio tab corresponds to one output audio track. Depending on how you set up your input audio selectors and whether you use audio selector groups, one audio tab can correspond to a group of output audio tracks.',
  })

export type AudioDescriptionSchema = z.infer<typeof AudioDescriptionSchema>

export const ListOfAudioDescriptionSchema = z.array(AudioDescriptionSchema)

export type ListOfAudioDescriptionSchema = z.infer<typeof ListOfAudioDescriptionSchema>

export const BurninSubtitleAlignmentSchema = z
  .enum(['CENTERED', 'LEFT', 'AUTO'])
  .meta({
    description:
      'Specify the alignment of your captions. If no explicit x_position is provided, setting alignment to centered will placethe captions at the bottom center of the output. Similarly, setting a left alignment willalign captions to the bottom left of the output. If x and y positions are given in conjunction with the alignment parameter, the font will be justified (either left or centered) relative to those coordinates.',
  })

export type BurninSubtitleAlignmentSchema = z.infer<typeof BurninSubtitleAlignmentSchema>

export const BurninSubtitleApplyFontColorSchema = z
  .enum(['WHITE_TEXT_ONLY', 'ALL_TEXT'])
  .meta({
    description:
      'Ignore this setting unless Style passthrough (StylePassthrough) is set to Enabled and Font color (FontColor) set to Black, Yellow, Red, Green, Blue, or Hex. Use Apply font color (ApplyFontColor) for additional font color controls. When you choose White text only (WHITE_TEXT_ONLY), or leave blank, your font color setting only applies to white text in your input captions. For example, if your font color setting is Yellow, and your input captions have red and white text, your output captions will have red and yellow text. When you choose ALL_TEXT, your font color setting applies to all of your output captions text.',
  })

export type BurninSubtitleApplyFontColorSchema = z.infer<typeof BurninSubtitleApplyFontColorSchema>

export const BurninSubtitleBackgroundColorSchema = z
  .enum(['NONE', 'BLACK', 'WHITE', 'AUTO'])
  .meta({
    description:
      'Specify the color of the rectangle behind the captions. Leave background color (BackgroundColor) blank and set Style passthrough (StylePassthrough) to enabled to use the background color data from your input captions, if present.',
  })

export type BurninSubtitleBackgroundColorSchema = z.infer<
  typeof BurninSubtitleBackgroundColorSchema
>

export const BurninSubtitleFallbackFontSchema = z
  .enum([
    'BEST_MATCH',
    'MONOSPACED_SANSSERIF',
    'MONOSPACED_SERIF',
    'PROPORTIONAL_SANSSERIF',
    'PROPORTIONAL_SERIF',
  ])
  .meta({
    description:
      "Specify the font that you want the service to use for your burn in captions when your input captions specify a font that MediaConvert doesn't support. When you set Fallback font (FallbackFont) to best match (BEST_MATCH), or leave blank, MediaConvert uses a supported font that most closely matches the font that your input captions specify. When there are multiple unsupported fonts in your input captions, MediaConvert matches each font with the supported font that matches best. When you explicitly choose a replacement font, MediaConvert uses that font to replace all unsupported fonts from your input.",
  })

export type BurninSubtitleFallbackFontSchema = z.infer<typeof BurninSubtitleFallbackFontSchema>

export const BurninSubtitleFontColorSchema = z
  .enum(['WHITE', 'BLACK', 'YELLOW', 'RED', 'GREEN', 'BLUE', 'HEX', 'AUTO'])
  .meta({
    description:
      'Specify the color of the burned-in captions text. Leave Font color (FontColor) blank and set Style passthrough (StylePassthrough) to enabled to use the font color data from your input captions, if present.',
  })

export type BurninSubtitleFontColorSchema = z.infer<typeof BurninSubtitleFontColorSchema>

export const IntegerMin96Max600Schema = z.int().min(96).max(600)

export type IntegerMin96Max600Schema = z.infer<typeof IntegerMin96Max600Schema>

export const FontScriptSchema = z
  .enum(['AUTOMATIC', 'HANS', 'HANT'])
  .meta({
    description:
      'Provide the font script, using an ISO 15924 script code, if the LanguageCode is not sufficient for determining the script type. Where LanguageCode or CustomLanguageCode is sufficient, use "AUTOMATIC" or leave unset.',
  })

export type FontScriptSchema = z.infer<typeof FontScriptSchema>

export const IntegerMin0Max96Schema = z.int().min(0).max(96)

export type IntegerMin0Max96Schema = z.infer<typeof IntegerMin0Max96Schema>

export const StringMin6Max8Pattern09aFAF609aFAF2Schema = z
  .string()
  .regex(/^[0-9a-fA-F]{6}([0-9a-fA-F]{2})?$/)
  .min(6)
  .max(8)

export type StringMin6Max8Pattern09aFAF609aFAF2Schema = z.infer<
  typeof StringMin6Max8Pattern09aFAF609aFAF2Schema
>

export const BurninSubtitleOutlineColorSchema = z
  .enum(['BLACK', 'WHITE', 'YELLOW', 'RED', 'GREEN', 'BLUE', 'AUTO'])
  .meta({
    description:
      'Specify font outline color. Leave Outline color (OutlineColor) blank and set Style passthrough (StylePassthrough) to enabled to use the font outline color data from your input captions, if present.',
  })

export type BurninSubtitleOutlineColorSchema = z.infer<typeof BurninSubtitleOutlineColorSchema>

export const IntegerMin0Max10Schema = z.int().min(0).max(10)

export type IntegerMin0Max10Schema = z.infer<typeof IntegerMin0Max10Schema>

export const BurninSubtitleShadowColorSchema = z
  .enum(['NONE', 'BLACK', 'WHITE', 'AUTO'])
  .meta({
    description:
      'Specify the color of the shadow cast by the captions. Leave Shadow color (ShadowColor) blank and set Style passthrough (StylePassthrough) to enabled to use the shadow color data from your input captions, if present.',
  })

export type BurninSubtitleShadowColorSchema = z.infer<typeof BurninSubtitleShadowColorSchema>

export const BurnInSubtitleStylePassthroughSchema = z
  .enum(['ENABLED', 'DISABLED'])
  .meta({
    description:
      'Set Style passthrough (StylePassthrough) to ENABLED to use the available style, color, and position information from your input captions. MediaConvert uses default settings for any missing style and position information in your input captions. Set Style passthrough to DISABLED, or leave blank, to ignore the style and position information from your input captions and use default settings: white text with black outlining, bottom-center positioning, and automatic sizing. Whether you set Style passthrough to enabled or not, you can also choose to manually override any of the individual style and position settings.',
  })

export type BurnInSubtitleStylePassthroughSchema = z.infer<
  typeof BurnInSubtitleStylePassthroughSchema
>

export const BurninSubtitleTeletextSpacingSchema = z
  .enum(['FIXED_GRID', 'PROPORTIONAL', 'AUTO'])
  .meta({
    description:
      'Specify whether the text spacing (TeletextSpacing) in your captions is set by the captions grid, or varies depending on letter width. Choose fixed grid (FIXED_GRID) to conform to the spacing specified in the captions file more accurately. Choose proportional (PROPORTIONAL) to make the text easier to read for closed captions.',
  })

export type BurninSubtitleTeletextSpacingSchema = z.infer<
  typeof BurninSubtitleTeletextSpacingSchema
>

export const BurninDestinationSettingsSchema = z
  .object({
    Alignment: z
      .intersection(
        BurninSubtitleAlignmentSchema,
        z
          .any()
          .meta({
            description:
              'Specify the alignment of your captions. If no explicit x_position is provided, setting alignment to centered will placethe captions at the bottom center of the output. Similarly, setting a left alignment willalign captions to the bottom left of the output. If x and y positions are given in conjunction with the alignment parameter, the font will be justified (either left or centered) relative to those coordinates.',
          }),
      )
      .exactOptional(),
    ApplyFontColor: z
      .intersection(
        BurninSubtitleApplyFontColorSchema,
        z
          .any()
          .meta({
            description:
              'Ignore this setting unless Style passthrough (StylePassthrough) is set to Enabled and Font color (FontColor) set to Black, Yellow, Red, Green, Blue, or Hex. Use Apply font color (ApplyFontColor) for additional font color controls. When you choose White text only (WHITE_TEXT_ONLY), or leave blank, your font color setting only applies to white text in your input captions. For example, if your font color setting is Yellow, and your input captions have red and white text, your output captions will have red and yellow text. When you choose ALL_TEXT, your font color setting applies to all of your output captions text.',
          }),
      )
      .exactOptional(),
    BackgroundColor: z
      .intersection(
        BurninSubtitleBackgroundColorSchema,
        z
          .any()
          .meta({
            description:
              'Specify the color of the rectangle behind the captions. Leave background color (BackgroundColor) blank and set Style passthrough (StylePassthrough) to enabled to use the background color data from your input captions, if present.',
          }),
      )
      .exactOptional(),
    BackgroundOpacity: z
      .intersection(
        IntegerMin0Max255Schema,
        z
          .any()
          .meta({
            description:
              'Specify the opacity of the background rectangle. Enter a value from 0 to 255, where 0 is transparent and 255 is opaque. If Style passthrough (StylePassthrough) is set to enabled, leave blank to pass through the background style information in your input captions to your output captions. If Style passthrough is set to disabled, leave blank to use a value of 0 and remove all backgrounds from your output captions.',
          }),
      )
      .exactOptional(),
    FallbackFont: z
      .intersection(
        BurninSubtitleFallbackFontSchema,
        z
          .any()
          .meta({
            description:
              "Specify the font that you want the service to use for your burn in captions when your input captions specify a font that MediaConvert doesn't support. When you set Fallback font (FallbackFont) to best match (BEST_MATCH), or leave blank, MediaConvert uses a supported font that most closely matches the font that your input captions specify. When there are multiple unsupported fonts in your input captions, MediaConvert matches each font with the supported font that matches best. When you explicitly choose a replacement font, MediaConvert uses that font to replace all unsupported fonts from your input.",
          }),
      )
      .exactOptional(),
    FontColor: z
      .intersection(
        BurninSubtitleFontColorSchema,
        z
          .any()
          .meta({
            description:
              'Specify the color of the burned-in captions text. Leave Font color (FontColor) blank and set Style passthrough (StylePassthrough) to enabled to use the font color data from your input captions, if present.',
          }),
      )
      .exactOptional(),
    FontOpacity: z
      .intersection(
        IntegerMin0Max255Schema,
        z
          .any()
          .meta({
            description:
              'Specify the opacity of the burned-in captions. 255 is opaque; 0 is transparent.',
          }),
      )
      .exactOptional(),
    FontResolution: z
      .intersection(
        IntegerMin96Max600Schema,
        z
          .any()
          .meta({
            description: 'Specify the Font resolution (FontResolution) in DPI (dots per inch).',
          }),
      )
      .exactOptional(),
    FontScript: z
      .intersection(
        FontScriptSchema,
        z
          .any()
          .meta({
            description:
              'Set Font script (FontScript) to Automatically determined (AUTOMATIC), or leave blank, to automatically determine the font script in your input captions. Otherwise, set to Simplified Chinese (HANS) or Traditional Chinese (HANT) if your input font script uses Simplified or Traditional Chinese.',
          }),
      )
      .exactOptional(),
    FontSize: z
      .intersection(
        IntegerMin0Max96Schema,
        z
          .any()
          .meta({
            description:
              'Specify the Font size (FontSize) in pixels. Must be a positive integer. Set to 0, or leave blank, for automatic font size.',
          }),
      )
      .exactOptional(),
    HexFontColor: z
      .intersection(
        StringMin6Max8Pattern09aFAF609aFAF2Schema,
        z
          .any()
          .meta({
            description:
              'Ignore this setting unless your Font color is set to Hex. Enter either six or eight hexidecimal digits, representing red, green, and blue, with two optional extra digits for alpha. For example a value of 1122AABB is a red value of 0x11, a green value of 0x22, a blue value of 0xAA, and an alpha value of 0xBB.',
          }),
      )
      .exactOptional(),
    OutlineColor: z
      .intersection(
        BurninSubtitleOutlineColorSchema,
        z
          .any()
          .meta({
            description:
              'Specify font outline color. Leave Outline color (OutlineColor) blank and set Style passthrough (StylePassthrough) to enabled to use the font outline color data from your input captions, if present.',
          }),
      )
      .exactOptional(),
    OutlineSize: z
      .intersection(
        IntegerMin0Max10Schema,
        z
          .any()
          .meta({
            description:
              'Specify the Outline size (OutlineSize) of the caption text, in pixels. Leave Outline size blank and set Style passthrough (StylePassthrough) to enabled to use the outline size data from your input captions, if present.',
          }),
      )
      .exactOptional(),
    ShadowColor: z
      .intersection(
        BurninSubtitleShadowColorSchema,
        z
          .any()
          .meta({
            description:
              'Specify the color of the shadow cast by the captions. Leave Shadow color (ShadowColor) blank and set Style passthrough (StylePassthrough) to enabled to use the shadow color data from your input captions, if present.',
          }),
      )
      .exactOptional(),
    ShadowOpacity: z
      .intersection(
        IntegerMin0Max255Schema,
        z
          .any()
          .meta({
            description:
              'Specify the opacity of the shadow. Enter a value from 0 to 255, where 0 is transparent and 255 is opaque. If Style passthrough (StylePassthrough) is set to Enabled, leave Shadow opacity (ShadowOpacity) blank to pass through the shadow style information in your input captions to your output captions. If Style passthrough is set to disabled, leave blank to use a value of 0 and remove all shadows from your output captions.',
          }),
      )
      .exactOptional(),
    ShadowXOffset: z
      .intersection(
        IntegerMinNegative2147483648Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Specify the horizontal offset of the shadow, relative to the captions in pixels. A value of -2 would result in a shadow offset 2 pixels to the left.',
          }),
      )
      .exactOptional(),
    ShadowYOffset: z
      .intersection(
        IntegerMinNegative2147483648Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Specify the vertical offset of the shadow relative to the captions in pixels. A value of -2 would result in a shadow offset 2 pixels above the text. Leave Shadow y-offset (ShadowYOffset) blank and set Style passthrough (StylePassthrough) to enabled to use the shadow y-offset data from your input captions, if present.',
          }),
      )
      .exactOptional(),
    StylePassthrough: z
      .intersection(
        BurnInSubtitleStylePassthroughSchema,
        z
          .any()
          .meta({
            description:
              'Set Style passthrough (StylePassthrough) to ENABLED to use the available style, color, and position information from your input captions. MediaConvert uses default settings for any missing style and position information in your input captions. Set Style passthrough to DISABLED, or leave blank, to ignore the style and position information from your input captions and use default settings: white text with black outlining, bottom-center positioning, and automatic sizing. Whether you set Style passthrough to enabled or not, you can also choose to manually override any of the individual style and position settings.',
          }),
      )
      .exactOptional(),
    TeletextSpacing: z
      .intersection(
        BurninSubtitleTeletextSpacingSchema,
        z
          .any()
          .meta({
            description:
              'Specify whether the text spacing (TeletextSpacing) in your captions is set by the captions grid, or varies depending on letter width. Choose fixed grid (FIXED_GRID) to conform to the spacing specified in the captions file more accurately. Choose proportional (PROPORTIONAL) to make the text easier to read for closed captions.',
          }),
      )
      .exactOptional(),
    XPosition: z
      .intersection(
        IntegerMin0Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Specify the horizontal position (XPosition) of the captions, relative to the left side of the output in pixels. A value of 10 would result in the captions starting 10 pixels from the left of the output. If no explicit x_position is provided, the horizontal caption position will be determined by the alignment parameter.',
          }),
      )
      .exactOptional(),
    YPosition: z
      .intersection(
        IntegerMin0Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Specify the vertical position (YPosition) of the captions, relative to the top of the output in pixels. A value of 10 would result in the captions starting 10 pixels from the top of the output. If no explicit y_position is provided, the caption will be positioned towards the bottom of the output.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Burn-in is a captions delivery method, rather than a captions format. Burn-in writes the captions directly on your video frames, replacing pixels of video content with the captions. Set up burn-in captions in the same output as your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/burn-in-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to BURN_IN.',
  })

export type BurninDestinationSettingsSchema = z.infer<typeof BurninDestinationSettingsSchema>

export const CaptionDestinationTypeSchema = z
  .enum([
    'BURN_IN',
    'DVB_SUB',
    'EMBEDDED',
    'EMBEDDED_PLUS_SCTE20',
    'IMSC',
    'SCTE20_PLUS_EMBEDDED',
    'SCC',
    'SRT',
    'SMI',
    'TELETEXT',
    'TTML',
    'WEBVTT',
  ])
  .meta({
    description:
      'Specify the format for this set of captions on this output. The default format is embedded without SCTE-20. Note that your choice of video output container constrains your choice of output captions format. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/captions-support-tables.html. If you are using SCTE-20 and you want to create an output that complies with the SCTE-43 spec, choose SCTE-20 plus embedded (SCTE20_PLUS_EMBEDDED). To create a non-compliant output where the embedded captions come first, choose Embedded plus SCTE-20 (EMBEDDED_PLUS_SCTE20).',
  })

export type CaptionDestinationTypeSchema = z.infer<typeof CaptionDestinationTypeSchema>

export const DvbSubtitleAlignmentSchema = z
  .enum(['CENTERED', 'LEFT', 'AUTO'])
  .meta({
    description:
      'Specify the alignment of your captions. If no explicit x_position is provided, setting alignment to centered will placethe captions at the bottom center of the output. Similarly, setting a left alignment willalign captions to the bottom left of the output. If x and y positions are given in conjunction with the alignment parameter, the font will be justified (either left or centered) relative to those coordinates. Within your job settings, all of your DVB-Sub settings must be identical.',
  })

export type DvbSubtitleAlignmentSchema = z.infer<typeof DvbSubtitleAlignmentSchema>

export const DvbSubtitleApplyFontColorSchema = z
  .enum(['WHITE_TEXT_ONLY', 'ALL_TEXT'])
  .meta({
    description:
      'Ignore this setting unless Style Passthrough (StylePassthrough) is set to Enabled and Font color (FontColor) set to Black, Yellow, Red, Green, Blue, or Hex. Use Apply font color (ApplyFontColor) for additional font color controls. When you choose White text only (WHITE_TEXT_ONLY), or leave blank, your font color setting only applies to white text in your input captions. For example, if your font color setting is Yellow, and your input captions have red and white text, your output captions will have red and yellow text. When you choose ALL_TEXT, your font color setting applies to all of your output captions text.',
  })

export type DvbSubtitleApplyFontColorSchema = z.infer<typeof DvbSubtitleApplyFontColorSchema>

export const DvbSubtitleBackgroundColorSchema = z
  .enum(['NONE', 'BLACK', 'WHITE', 'AUTO'])
  .meta({
    description:
      'Specify the color of the rectangle behind the captions. Leave background color (BackgroundColor) blank and set Style passthrough (StylePassthrough) to enabled to use the background color data from your input captions, if present.',
  })

export type DvbSubtitleBackgroundColorSchema = z.infer<typeof DvbSubtitleBackgroundColorSchema>

export const DvbddsHandlingSchema = z
  .enum(['NONE', 'SPECIFIED', 'NO_DISPLAY_WINDOW'])
  .meta({
    description:
      "Specify how MediaConvert handles the display definition segment (DDS). To exclude the DDS from this set of captions: Keep the default, None. To include the DDS: Choose Specified. When you do, also specify the offset coordinates of the display window with DDS x-coordinate and DDS y-coordinate. To include the DDS, but not include display window data: Choose No display window. When you do, you can write position metadata to the page composition segment (PCS) with DDS x-coordinate and DDS y-coordinate. For video resolutions with a height of 576 pixels or less, MediaConvert doesn't include the DDS, regardless of the value you choose for DDS handling. All burn-in and DVB-Sub font settings must match.",
  })

export type DvbddsHandlingSchema = z.infer<typeof DvbddsHandlingSchema>

export const DvbSubSubtitleFallbackFontSchema = z
  .enum([
    'BEST_MATCH',
    'MONOSPACED_SANSSERIF',
    'MONOSPACED_SERIF',
    'PROPORTIONAL_SANSSERIF',
    'PROPORTIONAL_SERIF',
  ])
  .meta({
    description:
      "Specify the font that you want the service to use for your burn in captions when your input captions specify a font that MediaConvert doesn't support. When you set Fallback font (FallbackFont) to best match (BEST_MATCH), or leave blank, MediaConvert uses a supported font that most closely matches the font that your input captions specify. When there are multiple unsupported fonts in your input captions, MediaConvert matches each font with the supported font that matches best. When you explicitly choose a replacement font, MediaConvert uses that font to replace all unsupported fonts from your input.",
  })

export type DvbSubSubtitleFallbackFontSchema = z.infer<typeof DvbSubSubtitleFallbackFontSchema>

export const DvbSubtitleFontColorSchema = z
  .enum(['WHITE', 'BLACK', 'YELLOW', 'RED', 'GREEN', 'BLUE', 'HEX', 'AUTO'])
  .meta({
    description:
      'Specify the color of the captions text. Leave Font color (FontColor) blank and set Style passthrough (StylePassthrough) to enabled to use the font color data from your input captions, if present. Within your job settings, all of your DVB-Sub settings must be identical.',
  })

export type DvbSubtitleFontColorSchema = z.infer<typeof DvbSubtitleFontColorSchema>

export const DvbSubtitleOutlineColorSchema = z
  .enum(['BLACK', 'WHITE', 'YELLOW', 'RED', 'GREEN', 'BLUE', 'AUTO'])
  .meta({
    description:
      'Specify font outline color. Leave Outline color (OutlineColor) blank and set Style passthrough (StylePassthrough) to enabled to use the font outline color data from your input captions, if present. Within your job settings, all of your DVB-Sub settings must be identical.',
  })

export type DvbSubtitleOutlineColorSchema = z.infer<typeof DvbSubtitleOutlineColorSchema>

export const DvbSubtitleShadowColorSchema = z
  .enum(['NONE', 'BLACK', 'WHITE', 'AUTO'])
  .meta({
    description:
      'Specify the color of the shadow cast by the captions. Leave Shadow color (ShadowColor) blank and set Style passthrough (StylePassthrough) to enabled to use the shadow color data from your input captions, if present. Within your job settings, all of your DVB-Sub settings must be identical.',
  })

export type DvbSubtitleShadowColorSchema = z.infer<typeof DvbSubtitleShadowColorSchema>

export const DvbSubtitleStylePassthroughSchema = z
  .enum(['ENABLED', 'DISABLED'])
  .meta({
    description:
      'Set Style passthrough (StylePassthrough) to ENABLED to use the available style, color, and position information from your input captions. MediaConvert uses default settings for any missing style and position information in your input captions. Set Style passthrough to DISABLED, or leave blank, to ignore the style and position information from your input captions and use default settings: white text with black outlining, bottom-center positioning, and automatic sizing. Whether you set Style passthrough to enabled or not, you can also choose to manually override any of the individual style and position settings.',
  })

export type DvbSubtitleStylePassthroughSchema = z.infer<typeof DvbSubtitleStylePassthroughSchema>

export const DvbSubtitlingTypeSchema = z
  .enum(['HEARING_IMPAIRED', 'STANDARD'])
  .meta({
    description:
      'Specify whether your DVB subtitles are standard or for hearing impaired. Choose hearing impaired if your subtitles include audio descriptions and dialogue. Choose standard if your subtitles include only dialogue.',
  })

export type DvbSubtitlingTypeSchema = z.infer<typeof DvbSubtitlingTypeSchema>

export const DvbSubtitleTeletextSpacingSchema = z
  .enum(['FIXED_GRID', 'PROPORTIONAL', 'AUTO'])
  .meta({
    description:
      'Specify whether the Text spacing (TeletextSpacing) in your captions is set by the captions grid, or varies depending on letter width. Choose fixed grid (FIXED_GRID) to conform to the spacing specified in the captions file more accurately. Choose proportional (PROPORTIONAL) to make the text easier to read for closed captions. Within your job settings, all of your DVB-Sub settings must be identical.',
  })

export type DvbSubtitleTeletextSpacingSchema = z.infer<typeof DvbSubtitleTeletextSpacingSchema>

export const DvbSubDestinationSettingsSchema = z
  .object({
    Alignment: z
      .intersection(
        DvbSubtitleAlignmentSchema,
        z
          .any()
          .meta({
            description:
              'Specify the alignment of your captions. If no explicit x_position is provided, setting alignment to centered will placethe captions at the bottom center of the output. Similarly, setting a left alignment willalign captions to the bottom left of the output. If x and y positions are given in conjunction with the alignment parameter, the font will be justified (either left or centered) relative to those coordinates. Within your job settings, all of your DVB-Sub settings must be identical.',
          }),
      )
      .exactOptional(),
    ApplyFontColor: z
      .intersection(
        DvbSubtitleApplyFontColorSchema,
        z
          .any()
          .meta({
            description:
              'Ignore this setting unless Style Passthrough (StylePassthrough) is set to Enabled and Font color (FontColor) set to Black, Yellow, Red, Green, Blue, or Hex. Use Apply font color (ApplyFontColor) for additional font color controls. When you choose White text only (WHITE_TEXT_ONLY), or leave blank, your font color setting only applies to white text in your input captions. For example, if your font color setting is Yellow, and your input captions have red and white text, your output captions will have red and yellow text. When you choose ALL_TEXT, your font color setting applies to all of your output captions text.',
          }),
      )
      .exactOptional(),
    BackgroundColor: z
      .intersection(
        DvbSubtitleBackgroundColorSchema,
        z
          .any()
          .meta({
            description:
              'Specify the color of the rectangle behind the captions. Leave background color (BackgroundColor) blank and set Style passthrough (StylePassthrough) to enabled to use the background color data from your input captions, if present.',
          }),
      )
      .exactOptional(),
    BackgroundOpacity: z
      .intersection(
        IntegerMin0Max255Schema,
        z
          .any()
          .meta({
            description:
              'Specify the opacity of the background rectangle. Enter a value from 0 to 255, where 0 is transparent and 255 is opaque. If Style passthrough (StylePassthrough) is set to enabled, leave blank to pass through the background style information in your input captions to your output captions. If Style passthrough is set to disabled, leave blank to use a value of 0 and remove all backgrounds from your output captions. Within your job settings, all of your DVB-Sub settings must be identical.',
          }),
      )
      .exactOptional(),
    DdsHandling: z
      .intersection(
        DvbddsHandlingSchema,
        z
          .any()
          .meta({
            description:
              "Specify how MediaConvert handles the display definition segment (DDS). To exclude the DDS from this set of captions: Keep the default, None. To include the DDS: Choose Specified. When you do, also specify the offset coordinates of the display window with DDS x-coordinate and DDS y-coordinate. To include the DDS, but not include display window data: Choose No display window. When you do, you can write position metadata to the page composition segment (PCS) with DDS x-coordinate and DDS y-coordinate. For video resolutions with a height of 576 pixels or less, MediaConvert doesn't include the DDS, regardless of the value you choose for DDS handling. All burn-in and DVB-Sub font settings must match.",
          }),
      )
      .exactOptional(),
    DdsXCoordinate: z
      .intersection(
        IntegerMin0Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Use this setting, along with DDS y-coordinate (ddsYCoordinate), to specify the upper left corner of the display definition segment (DDS) display window. With this setting, specify the distance, in pixels, between the left side of the frame and the left side of the DDS display window. Keep the default value, 0, to have MediaConvert automatically choose this offset. Related setting: When you use this setting, you must set DDS handling (ddsHandling) to a value other than None (NONE). MediaConvert uses these values to determine whether to write page position data to the DDS or to the page composition segment (PCS). All burn-in and DVB-Sub font settings must match.',
          }),
      )
      .exactOptional(),
    DdsYCoordinate: z
      .intersection(
        IntegerMin0Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Use this setting, along with DDS x-coordinate (ddsXCoordinate), to specify the upper left corner of the display definition segment (DDS) display window. With this setting, specify the distance, in pixels, between the top of the frame and the top of the DDS display window. Keep the default value, 0, to have MediaConvert automatically choose this offset. Related setting: When you use this setting, you must set DDS handling (ddsHandling) to a value other than None (NONE). MediaConvert uses these values to determine whether to write page position data to the DDS or to the page composition segment (PCS). All burn-in and DVB-Sub font settings must match.',
          }),
      )
      .exactOptional(),
    FallbackFont: z
      .intersection(
        DvbSubSubtitleFallbackFontSchema,
        z
          .any()
          .meta({
            description:
              "Specify the font that you want the service to use for your burn in captions when your input captions specify a font that MediaConvert doesn't support. When you set Fallback font (FallbackFont) to best match (BEST_MATCH), or leave blank, MediaConvert uses a supported font that most closely matches the font that your input captions specify. When there are multiple unsupported fonts in your input captions, MediaConvert matches each font with the supported font that matches best. When you explicitly choose a replacement font, MediaConvert uses that font to replace all unsupported fonts from your input.",
          }),
      )
      .exactOptional(),
    FontColor: z
      .intersection(
        DvbSubtitleFontColorSchema,
        z
          .any()
          .meta({
            description:
              'Specify the color of the captions text. Leave Font color (FontColor) blank and set Style passthrough (StylePassthrough) to enabled to use the font color data from your input captions, if present. Within your job settings, all of your DVB-Sub settings must be identical.',
          }),
      )
      .exactOptional(),
    FontOpacity: z
      .intersection(
        IntegerMin0Max255Schema,
        z
          .any()
          .meta({
            description:
              'Specify the opacity of the burned-in captions. 255 is opaque; 0 is transparent.\nWithin your job settings, all of your DVB-Sub settings must be identical.',
          }),
      )
      .exactOptional(),
    FontResolution: z
      .intersection(
        IntegerMin96Max600Schema,
        z
          .any()
          .meta({
            description:
              'Specify the Font resolution (FontResolution) in DPI (dots per inch).\nWithin your job settings, all of your DVB-Sub settings must be identical.',
          }),
      )
      .exactOptional(),
    FontScript: z
      .intersection(
        FontScriptSchema,
        z
          .any()
          .meta({
            description:
              'Set Font script (FontScript) to Automatically determined (AUTOMATIC), or leave blank, to automatically determine the font script in your input captions. Otherwise, set to Simplified Chinese (HANS) or Traditional Chinese (HANT) if your input font script uses Simplified or Traditional Chinese. Within your job settings, all of your DVB-Sub settings must be identical.',
          }),
      )
      .exactOptional(),
    FontSize: z
      .intersection(
        IntegerMin0Max96Schema,
        z
          .any()
          .meta({
            description:
              'Specify the Font size (FontSize) in pixels. Must be a positive integer. Set to 0, or leave blank, for automatic font size. Within your job settings, all of your DVB-Sub settings must be identical.',
          }),
      )
      .exactOptional(),
    Height: z
      .intersection(
        IntegerMin1Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Specify the height, in pixels, of this set of DVB-Sub captions. The default value is 576 pixels. Related setting: When you use this setting, you must set DDS handling (ddsHandling) to a value other than None (NONE). All burn-in and DVB-Sub font settings must match.',
          }),
      )
      .exactOptional(),
    HexFontColor: z
      .intersection(
        StringMin6Max8Pattern09aFAF609aFAF2Schema,
        z
          .any()
          .meta({
            description:
              'Ignore this setting unless your Font color is set to Hex. Enter either six or eight hexidecimal digits, representing red, green, and blue, with two optional extra digits for alpha. For example a value of 1122AABB is a red value of 0x11, a green value of 0x22, a blue value of 0xAA, and an alpha value of 0xBB.',
          }),
      )
      .exactOptional(),
    OutlineColor: z
      .intersection(
        DvbSubtitleOutlineColorSchema,
        z
          .any()
          .meta({
            description:
              'Specify font outline color. Leave Outline color (OutlineColor) blank and set Style passthrough (StylePassthrough) to enabled to use the font outline color data from your input captions, if present. Within your job settings, all of your DVB-Sub settings must be identical.',
          }),
      )
      .exactOptional(),
    OutlineSize: z
      .intersection(
        IntegerMin0Max10Schema,
        z
          .any()
          .meta({
            description:
              'Specify the Outline size (OutlineSize) of the caption text, in pixels. Leave Outline size blank and set Style passthrough (StylePassthrough) to enabled to use the outline size data from your input captions, if present. Within your job settings, all of your DVB-Sub settings must be identical.',
          }),
      )
      .exactOptional(),
    ShadowColor: z
      .intersection(
        DvbSubtitleShadowColorSchema,
        z
          .any()
          .meta({
            description:
              'Specify the color of the shadow cast by the captions. Leave Shadow color (ShadowColor) blank and set Style passthrough (StylePassthrough) to enabled to use the shadow color data from your input captions, if present. Within your job settings, all of your DVB-Sub settings must be identical.',
          }),
      )
      .exactOptional(),
    ShadowOpacity: z
      .intersection(
        IntegerMin0Max255Schema,
        z
          .any()
          .meta({
            description:
              'Specify the opacity of the shadow. Enter a value from 0 to 255, where 0 is transparent and 255 is opaque. If Style passthrough (StylePassthrough) is set to Enabled, leave Shadow opacity (ShadowOpacity) blank to pass through the shadow style information in your input captions to your output captions. If Style passthrough is set to disabled, leave blank to use a value of 0 and remove all shadows from your output captions. Within your job settings, all of your DVB-Sub settings must be identical.',
          }),
      )
      .exactOptional(),
    ShadowXOffset: z
      .intersection(
        IntegerMinNegative2147483648Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Specify the horizontal offset of the shadow, relative to the captions in pixels. A value of -2 would result in a shadow offset 2 pixels to the left. Within your job settings, all of your DVB-Sub settings must be identical.',
          }),
      )
      .exactOptional(),
    ShadowYOffset: z
      .intersection(
        IntegerMinNegative2147483648Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Specify the vertical offset of the shadow relative to the captions in pixels. A value of -2 would result in a shadow offset 2 pixels above the text. Leave Shadow y-offset (ShadowYOffset) blank and set Style passthrough (StylePassthrough) to enabled to use the shadow y-offset data from your input captions, if present. Within your job settings, all of your DVB-Sub settings must be identical.',
          }),
      )
      .exactOptional(),
    StylePassthrough: z
      .intersection(
        DvbSubtitleStylePassthroughSchema,
        z
          .any()
          .meta({
            description:
              'Set Style passthrough (StylePassthrough) to ENABLED to use the available style, color, and position information from your input captions. MediaConvert uses default settings for any missing style and position information in your input captions. Set Style passthrough to DISABLED, or leave blank, to ignore the style and position information from your input captions and use default settings: white text with black outlining, bottom-center positioning, and automatic sizing. Whether you set Style passthrough to enabled or not, you can also choose to manually override any of the individual style and position settings.',
          }),
      )
      .exactOptional(),
    SubtitlingType: z
      .intersection(
        DvbSubtitlingTypeSchema,
        z
          .any()
          .meta({
            description:
              'Specify whether your DVB subtitles are standard or for hearing impaired. Choose hearing impaired if your subtitles include audio descriptions and dialogue. Choose standard if your subtitles include only dialogue.',
          }),
      )
      .exactOptional(),
    TeletextSpacing: z
      .intersection(
        DvbSubtitleTeletextSpacingSchema,
        z
          .any()
          .meta({
            description:
              'Specify whether the Text spacing (TeletextSpacing) in your captions is set by the captions grid, or varies depending on letter width. Choose fixed grid (FIXED_GRID) to conform to the spacing specified in the captions file more accurately. Choose proportional (PROPORTIONAL) to make the text easier to read for closed captions. Within your job settings, all of your DVB-Sub settings must be identical.',
          }),
      )
      .exactOptional(),
    Width: z
      .intersection(
        IntegerMin1Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Specify the width, in pixels, of this set of DVB-Sub captions. The default value is 720 pixels. Related setting: When you use this setting, you must set DDS handling (ddsHandling) to a value other than None (NONE). All burn-in and DVB-Sub font settings must match.',
          }),
      )
      .exactOptional(),
    XPosition: z
      .intersection(
        IntegerMin0Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Specify the horizontal position (XPosition) of the captions, relative to the left side of the outputin pixels. A value of 10 would result in the captions starting 10 pixels from the left ofthe output. If no explicit x_position is provided, the horizontal caption position will bedetermined by the alignment parameter. Within your job settings, all of your DVB-Sub settings must be identical.',
          }),
      )
      .exactOptional(),
    YPosition: z
      .intersection(
        IntegerMin0Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Specify the vertical position (YPosition) of the captions, relative to the top of the output in pixels. A value of 10 would result in the captions starting 10 pixels from the top of the output. If no explicit y_position is provided, the caption will be positioned towards the bottom of the output. Within your job settings, all of your DVB-Sub settings must be identical.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Settings related to DVB-Sub captions. Set up DVB-Sub captions in the same output as your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/dvb-sub-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to DVB_SUB.',
  })

export type DvbSubDestinationSettingsSchema = z.infer<typeof DvbSubDestinationSettingsSchema>

export const IntegerMin1Max6Schema = z.int().min(1).max(6)

export type IntegerMin1Max6Schema = z.infer<typeof IntegerMin1Max6Schema>

export const EmbeddedDestinationSettingsSchema = z
  .object({
    Destination608ChannelNumber: z
      .intersection(
        IntegerMin1Max4Schema,
        z
          .any()
          .meta({
            description:
              "Ignore this setting unless your input captions are SCC format and your output captions are embedded in the video stream. Specify a CC number for each captions channel in this output. If you have two channels, choose CC numbers that aren't in the same field. For example, choose 1 and 3. For more information, see https://docs.aws.amazon.com/console/mediaconvert/dual-scc-to-embedded.",
          }),
      )
      .exactOptional(),
    Destination708ServiceNumber: z
      .intersection(
        IntegerMin1Max6Schema,
        z
          .any()
          .meta({
            description:
              "Ignore this setting unless your input captions are SCC format and you want both 608 and 708 captions embedded in your output stream. Optionally, specify the 708 service number for each output captions channel. Choose a different number for each channel. To use this setting, also set Force 608 to 708 upconvert (Convert608To708) to Upconvert (UPCONVERT) in your input captions selector settings. If you choose to upconvert but don't specify a 708 service number, MediaConvert uses the number that you specify for CC channel number (destination608ChannelNumber) for the 708 service number. For more information, see https://docs.aws.amazon.com/console/mediaconvert/dual-scc-to-embedded.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Settings related to CEA/EIA-608 and CEA/EIA-708 (also called embedded or ancillary) captions. Set up embedded captions in the same output as your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/embedded-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to EMBEDDED, EMBEDDED_PLUS_SCTE20, or SCTE20_PLUS_EMBEDDED.',
  })

export type EmbeddedDestinationSettingsSchema = z.infer<typeof EmbeddedDestinationSettingsSchema>

export const ImscAccessibilitySubsSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({
    description:
      'Set Accessibility subtitles to Enabled if the ISMC or WebVTT captions track is intended to provide accessibility for people who are deaf or hard of hearing. When you enable this feature, MediaConvert adds the following attributes under EXT-X-MEDIA in the HLS or CMAF manifest for this track: CHARACTERISTICS="public.accessibility.describes-spoken-dialog,public.accessibility.describes-music-and-sound" and AUTOSELECT="YES". Keep the default value, Disabled, if the captions track is not intended to provide such accessibility. MediaConvert will not add the above attributes.',
  })

export type ImscAccessibilitySubsSchema = z.infer<typeof ImscAccessibilitySubsSchema>

export const ImscStylePassthroughSchema = z
  .enum(['ENABLED', 'DISABLED'])
  .meta({
    description:
      'Keep this setting enabled to have MediaConvert use the font style and position information from the captions source in the output. This option is available only when your input captions are IMSC, SMPTE-TT, or TTML. Disable this setting for simplified output captions.',
  })

export type ImscStylePassthroughSchema = z.infer<typeof ImscStylePassthroughSchema>

export const ImscDestinationSettingsSchema = z
  .object({
    Accessibility: z
      .intersection(
        ImscAccessibilitySubsSchema,
        z
          .any()
          .meta({
            description:
              'Set Accessibility subtitles to Enabled if the ISMC or WebVTT captions track is intended to provide accessibility for people who are deaf or hard of hearing. When you enable this feature, MediaConvert adds the following attributes under EXT-X-MEDIA in the HLS or CMAF manifest for this track: CHARACTERISTICS="public.accessibility.describes-spoken-dialog,public.accessibility.describes-music-and-sound" and AUTOSELECT="YES". Keep the default value, Disabled, if the captions track is not intended to provide such accessibility. MediaConvert will not add the above attributes.',
          }),
      )
      .exactOptional(),
    StylePassthrough: z
      .intersection(
        ImscStylePassthroughSchema,
        z
          .any()
          .meta({
            description:
              'Keep this setting enabled to have MediaConvert use the font style and position information from the captions source in the output. This option is available only when your input captions are IMSC, SMPTE-TT, or TTML. Disable this setting for simplified output captions.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Settings related to IMSC captions. IMSC is a sidecar format that holds captions in a file that is separate from the video container. Set up sidecar captions in the same output group, but different output from your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/ttml-and-webvtt-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to IMSC.',
  })

export type ImscDestinationSettingsSchema = z.infer<typeof ImscDestinationSettingsSchema>

export const SccDestinationFramerateSchema = z
  .enum([
    'FRAMERATE_23_97',
    'FRAMERATE_24',
    'FRAMERATE_25',
    'FRAMERATE_29_97_DROPFRAME',
    'FRAMERATE_29_97_NON_DROPFRAME',
  ])
  .meta({
    description:
      'Set Framerate (SccDestinationFramerate) to make sure that the captions and the video are synchronized in the output. Specify a frame rate that matches the frame rate of the associated video. If the video frame rate is 29.97, choose 29.97 dropframe (FRAMERATE_29_97_DROPFRAME) only if the video has video_insertion=true and drop_frame_timecode=true; otherwise, choose 29.97 non-dropframe (FRAMERATE_29_97_NON_DROPFRAME).',
  })

export type SccDestinationFramerateSchema = z.infer<typeof SccDestinationFramerateSchema>

export const SccDestinationSettingsSchema = z
  .object({
    Framerate: z
      .intersection(
        SccDestinationFramerateSchema,
        z
          .any()
          .meta({
            description:
              'Set Framerate (SccDestinationFramerate) to make sure that the captions and the video are synchronized in the output. Specify a frame rate that matches the frame rate of the associated video. If the video frame rate is 29.97, choose 29.97 dropframe (FRAMERATE_29_97_DROPFRAME) only if the video has video_insertion=true and drop_frame_timecode=true; otherwise, choose 29.97 non-dropframe (FRAMERATE_29_97_NON_DROPFRAME).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Settings related to SCC captions. SCC is a sidecar format that holds captions in a file that is separate from the video container. Set up sidecar captions in the same output group, but different output from your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/scc-srt-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to SCC.',
  })

export type SccDestinationSettingsSchema = z.infer<typeof SccDestinationSettingsSchema>

export const SrtStylePassthroughSchema = z
  .enum(['ENABLED', 'DISABLED'])
  .meta({
    description:
      'Set Style passthrough (StylePassthrough) to ENABLED to use the available style, color, and position information from your input captions. MediaConvert uses default settings for any missing style and position information in your input captions. Set Style passthrough to DISABLED, or leave blank, to ignore the style and position information from your input captions and use simplified output captions.',
  })

export type SrtStylePassthroughSchema = z.infer<typeof SrtStylePassthroughSchema>

export const SrtDestinationSettingsSchema = z
  .object({
    StylePassthrough: z
      .intersection(
        SrtStylePassthroughSchema,
        z
          .any()
          .meta({
            description:
              'Set Style passthrough (StylePassthrough) to ENABLED to use the available style, color, and position information from your input captions. MediaConvert uses default settings for any missing style and position information in your input captions. Set Style passthrough to DISABLED, or leave blank, to ignore the style and position information from your input captions and use simplified output captions.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Settings related to SRT captions. SRT is a sidecar format that holds captions in a file that is separate from the video container. Set up sidecar captions in the same output group, but different output from your video. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to SRT.',
  })

export type SrtDestinationSettingsSchema = z.infer<typeof SrtDestinationSettingsSchema>

export const TeletextPageTypeSchema = z
  .enum([
    'PAGE_TYPE_INITIAL',
    'PAGE_TYPE_SUBTITLE',
    'PAGE_TYPE_ADDL_INFO',
    'PAGE_TYPE_PROGRAM_SCHEDULE',
    'PAGE_TYPE_HEARING_IMPAIRED_SUBTITLE',
  ])
  .meta({ description: 'A page type as defined in the standard ETSI EN 300 468, Table 94' })

export type TeletextPageTypeSchema = z.infer<typeof TeletextPageTypeSchema>

export const ListOfTeletextPageTypeSchema = z.array(TeletextPageTypeSchema)

export type ListOfTeletextPageTypeSchema = z.infer<typeof ListOfTeletextPageTypeSchema>

export const TeletextDestinationSettingsSchema = z
  .object({
    PageNumber: z
      .intersection(
        StringMin3Max3Pattern1809aFAF09aEAESchema,
        z
          .any()
          .meta({
            description:
              'Set pageNumber to the Teletext page number for the destination captions for this output. This value must be a three-digit hexadecimal string; strings ending in -FF are invalid. If you are passing through the entire set of Teletext data, do not use this field.',
          }),
      )
      .exactOptional(),
    PageTypes: z
      .intersection(
        ListOfTeletextPageTypeSchema,
        z
          .any()
          .meta({
            description:
              "Specify the page types for this Teletext page. If you don't specify a value here, the service sets the page type to the default value Subtitle (PAGE_TYPE_SUBTITLE). If you pass through the entire set of Teletext data, don't use this field. When you pass through a set of Teletext pages, your output has the same page types as your input.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Settings related to teletext captions. Set up teletext captions in the same output as your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/teletext-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to TELETEXT.',
  })

export type TeletextDestinationSettingsSchema = z.infer<typeof TeletextDestinationSettingsSchema>

export const TtmlStylePassthroughSchema = z
  .enum(['ENABLED', 'DISABLED'])
  .meta({
    description:
      'Pass through style and position information from a TTML-like input source (TTML, IMSC, SMPTE-TT) to the TTML output.',
  })

export type TtmlStylePassthroughSchema = z.infer<typeof TtmlStylePassthroughSchema>

export const TtmlDestinationSettingsSchema = z
  .object({
    StylePassthrough: z
      .intersection(
        TtmlStylePassthroughSchema,
        z
          .any()
          .meta({
            description:
              'Pass through style and position information from a TTML-like input source (TTML, IMSC, SMPTE-TT) to the TTML output.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Settings related to TTML captions. TTML is a sidecar format that holds captions in a file that is separate from the video container. Set up sidecar captions in the same output group, but different output from your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/ttml-and-webvtt-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to TTML.',
  })

export type TtmlDestinationSettingsSchema = z.infer<typeof TtmlDestinationSettingsSchema>

export const WebvttAccessibilitySubsSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({
    description:
      'Set Accessibility subtitles to Enabled if the ISMC or WebVTT captions track is intended to provide accessibility for people who are deaf or hard of hearing. When you enable this feature, MediaConvert adds the following attributes under EXT-X-MEDIA in the HLS or CMAF manifest for this track: CHARACTERISTICS="public.accessibility.describes-spoken-dialog,public.accessibility.describes-music-and-sound" and AUTOSELECT="YES". Keep the default value, Disabled, if the captions track is not intended to provide such accessibility. MediaConvert will not add the above attributes.',
  })

export type WebvttAccessibilitySubsSchema = z.infer<typeof WebvttAccessibilitySubsSchema>

export const WebvttStylePassthroughSchema = z
  .enum(['ENABLED', 'DISABLED', 'STRICT'])
  .meta({
    description:
      'To use the available style, color, and position information from your input captions: Set Style passthrough (stylePassthrough) to Enabled (ENABLED). MediaConvert uses default settings when style and position information is missing from your input captions. To recreate the input captions exactly: Set Style passthrough to Strict (STRICT). MediaConvert automatically applies timing adjustments, including adjustments for frame rate conversion, ad avails, and input clipping. Your input captions format must be WebVTT. To ignore the style and position information from your input captions and use simplified output captions: Set Style passthrough to Disabled (DISABLED), or leave blank.',
  })

export type WebvttStylePassthroughSchema = z.infer<typeof WebvttStylePassthroughSchema>

export const WebvttDestinationSettingsSchema = z
  .object({
    Accessibility: z
      .intersection(
        WebvttAccessibilitySubsSchema,
        z
          .any()
          .meta({
            description:
              'Set Accessibility subtitles to Enabled if the ISMC or WebVTT captions track is intended to provide accessibility for people who are deaf or hard of hearing. When you enable this feature, MediaConvert adds the following attributes under EXT-X-MEDIA in the HLS or CMAF manifest for this track: CHARACTERISTICS="public.accessibility.describes-spoken-dialog,public.accessibility.describes-music-and-sound" and AUTOSELECT="YES". Keep the default value, Disabled, if the captions track is not intended to provide such accessibility. MediaConvert will not add the above attributes.',
          }),
      )
      .exactOptional(),
    StylePassthrough: z
      .intersection(
        WebvttStylePassthroughSchema,
        z
          .any()
          .meta({
            description:
              'To use the available style, color, and position information from your input captions: Set Style passthrough (stylePassthrough) to Enabled (ENABLED). MediaConvert uses default settings when style and position information is missing from your input captions. To recreate the input captions exactly: Set Style passthrough to Strict (STRICT). MediaConvert automatically applies timing adjustments, including adjustments for frame rate conversion, ad avails, and input clipping. Your input captions format must be WebVTT. To ignore the style and position information from your input captions and use simplified output captions: Set Style passthrough to Disabled (DISABLED), or leave blank.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Settings related to WebVTT captions. WebVTT is a sidecar format that holds captions in a file that is separate from the video container. Set up sidecar captions in the same output group, but different output from your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/ttml-and-webvtt-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to WebVTT.',
  })

export type WebvttDestinationSettingsSchema = z.infer<typeof WebvttDestinationSettingsSchema>

export const CaptionDestinationSettingsSchema = z
  .object({
    BurninDestinationSettings: z
      .intersection(
        BurninDestinationSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Burn-in is a captions delivery method, rather than a captions format. Burn-in writes the captions directly on your video frames, replacing pixels of video content with the captions. Set up burn-in captions in the same output as your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/burn-in-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to BURN_IN.',
          }),
      )
      .exactOptional(),
    DestinationType: z
      .intersection(
        CaptionDestinationTypeSchema,
        z
          .any()
          .meta({
            description:
              'Specify the format for this set of captions on this output. The default format is embedded without SCTE-20. Note that your choice of video output container constrains your choice of output captions format. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/captions-support-tables.html. If you are using SCTE-20 and you want to create an output that complies with the SCTE-43 spec, choose SCTE-20 plus embedded (SCTE20_PLUS_EMBEDDED). To create a non-compliant output where the embedded captions come first, choose Embedded plus SCTE-20 (EMBEDDED_PLUS_SCTE20).',
          }),
      )
      .exactOptional(),
    DvbSubDestinationSettings: z
      .intersection(
        DvbSubDestinationSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings related to DVB-Sub captions. Set up DVB-Sub captions in the same output as your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/dvb-sub-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to DVB_SUB.',
          }),
      )
      .exactOptional(),
    EmbeddedDestinationSettings: z
      .intersection(
        EmbeddedDestinationSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings related to CEA/EIA-608 and CEA/EIA-708 (also called embedded or ancillary) captions. Set up embedded captions in the same output as your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/embedded-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to EMBEDDED, EMBEDDED_PLUS_SCTE20, or SCTE20_PLUS_EMBEDDED.',
          }),
      )
      .exactOptional(),
    ImscDestinationSettings: z
      .intersection(
        ImscDestinationSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings related to IMSC captions. IMSC is a sidecar format that holds captions in a file that is separate from the video container. Set up sidecar captions in the same output group, but different output from your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/ttml-and-webvtt-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to IMSC.',
          }),
      )
      .exactOptional(),
    SccDestinationSettings: z
      .intersection(
        SccDestinationSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings related to SCC captions. SCC is a sidecar format that holds captions in a file that is separate from the video container. Set up sidecar captions in the same output group, but different output from your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/scc-srt-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to SCC.',
          }),
      )
      .exactOptional(),
    SrtDestinationSettings: z
      .intersection(
        SrtDestinationSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings related to SRT captions. SRT is a sidecar format that holds captions in a file that is separate from the video container. Set up sidecar captions in the same output group, but different output from your video. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to SRT.',
          }),
      )
      .exactOptional(),
    TeletextDestinationSettings: z
      .intersection(
        TeletextDestinationSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings related to teletext captions. Set up teletext captions in the same output as your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/teletext-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to TELETEXT.',
          }),
      )
      .exactOptional(),
    TtmlDestinationSettings: z
      .intersection(
        TtmlDestinationSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings related to TTML captions. TTML is a sidecar format that holds captions in a file that is separate from the video container. Set up sidecar captions in the same output group, but different output from your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/ttml-and-webvtt-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to TTML.',
          }),
      )
      .exactOptional(),
    WebvttDestinationSettings: z
      .intersection(
        WebvttDestinationSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings related to WebVTT captions. WebVTT is a sidecar format that holds captions in a file that is separate from the video container. Set up sidecar captions in the same output group, but different output from your video. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/ttml-and-webvtt-output-captions.html. When you work directly in your JSON job specification, include this object and any required children when you set destinationType to WebVTT.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Settings related to one captions tab on the MediaConvert console. In your job JSON, an instance of captions DestinationSettings is equivalent to one captions tab in the console. Usually, one captions tab corresponds to one output captions track. Depending on your output captions format, one tab might correspond to a set of output captions tracks. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/including-captions.html.',
  })

export type CaptionDestinationSettingsSchema = z.infer<typeof CaptionDestinationSettingsSchema>

export const CaptionDescriptionSchema = z
  .object({
    CaptionSelectorName: z
      .intersection(
        StringMin1Schema,
        z
          .any()
          .meta({
            description:
              'Specifies which "Caption Selector":#inputs-caption_selector to use from each input when generating captions. The name should be of the format "Caption Selector <N>", which denotes that the Nth Caption Selector will be used from each input.',
          }),
      )
      .exactOptional(),
    CustomLanguageCode: z
      .intersection(
        StringPatternAZaZ23AZaZSchema,
        z
          .any()
          .meta({
            description:
              'Specify the language for this captions output track. For most captions output formats, the encoder puts this language information in the output captions metadata. If your output captions format is DVB-Sub or Burn in, the encoder uses this language information when automatically selecting the font script for rendering the captions text. For all outputs, you can use an ISO 639-2 or ISO 639-3 code. For streaming outputs, you can also use any other code in the full RFC-5646 specification. Streaming outputs are those that are in one of the following output groups: CMAF, DASH ISO, Apple HLS, or Microsoft Smooth Streaming.',
          }),
      )
      .exactOptional(),
    DestinationSettings: z
      .intersection(
        CaptionDestinationSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings related to one captions tab on the MediaConvert console. In your job JSON, an instance of captions DestinationSettings is equivalent to one captions tab in the console. Usually, one captions tab corresponds to one output captions track. Depending on your output captions format, one tab might correspond to a set of output captions tracks. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/including-captions.html.',
          }),
      )
      .exactOptional(),
    LanguageCode: z
      .intersection(
        LanguageCodeSchema,
        z
          .any()
          .meta({
            description:
              'Specify the language of this captions output track. For most captions output formats, the encoder puts this language information in the output captions metadata. If your output captions format is DVB-Sub or Burn in, the encoder uses this language information to choose the font language for rendering the captions text.',
          }),
      )
      .exactOptional(),
    LanguageDescription: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specify a label for this set of output captions. For example, "English", "Director commentary", or "track_2". For streaming outputs, MediaConvert passes this information into destination manifests for display on the end-viewer\'s player device. For outputs in other output groups, the service ignores this setting.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'This object holds groups of settings related to captions for one output. For each output that has captions, include one instance of CaptionDescriptions.',
  })

export type CaptionDescriptionSchema = z.infer<typeof CaptionDescriptionSchema>

export const ListOfCaptionDescriptionSchema = z.array(CaptionDescriptionSchema)

export type ListOfCaptionDescriptionSchema = z.infer<typeof ListOfCaptionDescriptionSchema>

export const CmfcAudioDurationSchema = z
  .enum(['DEFAULT_CODEC_DURATION', 'MATCH_VIDEO_DURATION'])
  .meta({
    description:
      'Specify this setting only when your output will be consumed by a downstream repackaging workflow that is sensitive to very small duration differences between video and audio. For this situation, choose Match video duration (MATCH_VIDEO_DURATION). In all other cases, keep the default value, Default codec duration (DEFAULT_CODEC_DURATION). When you choose Match video duration, MediaConvert pads the output audio streams with silence or trims them to ensure that the total duration of each audio stream is at least as long as the total duration of the video stream. After padding or trimming, the audio stream duration is no more than one frame longer than the video stream. MediaConvert applies audio padding or trimming only to the end of the last segment of the output. For unsegmented outputs, MediaConvert adds padding only to the end of the file. When you keep the default value, any minor discrepancies between audio and video duration will depend on your output audio codec.',
  })

export type CmfcAudioDurationSchema = z.infer<typeof CmfcAudioDurationSchema>

export const CmfcAudioTrackTypeSchema = z
  .enum([
    'ALTERNATE_AUDIO_AUTO_SELECT_DEFAULT',
    'ALTERNATE_AUDIO_AUTO_SELECT',
    'ALTERNATE_AUDIO_NOT_AUTO_SELECT',
  ])
  .meta({
    description:
      "Use this setting to control the values that MediaConvert puts in your HLS parent playlist to control how the client player selects which audio track to play. The other options for this setting determine the values that MediaConvert writes for the DEFAULT and AUTOSELECT attributes of the EXT-X-MEDIA entry for the audio variant. For more information about these attributes, see the Apple documentation article https://developer.apple.com/documentation/http_live_streaming/example_playlists_for_http_live_streaming/adding_alternate_media_to_a_playlist. Choose Alternate audio, auto select, default (ALTERNATE_AUDIO_AUTO_SELECT_DEFAULT) to set DEFAULT=YES and AUTOSELECT=YES. Choose this value for only one variant in your output group. Choose Alternate audio, auto select, not default (ALTERNATE_AUDIO_AUTO_SELECT) to set DEFAULT=NO and AUTOSELECT=YES. Choose Alternate Audio, Not Auto Select to set DEFAULT=NO and AUTOSELECT=NO. When you don't specify a value for this setting, MediaConvert defaults to Alternate audio, auto select, default. When there is more than one variant in your output group, you must explicitly choose a value for this setting.",
  })

export type CmfcAudioTrackTypeSchema = z.infer<typeof CmfcAudioTrackTypeSchema>

export const CmfcDescriptiveVideoServiceFlagSchema = z
  .enum(['DONT_FLAG', 'FLAG'])
  .meta({
    description:
      'Specify whether to flag this audio track as descriptive video service (DVS) in your HLS parent manifest. When you choose Flag (FLAG), MediaConvert includes the parameter CHARACTERISTICS="public.accessibility.describes-video" in the EXT-X-MEDIA entry for this track. When you keep the default choice, Don\'t flag (DONT_FLAG), MediaConvert leaves this parameter out. The DVS flag can help with accessibility on Apple devices. For more information, see the Apple documentation.',
  })

export type CmfcDescriptiveVideoServiceFlagSchema = z.infer<
  typeof CmfcDescriptiveVideoServiceFlagSchema
>

export const CmfcIFrameOnlyManifestSchema = z
  .enum(['INCLUDE', 'EXCLUDE'])
  .meta({
    description:
      "Choose Include (INCLUDE) to have MediaConvert generate an HLS child manifest that lists only the I-frames for this rendition, in addition to your regular manifest for this rendition. You might use this manifest as part of a workflow that creates preview functions for your video. MediaConvert adds both the I-frame only child manifest and the regular child manifest to the parent manifest. When you don't need the I-frame only child manifest, keep the default value Exclude (EXCLUDE).",
  })

export type CmfcIFrameOnlyManifestSchema = z.infer<typeof CmfcIFrameOnlyManifestSchema>

export const CmfcKlvMetadataSchema = z
  .enum(['PASSTHROUGH', 'NONE'])
  .meta({
    description:
      'To include key-length-value metadata in this output: Set KLV metadata insertion to Passthrough. MediaConvert reads KLV metadata present in your input and writes each instance to a separate event message box in the output, according to MISB ST1910.1. To exclude this KLV metadata: Set KLV metadata insertion to None or leave blank.',
  })

export type CmfcKlvMetadataSchema = z.infer<typeof CmfcKlvMetadataSchema>

export const CmfcManifestMetadataSignalingSchema = z
  .enum(['ENABLED', 'DISABLED'])
  .meta({
    description:
      'To add an InbandEventStream element in your output MPD manifest for each type of event message, set Manifest metadata signaling to Enabled. For ID3 event messages, the InbandEventStream element schemeIdUri will be same value that you specify for ID3 metadata scheme ID URI. For SCTE35 event messages, the InbandEventStream element schemeIdUri will be "urn:scte:scte35:2013:bin". To leave these elements out of your output MPD manifest, set Manifest metadata signaling to Disabled. To enable Manifest metadata signaling, you must also set SCTE-35 source to Passthrough, ESAM SCTE-35 to insert, or ID3 metadata (TimedMetadata) to Passthrough.',
  })

export type CmfcManifestMetadataSignalingSchema = z.infer<
  typeof CmfcManifestMetadataSignalingSchema
>

export const CmfcScte35EsamSchema = z
  .enum(['INSERT', 'NONE'])
  .meta({
    description:
      'Use this setting only when you specify SCTE-35 markers from ESAM. Choose INSERT to put SCTE-35 markers in this output at the insertion points that you specify in an ESAM XML document. Provide the document in the setting SCC XML (sccXml).',
  })

export type CmfcScte35EsamSchema = z.infer<typeof CmfcScte35EsamSchema>

export const CmfcScte35SourceSchema = z
  .enum(['PASSTHROUGH', 'NONE'])
  .meta({
    description:
      "Ignore this setting unless you have SCTE-35 markers in your input video file. Choose Passthrough (PASSTHROUGH) if you want SCTE-35 markers that appear in your input to also appear in this output. Choose None (NONE) if you don't want those SCTE-35 markers in this output.",
  })

export type CmfcScte35SourceSchema = z.infer<typeof CmfcScte35SourceSchema>

export const CmfcTimedMetadataSchema = z
  .enum(['PASSTHROUGH', 'NONE'])
  .meta({
    description:
      'To include ID3 metadata in this output: Set ID3 metadata (timedMetadata) to Passthrough (PASSTHROUGH). Specify this ID3 metadata in Custom ID3 metadata inserter (timedMetadataInsertion). MediaConvert writes each instance of ID3 metadata in a separate Event Message (eMSG) box. To exclude this ID3 metadata: Set ID3 metadata to None (NONE) or leave blank.',
  })

export type CmfcTimedMetadataSchema = z.infer<typeof CmfcTimedMetadataSchema>

export const CmfcTimedMetadataBoxVersionSchema = z
  .enum(['VERSION_0', 'VERSION_1'])
  .meta({
    description:
      'Specify the event message box (eMSG) version for ID3 timed metadata in your output.\nFor more information, see ISO/IEC 23009-1:2022 section 5.10.3.3.3 Syntax.\nLeave blank to use the default value Version 0.\nWhen you specify Version 1, you must also set ID3 metadata (timedMetadata) to Passthrough.',
  })

export type CmfcTimedMetadataBoxVersionSchema = z.infer<typeof CmfcTimedMetadataBoxVersionSchema>

export const StringMax1000Schema = z.string().max(1000)

export type StringMax1000Schema = z.infer<typeof StringMax1000Schema>

export const CmfcSettingsSchema = z
  .object({
    AudioDuration: z
      .intersection(
        CmfcAudioDurationSchema,
        z
          .any()
          .meta({
            description:
              'Specify this setting only when your output will be consumed by a downstream repackaging workflow that is sensitive to very small duration differences between video and audio. For this situation, choose Match video duration (MATCH_VIDEO_DURATION). In all other cases, keep the default value, Default codec duration (DEFAULT_CODEC_DURATION). When you choose Match video duration, MediaConvert pads the output audio streams with silence or trims them to ensure that the total duration of each audio stream is at least as long as the total duration of the video stream. After padding or trimming, the audio stream duration is no more than one frame longer than the video stream. MediaConvert applies audio padding or trimming only to the end of the last segment of the output. For unsegmented outputs, MediaConvert adds padding only to the end of the file. When you keep the default value, any minor discrepancies between audio and video duration will depend on your output audio codec.',
          }),
      )
      .exactOptional(),
    AudioGroupId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specify the audio rendition group for this audio rendition. Specify up to one value for each audio output in your output group. This value appears in your HLS parent manifest in the EXT-X-MEDIA tag of TYPE=AUDIO, as the value for the GROUP-ID attribute. For example, if you specify "audio_aac_1" for Audio group ID, it appears in your manifest like this: #EXT-X-MEDIA:TYPE=AUDIO,GROUP-ID="audio_aac_1". Related setting: To associate the rendition group that this audio track belongs to with a video rendition, include the same value that you provide here for that video output\'s setting Audio rendition sets (audioRenditionSets).',
          }),
      )
      .exactOptional(),
    AudioRenditionSets: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'List the audio rendition groups that you want included with this video rendition. Use a comma-separated list. For example, say you want to include the audio rendition groups that have the audio group IDs "audio_aac_1" and "audio_dolby". Then you would specify this value: "audio_aac_1,audio_dolby". Related setting: The rendition groups that you include in your comma-separated list should all match values that you specify in the setting Audio group ID (AudioGroupId) for audio renditions in the same output group as this video rendition. Default behavior: If you don\'t specify anything here and for Audio group ID, MediaConvert puts each audio variant in its own audio rendition group and associates it with every video variant. Each value in your list appears in your HLS parent manifest in the EXT-X-STREAM-INF tag as the value for the AUDIO attribute. To continue the previous example, say that the file name for the child manifest for your video rendition is "amazing_video_1.m3u8". Then, in your parent manifest, each value will appear on separate lines, like this: #EXT-X-STREAM-INF:AUDIO="audio_aac_1"... amazing_video_1.m3u8 #EXT-X-STREAM-INF:AUDIO="audio_dolby"... amazing_video_1.m3u8',
          }),
      )
      .exactOptional(),
    AudioTrackType: z
      .intersection(
        CmfcAudioTrackTypeSchema,
        z
          .any()
          .meta({
            description:
              "Use this setting to control the values that MediaConvert puts in your HLS parent playlist to control how the client player selects which audio track to play. The other options for this setting determine the values that MediaConvert writes for the DEFAULT and AUTOSELECT attributes of the EXT-X-MEDIA entry for the audio variant. For more information about these attributes, see the Apple documentation article https://developer.apple.com/documentation/http_live_streaming/example_playlists_for_http_live_streaming/adding_alternate_media_to_a_playlist. Choose Alternate audio, auto select, default (ALTERNATE_AUDIO_AUTO_SELECT_DEFAULT) to set DEFAULT=YES and AUTOSELECT=YES. Choose this value for only one variant in your output group. Choose Alternate audio, auto select, not default (ALTERNATE_AUDIO_AUTO_SELECT) to set DEFAULT=NO and AUTOSELECT=YES. Choose Alternate Audio, Not Auto Select to set DEFAULT=NO and AUTOSELECT=NO. When you don't specify a value for this setting, MediaConvert defaults to Alternate audio, auto select, default. When there is more than one variant in your output group, you must explicitly choose a value for this setting.",
          }),
      )
      .exactOptional(),
    DescriptiveVideoServiceFlag: z
      .intersection(
        CmfcDescriptiveVideoServiceFlagSchema,
        z
          .any()
          .meta({
            description:
              'Specify whether to flag this audio track as descriptive video service (DVS) in your HLS parent manifest. When you choose Flag (FLAG), MediaConvert includes the parameter CHARACTERISTICS="public.accessibility.describes-video" in the EXT-X-MEDIA entry for this track. When you keep the default choice, Don\'t flag (DONT_FLAG), MediaConvert leaves this parameter out. The DVS flag can help with accessibility on Apple devices. For more information, see the Apple documentation.',
          }),
      )
      .exactOptional(),
    IFrameOnlyManifest: z
      .intersection(
        CmfcIFrameOnlyManifestSchema,
        z
          .any()
          .meta({
            description:
              "Choose Include (INCLUDE) to have MediaConvert generate an HLS child manifest that lists only the I-frames for this rendition, in addition to your regular manifest for this rendition. You might use this manifest as part of a workflow that creates preview functions for your video. MediaConvert adds both the I-frame only child manifest and the regular child manifest to the parent manifest. When you don't need the I-frame only child manifest, keep the default value Exclude (EXCLUDE).",
          }),
      )
      .exactOptional(),
    KlvMetadata: z
      .intersection(
        CmfcKlvMetadataSchema,
        z
          .any()
          .meta({
            description:
              'To include key-length-value metadata in this output: Set KLV metadata insertion to Passthrough. MediaConvert reads KLV metadata present in your input and writes each instance to a separate event message box in the output, according to MISB ST1910.1. To exclude this KLV metadata: Set KLV metadata insertion to None or leave blank.',
          }),
      )
      .exactOptional(),
    ManifestMetadataSignaling: z
      .intersection(
        CmfcManifestMetadataSignalingSchema,
        z
          .any()
          .meta({
            description:
              'To add an InbandEventStream element in your output MPD manifest for each type of event message, set Manifest metadata signaling to Enabled. For ID3 event messages, the InbandEventStream element schemeIdUri will be same value that you specify for ID3 metadata scheme ID URI. For SCTE35 event messages, the InbandEventStream element schemeIdUri will be "urn:scte:scte35:2013:bin". To leave these elements out of your output MPD manifest, set Manifest metadata signaling to Disabled. To enable Manifest metadata signaling, you must also set SCTE-35 source to Passthrough, ESAM SCTE-35 to insert, or ID3 metadata (TimedMetadata) to Passthrough.',
          }),
      )
      .exactOptional(),
    Scte35Esam: z
      .intersection(
        CmfcScte35EsamSchema,
        z
          .any()
          .meta({
            description:
              'Use this setting only when you specify SCTE-35 markers from ESAM. Choose INSERT to put SCTE-35 markers in this output at the insertion points that you specify in an ESAM XML document. Provide the document in the setting SCC XML (sccXml).',
          }),
      )
      .exactOptional(),
    Scte35Source: z
      .intersection(
        CmfcScte35SourceSchema,
        z
          .any()
          .meta({
            description:
              "Ignore this setting unless you have SCTE-35 markers in your input video file. Choose Passthrough (PASSTHROUGH) if you want SCTE-35 markers that appear in your input to also appear in this output. Choose None (NONE) if you don't want those SCTE-35 markers in this output.",
          }),
      )
      .exactOptional(),
    TimedMetadata: z
      .intersection(
        CmfcTimedMetadataSchema,
        z
          .any()
          .meta({
            description:
              'To include ID3 metadata in this output: Set ID3 metadata (timedMetadata) to Passthrough (PASSTHROUGH). Specify this ID3 metadata in Custom ID3 metadata inserter (timedMetadataInsertion). MediaConvert writes each instance of ID3 metadata in a separate Event Message (eMSG) box. To exclude this ID3 metadata: Set ID3 metadata to None (NONE) or leave blank.',
          }),
      )
      .exactOptional(),
    TimedMetadataBoxVersion: z
      .intersection(
        CmfcTimedMetadataBoxVersionSchema,
        z
          .any()
          .meta({
            description:
              'Specify the event message box (eMSG) version for ID3 timed metadata in your output.\nFor more information, see ISO/IEC 23009-1:2022 section 5.10.3.3.3 Syntax.\nLeave blank to use the default value Version 0.\nWhen you specify Version 1, you must also set ID3 metadata (timedMetadata) to Passthrough.',
          }),
      )
      .exactOptional(),
    TimedMetadataSchemeIdUri: z
      .intersection(
        StringMax1000Schema,
        z
          .any()
          .meta({
            description:
              'Specify the event message box (eMSG) scheme ID URI (scheme_id_uri) for ID3 timed metadata in your output. For more information, see ISO/IEC 23009-1:2022 section 5.10.3.3.4 Semantics. Leave blank to use the default value: https://aomedia.org/emsg/ID3 When you specify a value for ID3 metadata scheme ID URI, you must also set ID3 metadata (timedMetadata) to Passthrough.',
          }),
      )
      .exactOptional(),
    TimedMetadataValue: z
      .intersection(
        StringMax1000Schema,
        z
          .any()
          .meta({
            description:
              'Specify the event message box (eMSG) value for ID3 timed metadata in your output. For more information, see ISO/IEC 23009-1:2022 section 5.10.3.3.4 Semantics. When you specify a value for ID3 Metadata Value, you must also set ID3 metadata (timedMetadata) to Passthrough.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'These settings relate to the fragmented MP4 container for the segments in your CMAF outputs.',
  })

export type CmfcSettingsSchema = z.infer<typeof CmfcSettingsSchema>

export const ContainerTypeSchema = z
  .enum(['F4V', 'ISMV', 'M2TS', 'M3U8', 'CMFC', 'MOV', 'MP4', 'MPD', 'MXF', 'WEBM', 'RAW'])
  .meta({
    description:
      'Container for this output. Some containers require a container settings object. If not specified, the default object will be created.',
  })

export type ContainerTypeSchema = z.infer<typeof ContainerTypeSchema>

export const F4vMoovPlacementSchema = z
  .enum(['PROGRESSIVE_DOWNLOAD', 'NORMAL'])
  .meta({
    description:
      'If set to PROGRESSIVE_DOWNLOAD, the MOOV atom is relocated to the beginning of the archive as required for progressive downloading. Otherwise it is placed normally at the end.',
  })

export type F4vMoovPlacementSchema = z.infer<typeof F4vMoovPlacementSchema>

export const F4vSettingsSchema = z
  .object({
    MoovPlacement: z
      .intersection(
        F4vMoovPlacementSchema,
        z
          .any()
          .meta({
            description:
              'If set to PROGRESSIVE_DOWNLOAD, the MOOV atom is relocated to the beginning of the archive as required for progressive downloading. Otherwise it is placed normally at the end.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Settings for F4v container' })

export type F4vSettingsSchema = z.infer<typeof F4vSettingsSchema>

export const M2tsAudioBufferModelSchema = z
  .enum(['DVB', 'ATSC'])
  .meta({ description: 'Selects between the DVB and ATSC buffer models for Dolby Digital audio.' })

export type M2tsAudioBufferModelSchema = z.infer<typeof M2tsAudioBufferModelSchema>

export const M2tsAudioDurationSchema = z
  .enum(['DEFAULT_CODEC_DURATION', 'MATCH_VIDEO_DURATION'])
  .meta({
    description:
      'Specify this setting only when your output will be consumed by a downstream repackaging workflow that is sensitive to very small duration differences between video and audio. For this situation, choose Match video duration (MATCH_VIDEO_DURATION). In all other cases, keep the default value, Default codec duration (DEFAULT_CODEC_DURATION). When you choose Match video duration, MediaConvert pads the output audio streams with silence or trims them to ensure that the total duration of each audio stream is at least as long as the total duration of the video stream. After padding or trimming, the audio stream duration is no more than one frame longer than the video stream. MediaConvert applies audio padding or trimming only to the end of the last segment of the output. For unsegmented outputs, MediaConvert adds padding only to the end of the file. When you keep the default value, any minor discrepancies between audio and video duration will depend on your output audio codec.',
  })

export type M2tsAudioDurationSchema = z.infer<typeof M2tsAudioDurationSchema>

export const IntegerMin32Max8182Schema = z.int().min(32).max(8182)

export type IntegerMin32Max8182Schema = z.infer<typeof IntegerMin32Max8182Schema>

export const ListOfIntegerMin32Max8182Schema = z.array(IntegerMin32Max8182Schema)

export type ListOfIntegerMin32Max8182Schema = z.infer<typeof ListOfIntegerMin32Max8182Schema>

export const M2tsBufferModelSchema = z
  .enum(['MULTIPLEX', 'NONE'])
  .meta({
    description:
      'Controls what buffer model to use for accurate interleaving. If set to MULTIPLEX, use multiplex buffer model. If set to NONE, this can lead to lower latency, but low-memory devices may not be able to play back the stream without interruptions.',
  })

export type M2tsBufferModelSchema = z.infer<typeof M2tsBufferModelSchema>

export const M2tsDataPtsControlSchema = z
  .enum(['AUTO', 'ALIGN_TO_VIDEO'])
  .meta({
    description:
      'If you select ALIGN_TO_VIDEO, MediaConvert writes captions and data packets with Presentation Timestamp (PTS) values greater than or equal to the first video packet PTS (MediaConvert drops captions and data packets with lesser PTS values). Keep the default value (AUTO) to allow all PTS values.',
  })

export type M2tsDataPtsControlSchema = z.infer<typeof M2tsDataPtsControlSchema>

export const StringMin1Max256Schema = z.string().min(1).max(256)

export type StringMin1Max256Schema = z.infer<typeof StringMin1Max256Schema>

export const IntegerMin25Max10000Schema = z.int().min(25).max(10000)

export type IntegerMin25Max10000Schema = z.infer<typeof IntegerMin25Max10000Schema>

export const DvbNitSettingsSchema = z
  .object({
    NetworkId: z
      .intersection(
        IntegerMin0Max65535Schema,
        z
          .any()
          .meta({
            description: 'The numeric value placed in the Network Information Table (NIT).',
          }),
      )
      .exactOptional(),
    NetworkName: z
      .intersection(
        StringMin1Max256Schema,
        z
          .any()
          .meta({
            description:
              'The network name text placed in the network_name_descriptor inside the Network Information Table. Maximum length is 256 characters.',
          }),
      )
      .exactOptional(),
    NitInterval: z
      .intersection(
        IntegerMin25Max10000Schema,
        z
          .any()
          .meta({
            description:
              'The number of milliseconds between instances of this table in the output transport stream.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Use these settings to insert a DVB Network Information Table (NIT) in the transport stream of this output. When you work directly in your JSON job specification, include this object only when your job has a transport stream output and the container settings contain the object M2tsSettings.',
  })

export type DvbNitSettingsSchema = z.infer<typeof DvbNitSettingsSchema>

export const OutputSdtSchema = z
  .enum(['SDT_FOLLOW', 'SDT_FOLLOW_IF_PRESENT', 'SDT_MANUAL', 'SDT_NONE'])
  .meta({
    description:
      'Selects method of inserting SDT information into output stream. "Follow input SDT" copies SDT information from input stream to output stream. "Follow input SDT if present" copies SDT information from input stream to output stream if SDT information is present in the input, otherwise it will fall back on the user-defined values. Enter "SDT Manually" means user will enter the SDT information. "No SDT" means output stream will not contain SDT information.',
  })

export type OutputSdtSchema = z.infer<typeof OutputSdtSchema>

export const IntegerMin25Max2000Schema = z.int().min(25).max(2000)

export type IntegerMin25Max2000Schema = z.infer<typeof IntegerMin25Max2000Schema>

export const DvbSdtSettingsSchema = z
  .object({
    OutputSdt: z
      .intersection(
        OutputSdtSchema,
        z
          .any()
          .meta({
            description:
              'Selects method of inserting SDT information into output stream. "Follow input SDT" copies SDT information from input stream to output stream. "Follow input SDT if present" copies SDT information from input stream to output stream if SDT information is present in the input, otherwise it will fall back on the user-defined values. Enter "SDT Manually" means user will enter the SDT information. "No SDT" means output stream will not contain SDT information.',
          }),
      )
      .exactOptional(),
    SdtInterval: z
      .intersection(
        IntegerMin25Max2000Schema,
        z
          .any()
          .meta({
            description:
              'The number of milliseconds between instances of this table in the output transport stream.',
          }),
      )
      .exactOptional(),
    ServiceName: z
      .intersection(
        StringMin1Max256Schema,
        z
          .any()
          .meta({
            description:
              'The service name placed in the service_descriptor in the Service Description Table. Maximum length is 256 characters.',
          }),
      )
      .exactOptional(),
    ServiceProviderName: z
      .intersection(
        StringMin1Max256Schema,
        z
          .any()
          .meta({
            description:
              'The service provider name placed in the service_descriptor in the Service Description Table. Maximum length is 256 characters.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Use these settings to insert a DVB Service Description Table (SDT) in the transport stream of this output. When you work directly in your JSON job specification, include this object only when your job has a transport stream output and the container settings contain the object M2tsSettings.',
  })

export type DvbSdtSettingsSchema = z.infer<typeof DvbSdtSettingsSchema>

export const IntegerMin1000Max30000Schema = z.int().min(1000).max(30000)

export type IntegerMin1000Max30000Schema = z.infer<typeof IntegerMin1000Max30000Schema>

export const DvbTdtSettingsSchema = z
  .object({
    TdtInterval: z
      .intersection(
        IntegerMin1000Max30000Schema,
        z
          .any()
          .meta({
            description:
              'The number of milliseconds between instances of this table in the output transport stream.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Use these settings to insert a DVB Time and Date Table (TDT) in the transport stream of this output. When you work directly in your JSON job specification, include this object only when your job has a transport stream output and the container settings contain the object M2tsSettings.',
  })

export type DvbTdtSettingsSchema = z.infer<typeof DvbTdtSettingsSchema>

export const M2tsEbpAudioIntervalSchema = z
  .enum(['VIDEO_AND_FIXED_INTERVALS', 'VIDEO_INTERVAL'])
  .meta({
    description:
      'When set to VIDEO_AND_FIXED_INTERVALS, audio EBP markers will be added to partitions 3 and 4. The interval between these additional markers will be fixed, and will be slightly shorter than the video EBP marker interval. When set to VIDEO_INTERVAL, these additional markers will not be inserted. Only applicable when EBP segmentation markers are is selected (segmentationMarkers is EBP or EBP_LEGACY).',
  })

export type M2tsEbpAudioIntervalSchema = z.infer<typeof M2tsEbpAudioIntervalSchema>

export const M2tsEbpPlacementSchema = z
  .enum(['VIDEO_AND_AUDIO_PIDS', 'VIDEO_PID'])
  .meta({
    description:
      'Selects which PIDs to place EBP markers on. They can either be placed only on the video PID, or on both the video PID and all audio PIDs. Only applicable when EBP segmentation markers are is selected (segmentationMarkers is EBP or EBP_LEGACY).',
  })

export type M2tsEbpPlacementSchema = z.infer<typeof M2tsEbpPlacementSchema>

export const M2tsEsRateInPesSchema = z
  .enum(['INCLUDE', 'EXCLUDE'])
  .meta({ description: 'Controls whether to include the ES Rate field in the PES header.' })

export type M2tsEsRateInPesSchema = z.infer<typeof M2tsEsRateInPesSchema>

export const M2tsForceTsVideoEbpOrderSchema = z
  .enum(['FORCE', 'DEFAULT'])
  .meta({
    description:
      'Keep the default value (DEFAULT) unless you know that your audio EBP markers are incorrectly appearing before your video EBP markers. To correct this problem, set this value to Force (FORCE).',
  })

export type M2tsForceTsVideoEbpOrderSchema = z.infer<typeof M2tsForceTsVideoEbpOrderSchema>

export const M2tsKlvMetadataSchema = z
  .enum(['PASSTHROUGH', 'NONE'])
  .meta({
    description:
      'To include key-length-value metadata in this output: Set KLV metadata insertion to Passthrough. MediaConvert reads KLV metadata present in your input and passes it through to the output transport stream. To exclude this KLV metadata: Set KLV metadata insertion to None or leave blank.',
  })

export type M2tsKlvMetadataSchema = z.infer<typeof M2tsKlvMetadataSchema>

export const IntegerMin0Max500Schema = z.int().min(0).max(500)

export type IntegerMin0Max500Schema = z.infer<typeof IntegerMin0Max500Schema>

export const IntegerMin0Max10000Schema = z.int().min(0).max(10000)

export type IntegerMin0Max10000Schema = z.infer<typeof IntegerMin0Max10000Schema>

export const M2tsNielsenId3Schema = z
  .enum(['INSERT', 'NONE'])
  .meta({
    description:
      'If INSERT, Nielsen inaudible tones for media tracking will be detected in the input audio and an equivalent ID3 tag will be inserted in the output.',
  })

export type M2tsNielsenId3Schema = z.infer<typeof M2tsNielsenId3Schema>

export const IntegerMin0Max1000Schema = z.int().min(0).max(1000)

export type IntegerMin0Max1000Schema = z.infer<typeof IntegerMin0Max1000Schema>

export const M2tsPcrControlSchema = z
  .enum(['PCR_EVERY_PES_PACKET', 'CONFIGURED_PCR_PERIOD'])
  .meta({
    description:
      'When set to PCR_EVERY_PES_PACKET, a Program Clock Reference value is inserted for every Packetized Elementary Stream (PES) header. This is effective only when the PCR PID is the same as the video or audio elementary stream.',
  })

export type M2tsPcrControlSchema = z.infer<typeof M2tsPcrControlSchema>

export const M2tsRateModeSchema = z
  .enum(['VBR', 'CBR'])
  .meta({
    description:
      'When set to CBR, inserts null packets into transport stream to fill specified bitrate. When set to VBR, the bitrate setting acts as the maximum bitrate, but the output will not be padded up to that bitrate.',
  })

export type M2tsRateModeSchema = z.infer<typeof M2tsRateModeSchema>

export const M2tsScte35EsamSchema = z
  .object({
    Scte35EsamPid: z
      .intersection(
        IntegerMin32Max8182Schema,
        z
          .any()
          .meta({
            description:
              'Packet Identifier (PID) of the SCTE-35 stream in the transport stream generated by ESAM.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Settings for SCTE-35 signals from ESAM. Include this in your job settings to put SCTE-35 markers in your HLS and transport stream outputs at the insertion points that you specify in an ESAM XML document. Provide the document in the setting SCC XML (sccXml).',
  })

export type M2tsScte35EsamSchema = z.infer<typeof M2tsScte35EsamSchema>

export const M2tsScte35SourceSchema = z
  .enum(['PASSTHROUGH', 'NONE'])
  .meta({
    description:
      "For SCTE-35 markers from your input-- Choose Passthrough (PASSTHROUGH) if you want SCTE-35 markers that appear in your input to also appear in this output. Choose None (NONE) if you don't want SCTE-35 markers in this output. For SCTE-35 markers from an ESAM XML document-- Choose None (NONE). Also provide the ESAM XML as a string in the setting Signal processing notification XML (sccXml). Also enable ESAM SCTE-35 (include the property scte35Esam).",
  })

export type M2tsScte35SourceSchema = z.infer<typeof M2tsScte35SourceSchema>

export const M2tsSegmentationMarkersSchema = z
  .enum(['NONE', 'RAI_SEGSTART', 'RAI_ADAPT', 'PSI_SEGSTART', 'EBP', 'EBP_LEGACY'])
  .meta({
    description:
      'Inserts segmentation markers at each segmentation_time period. rai_segstart sets the Random Access Indicator bit in the adaptation field. rai_adapt sets the RAI bit and adds the current timecode in the private data bytes. psi_segstart inserts PAT and PMT tables at the start of segments. ebp adds Encoder Boundary Point information to the adaptation field as per OpenCable specification OC-SP-EBP-I01-130118. ebp_legacy adds Encoder Boundary Point information to the adaptation field using a legacy proprietary format.',
  })

export type M2tsSegmentationMarkersSchema = z.infer<typeof M2tsSegmentationMarkersSchema>

export const M2tsSegmentationStyleSchema = z
  .enum(['MAINTAIN_CADENCE', 'RESET_CADENCE'])
  .meta({
    description:
      'The segmentation style parameter controls how segmentation markers are inserted into the transport stream. With avails, it is possible that segments may be truncated, which can influence where future segmentation markers are inserted. When a segmentation style of "reset_cadence" is selected and a segment is truncated due to an avail, we will reset the segmentation cadence. This means the subsequent segment will have a duration of of $segmentation_time seconds. When a segmentation style of "maintain_cadence" is selected and a segment is truncated due to an avail, we will not reset the segmentation cadence. This means the subsequent segment will likely be truncated as well. However, all segments after that will have a duration of $segmentation_time seconds. Note that EBP lookahead is a slight exception to this rule.',
  })

export type M2tsSegmentationStyleSchema = z.infer<typeof M2tsSegmentationStyleSchema>

export const M2tsSettingsSchema = z
  .object({
    AudioBufferModel: z
      .intersection(
        M2tsAudioBufferModelSchema,
        z
          .any()
          .meta({
            description: 'Selects between the DVB and ATSC buffer models for Dolby Digital audio.',
          }),
      )
      .exactOptional(),
    AudioDuration: z
      .intersection(
        M2tsAudioDurationSchema,
        z
          .any()
          .meta({
            description:
              'Specify this setting only when your output will be consumed by a downstream repackaging workflow that is sensitive to very small duration differences between video and audio. For this situation, choose Match video duration (MATCH_VIDEO_DURATION). In all other cases, keep the default value, Default codec duration (DEFAULT_CODEC_DURATION). When you choose Match video duration, MediaConvert pads the output audio streams with silence or trims them to ensure that the total duration of each audio stream is at least as long as the total duration of the video stream. After padding or trimming, the audio stream duration is no more than one frame longer than the video stream. MediaConvert applies audio padding or trimming only to the end of the last segment of the output. For unsegmented outputs, MediaConvert adds padding only to the end of the file. When you keep the default value, any minor discrepancies between audio and video duration will depend on your output audio codec.',
          }),
      )
      .exactOptional(),
    AudioFramesPerPes: z
      .intersection(
        IntegerMin0Max2147483647Schema,
        z.any().meta({ description: 'The number of audio frames to insert for each PES packet.' }),
      )
      .exactOptional(),
    AudioPids: z
      .intersection(
        ListOfIntegerMin32Max8182Schema,
        z
          .any()
          .meta({
            description:
              'Specify the packet identifiers (PIDs) for any elementary audio streams you include in this output. Specify multiple PIDs as a JSON array. Default is the range 482-492.',
          }),
      )
      .exactOptional(),
    Bitrate: z
      .intersection(
        IntegerMin0Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Specify the output bitrate of the transport stream in bits per second. Setting to 0 lets the muxer automatically determine the appropriate bitrate. Other common values are 3750000, 7500000, and 15000000.',
          }),
      )
      .exactOptional(),
    BufferModel: z
      .intersection(
        M2tsBufferModelSchema,
        z
          .any()
          .meta({
            description:
              'Controls what buffer model to use for accurate interleaving. If set to MULTIPLEX, use multiplex buffer model. If set to NONE, this can lead to lower latency, but low-memory devices may not be able to play back the stream without interruptions.',
          }),
      )
      .exactOptional(),
    DataPTSControl: z
      .intersection(
        M2tsDataPtsControlSchema,
        z
          .any()
          .meta({
            description:
              'If you select ALIGN_TO_VIDEO, MediaConvert writes captions and data packets with Presentation Timestamp (PTS) values greater than or equal to the first video packet PTS (MediaConvert drops captions and data packets with lesser PTS values). Keep the default value (AUTO) to allow all PTS values.',
          }),
      )
      .exactOptional(),
    DvbNitSettings: z
      .intersection(
        DvbNitSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Use these settings to insert a DVB Network Information Table (NIT) in the transport stream of this output. When you work directly in your JSON job specification, include this object only when your job has a transport stream output and the container settings contain the object M2tsSettings.',
          }),
      )
      .exactOptional(),
    DvbSdtSettings: z
      .intersection(
        DvbSdtSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Use these settings to insert a DVB Service Description Table (SDT) in the transport stream of this output. When you work directly in your JSON job specification, include this object only when your job has a transport stream output and the container settings contain the object M2tsSettings.',
          }),
      )
      .exactOptional(),
    DvbSubPids: z
      .intersection(
        ListOfIntegerMin32Max8182Schema,
        z
          .any()
          .meta({
            description:
              'Specify the packet identifiers (PIDs) for DVB subtitle data included in this output. Specify multiple PIDs as a JSON array. Default is the range 460-479.',
          }),
      )
      .exactOptional(),
    DvbTdtSettings: z
      .intersection(
        DvbTdtSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Use these settings to insert a DVB Time and Date Table (TDT) in the transport stream of this output. When you work directly in your JSON job specification, include this object only when your job has a transport stream output and the container settings contain the object M2tsSettings.',
          }),
      )
      .exactOptional(),
    DvbTeletextPid: z
      .intersection(
        IntegerMin32Max8182Schema,
        z
          .any()
          .meta({
            description:
              'Specify the packet identifier (PID) for DVB teletext data you include in this output. Default is 499.',
          }),
      )
      .exactOptional(),
    EbpAudioInterval: z
      .intersection(
        M2tsEbpAudioIntervalSchema,
        z
          .any()
          .meta({
            description:
              'When set to VIDEO_AND_FIXED_INTERVALS, audio EBP markers will be added to partitions 3 and 4. The interval between these additional markers will be fixed, and will be slightly shorter than the video EBP marker interval. When set to VIDEO_INTERVAL, these additional markers will not be inserted. Only applicable when EBP segmentation markers are is selected (segmentationMarkers is EBP or EBP_LEGACY).',
          }),
      )
      .exactOptional(),
    EbpPlacement: z
      .intersection(
        M2tsEbpPlacementSchema,
        z
          .any()
          .meta({
            description:
              'Selects which PIDs to place EBP markers on. They can either be placed only on the video PID, or on both the video PID and all audio PIDs. Only applicable when EBP segmentation markers are is selected (segmentationMarkers is EBP or EBP_LEGACY).',
          }),
      )
      .exactOptional(),
    EsRateInPes: z
      .intersection(
        M2tsEsRateInPesSchema,
        z
          .any()
          .meta({
            description: 'Controls whether to include the ES Rate field in the PES header.',
          }),
      )
      .exactOptional(),
    ForceTsVideoEbpOrder: z
      .intersection(
        M2tsForceTsVideoEbpOrderSchema,
        z
          .any()
          .meta({
            description:
              'Keep the default value (DEFAULT) unless you know that your audio EBP markers are incorrectly appearing before your video EBP markers. To correct this problem, set this value to Force (FORCE).',
          }),
      )
      .exactOptional(),
    FragmentTime: z
      .intersection(
        DoubleMin0Schema,
        z
          .any()
          .meta({
            description: 'The length, in seconds, of each fragment. Only used with EBP markers.',
          }),
      )
      .exactOptional(),
    KlvMetadata: z
      .intersection(
        M2tsKlvMetadataSchema,
        z
          .any()
          .meta({
            description:
              'To include key-length-value metadata in this output: Set KLV metadata insertion to Passthrough. MediaConvert reads KLV metadata present in your input and passes it through to the output transport stream. To exclude this KLV metadata: Set KLV metadata insertion to None or leave blank.',
          }),
      )
      .exactOptional(),
    MaxPcrInterval: z
      .intersection(
        IntegerMin0Max500Schema,
        z
          .any()
          .meta({
            description:
              'Specify the maximum time, in milliseconds, between Program Clock References (PCRs) inserted into the transport stream.',
          }),
      )
      .exactOptional(),
    MinEbpInterval: z
      .intersection(
        IntegerMin0Max10000Schema,
        z
          .any()
          .meta({
            description:
              'When set, enforces that Encoder Boundary Points do not come within the specified time interval of each other by looking ahead at input video. If another EBP is going to come in within the specified time interval, the current EBP is not emitted, and the segment is "stretched" to the next marker. The lookahead value does not add latency to the system. The Live Event must be configured elsewhere to create sufficient latency to make the lookahead accurate.',
          }),
      )
      .exactOptional(),
    NielsenId3: z
      .intersection(
        M2tsNielsenId3Schema,
        z
          .any()
          .meta({
            description:
              'If INSERT, Nielsen inaudible tones for media tracking will be detected in the input audio and an equivalent ID3 tag will be inserted in the output.',
          }),
      )
      .exactOptional(),
    NullPacketBitrate: z
      .intersection(
        DoubleMin0Schema,
        z
          .any()
          .meta({
            description:
              'Value in bits per second of extra null packets to insert into the transport stream. This can be used if a downstream encryption system requires periodic null packets.',
          }),
      )
      .exactOptional(),
    PatInterval: z
      .intersection(
        IntegerMin0Max1000Schema,
        z
          .any()
          .meta({
            description:
              'The number of milliseconds between instances of this table in the output transport stream.',
          }),
      )
      .exactOptional(),
    PcrControl: z
      .intersection(
        M2tsPcrControlSchema,
        z
          .any()
          .meta({
            description:
              'When set to PCR_EVERY_PES_PACKET, a Program Clock Reference value is inserted for every Packetized Elementary Stream (PES) header. This is effective only when the PCR PID is the same as the video or audio elementary stream.',
          }),
      )
      .exactOptional(),
    PcrPid: z
      .intersection(
        IntegerMin32Max8182Schema,
        z
          .any()
          .meta({
            description:
              'Specify the packet identifier (PID) for the program clock reference (PCR) in this output. If you do not specify a value, the service will use the value for Video PID (VideoPid).',
          }),
      )
      .exactOptional(),
    PmtInterval: z
      .intersection(
        IntegerMin0Max1000Schema,
        z
          .any()
          .meta({
            description:
              'Specify the number of milliseconds between instances of the program map table (PMT) in the output transport stream.',
          }),
      )
      .exactOptional(),
    PmtPid: z
      .intersection(
        IntegerMin32Max8182Schema,
        z
          .any()
          .meta({
            description:
              'Specify the packet identifier (PID) for the program map table (PMT) itself. Default is 480.',
          }),
      )
      .exactOptional(),
    PrivateMetadataPid: z
      .intersection(
        IntegerMin32Max8182Schema,
        z
          .any()
          .meta({
            description:
              'Specify the packet identifier (PID) of the private metadata stream. Default is 503.',
          }),
      )
      .exactOptional(),
    ProgramNumber: z
      .intersection(
        IntegerMin0Max65535Schema,
        z
          .any()
          .meta({
            description:
              'Use Program number (programNumber) to specify the program number used in the program map table (PMT) for this output. Default is 1. Program numbers and program map tables are parts of MPEG-2 transport stream containers, used for organizing data.',
          }),
      )
      .exactOptional(),
    RateMode: z
      .intersection(
        M2tsRateModeSchema,
        z
          .any()
          .meta({
            description:
              'When set to CBR, inserts null packets into transport stream to fill specified bitrate. When set to VBR, the bitrate setting acts as the maximum bitrate, but the output will not be padded up to that bitrate.',
          }),
      )
      .exactOptional(),
    Scte35Esam: z
      .intersection(
        M2tsScte35EsamSchema,
        z
          .any()
          .meta({
            description:
              'Include this in your job settings to put SCTE-35 markers in your HLS and transport stream outputs at the insertion points that you specify in an ESAM XML document. Provide the document in the setting SCC XML (sccXml).',
          }),
      )
      .exactOptional(),
    Scte35Pid: z
      .intersection(
        IntegerMin32Max8182Schema,
        z
          .any()
          .meta({
            description:
              'Specify the packet identifier (PID) of the SCTE-35 stream in the transport stream.',
          }),
      )
      .exactOptional(),
    Scte35Source: z
      .intersection(
        M2tsScte35SourceSchema,
        z
          .any()
          .meta({
            description:
              "For SCTE-35 markers from your input-- Choose Passthrough (PASSTHROUGH) if you want SCTE-35 markers that appear in your input to also appear in this output. Choose None (NONE) if you don't want SCTE-35 markers in this output. For SCTE-35 markers from an ESAM XML document-- Choose None (NONE). Also provide the ESAM XML as a string in the setting Signal processing notification XML (sccXml). Also enable ESAM SCTE-35 (include the property scte35Esam).",
          }),
      )
      .exactOptional(),
    SegmentationMarkers: z
      .intersection(
        M2tsSegmentationMarkersSchema,
        z
          .any()
          .meta({
            description:
              'Inserts segmentation markers at each segmentation_time period. rai_segstart sets the Random Access Indicator bit in the adaptation field. rai_adapt sets the RAI bit and adds the current timecode in the private data bytes. psi_segstart inserts PAT and PMT tables at the start of segments. ebp adds Encoder Boundary Point information to the adaptation field as per OpenCable specification OC-SP-EBP-I01-130118. ebp_legacy adds Encoder Boundary Point information to the adaptation field using a legacy proprietary format.',
          }),
      )
      .exactOptional(),
    SegmentationStyle: z
      .intersection(
        M2tsSegmentationStyleSchema,
        z
          .any()
          .meta({
            description:
              'The segmentation style parameter controls how segmentation markers are inserted into the transport stream. With avails, it is possible that segments may be truncated, which can influence where future segmentation markers are inserted. When a segmentation style of "reset_cadence" is selected and a segment is truncated due to an avail, we will reset the segmentation cadence. This means the subsequent segment will have a duration of of $segmentation_time seconds. When a segmentation style of "maintain_cadence" is selected and a segment is truncated due to an avail, we will not reset the segmentation cadence. This means the subsequent segment will likely be truncated as well. However, all segments after that will have a duration of $segmentation_time seconds. Note that EBP lookahead is a slight exception to this rule.',
          }),
      )
      .exactOptional(),
    SegmentationTime: z
      .intersection(
        DoubleMin0Schema,
        z
          .any()
          .meta({
            description:
              'Specify the length, in seconds, of each segment. Required unless markers is set to _none_.',
          }),
      )
      .exactOptional(),
    TimedMetadataPid: z
      .intersection(
        IntegerMin32Max8182Schema,
        z
          .any()
          .meta({
            description:
              'Packet Identifier (PID) of the ID3 metadata stream in the transport stream.',
          }),
      )
      .exactOptional(),
    TransportStreamId: z
      .intersection(
        IntegerMin0Max65535Schema,
        z
          .any()
          .meta({
            description:
              'Specify the ID for the transport stream itself in the program map table for this output. Transport stream IDs and program map tables are parts of MPEG-2 transport stream containers, used for organizing data.',
          }),
      )
      .exactOptional(),
    VideoPid: z
      .intersection(
        IntegerMin32Max8182Schema,
        z
          .any()
          .meta({
            description:
              'Specify the packet identifier (PID) of the elementary video stream in the transport stream.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "MPEG-2 TS container settings. These apply to outputs in a File output group when the output's container (ContainerType) is MPEG-2 Transport Stream (M2TS). In these assets, data is organized by the program map table (PMT). Each transport stream program contains subsets of data, including audio, video, and metadata. Each of these subsets of data has a numerical label called a packet identifier (PID). Each transport stream program corresponds to one MediaConvert output. The PMT lists the types of data in a program along with their PID. Downstream systems and players use the program map table to look up the PID for each type of data it accesses and then uses the PIDs to locate specific data within the asset.",
  })

export type M2tsSettingsSchema = z.infer<typeof M2tsSettingsSchema>

export const M3u8AudioDurationSchema = z
  .enum(['DEFAULT_CODEC_DURATION', 'MATCH_VIDEO_DURATION'])
  .meta({
    description:
      'Specify this setting only when your output will be consumed by a downstream repackaging workflow that is sensitive to very small duration differences between video and audio. For this situation, choose Match video duration (MATCH_VIDEO_DURATION). In all other cases, keep the default value, Default codec duration (DEFAULT_CODEC_DURATION). When you choose Match video duration, MediaConvert pads the output audio streams with silence or trims them to ensure that the total duration of each audio stream is at least as long as the total duration of the video stream. After padding or trimming, the audio stream duration is no more than one frame longer than the video stream. MediaConvert applies audio padding or trimming only to the end of the last segment of the output. For unsegmented outputs, MediaConvert adds padding only to the end of the file. When you keep the default value, any minor discrepancies between audio and video duration will depend on your output audio codec.',
  })

export type M3u8AudioDurationSchema = z.infer<typeof M3u8AudioDurationSchema>

export const M3u8DataPtsControlSchema = z
  .enum(['AUTO', 'ALIGN_TO_VIDEO'])
  .meta({
    description:
      'If you select ALIGN_TO_VIDEO, MediaConvert writes captions and data packets with Presentation Timestamp (PTS) values greater than or equal to the first video packet PTS (MediaConvert drops captions and data packets with lesser PTS values). Keep the default value (AUTO) to allow all PTS values.',
  })

export type M3u8DataPtsControlSchema = z.infer<typeof M3u8DataPtsControlSchema>

export const M3u8NielsenId3Schema = z
  .enum(['INSERT', 'NONE'])
  .meta({
    description:
      'If INSERT, Nielsen inaudible tones for media tracking will be detected in the input audio and an equivalent ID3 tag will be inserted in the output.',
  })

export type M3u8NielsenId3Schema = z.infer<typeof M3u8NielsenId3Schema>

export const M3u8PcrControlSchema = z
  .enum(['PCR_EVERY_PES_PACKET', 'CONFIGURED_PCR_PERIOD'])
  .meta({
    description:
      'When set to PCR_EVERY_PES_PACKET a Program Clock Reference value is inserted for every Packetized Elementary Stream (PES) header. This parameter is effective only when the PCR PID is the same as the video or audio elementary stream.',
  })

export type M3u8PcrControlSchema = z.infer<typeof M3u8PcrControlSchema>

export const M3u8Scte35SourceSchema = z
  .enum(['PASSTHROUGH', 'NONE'])
  .meta({
    description:
      "For SCTE-35 markers from your input-- Choose Passthrough (PASSTHROUGH) if you want SCTE-35 markers that appear in your input to also appear in this output. Choose None (NONE) if you don't want SCTE-35 markers in this output. For SCTE-35 markers from an ESAM XML document-- Choose None (NONE) if you don't want manifest conditioning. Choose Passthrough (PASSTHROUGH) and choose Ad markers (adMarkers) if you do want manifest conditioning. In both cases, also provide the ESAM XML as a string in the setting Signal processing notification XML (sccXml).",
  })

export type M3u8Scte35SourceSchema = z.infer<typeof M3u8Scte35SourceSchema>

export const TimedMetadataSchema = z
  .enum(['PASSTHROUGH', 'NONE'])
  .meta({
    description:
      'Set ID3 metadata (timedMetadata) to Passthrough (PASSTHROUGH) to include ID3 metadata in this output. This includes ID3 metadata from the following features: ID3 timestamp period (timedMetadataId3Period), and Custom ID3 metadata inserter (timedMetadataInsertion). To exclude this ID3 metadata in this output: set ID3 metadata to None (NONE) or leave blank.',
  })

export type TimedMetadataSchema = z.infer<typeof TimedMetadataSchema>

export const M3u8SettingsSchema = z
  .object({
    AudioDuration: z
      .intersection(
        M3u8AudioDurationSchema,
        z
          .any()
          .meta({
            description:
              'Specify this setting only when your output will be consumed by a downstream repackaging workflow that is sensitive to very small duration differences between video and audio. For this situation, choose Match video duration (MATCH_VIDEO_DURATION). In all other cases, keep the default value, Default codec duration (DEFAULT_CODEC_DURATION). When you choose Match video duration, MediaConvert pads the output audio streams with silence or trims them to ensure that the total duration of each audio stream is at least as long as the total duration of the video stream. After padding or trimming, the audio stream duration is no more than one frame longer than the video stream. MediaConvert applies audio padding or trimming only to the end of the last segment of the output. For unsegmented outputs, MediaConvert adds padding only to the end of the file. When you keep the default value, any minor discrepancies between audio and video duration will depend on your output audio codec.',
          }),
      )
      .exactOptional(),
    AudioFramesPerPes: z
      .intersection(
        IntegerMin0Max2147483647Schema,
        z.any().meta({ description: 'The number of audio frames to insert for each PES packet.' }),
      )
      .exactOptional(),
    AudioPids: z
      .intersection(
        ListOfIntegerMin32Max8182Schema,
        z
          .any()
          .meta({
            description:
              'Packet Identifier (PID) of the elementary audio stream(s) in the transport stream. Multiple values are accepted, and can be entered in ranges and/or by comma separation.',
          }),
      )
      .exactOptional(),
    DataPTSControl: z
      .intersection(
        M3u8DataPtsControlSchema,
        z
          .any()
          .meta({
            description:
              'If you select ALIGN_TO_VIDEO, MediaConvert writes captions and data packets with Presentation Timestamp (PTS) values greater than or equal to the first video packet PTS (MediaConvert drops captions and data packets with lesser PTS values). Keep the default value (AUTO) to allow all PTS values.',
          }),
      )
      .exactOptional(),
    MaxPcrInterval: z
      .intersection(
        IntegerMin0Max500Schema,
        z
          .any()
          .meta({
            description:
              'Specify the maximum time, in milliseconds, between Program Clock References (PCRs) inserted into the transport stream.',
          }),
      )
      .exactOptional(),
    NielsenId3: z
      .intersection(
        M3u8NielsenId3Schema,
        z
          .any()
          .meta({
            description:
              'If INSERT, Nielsen inaudible tones for media tracking will be detected in the input audio and an equivalent ID3 tag will be inserted in the output.',
          }),
      )
      .exactOptional(),
    PatInterval: z
      .intersection(
        IntegerMin0Max1000Schema,
        z
          .any()
          .meta({
            description:
              'The number of milliseconds between instances of this table in the output transport stream.',
          }),
      )
      .exactOptional(),
    PcrControl: z
      .intersection(
        M3u8PcrControlSchema,
        z
          .any()
          .meta({
            description:
              'When set to PCR_EVERY_PES_PACKET a Program Clock Reference value is inserted for every Packetized Elementary Stream (PES) header. This parameter is effective only when the PCR PID is the same as the video or audio elementary stream.',
          }),
      )
      .exactOptional(),
    PcrPid: z
      .intersection(
        IntegerMin32Max8182Schema,
        z
          .any()
          .meta({
            description:
              'Packet Identifier (PID) of the Program Clock Reference (PCR) in the transport stream. When no value is given, the encoder will assign the same value as the Video PID.',
          }),
      )
      .exactOptional(),
    PmtInterval: z
      .intersection(
        IntegerMin0Max1000Schema,
        z
          .any()
          .meta({
            description:
              'The number of milliseconds between instances of this table in the output transport stream.',
          }),
      )
      .exactOptional(),
    PmtPid: z
      .intersection(
        IntegerMin32Max8182Schema,
        z
          .any()
          .meta({
            description:
              'Packet Identifier (PID) for the Program Map Table (PMT) in the transport stream.',
          }),
      )
      .exactOptional(),
    PrivateMetadataPid: z
      .intersection(
        IntegerMin32Max8182Schema,
        z
          .any()
          .meta({
            description:
              'Packet Identifier (PID) of the private metadata stream in the transport stream.',
          }),
      )
      .exactOptional(),
    ProgramNumber: z
      .intersection(
        IntegerMin0Max65535Schema,
        z
          .any()
          .meta({ description: 'The value of the program number field in the Program Map Table.' }),
      )
      .exactOptional(),
    Scte35Pid: z
      .intersection(
        IntegerMin32Max8182Schema,
        z
          .any()
          .meta({
            description: 'Packet Identifier (PID) of the SCTE-35 stream in the transport stream.',
          }),
      )
      .exactOptional(),
    Scte35Source: z
      .intersection(
        M3u8Scte35SourceSchema,
        z
          .any()
          .meta({
            description:
              "For SCTE-35 markers from your input-- Choose Passthrough (PASSTHROUGH) if you want SCTE-35 markers that appear in your input to also appear in this output. Choose None (NONE) if you don't want SCTE-35 markers in this output. For SCTE-35 markers from an ESAM XML document-- Choose None (NONE) if you don't want manifest conditioning. Choose Passthrough (PASSTHROUGH) and choose Ad markers (adMarkers) if you do want manifest conditioning. In both cases, also provide the ESAM XML as a string in the setting Signal processing notification XML (sccXml).",
          }),
      )
      .exactOptional(),
    TimedMetadata: z
      .intersection(
        TimedMetadataSchema,
        z
          .any()
          .meta({
            description:
              'Set ID3 metadata (timedMetadata) to Passthrough (PASSTHROUGH) to include ID3 metadata in this output. This includes ID3 metadata from the following features: ID3 timestamp period (timedMetadataId3Period), and Custom ID3 metadata inserter (timedMetadataInsertion). To exclude this ID3 metadata in this output: set ID3 metadata to None (NONE) or leave blank.',
          }),
      )
      .exactOptional(),
    TimedMetadataPid: z
      .intersection(
        IntegerMin32Max8182Schema,
        z
          .any()
          .meta({
            description:
              'Packet Identifier (PID) of the ID3 metadata stream in the transport stream.',
          }),
      )
      .exactOptional(),
    TransportStreamId: z
      .intersection(
        IntegerMin0Max65535Schema,
        z
          .any()
          .meta({
            description: 'The value of the transport stream ID field in the Program Map Table.',
          }),
      )
      .exactOptional(),
    VideoPid: z
      .intersection(
        IntegerMin32Max8182Schema,
        z
          .any()
          .meta({
            description:
              'Packet Identifier (PID) of the elementary video stream in the transport stream.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'These settings relate to the MPEG-2 transport stream (MPEG2-TS) container for the MPEG2-TS segments in your HLS outputs.',
  })

export type M3u8SettingsSchema = z.infer<typeof M3u8SettingsSchema>

export const MovClapAtomSchema = z
  .enum(['INCLUDE', 'EXCLUDE'])
  .meta({
    description: "When enabled, include 'clap' atom if appropriate for the video output settings.",
  })

export type MovClapAtomSchema = z.infer<typeof MovClapAtomSchema>

export const MovCslgAtomSchema = z
  .enum(['INCLUDE', 'EXCLUDE'])
  .meta({
    description:
      "When enabled, file composition times will start at zero, composition times in the 'ctts' (composition time to sample) box for B-frames will be negative, and a 'cslg' (composition shift least greatest) box will be included per 14496-1 amendment 1. This improves compatibility with Apple players and tools.",
  })

export type MovCslgAtomSchema = z.infer<typeof MovCslgAtomSchema>

export const MovMpeg2FourCCControlSchema = z
  .enum(['XDCAM', 'MPEG'])
  .meta({
    description:
      'When set to XDCAM, writes MPEG2 video streams into the QuickTime file using XDCAM fourcc codes. This increases compatibility with Apple editors and players, but may decrease compatibility with other players. Only applicable when the video codec is MPEG2.',
  })

export type MovMpeg2FourCCControlSchema = z.infer<typeof MovMpeg2FourCCControlSchema>

export const MovPaddingControlSchema = z
  .enum(['OMNEON', 'NONE'])
  .meta({
    description:
      "Unless you need Omneon compatibility: Keep the default value, None. To make this output compatible with Omneon: Choose Omneon. When you do, MediaConvert increases the length of the 'elst' edit list atom. Note that this might cause file rejections when a recipient of the output file doesn't expect this extra padding.",
  })

export type MovPaddingControlSchema = z.infer<typeof MovPaddingControlSchema>

export const MovReferenceSchema = z
  .enum(['SELF_CONTAINED', 'EXTERNAL'])
  .meta({ description: 'Always keep the default value (SELF_CONTAINED) for this setting.' })

export type MovReferenceSchema = z.infer<typeof MovReferenceSchema>

export const MovSettingsSchema = z
  .object({
    ClapAtom: z
      .intersection(
        MovClapAtomSchema,
        z
          .any()
          .meta({
            description:
              "When enabled, include 'clap' atom if appropriate for the video output settings.",
          }),
      )
      .exactOptional(),
    CslgAtom: z
      .intersection(
        MovCslgAtomSchema,
        z
          .any()
          .meta({
            description:
              "When enabled, file composition times will start at zero, composition times in the 'ctts' (composition time to sample) box for B-frames will be negative, and a 'cslg' (composition shift least greatest) box will be included per 14496-1 amendment 1. This improves compatibility with Apple players and tools.",
          }),
      )
      .exactOptional(),
    Mpeg2FourCCControl: z
      .intersection(
        MovMpeg2FourCCControlSchema,
        z
          .any()
          .meta({
            description:
              'When set to XDCAM, writes MPEG2 video streams into the QuickTime file using XDCAM fourcc codes. This increases compatibility with Apple editors and players, but may decrease compatibility with other players. Only applicable when the video codec is MPEG2.',
          }),
      )
      .exactOptional(),
    PaddingControl: z
      .intersection(
        MovPaddingControlSchema,
        z
          .any()
          .meta({
            description:
              "Unless you need Omneon compatibility: Keep the default value, None. To make this output compatible with Omneon: Choose Omneon. When you do, MediaConvert increases the length of the 'elst' edit list atom. Note that this might cause file rejections when a recipient of the output file doesn't expect this extra padding.",
          }),
      )
      .exactOptional(),
    Reference: z
      .intersection(
        MovReferenceSchema,
        z
          .any()
          .meta({
            description: 'Always keep the default value (SELF_CONTAINED) for this setting.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'These settings relate to your QuickTime MOV output container.' })

export type MovSettingsSchema = z.infer<typeof MovSettingsSchema>

export const Mp4CslgAtomSchema = z
  .enum(['INCLUDE', 'EXCLUDE'])
  .meta({
    description:
      "When enabled, file composition times will start at zero, composition times in the 'ctts' (composition time to sample) box for B-frames will be negative, and a 'cslg' (composition shift least greatest) box will be included per 14496-1 amendment 1. This improves compatibility with Apple players and tools.",
  })

export type Mp4CslgAtomSchema = z.infer<typeof Mp4CslgAtomSchema>

export const IntegerMin0Max1Schema = z.int().min(0).max(1)

export type IntegerMin0Max1Schema = z.infer<typeof IntegerMin0Max1Schema>

export const Mp4FreeSpaceBoxSchema = z
  .enum(['INCLUDE', 'EXCLUDE'])
  .meta({ description: 'Inserts a free-space box immediately after the moov box.' })

export type Mp4FreeSpaceBoxSchema = z.infer<typeof Mp4FreeSpaceBoxSchema>

export const Mp4MoovPlacementSchema = z
  .enum(['PROGRESSIVE_DOWNLOAD', 'NORMAL'])
  .meta({
    description:
      'If set to PROGRESSIVE_DOWNLOAD, the MOOV atom is relocated to the beginning of the archive as required for progressive downloading. Otherwise it is placed normally at the end.',
  })

export type Mp4MoovPlacementSchema = z.infer<typeof Mp4MoovPlacementSchema>

export const Mp4SettingsSchema = z
  .object({
    AudioDuration: z
      .intersection(
        CmfcAudioDurationSchema,
        z
          .any()
          .meta({
            description:
              'Specify this setting only when your output will be consumed by a downstream repackaging workflow that is sensitive to very small duration differences between video and audio. For this situation, choose Match video duration (MATCH_VIDEO_DURATION). In all other cases, keep the default value, Default codec duration (DEFAULT_CODEC_DURATION). When you choose Match video duration, MediaConvert pads the output audio streams with silence or trims them to ensure that the total duration of each audio stream is at least as long as the total duration of the video stream. After padding or trimming, the audio stream duration is no more than one frame longer than the video stream. MediaConvert applies audio padding or trimming only to the end of the last segment of the output. For unsegmented outputs, MediaConvert adds padding only to the end of the file. When you keep the default value, any minor discrepancies between audio and video duration will depend on your output audio codec.',
          }),
      )
      .exactOptional(),
    CslgAtom: z
      .intersection(
        Mp4CslgAtomSchema,
        z
          .any()
          .meta({
            description:
              "When enabled, file composition times will start at zero, composition times in the 'ctts' (composition time to sample) box for B-frames will be negative, and a 'cslg' (composition shift least greatest) box will be included per 14496-1 amendment 1. This improves compatibility with Apple players and tools.",
          }),
      )
      .exactOptional(),
    CttsVersion: z
      .intersection(
        IntegerMin0Max1Schema,
        z
          .any()
          .meta({
            description:
              'Ignore this setting unless compliance to the CTTS box version specification matters in your workflow. Specify a value of 1 to set your CTTS box version to 1 and make your output compliant with the specification. When you specify a value of 1, you must also set CSLG atom (cslgAtom) to the value INCLUDE. Keep the default value 0 to set your CTTS box version to 0. This can provide backward compatibility for some players and packagers.',
          }),
      )
      .exactOptional(),
    FreeSpaceBox: z
      .intersection(
        Mp4FreeSpaceBoxSchema,
        z.any().meta({ description: 'Inserts a free-space box immediately after the moov box.' }),
      )
      .exactOptional(),
    MoovPlacement: z
      .intersection(
        Mp4MoovPlacementSchema,
        z
          .any()
          .meta({
            description:
              'If set to PROGRESSIVE_DOWNLOAD, the MOOV atom is relocated to the beginning of the archive as required for progressive downloading. Otherwise it is placed normally at the end.',
          }),
      )
      .exactOptional(),
    Mp4MajorBrand: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Overrides the "Major Brand" field in the output file. Usually not necessary to specify.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'These settings relate to your MP4 output container. You can create audio only outputs with this container. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/supported-codecs-containers-audio-only.html#output-codecs-and-containers-supported-for-audio-only.',
  })

export type Mp4SettingsSchema = z.infer<typeof Mp4SettingsSchema>

export const MpdAccessibilityCaptionHintsSchema = z
  .enum(['INCLUDE', 'EXCLUDE'])
  .meta({
    description:
      'Optional. Choose Include (INCLUDE) to have MediaConvert mark up your DASH manifest with <Accessibility> elements for embedded 608 captions. This markup isn\'t generally required, but some video players require it to discover and play embedded 608 captions. Keep the default value, Exclude (EXCLUDE), to leave these elements out. When you enable this setting, this is the markup that MediaConvert includes in your manifest: <Accessibility schemeIdUri="urn:scte:dash:cc:cea-608:2015" value="CC1=eng"/>',
  })

export type MpdAccessibilityCaptionHintsSchema = z.infer<typeof MpdAccessibilityCaptionHintsSchema>

export const MpdAudioDurationSchema = z
  .enum(['DEFAULT_CODEC_DURATION', 'MATCH_VIDEO_DURATION'])
  .meta({
    description:
      'Specify this setting only when your output will be consumed by a downstream repackaging workflow that is sensitive to very small duration differences between video and audio. For this situation, choose Match video duration (MATCH_VIDEO_DURATION). In all other cases, keep the default value, Default codec duration (DEFAULT_CODEC_DURATION). When you choose Match video duration, MediaConvert pads the output audio streams with silence or trims them to ensure that the total duration of each audio stream is at least as long as the total duration of the video stream. After padding or trimming, the audio stream duration is no more than one frame longer than the video stream. MediaConvert applies audio padding or trimming only to the end of the last segment of the output. For unsegmented outputs, MediaConvert adds padding only to the end of the file. When you keep the default value, any minor discrepancies between audio and video duration will depend on your output audio codec.',
  })

export type MpdAudioDurationSchema = z.infer<typeof MpdAudioDurationSchema>

export const MpdCaptionContainerTypeSchema = z
  .enum(['RAW', 'FRAGMENTED_MP4'])
  .meta({
    description:
      'Use this setting only in DASH output groups that include sidecar TTML or IMSC captions. You specify sidecar captions in a separate output from your audio and video. Choose Raw (RAW) for captions in a single XML file in a raw container. Choose Fragmented MPEG-4 (FRAGMENTED_MP4) for captions in XML format contained within fragmented MP4 files. This set of fragmented MP4 files is separate from your video and audio fragmented MP4 files.',
  })

export type MpdCaptionContainerTypeSchema = z.infer<typeof MpdCaptionContainerTypeSchema>

export const MpdKlvMetadataSchema = z
  .enum(['NONE', 'PASSTHROUGH'])
  .meta({
    description:
      'To include key-length-value metadata in this output: Set KLV metadata insertion to Passthrough. MediaConvert reads KLV metadata present in your input and writes each instance to a separate event message box in the output, according to MISB ST1910.1. To exclude this KLV metadata: Set KLV metadata insertion to None or leave blank.',
  })

export type MpdKlvMetadataSchema = z.infer<typeof MpdKlvMetadataSchema>

export const MpdManifestMetadataSignalingSchema = z
  .enum(['ENABLED', 'DISABLED'])
  .meta({
    description:
      'To add an InbandEventStream element in your output MPD manifest for each type of event message, set Manifest metadata signaling to Enabled. For ID3 event messages, the InbandEventStream element schemeIdUri will be same value that you specify for ID3 metadata scheme ID URI. For SCTE35 event messages, the InbandEventStream element schemeIdUri will be "urn:scte:scte35:2013:bin". To leave these elements out of your output MPD manifest, set Manifest metadata signaling to Disabled. To enable Manifest metadata signaling, you must also set SCTE-35 source to Passthrough, ESAM SCTE-35 to insert, or ID3 metadata (TimedMetadata) to Passthrough.',
  })

export type MpdManifestMetadataSignalingSchema = z.infer<typeof MpdManifestMetadataSignalingSchema>

export const MpdScte35EsamSchema = z
  .enum(['INSERT', 'NONE'])
  .meta({
    description:
      'Use this setting only when you specify SCTE-35 markers from ESAM. Choose INSERT to put SCTE-35 markers in this output at the insertion points that you specify in an ESAM XML document. Provide the document in the setting SCC XML (sccXml).',
  })

export type MpdScte35EsamSchema = z.infer<typeof MpdScte35EsamSchema>

export const MpdScte35SourceSchema = z
  .enum(['PASSTHROUGH', 'NONE'])
  .meta({
    description:
      "Ignore this setting unless you have SCTE-35 markers in your input video file. Choose Passthrough (PASSTHROUGH) if you want SCTE-35 markers that appear in your input to also appear in this output. Choose None (NONE) if you don't want those SCTE-35 markers in this output.",
  })

export type MpdScte35SourceSchema = z.infer<typeof MpdScte35SourceSchema>

export const MpdTimedMetadataSchema = z
  .enum(['PASSTHROUGH', 'NONE'])
  .meta({
    description:
      'To include ID3 metadata in this output: Set ID3 metadata (timedMetadata) to Passthrough (PASSTHROUGH). Specify this ID3 metadata in Custom ID3 metadata inserter (timedMetadataInsertion). MediaConvert writes each instance of ID3 metadata in a separate Event Message (eMSG) box. To exclude this ID3 metadata: Set ID3 metadata to None (NONE) or leave blank.',
  })

export type MpdTimedMetadataSchema = z.infer<typeof MpdTimedMetadataSchema>

export const MpdTimedMetadataBoxVersionSchema = z
  .enum(['VERSION_0', 'VERSION_1'])
  .meta({
    description:
      'Specify the event message box (eMSG) version for ID3 timed metadata in your output.\nFor more information, see ISO/IEC 23009-1:2022 section 5.10.3.3.3 Syntax.\nLeave blank to use the default value Version 0.\nWhen you specify Version 1, you must also set ID3 metadata (timedMetadata) to Passthrough.',
  })

export type MpdTimedMetadataBoxVersionSchema = z.infer<typeof MpdTimedMetadataBoxVersionSchema>

export const MpdSettingsSchema = z
  .object({
    AccessibilityCaptionHints: z
      .intersection(
        MpdAccessibilityCaptionHintsSchema,
        z
          .any()
          .meta({
            description:
              'Optional. Choose Include (INCLUDE) to have MediaConvert mark up your DASH manifest with <Accessibility> elements for embedded 608 captions. This markup isn\'t generally required, but some video players require it to discover and play embedded 608 captions. Keep the default value, Exclude (EXCLUDE), to leave these elements out. When you enable this setting, this is the markup that MediaConvert includes in your manifest: <Accessibility schemeIdUri="urn:scte:dash:cc:cea-608:2015" value="CC1=eng"/>',
          }),
      )
      .exactOptional(),
    AudioDuration: z
      .intersection(
        MpdAudioDurationSchema,
        z
          .any()
          .meta({
            description:
              'Specify this setting only when your output will be consumed by a downstream repackaging workflow that is sensitive to very small duration differences between video and audio. For this situation, choose Match video duration (MATCH_VIDEO_DURATION). In all other cases, keep the default value, Default codec duration (DEFAULT_CODEC_DURATION). When you choose Match video duration, MediaConvert pads the output audio streams with silence or trims them to ensure that the total duration of each audio stream is at least as long as the total duration of the video stream. After padding or trimming, the audio stream duration is no more than one frame longer than the video stream. MediaConvert applies audio padding or trimming only to the end of the last segment of the output. For unsegmented outputs, MediaConvert adds padding only to the end of the file. When you keep the default value, any minor discrepancies between audio and video duration will depend on your output audio codec.',
          }),
      )
      .exactOptional(),
    CaptionContainerType: z
      .intersection(
        MpdCaptionContainerTypeSchema,
        z
          .any()
          .meta({
            description:
              'Use this setting only in DASH output groups that include sidecar TTML or IMSC captions. You specify sidecar captions in a separate output from your audio and video. Choose Raw (RAW) for captions in a single XML file in a raw container. Choose Fragmented MPEG-4 (FRAGMENTED_MP4) for captions in XML format contained within fragmented MP4 files. This set of fragmented MP4 files is separate from your video and audio fragmented MP4 files.',
          }),
      )
      .exactOptional(),
    KlvMetadata: z
      .intersection(
        MpdKlvMetadataSchema,
        z
          .any()
          .meta({
            description:
              'To include key-length-value metadata in this output: Set KLV metadata insertion to Passthrough. MediaConvert reads KLV metadata present in your input and writes each instance to a separate event message box in the output, according to MISB ST1910.1. To exclude this KLV metadata: Set KLV metadata insertion to None or leave blank.',
          }),
      )
      .exactOptional(),
    ManifestMetadataSignaling: z
      .intersection(
        MpdManifestMetadataSignalingSchema,
        z
          .any()
          .meta({
            description:
              'To add an InbandEventStream element in your output MPD manifest for each type of event message, set Manifest metadata signaling to Enabled. For ID3 event messages, the InbandEventStream element schemeIdUri will be same value that you specify for ID3 metadata scheme ID URI. For SCTE35 event messages, the InbandEventStream element schemeIdUri will be "urn:scte:scte35:2013:bin". To leave these elements out of your output MPD manifest, set Manifest metadata signaling to Disabled. To enable Manifest metadata signaling, you must also set SCTE-35 source to Passthrough, ESAM SCTE-35 to insert, or ID3 metadata (TimedMetadata) to Passthrough.',
          }),
      )
      .exactOptional(),
    Scte35Esam: z
      .intersection(
        MpdScte35EsamSchema,
        z
          .any()
          .meta({
            description:
              'Use this setting only when you specify SCTE-35 markers from ESAM. Choose INSERT to put SCTE-35 markers in this output at the insertion points that you specify in an ESAM XML document. Provide the document in the setting SCC XML (sccXml).',
          }),
      )
      .exactOptional(),
    Scte35Source: z
      .intersection(
        MpdScte35SourceSchema,
        z
          .any()
          .meta({
            description:
              "Ignore this setting unless you have SCTE-35 markers in your input video file. Choose Passthrough (PASSTHROUGH) if you want SCTE-35 markers that appear in your input to also appear in this output. Choose None (NONE) if you don't want those SCTE-35 markers in this output.",
          }),
      )
      .exactOptional(),
    TimedMetadata: z
      .intersection(
        MpdTimedMetadataSchema,
        z
          .any()
          .meta({
            description:
              'To include ID3 metadata in this output: Set ID3 metadata (timedMetadata) to Passthrough (PASSTHROUGH). Specify this ID3 metadata in Custom ID3 metadata inserter (timedMetadataInsertion). MediaConvert writes each instance of ID3 metadata in a separate Event Message (eMSG) box. To exclude this ID3 metadata: Set ID3 metadata to None (NONE) or leave blank.',
          }),
      )
      .exactOptional(),
    TimedMetadataBoxVersion: z
      .intersection(
        MpdTimedMetadataBoxVersionSchema,
        z
          .any()
          .meta({
            description:
              'Specify the event message box (eMSG) version for ID3 timed metadata in your output.\nFor more information, see ISO/IEC 23009-1:2022 section 5.10.3.3.3 Syntax.\nLeave blank to use the default value Version 0.\nWhen you specify Version 1, you must also set ID3 metadata (timedMetadata) to Passthrough.',
          }),
      )
      .exactOptional(),
    TimedMetadataSchemeIdUri: z
      .intersection(
        StringMax1000Schema,
        z
          .any()
          .meta({
            description:
              'Specify the event message box (eMSG) scheme ID URI (scheme_id_uri) for ID3 timed metadata in your output. For more information, see ISO/IEC 23009-1:2022 section 5.10.3.3.4 Semantics. Leave blank to use the default value: https://aomedia.org/emsg/ID3 When you specify a value for ID3 metadata scheme ID URI, you must also set ID3 metadata (timedMetadata) to Passthrough.',
          }),
      )
      .exactOptional(),
    TimedMetadataValue: z
      .intersection(
        StringMax1000Schema,
        z
          .any()
          .meta({
            description:
              'Specify the event message box (eMSG) value for ID3 timed metadata in your output. For more information, see ISO/IEC 23009-1:2022 section 5.10.3.3.4 Semantics. When you specify a value for ID3 Metadata Value, you must also set ID3 metadata (timedMetadata) to Passthrough.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'These settings relate to the fragmented MP4 container for the segments in your DASH outputs.',
  })

export type MpdSettingsSchema = z.infer<typeof MpdSettingsSchema>

export const MxfAfdSignalingSchema = z
  .enum(['NO_COPY', 'COPY_FROM_VIDEO'])
  .meta({
    description:
      "Optional. When you have AFD signaling set up in your output video stream, use this setting to choose whether to also include it in the MXF wrapper. Choose Don't copy (NO_COPY) to exclude AFD signaling from the MXF wrapper. Choose Copy from video stream (COPY_FROM_VIDEO) to copy the AFD values from the video stream for this output to the MXF wrapper. Regardless of which option you choose, the AFD values remain in the video stream. Related settings: To set up your output to include or exclude AFD values, see AfdSignaling, under VideoDescription. On the console, find AFD signaling under the output's video encoding settings.",
  })

export type MxfAfdSignalingSchema = z.infer<typeof MxfAfdSignalingSchema>

export const MxfProfileSchema = z
  .enum(['D_10', 'XDCAM', 'OP1A', 'XAVC'])
  .meta({
    description:
      'Specify the MXF profile, also called shim, for this output. When you choose Auto, MediaConvert chooses a profile based on the video codec and resolution. For a list of codecs supported with each MXF profile, see https://docs.aws.amazon.com/mediaconvert/latest/ug/codecs-supported-with-each-mxf-profile.html. For more information about the automatic selection behavior, see https://docs.aws.amazon.com/mediaconvert/latest/ug/default-automatic-selection-of-mxf-profiles.html.',
  })

export type MxfProfileSchema = z.infer<typeof MxfProfileSchema>

export const MxfXavcDurationModeSchema = z
  .enum(['ALLOW_ANY_DURATION', 'DROP_FRAMES_FOR_COMPLIANCE'])
  .meta({
    description:
      'To create an output that complies with the XAVC file format guidelines for interoperability, keep the default value, Drop frames for compliance (DROP_FRAMES_FOR_COMPLIANCE). To include all frames from your input in this output, keep the default setting, Allow any duration (ALLOW_ANY_DURATION). The number of frames that MediaConvert excludes when you set this to Drop frames for compliance depends on the output frame rate and duration.',
  })

export type MxfXavcDurationModeSchema = z.infer<typeof MxfXavcDurationModeSchema>

export const MxfXavcProfileSettingsSchema = z
  .object({
    DurationMode: z
      .intersection(
        MxfXavcDurationModeSchema,
        z
          .any()
          .meta({
            description:
              'To create an output that complies with the XAVC file format guidelines for interoperability, keep the default value, Drop frames for compliance (DROP_FRAMES_FOR_COMPLIANCE). To include all frames from your input in this output, keep the default setting, Allow any duration (ALLOW_ANY_DURATION). The number of frames that MediaConvert excludes when you set this to Drop frames for compliance depends on the output frame rate and duration.',
          }),
      )
      .exactOptional(),
    MaxAncDataSize: z
      .intersection(
        IntegerMin0Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Specify a value for this setting only for outputs that you set up with one of these two XAVC profiles: XAVC HD Intra CBG (XAVC_HD_INTRA_CBG) or XAVC 4K Intra CBG (XAVC_4K_INTRA_CBG). Specify the amount of space in each frame that the service reserves for ancillary data, such as teletext captions. The default value for this setting is 1492 bytes per frame. This should be sufficient to prevent overflow unless you have multiple pages of teletext captions data. If you have a large amount of teletext data, specify a larger number.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specify the XAVC profile settings for MXF outputs when you set your MXF profile to XAVC.',
  })

export type MxfXavcProfileSettingsSchema = z.infer<typeof MxfXavcProfileSettingsSchema>

export const MxfSettingsSchema = z
  .object({
    AfdSignaling: z
      .intersection(
        MxfAfdSignalingSchema,
        z
          .any()
          .meta({
            description:
              "Optional. When you have AFD signaling set up in your output video stream, use this setting to choose whether to also include it in the MXF wrapper. Choose Don't copy (NO_COPY) to exclude AFD signaling from the MXF wrapper. Choose Copy from video stream (COPY_FROM_VIDEO) to copy the AFD values from the video stream for this output to the MXF wrapper. Regardless of which option you choose, the AFD values remain in the video stream. Related settings: To set up your output to include or exclude AFD values, see AfdSignaling, under VideoDescription. On the console, find AFD signaling under the output's video encoding settings.",
          }),
      )
      .exactOptional(),
    Profile: z
      .intersection(
        MxfProfileSchema,
        z
          .any()
          .meta({
            description:
              'Specify the MXF profile, also called shim, for this output. When you choose Auto, MediaConvert chooses a profile based on the video codec and resolution. For a list of codecs supported with each MXF profile, see https://docs.aws.amazon.com/mediaconvert/latest/ug/codecs-supported-with-each-mxf-profile.html. For more information about the automatic selection behavior, see https://docs.aws.amazon.com/mediaconvert/latest/ug/default-automatic-selection-of-mxf-profiles.html.',
          }),
      )
      .exactOptional(),
    XavcProfileSettings: z
      .intersection(
        MxfXavcProfileSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Specify the XAVC profile settings for MXF outputs when you set your MXF profile to XAVC.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'These settings relate to your MXF output container.' })

export type MxfSettingsSchema = z.infer<typeof MxfSettingsSchema>

export const ContainerSettingsSchema = z
  .object({
    CmfcSettings: z
      .intersection(
        CmfcSettingsSchema,
        z
          .any()
          .meta({
            description:
              'These settings relate to the fragmented MP4 container for the segments in your CMAF outputs.',
          }),
      )
      .exactOptional(),
    Container: z
      .intersection(
        ContainerTypeSchema,
        z
          .any()
          .meta({
            description:
              'Container for this output. Some containers require a container settings object. If not specified, the default object will be created.',
          }),
      )
      .exactOptional(),
    F4vSettings: z
      .intersection(F4vSettingsSchema, z.any().meta({ description: 'Settings for F4v container' }))
      .exactOptional(),
    M2tsSettings: z
      .intersection(
        M2tsSettingsSchema,
        z
          .any()
          .meta({
            description:
              "MPEG-2 TS container settings. These apply to outputs in a File output group when the output's container (ContainerType) is MPEG-2 Transport Stream (M2TS). In these assets, data is organized by the program map table (PMT). Each transport stream program contains subsets of data, including audio, video, and metadata. Each of these subsets of data has a numerical label called a packet identifier (PID). Each transport stream program corresponds to one MediaConvert output. The PMT lists the types of data in a program along with their PID. Downstream systems and players use the program map table to look up the PID for each type of data it accesses and then uses the PIDs to locate specific data within the asset.",
          }),
      )
      .exactOptional(),
    M3u8Settings: z
      .intersection(
        M3u8SettingsSchema,
        z
          .any()
          .meta({
            description:
              'These settings relate to the MPEG-2 transport stream (MPEG2-TS) container for the MPEG2-TS segments in your HLS outputs.',
          }),
      )
      .exactOptional(),
    MovSettings: z
      .intersection(
        MovSettingsSchema,
        z
          .any()
          .meta({ description: 'These settings relate to your QuickTime MOV output container.' }),
      )
      .exactOptional(),
    Mp4Settings: z
      .intersection(
        Mp4SettingsSchema,
        z
          .any()
          .meta({
            description:
              'These settings relate to your MP4 output container. You can create audio only outputs with this container. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/supported-codecs-containers-audio-only.html#output-codecs-and-containers-supported-for-audio-only.',
          }),
      )
      .exactOptional(),
    MpdSettings: z
      .intersection(
        MpdSettingsSchema,
        z
          .any()
          .meta({
            description:
              'These settings relate to the fragmented MP4 container for the segments in your DASH outputs.',
          }),
      )
      .exactOptional(),
    MxfSettings: z
      .intersection(
        MxfSettingsSchema,
        z.any().meta({ description: 'These settings relate to your MXF output container.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Container specific settings.' })

export type ContainerSettingsSchema = z.infer<typeof ContainerSettingsSchema>

export const HlsAudioOnlyContainerSchema = z
  .enum(['AUTOMATIC', 'M2TS'])
  .meta({
    description:
      'Use this setting only in audio-only outputs. Choose MPEG-2 Transport Stream (M2TS) to create a file in an MPEG2-TS container. Keep the default value Automatic (AUTOMATIC) to create a raw audio-only file with no container. Regardless of the value that you specify here, if this output has video, the service will place outputs into an MPEG2-TS container.',
  })

export type HlsAudioOnlyContainerSchema = z.infer<typeof HlsAudioOnlyContainerSchema>

export const HlsAudioTrackTypeSchema = z
  .enum([
    'ALTERNATE_AUDIO_AUTO_SELECT_DEFAULT',
    'ALTERNATE_AUDIO_AUTO_SELECT',
    'ALTERNATE_AUDIO_NOT_AUTO_SELECT',
    'AUDIO_ONLY_VARIANT_STREAM',
  ])
  .meta({
    description:
      'Four types of audio-only tracks are supported: Audio-Only Variant Stream The client can play back this audio-only stream instead of video in low-bandwidth scenarios. Represented as an EXT-X-STREAM-INF in the HLS manifest. Alternate Audio, Auto Select, Default Alternate rendition that the client should try to play back by default. Represented as an EXT-X-MEDIA in the HLS manifest with DEFAULT=YES, AUTOSELECT=YES Alternate Audio, Auto Select, Not Default Alternate rendition that the client may try to play back by default. Represented as an EXT-X-MEDIA in the HLS manifest with DEFAULT=NO, AUTOSELECT=YES Alternate Audio, not Auto Select Alternate rendition that the client will not try to play back by default. Represented as an EXT-X-MEDIA in the HLS manifest with DEFAULT=NO, AUTOSELECT=NO',
  })

export type HlsAudioTrackTypeSchema = z.infer<typeof HlsAudioTrackTypeSchema>

export const HlsDescriptiveVideoServiceFlagSchema = z
  .enum(['DONT_FLAG', 'FLAG'])
  .meta({
    description:
      'Specify whether to flag this audio track as descriptive video service (DVS) in your HLS parent manifest. When you choose Flag (FLAG), MediaConvert includes the parameter CHARACTERISTICS="public.accessibility.describes-video" in the EXT-X-MEDIA entry for this track. When you keep the default choice, Don\'t flag (DONT_FLAG), MediaConvert leaves this parameter out. The DVS flag can help with accessibility on Apple devices. For more information, see the Apple documentation.',
  })

export type HlsDescriptiveVideoServiceFlagSchema = z.infer<
  typeof HlsDescriptiveVideoServiceFlagSchema
>

export const HlsIFrameOnlyManifestSchema = z
  .enum(['INCLUDE', 'EXCLUDE'])
  .meta({
    description:
      "Choose Include (INCLUDE) to have MediaConvert generate a child manifest that lists only the I-frames for this rendition, in addition to your regular manifest for this rendition. You might use this manifest as part of a workflow that creates preview functions for your video. MediaConvert adds both the I-frame only child manifest and the regular child manifest to the parent manifest. When you don't need the I-frame only child manifest, keep the default value Exclude (EXCLUDE).",
  })

export type HlsIFrameOnlyManifestSchema = z.infer<typeof HlsIFrameOnlyManifestSchema>

export const HlsSettingsSchema = z
  .object({
    AudioGroupId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Specifies the group to which the audio rendition belongs.' }),
      )
      .exactOptional(),
    AudioOnlyContainer: z
      .intersection(
        HlsAudioOnlyContainerSchema,
        z
          .any()
          .meta({
            description:
              'Use this setting only in audio-only outputs. Choose MPEG-2 Transport Stream (M2TS) to create a file in an MPEG2-TS container. Keep the default value Automatic (AUTOMATIC) to create an audio-only file in a raw container. Regardless of the value that you specify here, if this output has video, the service will place the output into an MPEG2-TS container.',
          }),
      )
      .exactOptional(),
    AudioRenditionSets: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "List all the audio groups that are used with the video output stream. Input all the audio GROUP-IDs that are associated to the video, separate by ','.",
          }),
      )
      .exactOptional(),
    AudioTrackType: z
      .intersection(
        HlsAudioTrackTypeSchema,
        z
          .any()
          .meta({
            description:
              'Four types of audio-only tracks are supported: Audio-Only Variant Stream The client can play back this audio-only stream instead of video in low-bandwidth scenarios. Represented as an EXT-X-STREAM-INF in the HLS manifest. Alternate Audio, Auto Select, Default Alternate rendition that the client should try to play back by default. Represented as an EXT-X-MEDIA in the HLS manifest with DEFAULT=YES, AUTOSELECT=YES Alternate Audio, Auto Select, Not Default Alternate rendition that the client may try to play back by default. Represented as an EXT-X-MEDIA in the HLS manifest with DEFAULT=NO, AUTOSELECT=YES Alternate Audio, not Auto Select Alternate rendition that the client will not try to play back by default. Represented as an EXT-X-MEDIA in the HLS manifest with DEFAULT=NO, AUTOSELECT=NO',
          }),
      )
      .exactOptional(),
    DescriptiveVideoServiceFlag: z
      .intersection(
        HlsDescriptiveVideoServiceFlagSchema,
        z
          .any()
          .meta({
            description:
              'Specify whether to flag this audio track as descriptive video service (DVS) in your HLS parent manifest. When you choose Flag (FLAG), MediaConvert includes the parameter CHARACTERISTICS="public.accessibility.describes-video" in the EXT-X-MEDIA entry for this track. When you keep the default choice, Don\'t flag (DONT_FLAG), MediaConvert leaves this parameter out. The DVS flag can help with accessibility on Apple devices. For more information, see the Apple documentation.',
          }),
      )
      .exactOptional(),
    IFrameOnlyManifest: z
      .intersection(
        HlsIFrameOnlyManifestSchema,
        z
          .any()
          .meta({
            description:
              "Choose Include (INCLUDE) to have MediaConvert generate a child manifest that lists only the I-frames for this rendition, in addition to your regular manifest for this rendition. You might use this manifest as part of a workflow that creates preview functions for your video. MediaConvert adds both the I-frame only child manifest and the regular child manifest to the parent manifest. When you don't need the I-frame only child manifest, keep the default value Exclude (EXCLUDE).",
          }),
      )
      .exactOptional(),
    SegmentModifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Use this setting to add an identifying string to the filename of each segment. The service adds this string between the name modifier and segment index number. You can use format identifiers in the string. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/using-variables-in-your-job-settings.html',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Settings for HLS output groups' })

export type HlsSettingsSchema = z.infer<typeof HlsSettingsSchema>

export const OutputSettingsSchema = z
  .object({
    HlsSettings: z
      .intersection(
        HlsSettingsSchema,
        z.any().meta({ description: 'Settings for HLS output groups' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specific settings for this type of output.' })

export type OutputSettingsSchema = z.infer<typeof OutputSettingsSchema>

export const StringMin0Schema = z.string().min(0)

export type StringMin0Schema = z.infer<typeof StringMin0Schema>

export const AfdSignalingSchema = z
  .enum(['NONE', 'AUTO', 'FIXED'])
  .meta({
    description:
      'This setting only applies to H.264, H.265, and MPEG2 outputs. Use Insert AFD signaling (AfdSignaling) to specify whether the service includes AFD values in the output video data and what those values are. * Choose None to remove all AFD values from this output. * Choose Fixed to ignore input AFD values and instead encode the value specified in the job. * Choose Auto to calculate output AFD values based on the input AFD scaler data.',
  })

export type AfdSignalingSchema = z.infer<typeof AfdSignalingSchema>

export const AntiAliasSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({
    description:
      'The anti-alias filter is automatically applied to all outputs. The service no longer accepts the value DISABLED for AntiAlias. If you specify that in your job, the service will ignore the setting.',
  })

export type AntiAliasSchema = z.infer<typeof AntiAliasSchema>

export const Av1AdaptiveQuantizationSchema = z
  .enum(['OFF', 'LOW', 'MEDIUM', 'HIGH', 'HIGHER', 'MAX'])
  .meta({
    description:
      'Specify the strength of any adaptive quantization filters that you enable. The value that you choose here applies to Spatial adaptive quantization (spatialAdaptiveQuantization).',
  })

export type Av1AdaptiveQuantizationSchema = z.infer<typeof Av1AdaptiveQuantizationSchema>

export const Av1BitDepthSchema = z
  .enum(['BIT_8', 'BIT_10'])
  .meta({
    description:
      'Specify the Bit depth (Av1BitDepth). You can choose 8-bit (BIT_8) or 10-bit (BIT_10).',
  })

export type Av1BitDepthSchema = z.infer<typeof Av1BitDepthSchema>

export const Av1FramerateControlSchema = z
  .enum(['INITIALIZE_FROM_SOURCE', 'SPECIFIED'])
  .meta({
    description:
      'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
  })

export type Av1FramerateControlSchema = z.infer<typeof Av1FramerateControlSchema>

export const Av1FramerateConversionAlgorithmSchema = z
  .enum(['DUPLICATE_DROP', 'INTERPOLATE', 'FRAMEFORMER'])
  .meta({
    description:
      'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
  })

export type Av1FramerateConversionAlgorithmSchema = z.infer<
  typeof Av1FramerateConversionAlgorithmSchema
>

export const IntegerMin1000Max1152000000Schema = z.int().min(1000).max(1152000000)

export type IntegerMin1000Max1152000000Schema = z.infer<typeof IntegerMin1000Max1152000000Schema>

export const IntegerMin0Max15Schema = z.int().min(0).max(15)

export type IntegerMin0Max15Schema = z.infer<typeof IntegerMin0Max15Schema>

export const IntegerMin1Max10Schema = z.int().min(1).max(10)

export type IntegerMin1Max10Schema = z.infer<typeof IntegerMin1Max10Schema>

export const DoubleMin0Max1Schema = z.number()

export type DoubleMin0Max1Schema = z.infer<typeof DoubleMin0Max1Schema>

export const Av1QvbrSettingsSchema = z
  .object({
    QvbrQualityLevel: z
      .intersection(
        IntegerMin1Max10Schema,
        z
          .any()
          .meta({
            description:
              'Use this setting only when you set Rate control mode (RateControlMode) to QVBR. Specify the target quality level for this output. MediaConvert determines the right number of bits to use for each part of the video to maintain the video quality that you specify. When you keep the default value, AUTO, MediaConvert picks a quality level for you, based on characteristics of your input video. If you prefer to specify a quality level, specify a number from 1 through 10. Use higher numbers for greater quality. Level 10 results in nearly lossless compression. The quality level for most broadcast-quality transcodes is between 6 and 9. Optionally, to specify a value between whole numbers, also provide a value for the setting qvbrQualityLevelFineTune. For example, if you want your QVBR quality level to be 7.33, set qvbrQualityLevel to 7 and set qvbrQualityLevelFineTune to .33.',
          }),
      )
      .exactOptional(),
    QvbrQualityLevelFineTune: z
      .intersection(
        DoubleMin0Max1Schema,
        z
          .any()
          .meta({
            description:
              'Optional. Specify a value here to set the QVBR quality to a level that is between whole numbers. For example, if you want your QVBR quality level to be 7.33, set qvbrQualityLevel to 7 and set qvbrQualityLevelFineTune to .33. MediaConvert rounds your QVBR quality level to the nearest third of a whole number. For example, if you set qvbrQualityLevel to 7 and you set qvbrQualityLevelFineTune to .25, your actual QVBR quality level is 7.33.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Settings for quality-defined variable bitrate encoding with the AV1 codec. Use these settings only when you set QVBR for Rate control mode (RateControlMode).',
  })

export type Av1QvbrSettingsSchema = z.infer<typeof Av1QvbrSettingsSchema>

export const Av1RateControlModeSchema = z
  .literal('QVBR')
  .meta({
    description:
      "'With AV1 outputs, for rate control mode, MediaConvert supports only quality-defined variable bitrate (QVBR). You can''t use CBR or VBR.'",
  })

export type Av1RateControlModeSchema = z.infer<typeof Av1RateControlModeSchema>

export const IntegerMin1Max32Schema = z.int().min(1).max(32)

export type IntegerMin1Max32Schema = z.infer<typeof IntegerMin1Max32Schema>

export const Av1SpatialAdaptiveQuantizationSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({
    description:
      "Keep the default value, Enabled (ENABLED), to adjust quantization within each frame based on spatial variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas that can sustain more distortion with no noticeable visual degradation and uses more bits on areas where any small distortion will be noticeable. For example, complex textured blocks are encoded with fewer bits and smooth textured blocks are encoded with more bits. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen with a lot of complex texture, you might choose to disable this feature. Related setting: When you enable spatial adaptive quantization, set the value for Adaptive quantization (adaptiveQuantization) depending on your content. For homogeneous content, such as cartoons and video games, set it to Low. For content with a wider variety of textures, set it to High or Higher.",
  })

export type Av1SpatialAdaptiveQuantizationSchema = z.infer<
  typeof Av1SpatialAdaptiveQuantizationSchema
>

export const Av1SettingsSchema = z
  .object({
    AdaptiveQuantization: z
      .intersection(
        Av1AdaptiveQuantizationSchema,
        z
          .any()
          .meta({
            description:
              'Specify the strength of any adaptive quantization filters that you enable. The value that you choose here applies to Spatial adaptive quantization (spatialAdaptiveQuantization).',
          }),
      )
      .exactOptional(),
    BitDepth: z
      .intersection(
        Av1BitDepthSchema,
        z
          .any()
          .meta({
            description:
              'Specify the Bit depth (Av1BitDepth). You can choose 8-bit (BIT_8) or 10-bit (BIT_10).',
          }),
      )
      .exactOptional(),
    FramerateControl: z
      .intersection(
        Av1FramerateControlSchema,
        z
          .any()
          .meta({
            description:
              'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
          }),
      )
      .exactOptional(),
    FramerateConversionAlgorithm: z
      .intersection(
        Av1FramerateConversionAlgorithmSchema,
        z
          .any()
          .meta({
            description:
              'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
          }),
      )
      .exactOptional(),
    FramerateDenominator: z
      .intersection(
        IntegerMin1Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateDenominator to specify the denominator of this fraction. In this example, use 1001 for the value of FramerateDenominator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
          }),
      )
      .exactOptional(),
    FramerateNumerator: z
      .intersection(
        IntegerMin1Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateNumerator to specify the numerator of this fraction. In this example, use 24000 for the value of FramerateNumerator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
          }),
      )
      .exactOptional(),
    GopSize: z
      .intersection(
        DoubleMin0Schema,
        z
          .any()
          .meta({
            description:
              "Specify the GOP length (keyframe interval) in frames. With AV1, MediaConvert doesn't support GOP length in seconds. This value must be greater than zero and preferably equal to 1 + ((numberBFrames + 1) * x), where x is an integer value.",
          }),
      )
      .exactOptional(),
    MaxBitrate: z
      .intersection(
        IntegerMin1000Max1152000000Schema,
        z
          .any()
          .meta({
            description:
              'Maximum bitrate in bits/second. For example, enter five megabits per second as 5000000. Required when Rate control mode is QVBR.',
          }),
      )
      .exactOptional(),
    NumberBFramesBetweenReferenceFrames: z
      .intersection(
        IntegerMin0Max15Schema,
        z
          .any()
          .meta({
            description:
              'Specify from the number of B-frames, in the range of 0-15. For AV1 encoding, we recommend using 7 or 15. Choose a larger number for a lower bitrate and smaller file size; choose a smaller number for better video quality.',
          }),
      )
      .exactOptional(),
    QvbrSettings: z
      .intersection(
        Av1QvbrSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings for quality-defined variable bitrate encoding with the H.265 codec. Use these settings only when you set QVBR for Rate control mode (RateControlMode).',
          }),
      )
      .exactOptional(),
    RateControlMode: z
      .intersection(
        Av1RateControlModeSchema,
        z
          .any()
          .meta({
            description:
              "'With AV1 outputs, for rate control mode, MediaConvert supports only quality-defined variable bitrate (QVBR). You can''t use CBR or VBR.'",
          }),
      )
      .exactOptional(),
    Slices: z
      .intersection(
        IntegerMin1Max32Schema,
        z
          .any()
          .meta({
            description:
              'Specify the number of slices per picture. This value must be 1, 2, 4, 8, 16, or 32. For progressive pictures, this value must be less than or equal to the number of macroblock rows. For interlaced pictures, this value must be less than or equal to half the number of macroblock rows.',
          }),
      )
      .exactOptional(),
    SpatialAdaptiveQuantization: z
      .intersection(
        Av1SpatialAdaptiveQuantizationSchema,
        z
          .any()
          .meta({
            description:
              "Keep the default value, Enabled (ENABLED), to adjust quantization within each frame based on spatial variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas that can sustain more distortion with no noticeable visual degradation and uses more bits on areas where any small distortion will be noticeable. For example, complex textured blocks are encoded with fewer bits and smooth textured blocks are encoded with more bits. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen with a lot of complex texture, you might choose to disable this feature. Related setting: When you enable spatial adaptive quantization, set the value for Adaptive quantization (adaptiveQuantization) depending on your content. For homogeneous content, such as cartoons and video games, set it to Low. For content with a wider variety of textures, set it to High or Higher.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Required when you set Codec, under VideoDescription>CodecSettings to the value AV1.',
  })

export type Av1SettingsSchema = z.infer<typeof Av1SettingsSchema>

export const AvcIntraClassSchema = z
  .enum(['CLASS_50', 'CLASS_100', 'CLASS_200', 'CLASS_4K_2K'])
  .meta({
    description:
      'Specify the AVC-Intra class of your output. The AVC-Intra class selection determines the output video bit rate depending on the frame rate of the output. Outputs with higher class values have higher bitrates and improved image quality. Note that for Class 4K/2K, MediaConvert supports only 4:2:2 chroma subsampling.',
  })

export type AvcIntraClassSchema = z.infer<typeof AvcIntraClassSchema>

export const AvcIntraUhdQualityTuningLevelSchema = z
  .enum(['SINGLE_PASS', 'MULTI_PASS'])
  .meta({
    description:
      'Optional. Use Quality tuning level (qualityTuningLevel) to choose how many transcoding passes MediaConvert does with your video. When you choose Multi-pass (MULTI_PASS), your video quality is better and your output bitrate is more accurate. That is, the actual bitrate of your output is closer to the target bitrate defined in the specification. When you choose Single-pass (SINGLE_PASS), your encoding time is faster. The default behavior is Single-pass (SINGLE_PASS).',
  })

export type AvcIntraUhdQualityTuningLevelSchema = z.infer<
  typeof AvcIntraUhdQualityTuningLevelSchema
>

export const AvcIntraUhdSettingsSchema = z
  .object({
    QualityTuningLevel: z
      .intersection(
        AvcIntraUhdQualityTuningLevelSchema,
        z
          .any()
          .meta({
            description:
              'Optional. Use Quality tuning level (qualityTuningLevel) to choose how many transcoding passes MediaConvert does with your video. When you choose Multi-pass (MULTI_PASS), your video quality is better and your output bitrate is more accurate. That is, the actual bitrate of your output is closer to the target bitrate defined in the specification. When you choose Single-pass (SINGLE_PASS), your encoding time is faster. The default behavior is Single-pass (SINGLE_PASS).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Optional when you set AVC-Intra class (avcIntraClass) to Class 4K/2K (CLASS_4K_2K). When you set AVC-Intra class to a different value, this object isn't allowed.",
  })

export type AvcIntraUhdSettingsSchema = z.infer<typeof AvcIntraUhdSettingsSchema>

export const AvcIntraFramerateControlSchema = z
  .enum(['INITIALIZE_FROM_SOURCE', 'SPECIFIED'])
  .meta({
    description:
      'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
  })

export type AvcIntraFramerateControlSchema = z.infer<typeof AvcIntraFramerateControlSchema>

export const AvcIntraFramerateConversionAlgorithmSchema = z
  .enum(['DUPLICATE_DROP', 'INTERPOLATE', 'FRAMEFORMER'])
  .meta({
    description:
      'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
  })

export type AvcIntraFramerateConversionAlgorithmSchema = z.infer<
  typeof AvcIntraFramerateConversionAlgorithmSchema
>

export const IntegerMin24Max60000Schema = z.int().min(24).max(60000)

export type IntegerMin24Max60000Schema = z.infer<typeof IntegerMin24Max60000Schema>

export const AvcIntraInterlaceModeSchema = z
  .enum(['PROGRESSIVE', 'TOP_FIELD', 'BOTTOM_FIELD', 'FOLLOW_TOP_FIELD', 'FOLLOW_BOTTOM_FIELD'])
  .meta({
    description:
      "Choose the scan line type for the output. Keep the default value, Progressive (PROGRESSIVE) to create a progressive output, regardless of the scan type of your input. Use Top field first (TOP_FIELD) or Bottom field first (BOTTOM_FIELD) to create an output that's interlaced with the same field polarity throughout. Use Follow, default top (FOLLOW_TOP_FIELD) or Follow, default bottom (FOLLOW_BOTTOM_FIELD) to produce outputs with the same field polarity as the source. For jobs that have multiple inputs, the output field polarity might change over the course of the output. Follow behavior depends on the input scan type. If the source is interlaced, the output will be interlaced with the same polarity as the source. If the source is progressive, the output will be interlaced with top field bottom field first, depending on which of the Follow options you choose.",
  })

export type AvcIntraInterlaceModeSchema = z.infer<typeof AvcIntraInterlaceModeSchema>

export const AvcIntraScanTypeConversionModeSchema = z
  .enum(['INTERLACED', 'INTERLACED_OPTIMIZE'])
  .meta({
    description:
      "Use this setting for interlaced outputs, when your output frame rate is half of your input frame rate. In this situation, choose Optimized interlacing (INTERLACED_OPTIMIZE) to create a better quality interlaced output. In this case, each progressive frame from the input corresponds to an interlaced field in the output. Keep the default value, Basic interlacing (INTERLACED), for all other output frame rates. With basic interlacing, MediaConvert performs any frame rate conversion first and then interlaces the frames. When you choose Optimized interlacing and you set your output frame rate to a value that isn't suitable for optimized interlacing, MediaConvert automatically falls back to basic interlacing. Required settings: To use optimized interlacing, you must set Telecine (telecine) to None (NONE) or Soft (SOFT). You can't use optimized interlacing for hard telecine outputs. You must also set Interlace mode (interlaceMode) to a value other than Progressive (PROGRESSIVE).",
  })

export type AvcIntraScanTypeConversionModeSchema = z.infer<
  typeof AvcIntraScanTypeConversionModeSchema
>

export const AvcIntraSlowPalSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({
    description:
      'Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable slow PAL to create a 25 fps output. When you enable slow PAL, MediaConvert relabels the video frames to 25 fps and resamples your audio to keep it synchronized with the video. Note that enabling this setting will slightly reduce the duration of your video. Required settings: You must also set Framerate to 25. In your JSON job specification, set (framerateControl) to (SPECIFIED), (framerateNumerator) to 25 and (framerateDenominator) to 1.',
  })

export type AvcIntraSlowPalSchema = z.infer<typeof AvcIntraSlowPalSchema>

export const AvcIntraTelecineSchema = z
  .enum(['NONE', 'HARD'])
  .meta({
    description:
      'When you do frame rate conversion from 23.976 frames per second (fps) to 29.97 fps, and your output scan type is interlaced, you can optionally enable hard telecine (HARD) to create a smoother picture. When you keep the default value, None (NONE), MediaConvert does a standard frame rate conversion to 29.97 without doing anything with the field polarity to create a smoother picture.',
  })

export type AvcIntraTelecineSchema = z.infer<typeof AvcIntraTelecineSchema>

export const AvcIntraSettingsSchema = z
  .object({
    AvcIntraClass: z
      .intersection(
        AvcIntraClassSchema,
        z
          .any()
          .meta({
            description:
              'Specify the AVC-Intra class of your output. The AVC-Intra class selection determines the output video bit rate depending on the frame rate of the output. Outputs with higher class values have higher bitrates and improved image quality. Note that for Class 4K/2K, MediaConvert supports only 4:2:2 chroma subsampling.',
          }),
      )
      .exactOptional(),
    AvcIntraUhdSettings: z
      .intersection(
        AvcIntraUhdSettingsSchema,
        z
          .any()
          .meta({
            description:
              "Optional when you set AVC-Intra class (avcIntraClass) to Class 4K/2K (CLASS_4K_2K). When you set AVC-Intra class to a different value, this object isn't allowed.",
          }),
      )
      .exactOptional(),
    FramerateControl: z
      .intersection(
        AvcIntraFramerateControlSchema,
        z
          .any()
          .meta({
            description:
              'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
          }),
      )
      .exactOptional(),
    FramerateConversionAlgorithm: z
      .intersection(
        AvcIntraFramerateConversionAlgorithmSchema,
        z
          .any()
          .meta({
            description:
              'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
          }),
      )
      .exactOptional(),
    FramerateDenominator: z
      .intersection(
        IntegerMin1Max1001Schema,
        z
          .any()
          .meta({
            description:
              'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateDenominator to specify the denominator of this fraction. In this example, use 1001 for the value of FramerateDenominator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
          }),
      )
      .exactOptional(),
    FramerateNumerator: z
      .intersection(
        IntegerMin24Max60000Schema,
        z
          .any()
          .meta({
            description:
              'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateNumerator to specify the numerator of this fraction. In this example, use 24000 for the value of FramerateNumerator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
          }),
      )
      .exactOptional(),
    InterlaceMode: z
      .intersection(
        AvcIntraInterlaceModeSchema,
        z
          .any()
          .meta({
            description:
              "Choose the scan line type for the output. Keep the default value, Progressive (PROGRESSIVE) to create a progressive output, regardless of the scan type of your input. Use Top field first (TOP_FIELD) or Bottom field first (BOTTOM_FIELD) to create an output that's interlaced with the same field polarity throughout. Use Follow, default top (FOLLOW_TOP_FIELD) or Follow, default bottom (FOLLOW_BOTTOM_FIELD) to produce outputs with the same field polarity as the source. For jobs that have multiple inputs, the output field polarity might change over the course of the output. Follow behavior depends on the input scan type. If the source is interlaced, the output will be interlaced with the same polarity as the source. If the source is progressive, the output will be interlaced with top field bottom field first, depending on which of the Follow options you choose.",
          }),
      )
      .exactOptional(),
    ScanTypeConversionMode: z
      .intersection(
        AvcIntraScanTypeConversionModeSchema,
        z
          .any()
          .meta({
            description:
              "Use this setting for interlaced outputs, when your output frame rate is half of your input frame rate. In this situation, choose Optimized interlacing (INTERLACED_OPTIMIZE) to create a better quality interlaced output. In this case, each progressive frame from the input corresponds to an interlaced field in the output. Keep the default value, Basic interlacing (INTERLACED), for all other output frame rates. With basic interlacing, MediaConvert performs any frame rate conversion first and then interlaces the frames. When you choose Optimized interlacing and you set your output frame rate to a value that isn't suitable for optimized interlacing, MediaConvert automatically falls back to basic interlacing. Required settings: To use optimized interlacing, you must set Telecine (telecine) to None (NONE) or Soft (SOFT). You can't use optimized interlacing for hard telecine outputs. You must also set Interlace mode (interlaceMode) to a value other than Progressive (PROGRESSIVE).",
          }),
      )
      .exactOptional(),
    SlowPal: z
      .intersection(
        AvcIntraSlowPalSchema,
        z
          .any()
          .meta({
            description:
              'Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable slow PAL to create a 25 fps output. When you enable slow PAL, MediaConvert relabels the video frames to 25 fps and resamples your audio to keep it synchronized with the video. Note that enabling this setting will slightly reduce the duration of your video. Required settings: You must also set Framerate to 25. In your JSON job specification, set (framerateControl) to (SPECIFIED), (framerateNumerator) to 25 and (framerateDenominator) to 1.',
          }),
      )
      .exactOptional(),
    Telecine: z
      .intersection(
        AvcIntraTelecineSchema,
        z
          .any()
          .meta({
            description:
              'When you do frame rate conversion from 23.976 frames per second (fps) to 29.97 fps, and your output scan type is interlaced, you can optionally enable hard telecine (HARD) to create a smoother picture. When you keep the default value, None (NONE), MediaConvert does a standard frame rate conversion to 29.97 without doing anything with the field polarity to create a smoother picture.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Required when you choose AVC-Intra for your output video codec. For more information about the AVC-Intra settings, see the relevant specification. For detailed information about SD and HD in AVC-Intra, see https://ieeexplore.ieee.org/document/7290936. For information about 4K/2K in AVC-Intra, see https://pro-av.panasonic.net/en/avc-ultra/AVC-ULTRAoverview.pdf.',
  })

export type AvcIntraSettingsSchema = z.infer<typeof AvcIntraSettingsSchema>

export const VideoCodecSchema = z
  .enum([
    'AV1',
    'AVC_INTRA',
    'FRAME_CAPTURE',
    'H_264',
    'H_265',
    'MPEG2',
    'PRORES',
    'VC3',
    'VP8',
    'VP9',
    'XAVC',
  ])
  .meta({ description: 'Type of video codec' })

export type VideoCodecSchema = z.infer<typeof VideoCodecSchema>

export const IntegerMin1Max10000000Schema = z.int().min(1).max(10000000)

export type IntegerMin1Max10000000Schema = z.infer<typeof IntegerMin1Max10000000Schema>

export const IntegerMin1Max100Schema = z.int().min(1).max(100)

export type IntegerMin1Max100Schema = z.infer<typeof IntegerMin1Max100Schema>

export const FrameCaptureSettingsSchema = z
  .object({
    FramerateDenominator: z
      .intersection(
        IntegerMin1Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Frame capture will encode the first frame of the output stream, then one frame every framerateDenominator/framerateNumerator seconds. For example, settings of framerateNumerator = 1 and framerateDenominator = 3 (a rate of 1/3 frame per second) will capture the first frame, then 1 frame every 3s. Files will be named as filename.n.jpg where n is the 0-based sequence number of each Capture.',
          }),
      )
      .exactOptional(),
    FramerateNumerator: z
      .intersection(
        IntegerMin1Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Frame capture will encode the first frame of the output stream, then one frame every framerateDenominator/framerateNumerator seconds. For example, settings of framerateNumerator = 1 and framerateDenominator = 3 (a rate of 1/3 frame per second) will capture the first frame, then 1 frame every 3s. Files will be named as filename.NNNNNNN.jpg where N is the 0-based frame sequence number zero padded to 7 decimal places.',
          }),
      )
      .exactOptional(),
    MaxCaptures: z
      .intersection(
        IntegerMin1Max10000000Schema,
        z.any().meta({ description: 'Maximum number of captures (encoded jpg output files).' }),
      )
      .exactOptional(),
    Quality: z
      .intersection(
        IntegerMin1Max100Schema,
        z.any().meta({ description: 'JPEG Quality - a higher value equals higher quality.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value FRAME_CAPTURE.',
  })

export type FrameCaptureSettingsSchema = z.infer<typeof FrameCaptureSettingsSchema>

export const H264AdaptiveQuantizationSchema = z
  .enum(['OFF', 'AUTO', 'LOW', 'MEDIUM', 'HIGH', 'HIGHER', 'MAX'])
  .meta({
    description:
      "Keep the default value, Auto (AUTO), for this setting to have MediaConvert automatically apply the best types of quantization for your video content. When you want to apply your quantization settings manually, you must set H264AdaptiveQuantization to a value other than Auto (AUTO). Use this setting to specify the strength of any adaptive quantization filters that you enable. If you don't want MediaConvert to do any adaptive quantization in this transcode, set Adaptive quantization (H264AdaptiveQuantization) to Off (OFF). Related settings: The value that you choose here applies to the following settings: H264FlickerAdaptiveQuantization, H264SpatialAdaptiveQuantization, and H264TemporalAdaptiveQuantization.",
  })

export type H264AdaptiveQuantizationSchema = z.infer<typeof H264AdaptiveQuantizationSchema>

export const BandwidthReductionFilterSharpeningSchema = z
  .enum(['LOW', 'MEDIUM', 'HIGH', 'OFF'])
  .meta({
    description:
      'Optionally specify the level of sharpening to apply when you use the Bandwidth reduction filter.  Sharpening adds contrast to the edges of your video content and can reduce softness. Keep the default value Off to apply no sharpening. Set Sharpening strength to Low to apply a minimal amount of sharpening, or High to apply a maximum amount of sharpening.',
  })

export type BandwidthReductionFilterSharpeningSchema = z.infer<
  typeof BandwidthReductionFilterSharpeningSchema
>

export const BandwidthReductionFilterStrengthSchema = z
  .enum(['LOW', 'MEDIUM', 'HIGH', 'AUTO', 'OFF'])
  .meta({
    description:
      'Specify the strength of the Bandwidth reduction filter. For most workflows, we recommend that you choose Auto to reduce the bandwidth of your output with little to no perceptual decrease in video quality. For high quality and high bitrate outputs, choose Low. For the most bandwidth reduction, choose High. We recommend that you choose High for low bitrate outputs. Note that High may incur a slight increase in the softness of your output.',
  })

export type BandwidthReductionFilterStrengthSchema = z.infer<
  typeof BandwidthReductionFilterStrengthSchema
>

export const BandwidthReductionFilterSchema = z
  .object({
    Sharpening: z
      .intersection(
        BandwidthReductionFilterSharpeningSchema,
        z
          .any()
          .meta({
            description:
              'Optionally specify the level of sharpening to apply when you use the Bandwidth reduction filter.  Sharpening adds contrast to the edges of your video content and can reduce softness. Keep the default value Off to apply no sharpening. Set Sharpening strength to Low to apply a minimal amount of sharpening, or High to apply a maximum amount of sharpening.',
          }),
      )
      .exactOptional(),
    Strength: z
      .intersection(
        BandwidthReductionFilterStrengthSchema,
        z
          .any()
          .meta({
            description:
              'Specify the strength of the Bandwidth reduction filter. For most workflows, we recommend that you choose Auto to reduce the bandwidth of your output with little to no perceptual decrease in video quality. For high quality and high bitrate outputs, choose Low. For the most bandwidth reduction, choose High. We recommend that you choose High for low bitrate outputs. Note that High may incur a slight increase in the softness of your output.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The Bandwidth reduction filter increases the video quality of your output relative to its bitrate. Use to lower the bitrate of your constant quality QVBR output, with little or no perceptual decrease in quality. Or, use to increase the video quality of outputs with other rate control modes relative to the bitrate that you specify. Bandwidth reduction increases further when your input is low quality or noisy. Outputs that use this feature incur pro-tier pricing. When you include Bandwidth reduction filter, you cannot include the Noise reducer preprocessor.',
  })

export type BandwidthReductionFilterSchema = z.infer<typeof BandwidthReductionFilterSchema>

export const H264CodecLevelSchema = z
  .enum([
    'AUTO',
    'LEVEL_1',
    'LEVEL_1_1',
    'LEVEL_1_2',
    'LEVEL_1_3',
    'LEVEL_2',
    'LEVEL_2_1',
    'LEVEL_2_2',
    'LEVEL_3',
    'LEVEL_3_1',
    'LEVEL_3_2',
    'LEVEL_4',
    'LEVEL_4_1',
    'LEVEL_4_2',
    'LEVEL_5',
    'LEVEL_5_1',
    'LEVEL_5_2',
  ])
  .meta({
    description:
      "Specify an H.264 level that is consistent with your output video settings. If you aren't sure what level to specify, choose Auto (AUTO).",
  })

export type H264CodecLevelSchema = z.infer<typeof H264CodecLevelSchema>

export const H264CodecProfileSchema = z
  .enum(['BASELINE', 'HIGH', 'HIGH_10BIT', 'HIGH_422', 'HIGH_422_10BIT', 'MAIN'])
  .meta({
    description:
      'H.264 Profile. High 4:2:2 and 10-bit profiles are only available with the AVC-I License.',
  })

export type H264CodecProfileSchema = z.infer<typeof H264CodecProfileSchema>

export const H264DynamicSubGopSchema = z
  .enum(['ADAPTIVE', 'STATIC'])
  .meta({
    description:
      'Choose Adaptive to improve subjective video quality for high-motion content. This will cause the service to use fewer B-frames (which infer information based on other frames) for high-motion portions of the video and more B-frames for low-motion portions. The maximum number of B-frames is limited by the value you provide for the setting B frames between reference frames (numberBFramesBetweenReferenceFrames).',
  })

export type H264DynamicSubGopSchema = z.infer<typeof H264DynamicSubGopSchema>

export const H264EntropyEncodingSchema = z
  .enum(['CABAC', 'CAVLC'])
  .meta({
    description: 'Entropy encoding mode. Use CABAC (must be in Main or High profile) or CAVLC.',
  })

export type H264EntropyEncodingSchema = z.infer<typeof H264EntropyEncodingSchema>

export const H264FieldEncodingSchema = z
  .enum(['PAFF', 'FORCE_FIELD', 'MBAFF'])
  .meta({
    description:
      'The video encoding method for your MPEG-4 AVC output. Keep the default value, PAFF, to have MediaConvert use PAFF encoding for interlaced outputs. Choose Force field (FORCE_FIELD) to disable PAFF encoding and create separate interlaced fields. Choose MBAFF to disable PAFF and have MediaConvert use MBAFF encoding for interlaced outputs.',
  })

export type H264FieldEncodingSchema = z.infer<typeof H264FieldEncodingSchema>

export const H264FlickerAdaptiveQuantizationSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({
    description:
      'Only use this setting when you change the default value, AUTO, for the setting H264AdaptiveQuantization. When you keep all defaults, excluding H264AdaptiveQuantization and all other adaptive quantization from your JSON job specification, MediaConvert automatically applies the best types of quantization for your video content. When you set H264AdaptiveQuantization to a value other than AUTO, the default value for H264FlickerAdaptiveQuantization is Disabled (DISABLED). Change this value to Enabled (ENABLED) to reduce I-frame pop. I-frame pop appears as a visual flicker that can arise when the encoder saves bits by copying some macroblocks many times from frame to frame, and then refreshes them at the I-frame. When you enable this setting, the encoder updates these macroblocks slightly more often to smooth out the flicker. To manually enable or disable H264FlickerAdaptiveQuantization, you must set Adaptive quantization (H264AdaptiveQuantization) to a value other than AUTO.',
  })

export type H264FlickerAdaptiveQuantizationSchema = z.infer<
  typeof H264FlickerAdaptiveQuantizationSchema
>

export const H264FramerateControlSchema = z
  .enum(['INITIALIZE_FROM_SOURCE', 'SPECIFIED'])
  .meta({
    description:
      'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
  })

export type H264FramerateControlSchema = z.infer<typeof H264FramerateControlSchema>

export const H264FramerateConversionAlgorithmSchema = z
  .enum(['DUPLICATE_DROP', 'INTERPOLATE', 'FRAMEFORMER'])
  .meta({
    description:
      'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
  })

export type H264FramerateConversionAlgorithmSchema = z.infer<
  typeof H264FramerateConversionAlgorithmSchema
>

export const H264GopBReferenceSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({
    description: 'If enable, use reference B frames for GOP structures that have B frames > 1.',
  })

export type H264GopBReferenceSchema = z.infer<typeof H264GopBReferenceSchema>

export const H264GopSizeUnitsSchema = z
  .enum(['FRAMES', 'SECONDS', 'AUTO'])
  .meta({
    description:
      "Specify how the transcoder determines GOP size for this output. We recommend that you have the transcoder automatically choose this value for you based on characteristics of your input video. To enable this automatic behavior, choose Auto (AUTO) and and leave GOP size (GopSize) blank. By default, if you don't specify GOP mode control (GopSizeUnits), MediaConvert will use automatic behavior. If your output group specifies HLS, DASH, or CMAF, set GOP mode control to Auto and leave GOP size blank in each output in your output group. To explicitly specify the GOP length, choose Specified, frames (FRAMES) or Specified, seconds (SECONDS) and then provide the GOP length in the related setting GOP size (GopSize).",
  })

export type H264GopSizeUnitsSchema = z.infer<typeof H264GopSizeUnitsSchema>

export const IntegerMin0Max1152000000Schema = z.int().min(0).max(1152000000)

export type IntegerMin0Max1152000000Schema = z.infer<typeof IntegerMin0Max1152000000Schema>

export const H264InterlaceModeSchema = z
  .enum(['PROGRESSIVE', 'TOP_FIELD', 'BOTTOM_FIELD', 'FOLLOW_TOP_FIELD', 'FOLLOW_BOTTOM_FIELD'])
  .meta({
    description:
      "Choose the scan line type for the output. Keep the default value, Progressive (PROGRESSIVE) to create a progressive output, regardless of the scan type of your input. Use Top field first (TOP_FIELD) or Bottom field first (BOTTOM_FIELD) to create an output that's interlaced with the same field polarity throughout. Use Follow, default top (FOLLOW_TOP_FIELD) or Follow, default bottom (FOLLOW_BOTTOM_FIELD) to produce outputs with the same field polarity as the source. For jobs that have multiple inputs, the output field polarity might change over the course of the output. Follow behavior depends on the input scan type. If the source is interlaced, the output will be interlaced with the same polarity as the source. If the source is progressive, the output will be interlaced with top field bottom field first, depending on which of the Follow options you choose.",
  })

export type H264InterlaceModeSchema = z.infer<typeof H264InterlaceModeSchema>

export const IntegerMin0Max30Schema = z.int().min(0).max(30)

export type IntegerMin0Max30Schema = z.infer<typeof IntegerMin0Max30Schema>

export const IntegerMin0Max7Schema = z.int().min(0).max(7)

export type IntegerMin0Max7Schema = z.infer<typeof IntegerMin0Max7Schema>

export const H264ParControlSchema = z
  .enum(['INITIALIZE_FROM_SOURCE', 'SPECIFIED'])
  .meta({
    description:
      'Optional. Specify how the service determines the pixel aspect ratio (PAR) for this output. The default behavior, Follow source (INITIALIZE_FROM_SOURCE), uses the PAR from your input video for your output. To specify a different PAR in the console, choose any value other than Follow source. To specify a different PAR by editing the JSON job specification, choose SPECIFIED. When you choose SPECIFIED for this setting, you must also specify values for the parNumerator and parDenominator settings.',
  })

export type H264ParControlSchema = z.infer<typeof H264ParControlSchema>

export const H264QualityTuningLevelSchema = z
  .enum(['SINGLE_PASS', 'SINGLE_PASS_HQ', 'MULTI_PASS_HQ'])
  .meta({
    description:
      'Optional. Use Quality tuning level (qualityTuningLevel) to choose how you want to trade off encoding speed for output video quality. The default behavior is faster, lower quality, single-pass encoding.',
  })

export type H264QualityTuningLevelSchema = z.infer<typeof H264QualityTuningLevelSchema>

export const H264QvbrSettingsSchema = z
  .object({
    MaxAverageBitrate: z
      .intersection(
        IntegerMin1000Max1152000000Schema,
        z
          .any()
          .meta({
            description:
              'Use this setting only when Rate control mode is QVBR and Quality tuning level is Multi-pass HQ. For Max average bitrate values suited to the complexity of your input video, the service limits the average bitrate of the video part of this output to the value that you choose. That is, the total size of the video element is less than or equal to the value you set multiplied by the number of seconds of encoded output.',
          }),
      )
      .exactOptional(),
    QvbrQualityLevel: z
      .intersection(
        IntegerMin1Max10Schema,
        z
          .any()
          .meta({
            description:
              'Use this setting only when you set Rate control mode (RateControlMode) to QVBR. Specify the target quality level for this output. MediaConvert determines the right number of bits to use for each part of the video to maintain the video quality that you specify. When you keep the default value, AUTO, MediaConvert picks a quality level for you, based on characteristics of your input video. If you prefer to specify a quality level, specify a number from 1 through 10. Use higher numbers for greater quality. Level 10 results in nearly lossless compression. The quality level for most broadcast-quality transcodes is between 6 and 9. Optionally, to specify a value between whole numbers, also provide a value for the setting qvbrQualityLevelFineTune. For example, if you want your QVBR quality level to be 7.33, set qvbrQualityLevel to 7 and set qvbrQualityLevelFineTune to .33.',
          }),
      )
      .exactOptional(),
    QvbrQualityLevelFineTune: z
      .intersection(
        DoubleMin0Max1Schema,
        z
          .any()
          .meta({
            description:
              'Optional. Specify a value here to set the QVBR quality to a level that is between whole numbers. For example, if you want your QVBR quality level to be 7.33, set qvbrQualityLevel to 7 and set qvbrQualityLevelFineTune to .33. MediaConvert rounds your QVBR quality level to the nearest third of a whole number. For example, if you set qvbrQualityLevel to 7 and you set qvbrQualityLevelFineTune to .25, your actual QVBR quality level is 7.33.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Settings for quality-defined variable bitrate encoding with the H.264 codec. Use these settings only when you set QVBR for Rate control mode (RateControlMode).',
  })

export type H264QvbrSettingsSchema = z.infer<typeof H264QvbrSettingsSchema>

export const H264RateControlModeSchema = z
  .enum(['VBR', 'CBR', 'QVBR'])
  .meta({
    description:
      'Use this setting to specify whether this output has a variable bitrate (VBR), constant bitrate (CBR) or quality-defined variable bitrate (QVBR).',
  })

export type H264RateControlModeSchema = z.infer<typeof H264RateControlModeSchema>

export const H264RepeatPpsSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({ description: 'Places a PPS header on each encoded picture, even if repeated.' })

export type H264RepeatPpsSchema = z.infer<typeof H264RepeatPpsSchema>

export const H264ScanTypeConversionModeSchema = z
  .enum(['INTERLACED', 'INTERLACED_OPTIMIZE'])
  .meta({
    description:
      "Use this setting for interlaced outputs, when your output frame rate is half of your input frame rate. In this situation, choose Optimized interlacing (INTERLACED_OPTIMIZE) to create a better quality interlaced output. In this case, each progressive frame from the input corresponds to an interlaced field in the output. Keep the default value, Basic interlacing (INTERLACED), for all other output frame rates. With basic interlacing, MediaConvert performs any frame rate conversion first and then interlaces the frames. When you choose Optimized interlacing and you set your output frame rate to a value that isn't suitable for optimized interlacing, MediaConvert automatically falls back to basic interlacing. Required settings: To use optimized interlacing, you must set Telecine (telecine) to None (NONE) or Soft (SOFT). You can't use optimized interlacing for hard telecine outputs. You must also set Interlace mode (interlaceMode) to a value other than Progressive (PROGRESSIVE).",
  })

export type H264ScanTypeConversionModeSchema = z.infer<typeof H264ScanTypeConversionModeSchema>

export const H264SceneChangeDetectSchema = z
  .enum(['DISABLED', 'ENABLED', 'TRANSITION_DETECTION'])
  .meta({
    description:
      'Enable this setting to insert I-frames at scene changes that the service automatically detects. This improves video quality and is enabled by default. If this output uses QVBR, choose Transition detection (TRANSITION_DETECTION) for further video quality improvement. For more information about QVBR, see https://docs.aws.amazon.com/console/mediaconvert/cbr-vbr-qvbr.',
  })

export type H264SceneChangeDetectSchema = z.infer<typeof H264SceneChangeDetectSchema>

export const H264SlowPalSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({
    description:
      'Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable slow PAL to create a 25 fps output. When you enable slow PAL, MediaConvert relabels the video frames to 25 fps and resamples your audio to keep it synchronized with the video. Note that enabling this setting will slightly reduce the duration of your video. Required settings: You must also set Framerate to 25. In your JSON job specification, set (framerateControl) to (SPECIFIED), (framerateNumerator) to 25 and (framerateDenominator) to 1.',
  })

export type H264SlowPalSchema = z.infer<typeof H264SlowPalSchema>

export const IntegerMin0Max128Schema = z.int().min(0).max(128)

export type IntegerMin0Max128Schema = z.infer<typeof IntegerMin0Max128Schema>

export const H264SpatialAdaptiveQuantizationSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({
    description:
      "Only use this setting when you change the default value, Auto (AUTO), for the setting H264AdaptiveQuantization. When you keep all defaults, excluding H264AdaptiveQuantization and all other adaptive quantization from your JSON job specification, MediaConvert automatically applies the best types of quantization for your video content. When you set H264AdaptiveQuantization to a value other than AUTO, the default value for H264SpatialAdaptiveQuantization is Enabled (ENABLED). Keep this default value to adjust quantization within each frame based on spatial variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas that can sustain more distortion with no noticeable visual degradation and uses more bits on areas where any small distortion will be noticeable. For example, complex textured blocks are encoded with fewer bits and smooth textured blocks are encoded with more bits. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen with a lot of complex texture, you might choose to set H264SpatialAdaptiveQuantization to Disabled (DISABLED). Related setting: When you enable spatial adaptive quantization, set the value for Adaptive quantization (H264AdaptiveQuantization) depending on your content. For homogeneous content, such as cartoons and video games, set it to Low. For content with a wider variety of textures, set it to High or Higher. To manually enable or disable H264SpatialAdaptiveQuantization, you must set Adaptive quantization (H264AdaptiveQuantization) to a value other than AUTO.",
  })

export type H264SpatialAdaptiveQuantizationSchema = z.infer<
  typeof H264SpatialAdaptiveQuantizationSchema
>

export const H264SyntaxSchema = z
  .enum(['DEFAULT', 'RP2027'])
  .meta({ description: 'Produces a bitstream compliant with SMPTE RP-2027.' })

export type H264SyntaxSchema = z.infer<typeof H264SyntaxSchema>

export const H264TelecineSchema = z
  .enum(['NONE', 'SOFT', 'HARD'])
  .meta({
    description:
      'When you do frame rate conversion from 23.976 frames per second (fps) to 29.97 fps, and your output scan type is interlaced, you can optionally enable hard or soft telecine to create a smoother picture. Hard telecine (HARD) produces a 29.97i output. Soft telecine (SOFT) produces an output with a 23.976 output that signals to the video player device to do the conversion during play back. When you keep the default value, None (NONE), MediaConvert does a standard frame rate conversion to 29.97 without doing anything with the field polarity to create a smoother picture.',
  })

export type H264TelecineSchema = z.infer<typeof H264TelecineSchema>

export const H264TemporalAdaptiveQuantizationSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({
    description:
      "Only use this setting when you change the default value, AUTO, for the setting H264AdaptiveQuantization. When you keep all defaults, excluding H264AdaptiveQuantization and all other adaptive quantization from your JSON job specification, MediaConvert automatically applies the best types of quantization for your video content. When you set H264AdaptiveQuantization to a value other than AUTO, the default value for H264TemporalAdaptiveQuantization is Enabled (ENABLED). Keep this default value to adjust quantization within each frame based on temporal variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas of the frame that aren't moving and uses more bits on complex objects with sharp edges that move a lot. For example, this feature improves the readability of text tickers on newscasts and scoreboards on sports matches. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen that doesn't have moving objects with sharp edges, such as sports athletes' faces, you might choose to set H264TemporalAdaptiveQuantization to Disabled (DISABLED). Related setting: When you enable temporal quantization, adjust the strength of the filter with the setting Adaptive quantization (adaptiveQuantization). To manually enable or disable H264TemporalAdaptiveQuantization, you must set Adaptive quantization (H264AdaptiveQuantization) to a value other than AUTO.",
  })

export type H264TemporalAdaptiveQuantizationSchema = z.infer<
  typeof H264TemporalAdaptiveQuantizationSchema
>

export const H264UnregisteredSeiTimecodeSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({
    description: 'Inserts timecode for each frame as 4 bytes of an unregistered SEI message.',
  })

export type H264UnregisteredSeiTimecodeSchema = z.infer<typeof H264UnregisteredSeiTimecodeSchema>

export const H264SettingsSchema = z
  .object({
    AdaptiveQuantization: z
      .intersection(
        H264AdaptiveQuantizationSchema,
        z
          .any()
          .meta({
            description:
              "Keep the default value, Auto (AUTO), for this setting to have MediaConvert automatically apply the best types of quantization for your video content. When you want to apply your quantization settings manually, you must set H264AdaptiveQuantization to a value other than Auto (AUTO). Use this setting to specify the strength of any adaptive quantization filters that you enable. If you don't want MediaConvert to do any adaptive quantization in this transcode, set Adaptive quantization (H264AdaptiveQuantization) to Off (OFF). Related settings: The value that you choose here applies to the following settings: H264FlickerAdaptiveQuantization, H264SpatialAdaptiveQuantization, and H264TemporalAdaptiveQuantization.",
          }),
      )
      .exactOptional(),
    BandwidthReductionFilter: z
      .intersection(
        BandwidthReductionFilterSchema,
        z
          .any()
          .meta({
            description:
              'The Bandwidth reduction filter increases the video quality of your output relative to its bitrate. Use to lower the bitrate of your constant quality QVBR output, with little or no perceptual decrease in quality. Or, use to increase the video quality of outputs with other rate control modes relative to the bitrate that you specify. Bandwidth reduction increases further when your input is low quality or noisy. Outputs that use this feature incur pro-tier pricing. When you include Bandwidth reduction filter, you cannot include the Noise reducer preprocessor.',
          }),
      )
      .exactOptional(),
    Bitrate: z
      .intersection(
        IntegerMin1000Max1152000000Schema,
        z
          .any()
          .meta({
            description:
              'Specify the average bitrate in bits per second. Required for VBR and CBR. For MS Smooth outputs, bitrates must be unique when rounded down to the nearest multiple of 1000.',
          }),
      )
      .exactOptional(),
    CodecLevel: z
      .intersection(
        H264CodecLevelSchema,
        z
          .any()
          .meta({
            description:
              "Specify an H.264 level that is consistent with your output video settings. If you aren't sure what level to specify, choose Auto (AUTO).",
          }),
      )
      .exactOptional(),
    CodecProfile: z
      .intersection(
        H264CodecProfileSchema,
        z
          .any()
          .meta({
            description:
              'H.264 Profile. High 4:2:2 and 10-bit profiles are only available with the AVC-I License.',
          }),
      )
      .exactOptional(),
    DynamicSubGop: z
      .intersection(
        H264DynamicSubGopSchema,
        z
          .any()
          .meta({
            description:
              'Choose Adaptive to improve subjective video quality for high-motion content. This will cause the service to use fewer B-frames (which infer information based on other frames) for high-motion portions of the video and more B-frames for low-motion portions. The maximum number of B-frames is limited by the value you provide for the setting B frames between reference frames (numberBFramesBetweenReferenceFrames).',
          }),
      )
      .exactOptional(),
    EntropyEncoding: z
      .intersection(
        H264EntropyEncodingSchema,
        z
          .any()
          .meta({
            description:
              'Entropy encoding mode. Use CABAC (must be in Main or High profile) or CAVLC.',
          }),
      )
      .exactOptional(),
    FieldEncoding: z
      .intersection(
        H264FieldEncodingSchema,
        z
          .any()
          .meta({
            description:
              'The video encoding method for your MPEG-4 AVC output. Keep the default value, PAFF, to have MediaConvert use PAFF encoding for interlaced outputs. Choose Force field (FORCE_FIELD) to disable PAFF encoding and create separate interlaced fields. Choose MBAFF to disable PAFF and have MediaConvert use MBAFF encoding for interlaced outputs.',
          }),
      )
      .exactOptional(),
    FlickerAdaptiveQuantization: z
      .intersection(
        H264FlickerAdaptiveQuantizationSchema,
        z
          .any()
          .meta({
            description:
              'Only use this setting when you change the default value, AUTO, for the setting H264AdaptiveQuantization. When you keep all defaults, excluding H264AdaptiveQuantization and all other adaptive quantization from your JSON job specification, MediaConvert automatically applies the best types of quantization for your video content. When you set H264AdaptiveQuantization to a value other than AUTO, the default value for H264FlickerAdaptiveQuantization is Disabled (DISABLED). Change this value to Enabled (ENABLED) to reduce I-frame pop. I-frame pop appears as a visual flicker that can arise when the encoder saves bits by copying some macroblocks many times from frame to frame, and then refreshes them at the I-frame. When you enable this setting, the encoder updates these macroblocks slightly more often to smooth out the flicker. To manually enable or disable H264FlickerAdaptiveQuantization, you must set Adaptive quantization (H264AdaptiveQuantization) to a value other than AUTO.',
          }),
      )
      .exactOptional(),
    FramerateControl: z
      .intersection(
        H264FramerateControlSchema,
        z
          .any()
          .meta({
            description:
              'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
          }),
      )
      .exactOptional(),
    FramerateConversionAlgorithm: z
      .intersection(
        H264FramerateConversionAlgorithmSchema,
        z
          .any()
          .meta({
            description:
              'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
          }),
      )
      .exactOptional(),
    FramerateDenominator: z
      .intersection(
        IntegerMin1Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateDenominator to specify the denominator of this fraction. In this example, use 1001 for the value of FramerateDenominator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
          }),
      )
      .exactOptional(),
    FramerateNumerator: z
      .intersection(
        IntegerMin1Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateNumerator to specify the numerator of this fraction. In this example, use 24000 for the value of FramerateNumerator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
          }),
      )
      .exactOptional(),
    GopBReference: z
      .intersection(
        H264GopBReferenceSchema,
        z
          .any()
          .meta({
            description:
              'If enable, use reference B frames for GOP structures that have B frames > 1.',
          }),
      )
      .exactOptional(),
    GopClosedCadence: z
      .intersection(
        IntegerMin0Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              "Specify the relative frequency of open to closed GOPs in this output. For example, if you want to allow four open GOPs and then require a closed GOP, set this value to 5. We recommend that you have the transcoder automatically choose this value for you based on characteristics of your input video. To enable this automatic behavior, keep the default value by leaving this setting out of your JSON job specification. In the console, do this by keeping the default empty value. If you do explicitly specify a value, for segmented outputs, don't set this value to 0.",
          }),
      )
      .exactOptional(),
    GopSize: z
      .intersection(
        DoubleMin0Schema,
        z
          .any()
          .meta({
            description:
              'Use this setting only when you set GOP mode control (GopSizeUnits) to Specified, frames (FRAMES) or Specified, seconds (SECONDS). Specify the GOP length using a whole number of frames or a decimal value of seconds. MediaConvert will interpret this value as frames or seconds depending on the value you choose for GOP mode control (GopSizeUnits). If you want to allow MediaConvert to automatically determine GOP size, leave GOP size blank and set GOP mode control to Auto (AUTO). If your output group specifies HLS, DASH, or CMAF, leave GOP size blank and set GOP mode control to Auto in each output in your output group.',
          }),
      )
      .exactOptional(),
    GopSizeUnits: z
      .intersection(
        H264GopSizeUnitsSchema,
        z
          .any()
          .meta({
            description:
              "Specify how the transcoder determines GOP size for this output. We recommend that you have the transcoder automatically choose this value for you based on characteristics of your input video. To enable this automatic behavior, choose Auto (AUTO) and and leave GOP size (GopSize) blank. By default, if you don't specify GOP mode control (GopSizeUnits), MediaConvert will use automatic behavior. If your output group specifies HLS, DASH, or CMAF, set GOP mode control to Auto and leave GOP size blank in each output in your output group. To explicitly specify the GOP length, choose Specified, frames (FRAMES) or Specified, seconds (SECONDS) and then provide the GOP length in the related setting GOP size (GopSize).",
          }),
      )
      .exactOptional(),
    HrdBufferFinalFillPercentage: z
      .intersection(
        IntegerMin0Max100Schema,
        z
          .any()
          .meta({
            description:
              "If your downstream systems have strict buffer requirements: Specify the minimum percentage of the HRD buffer that's available at the end of each encoded video segment. For the best video quality: Set to 0 or leave blank to automatically determine the final buffer fill percentage.",
          }),
      )
      .exactOptional(),
    HrdBufferInitialFillPercentage: z
      .intersection(
        IntegerMin0Max100Schema,
        z
          .any()
          .meta({
            description:
              'Percentage of the buffer that should initially be filled (HRD buffer model).',
          }),
      )
      .exactOptional(),
    HrdBufferSize: z
      .intersection(
        IntegerMin0Max1152000000Schema,
        z
          .any()
          .meta({
            description:
              'Size of buffer (HRD buffer model) in bits. For example, enter five megabits as 5000000.',
          }),
      )
      .exactOptional(),
    InterlaceMode: z
      .intersection(
        H264InterlaceModeSchema,
        z
          .any()
          .meta({
            description:
              "Choose the scan line type for the output. Keep the default value, Progressive (PROGRESSIVE) to create a progressive output, regardless of the scan type of your input. Use Top field first (TOP_FIELD) or Bottom field first (BOTTOM_FIELD) to create an output that's interlaced with the same field polarity throughout. Use Follow, default top (FOLLOW_TOP_FIELD) or Follow, default bottom (FOLLOW_BOTTOM_FIELD) to produce outputs with the same field polarity as the source. For jobs that have multiple inputs, the output field polarity might change over the course of the output. Follow behavior depends on the input scan type. If the source is interlaced, the output will be interlaced with the same polarity as the source. If the source is progressive, the output will be interlaced with top field bottom field first, depending on which of the Follow options you choose.",
          }),
      )
      .exactOptional(),
    MaxBitrate: z
      .intersection(
        IntegerMin1000Max1152000000Schema,
        z
          .any()
          .meta({
            description:
              'Maximum bitrate in bits/second. For example, enter five megabits per second as 5000000. Required when Rate control mode is QVBR.',
          }),
      )
      .exactOptional(),
    MinIInterval: z
      .intersection(
        IntegerMin0Max30Schema,
        z
          .any()
          .meta({
            description:
              'Use this setting only when you also enable Scene change detection (SceneChangeDetect). This setting determines how the encoder manages the spacing between I-frames that it inserts as part of the I-frame cadence and the I-frames that it inserts for Scene change detection. We recommend that you have the transcoder automatically choose this value for you based on characteristics of your input video. To enable this automatic behavior, keep the default value by leaving this setting out of your JSON job specification. In the console, do this by keeping the default empty value. When you explicitly specify a value for this setting, the encoder determines whether to skip a cadence-driven I-frame by the value you set. For example, if you set Min I interval (minIInterval) to 5 and a cadence-driven I-frame would fall within 5 frames of a scene-change I-frame, then the encoder skips the cadence-driven I-frame. In this way, one GOP is shrunk slightly and one GOP is stretched slightly. When the cadence-driven I-frames are farther from the scene-change I-frame than the value you set, then the encoder leaves all I-frames in place and the GOPs surrounding the scene change are smaller than the usual cadence GOPs.',
          }),
      )
      .exactOptional(),
    NumberBFramesBetweenReferenceFrames: z
      .intersection(
        IntegerMin0Max7Schema,
        z
          .any()
          .meta({
            description:
              'This setting to determines the number of B-frames that MediaConvert puts between reference frames in this output. We recommend that you use automatic behavior to allow the transcoder to choose the best value based on characteristics of your input video. In the console, choose AUTO to select this automatic behavior. When you manually edit your JSON job specification, leave this setting out to choose automatic behavior. When you want to specify this number explicitly, choose a whole number from 0 through 7.',
          }),
      )
      .exactOptional(),
    NumberReferenceFrames: z
      .intersection(
        IntegerMin1Max6Schema,
        z
          .any()
          .meta({
            description:
              'Number of reference frames to use. The encoder may use more than requested if using B-frames and/or interlaced encoding.',
          }),
      )
      .exactOptional(),
    ParControl: z
      .intersection(
        H264ParControlSchema,
        z
          .any()
          .meta({
            description:
              'Optional. Specify how the service determines the pixel aspect ratio (PAR) for this output. The default behavior, Follow source (INITIALIZE_FROM_SOURCE), uses the PAR from your input video for your output. To specify a different PAR in the console, choose any value other than Follow source. To specify a different PAR by editing the JSON job specification, choose SPECIFIED. When you choose SPECIFIED for this setting, you must also specify values for the parNumerator and parDenominator settings.',
          }),
      )
      .exactOptional(),
    ParDenominator: z
      .intersection(
        IntegerMin1Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Required when you set Pixel aspect ratio (parControl) to SPECIFIED. On the console, this corresponds to any value other than Follow source. When you specify an output pixel aspect ratio (PAR) that is different from your input video PAR, provide your output PAR as a ratio. For example, for D1/DV NTSC widescreen, you would specify the ratio 40:33. In this example, the value for parDenominator is 33.',
          }),
      )
      .exactOptional(),
    ParNumerator: z
      .intersection(
        IntegerMin1Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Required when you set Pixel aspect ratio (parControl) to SPECIFIED. On the console, this corresponds to any value other than Follow source. When you specify an output pixel aspect ratio (PAR) that is different from your input video PAR, provide your output PAR as a ratio. For example, for D1/DV NTSC widescreen, you would specify the ratio 40:33. In this example, the value for parNumerator is 40.',
          }),
      )
      .exactOptional(),
    QualityTuningLevel: z
      .intersection(
        H264QualityTuningLevelSchema,
        z
          .any()
          .meta({
            description:
              'Optional. Use Quality tuning level (qualityTuningLevel) to choose how you want to trade off encoding speed for output video quality. The default behavior is faster, lower quality, single-pass encoding.',
          }),
      )
      .exactOptional(),
    QvbrSettings: z
      .intersection(
        H264QvbrSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings for quality-defined variable bitrate encoding with the H.265 codec. Use these settings only when you set QVBR for Rate control mode (RateControlMode).',
          }),
      )
      .exactOptional(),
    RateControlMode: z
      .intersection(
        H264RateControlModeSchema,
        z
          .any()
          .meta({
            description:
              'Use this setting to specify whether this output has a variable bitrate (VBR), constant bitrate (CBR) or quality-defined variable bitrate (QVBR).',
          }),
      )
      .exactOptional(),
    RepeatPps: z
      .intersection(
        H264RepeatPpsSchema,
        z
          .any()
          .meta({ description: 'Places a PPS header on each encoded picture, even if repeated.' }),
      )
      .exactOptional(),
    ScanTypeConversionMode: z
      .intersection(
        H264ScanTypeConversionModeSchema,
        z
          .any()
          .meta({
            description:
              "Use this setting for interlaced outputs, when your output frame rate is half of your input frame rate. In this situation, choose Optimized interlacing (INTERLACED_OPTIMIZE) to create a better quality interlaced output. In this case, each progressive frame from the input corresponds to an interlaced field in the output. Keep the default value, Basic interlacing (INTERLACED), for all other output frame rates. With basic interlacing, MediaConvert performs any frame rate conversion first and then interlaces the frames. When you choose Optimized interlacing and you set your output frame rate to a value that isn't suitable for optimized interlacing, MediaConvert automatically falls back to basic interlacing. Required settings: To use optimized interlacing, you must set Telecine (telecine) to None (NONE) or Soft (SOFT). You can't use optimized interlacing for hard telecine outputs. You must also set Interlace mode (interlaceMode) to a value other than Progressive (PROGRESSIVE).",
          }),
      )
      .exactOptional(),
    SceneChangeDetect: z
      .intersection(
        H264SceneChangeDetectSchema,
        z
          .any()
          .meta({
            description:
              'Enable this setting to insert I-frames at scene changes that the service automatically detects. This improves video quality and is enabled by default. If this output uses QVBR, choose Transition detection (TRANSITION_DETECTION) for further video quality improvement. For more information about QVBR, see https://docs.aws.amazon.com/console/mediaconvert/cbr-vbr-qvbr.',
          }),
      )
      .exactOptional(),
    Slices: z
      .intersection(
        IntegerMin1Max32Schema,
        z
          .any()
          .meta({
            description:
              'Number of slices per picture. Must be less than or equal to the number of macroblock rows for progressive pictures, and less than or equal to half the number of macroblock rows for interlaced pictures.',
          }),
      )
      .exactOptional(),
    SlowPal: z
      .intersection(
        H264SlowPalSchema,
        z
          .any()
          .meta({
            description:
              'Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable slow PAL to create a 25 fps output. When you enable slow PAL, MediaConvert relabels the video frames to 25 fps and resamples your audio to keep it synchronized with the video. Note that enabling this setting will slightly reduce the duration of your video. Required settings: You must also set Framerate to 25. In your JSON job specification, set (framerateControl) to (SPECIFIED), (framerateNumerator) to 25 and (framerateDenominator) to 1.',
          }),
      )
      .exactOptional(),
    Softness: z
      .intersection(
        IntegerMin0Max128Schema,
        z
          .any()
          .meta({
            description:
              "Ignore this setting unless you need to comply with a specification that requires a specific value. If you don't have a specification requirement, we recommend that you adjust the softness of your output by using a lower value for the setting Sharpness (sharpness) or by enabling a noise reducer filter (noiseReducerFilter). The Softness (softness) setting specifies the quantization matrices that the encoder uses. Keep the default value, 0, for flat quantization. Choose the value 1 or 16 to use the default JVT softening quantization matricies from the H.264 specification. Choose a value from 17 to 128 to use planar interpolation. Increasing values from 17 to 128 result in increasing reduction of high-frequency data. The value 128 results in the softest video.",
          }),
      )
      .exactOptional(),
    SpatialAdaptiveQuantization: z
      .intersection(
        H264SpatialAdaptiveQuantizationSchema,
        z
          .any()
          .meta({
            description:
              "Only use this setting when you change the default value, Auto (AUTO), for the setting H264AdaptiveQuantization. When you keep all defaults, excluding H264AdaptiveQuantization and all other adaptive quantization from your JSON job specification, MediaConvert automatically applies the best types of quantization for your video content. When you set H264AdaptiveQuantization to a value other than AUTO, the default value for H264SpatialAdaptiveQuantization is Enabled (ENABLED). Keep this default value to adjust quantization within each frame based on spatial variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas that can sustain more distortion with no noticeable visual degradation and uses more bits on areas where any small distortion will be noticeable. For example, complex textured blocks are encoded with fewer bits and smooth textured blocks are encoded with more bits. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen with a lot of complex texture, you might choose to set H264SpatialAdaptiveQuantization to Disabled (DISABLED). Related setting: When you enable spatial adaptive quantization, set the value for Adaptive quantization (H264AdaptiveQuantization) depending on your content. For homogeneous content, such as cartoons and video games, set it to Low. For content with a wider variety of textures, set it to High or Higher. To manually enable or disable H264SpatialAdaptiveQuantization, you must set Adaptive quantization (H264AdaptiveQuantization) to a value other than AUTO.",
          }),
      )
      .exactOptional(),
    Syntax: z
      .intersection(
        H264SyntaxSchema,
        z.any().meta({ description: 'Produces a bitstream compliant with SMPTE RP-2027.' }),
      )
      .exactOptional(),
    Telecine: z
      .intersection(
        H264TelecineSchema,
        z
          .any()
          .meta({
            description:
              'When you do frame rate conversion from 23.976 frames per second (fps) to 29.97 fps, and your output scan type is interlaced, you can optionally enable hard or soft telecine to create a smoother picture. Hard telecine (HARD) produces a 29.97i output. Soft telecine (SOFT) produces an output with a 23.976 output that signals to the video player device to do the conversion during play back. When you keep the default value, None (NONE), MediaConvert does a standard frame rate conversion to 29.97 without doing anything with the field polarity to create a smoother picture.',
          }),
      )
      .exactOptional(),
    TemporalAdaptiveQuantization: z
      .intersection(
        H264TemporalAdaptiveQuantizationSchema,
        z
          .any()
          .meta({
            description:
              "Only use this setting when you change the default value, AUTO, for the setting H264AdaptiveQuantization. When you keep all defaults, excluding H264AdaptiveQuantization and all other adaptive quantization from your JSON job specification, MediaConvert automatically applies the best types of quantization for your video content. When you set H264AdaptiveQuantization to a value other than AUTO, the default value for H264TemporalAdaptiveQuantization is Enabled (ENABLED). Keep this default value to adjust quantization within each frame based on temporal variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas of the frame that aren't moving and uses more bits on complex objects with sharp edges that move a lot. For example, this feature improves the readability of text tickers on newscasts and scoreboards on sports matches. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen that doesn't have moving objects with sharp edges, such as sports athletes' faces, you might choose to set H264TemporalAdaptiveQuantization to Disabled (DISABLED). Related setting: When you enable temporal quantization, adjust the strength of the filter with the setting Adaptive quantization (adaptiveQuantization). To manually enable or disable H264TemporalAdaptiveQuantization, you must set Adaptive quantization (H264AdaptiveQuantization) to a value other than AUTO.",
          }),
      )
      .exactOptional(),
    UnregisteredSeiTimecode: z
      .intersection(
        H264UnregisteredSeiTimecodeSchema,
        z
          .any()
          .meta({
            description:
              'Inserts timecode for each frame as 4 bytes of an unregistered SEI message.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value H_264.',
  })

export type H264SettingsSchema = z.infer<typeof H264SettingsSchema>

export const H265AdaptiveQuantizationSchema = z
  .enum(['OFF', 'LOW', 'MEDIUM', 'HIGH', 'HIGHER', 'MAX', 'AUTO'])
  .meta({
    description:
      'When you set Adaptive Quantization (H265AdaptiveQuantization) to Auto (AUTO), or leave blank, MediaConvert automatically applies quantization to improve the video quality of your output. Set Adaptive Quantization to Low (LOW), Medium (MEDIUM), High (HIGH), Higher (HIGHER), or Max (MAX) to manually control the strength of the quantization filter. When you do, you can specify a value for Spatial Adaptive Quantization (H265SpatialAdaptiveQuantization), Temporal Adaptive Quantization (H265TemporalAdaptiveQuantization), and Flicker Adaptive Quantization (H265FlickerAdaptiveQuantization), to further control the quantization filter. Set Adaptive Quantization to Off (OFF) to apply no quantization to your output.',
  })

export type H265AdaptiveQuantizationSchema = z.infer<typeof H265AdaptiveQuantizationSchema>

export const H265AlternateTransferFunctionSeiSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({
    description:
      'Enables Alternate Transfer Function SEI message for outputs using Hybrid Log Gamma (HLG) Electro-Optical Transfer Function (EOTF).',
  })

export type H265AlternateTransferFunctionSeiSchema = z.infer<
  typeof H265AlternateTransferFunctionSeiSchema
>

export const IntegerMin1000Max1466400000Schema = z.int().min(1000).max(1466400000)

export type IntegerMin1000Max1466400000Schema = z.infer<typeof IntegerMin1000Max1466400000Schema>

export const H265CodecLevelSchema = z
  .enum([
    'AUTO',
    'LEVEL_1',
    'LEVEL_2',
    'LEVEL_2_1',
    'LEVEL_3',
    'LEVEL_3_1',
    'LEVEL_4',
    'LEVEL_4_1',
    'LEVEL_5',
    'LEVEL_5_1',
    'LEVEL_5_2',
    'LEVEL_6',
    'LEVEL_6_1',
    'LEVEL_6_2',
  ])
  .meta({ description: 'H.265 Level.' })

export type H265CodecLevelSchema = z.infer<typeof H265CodecLevelSchema>

export const H265CodecProfileSchema = z
  .enum([
    'MAIN_MAIN',
    'MAIN_HIGH',
    'MAIN10_MAIN',
    'MAIN10_HIGH',
    'MAIN_422_8BIT_MAIN',
    'MAIN_422_8BIT_HIGH',
    'MAIN_422_10BIT_MAIN',
    'MAIN_422_10BIT_HIGH',
  ])
  .meta({
    description:
      'Represents the Profile and Tier, per the HEVC (H.265) specification. Selections are grouped as [Profile] / [Tier], so "Main/High" represents Main Profile with High Tier. 4:2:2 profiles are only available with the HEVC 4:2:2 License.',
  })

export type H265CodecProfileSchema = z.infer<typeof H265CodecProfileSchema>

export const H265DynamicSubGopSchema = z
  .enum(['ADAPTIVE', 'STATIC'])
  .meta({
    description:
      'Choose Adaptive to improve subjective video quality for high-motion content. This will cause the service to use fewer B-frames (which infer information based on other frames) for high-motion portions of the video and more B-frames for low-motion portions. The maximum number of B-frames is limited by the value you provide for the setting B frames between reference frames (numberBFramesBetweenReferenceFrames).',
  })

export type H265DynamicSubGopSchema = z.infer<typeof H265DynamicSubGopSchema>

export const H265FlickerAdaptiveQuantizationSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({
    description:
      'Enable this setting to have the encoder reduce I-frame pop. I-frame pop appears as a visual flicker that can arise when the encoder saves bits by copying some macroblocks many times from frame to frame, and then refreshes them at the I-frame. When you enable this setting, the encoder updates these macroblocks slightly more often to smooth out the flicker. This setting is disabled by default. Related setting: In addition to enabling this setting, you must also set adaptiveQuantization to a value other than Off (OFF).',
  })

export type H265FlickerAdaptiveQuantizationSchema = z.infer<
  typeof H265FlickerAdaptiveQuantizationSchema
>

export const H265FramerateControlSchema = z
  .enum(['INITIALIZE_FROM_SOURCE', 'SPECIFIED'])
  .meta({
    description:
      'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
  })

export type H265FramerateControlSchema = z.infer<typeof H265FramerateControlSchema>

export const H265FramerateConversionAlgorithmSchema = z
  .enum(['DUPLICATE_DROP', 'INTERPOLATE', 'FRAMEFORMER'])
  .meta({
    description:
      'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
  })

export type H265FramerateConversionAlgorithmSchema = z.infer<
  typeof H265FramerateConversionAlgorithmSchema
>

export const H265GopBReferenceSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({
    description: 'If enable, use reference B frames for GOP structures that have B frames > 1.',
  })

export type H265GopBReferenceSchema = z.infer<typeof H265GopBReferenceSchema>

export const H265GopSizeUnitsSchema = z
  .enum(['FRAMES', 'SECONDS', 'AUTO'])
  .meta({
    description:
      "Specify how the transcoder determines GOP size for this output. We recommend that you have the transcoder automatically choose this value for you based on characteristics of your input video. To enable this automatic behavior, choose Auto (AUTO) and and leave GOP size (GopSize) blank. By default, if you don't specify GOP mode control (GopSizeUnits), MediaConvert will use automatic behavior. If your output group specifies HLS, DASH, or CMAF, set GOP mode control to Auto and leave GOP size blank in each output in your output group. To explicitly specify the GOP length, choose Specified, frames (FRAMES) or Specified, seconds (SECONDS) and then provide the GOP length in the related setting GOP size (GopSize).",
  })

export type H265GopSizeUnitsSchema = z.infer<typeof H265GopSizeUnitsSchema>

export const IntegerMin0Max1466400000Schema = z.int().min(0).max(1466400000)

export type IntegerMin0Max1466400000Schema = z.infer<typeof IntegerMin0Max1466400000Schema>

export const H265InterlaceModeSchema = z
  .enum(['PROGRESSIVE', 'TOP_FIELD', 'BOTTOM_FIELD', 'FOLLOW_TOP_FIELD', 'FOLLOW_BOTTOM_FIELD'])
  .meta({
    description:
      "Choose the scan line type for the output. Keep the default value, Progressive (PROGRESSIVE) to create a progressive output, regardless of the scan type of your input. Use Top field first (TOP_FIELD) or Bottom field first (BOTTOM_FIELD) to create an output that's interlaced with the same field polarity throughout. Use Follow, default top (FOLLOW_TOP_FIELD) or Follow, default bottom (FOLLOW_BOTTOM_FIELD) to produce outputs with the same field polarity as the source. For jobs that have multiple inputs, the output field polarity might change over the course of the output. Follow behavior depends on the input scan type. If the source is interlaced, the output will be interlaced with the same polarity as the source. If the source is progressive, the output will be interlaced with top field bottom field first, depending on which of the Follow options you choose.",
  })

export type H265InterlaceModeSchema = z.infer<typeof H265InterlaceModeSchema>

export const H265ParControlSchema = z
  .enum(['INITIALIZE_FROM_SOURCE', 'SPECIFIED'])
  .meta({
    description:
      'Optional. Specify how the service determines the pixel aspect ratio (PAR) for this output. The default behavior, Follow source (INITIALIZE_FROM_SOURCE), uses the PAR from your input video for your output. To specify a different PAR in the console, choose any value other than Follow source. To specify a different PAR by editing the JSON job specification, choose SPECIFIED. When you choose SPECIFIED for this setting, you must also specify values for the parNumerator and parDenominator settings.',
  })

export type H265ParControlSchema = z.infer<typeof H265ParControlSchema>

export const H265QualityTuningLevelSchema = z
  .enum(['SINGLE_PASS', 'SINGLE_PASS_HQ', 'MULTI_PASS_HQ'])
  .meta({
    description:
      'Optional. Use Quality tuning level (qualityTuningLevel) to choose how you want to trade off encoding speed for output video quality. The default behavior is faster, lower quality, single-pass encoding.',
  })

export type H265QualityTuningLevelSchema = z.infer<typeof H265QualityTuningLevelSchema>

export const H265QvbrSettingsSchema = z
  .object({
    MaxAverageBitrate: z
      .intersection(
        IntegerMin1000Max1466400000Schema,
        z
          .any()
          .meta({
            description:
              'Use this setting only when Rate control mode is QVBR and Quality tuning level is Multi-pass HQ. For Max average bitrate values suited to the complexity of your input video, the service limits the average bitrate of the video part of this output to the value that you choose. That is, the total size of the video element is less than or equal to the value you set multiplied by the number of seconds of encoded output.',
          }),
      )
      .exactOptional(),
    QvbrQualityLevel: z
      .intersection(
        IntegerMin1Max10Schema,
        z
          .any()
          .meta({
            description:
              'Use this setting only when you set Rate control mode (RateControlMode) to QVBR. Specify the target quality level for this output. MediaConvert determines the right number of bits to use for each part of the video to maintain the video quality that you specify. When you keep the default value, AUTO, MediaConvert picks a quality level for you, based on characteristics of your input video. If you prefer to specify a quality level, specify a number from 1 through 10. Use higher numbers for greater quality. Level 10 results in nearly lossless compression. The quality level for most broadcast-quality transcodes is between 6 and 9. Optionally, to specify a value between whole numbers, also provide a value for the setting qvbrQualityLevelFineTune. For example, if you want your QVBR quality level to be 7.33, set qvbrQualityLevel to 7 and set qvbrQualityLevelFineTune to .33.',
          }),
      )
      .exactOptional(),
    QvbrQualityLevelFineTune: z
      .intersection(
        DoubleMin0Max1Schema,
        z
          .any()
          .meta({
            description:
              'Optional. Specify a value here to set the QVBR quality to a level that is between whole numbers. For example, if you want your QVBR quality level to be 7.33, set qvbrQualityLevel to 7 and set qvbrQualityLevelFineTune to .33. MediaConvert rounds your QVBR quality level to the nearest third of a whole number. For example, if you set qvbrQualityLevel to 7 and you set qvbrQualityLevelFineTune to .25, your actual QVBR quality level is 7.33.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Settings for quality-defined variable bitrate encoding with the H.265 codec. Use these settings only when you set QVBR for Rate control mode (RateControlMode).',
  })

export type H265QvbrSettingsSchema = z.infer<typeof H265QvbrSettingsSchema>

export const H265RateControlModeSchema = z
  .enum(['VBR', 'CBR', 'QVBR'])
  .meta({
    description:
      'Use this setting to specify whether this output has a variable bitrate (VBR), constant bitrate (CBR) or quality-defined variable bitrate (QVBR).',
  })

export type H265RateControlModeSchema = z.infer<typeof H265RateControlModeSchema>

export const H265SampleAdaptiveOffsetFilterModeSchema = z
  .enum(['DEFAULT', 'ADAPTIVE', 'OFF'])
  .meta({
    description:
      'Specify Sample Adaptive Offset (SAO) filter strength. Adaptive mode dynamically selects best strength based on content',
  })

export type H265SampleAdaptiveOffsetFilterModeSchema = z.infer<
  typeof H265SampleAdaptiveOffsetFilterModeSchema
>

export const H265ScanTypeConversionModeSchema = z
  .enum(['INTERLACED', 'INTERLACED_OPTIMIZE'])
  .meta({
    description:
      "Use this setting for interlaced outputs, when your output frame rate is half of your input frame rate. In this situation, choose Optimized interlacing (INTERLACED_OPTIMIZE) to create a better quality interlaced output. In this case, each progressive frame from the input corresponds to an interlaced field in the output. Keep the default value, Basic interlacing (INTERLACED), for all other output frame rates. With basic interlacing, MediaConvert performs any frame rate conversion first and then interlaces the frames. When you choose Optimized interlacing and you set your output frame rate to a value that isn't suitable for optimized interlacing, MediaConvert automatically falls back to basic interlacing. Required settings: To use optimized interlacing, you must set Telecine (telecine) to None (NONE) or Soft (SOFT). You can't use optimized interlacing for hard telecine outputs. You must also set Interlace mode (interlaceMode) to a value other than Progressive (PROGRESSIVE).",
  })

export type H265ScanTypeConversionModeSchema = z.infer<typeof H265ScanTypeConversionModeSchema>

export const H265SceneChangeDetectSchema = z
  .enum(['DISABLED', 'ENABLED', 'TRANSITION_DETECTION'])
  .meta({
    description:
      'Enable this setting to insert I-frames at scene changes that the service automatically detects. This improves video quality and is enabled by default. If this output uses QVBR, choose Transition detection (TRANSITION_DETECTION) for further video quality improvement. For more information about QVBR, see https://docs.aws.amazon.com/console/mediaconvert/cbr-vbr-qvbr.',
  })

export type H265SceneChangeDetectSchema = z.infer<typeof H265SceneChangeDetectSchema>

export const H265SlowPalSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({
    description:
      'Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable slow PAL to create a 25 fps output. When you enable slow PAL, MediaConvert relabels the video frames to 25 fps and resamples your audio to keep it synchronized with the video. Note that enabling this setting will slightly reduce the duration of your video. Required settings: You must also set Framerate to 25. In your JSON job specification, set (framerateControl) to (SPECIFIED), (framerateNumerator) to 25 and (framerateDenominator) to 1.',
  })

export type H265SlowPalSchema = z.infer<typeof H265SlowPalSchema>

export const H265SpatialAdaptiveQuantizationSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({
    description:
      "Keep the default value, Enabled (ENABLED), to adjust quantization within each frame based on spatial variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas that can sustain more distortion with no noticeable visual degradation and uses more bits on areas where any small distortion will be noticeable. For example, complex textured blocks are encoded with fewer bits and smooth textured blocks are encoded with more bits. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen with a lot of complex texture, you might choose to disable this feature. Related setting: When you enable spatial adaptive quantization, set the value for Adaptive quantization (adaptiveQuantization) depending on your content. For homogeneous content, such as cartoons and video games, set it to Low. For content with a wider variety of textures, set it to High or Higher.",
  })

export type H265SpatialAdaptiveQuantizationSchema = z.infer<
  typeof H265SpatialAdaptiveQuantizationSchema
>

export const H265TelecineSchema = z
  .enum(['NONE', 'SOFT', 'HARD'])
  .meta({
    description:
      'This field applies only if the Streams > Advanced > Framerate (framerate) field is set to 29.970. This field works with the Streams > Advanced > Preprocessors > Deinterlacer field (deinterlace_mode) and the Streams > Advanced > Interlaced Mode field (interlace_mode) to identify the scan type for the output: Progressive, Interlaced, Hard Telecine or Soft Telecine. - Hard: produces 29.97i output from 23.976 input. - Soft: produces 23.976; the player converts this output to 29.97i.',
  })

export type H265TelecineSchema = z.infer<typeof H265TelecineSchema>

export const H265TemporalAdaptiveQuantizationSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({
    description:
      "Keep the default value, Enabled (ENABLED), to adjust quantization within each frame based on temporal variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas of the frame that aren't moving and uses more bits on complex objects with sharp edges that move a lot. For example, this feature improves the readability of text tickers on newscasts and scoreboards on sports matches. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen that doesn't have moving objects with sharp edges, such as sports athletes' faces, you might choose to disable this feature. Related setting: When you enable temporal quantization, adjust the strength of the filter with the setting Adaptive quantization (adaptiveQuantization).",
  })

export type H265TemporalAdaptiveQuantizationSchema = z.infer<
  typeof H265TemporalAdaptiveQuantizationSchema
>

export const H265TemporalIdsSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({
    description:
      'Enables temporal layer identifiers in the encoded bitstream. Up to 3 layers are supported depending on GOP structure: I- and P-frames form one layer, reference B-frames can form a second layer and non-reference b-frames can form a third layer. Decoders can optionally decode only the lower temporal layers to generate a lower frame rate output. For example, given a bitstream with temporal IDs and with b-frames = 1 (i.e. IbPbPb display order), a decoder could decode all the frames for full frame rate output or only the I and P frames (lowest temporal layer) for a half frame rate output.',
  })

export type H265TemporalIdsSchema = z.infer<typeof H265TemporalIdsSchema>

export const H265TilesSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({
    description:
      'Enable use of tiles, allowing horizontal as well as vertical subdivision of the encoded pictures.',
  })

export type H265TilesSchema = z.infer<typeof H265TilesSchema>

export const H265UnregisteredSeiTimecodeSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({
    description: 'Inserts timecode for each frame as 4 bytes of an unregistered SEI message.',
  })

export type H265UnregisteredSeiTimecodeSchema = z.infer<typeof H265UnregisteredSeiTimecodeSchema>

export const H265WriteMp4PackagingTypeSchema = z
  .enum(['HVC1', 'HEV1'])
  .meta({
    description:
      "If the location of parameter set NAL units doesn't matter in your workflow, ignore this setting. Use this setting only with CMAF or DASH outputs, or with standalone file outputs in an MPEG-4 container (MP4 outputs). Choose HVC1 to mark your output as HVC1. This makes your output compliant with the following specification: ISO IECJTC1 SC29 N13798 Text ISO/IEC FDIS 14496-15 3rd Edition. For these outputs, the service stores parameter set NAL units in the sample headers but not in the samples directly. For MP4 outputs, when you choose HVC1, your output video might not work properly with some downstream systems and video players. The service defaults to marking your output as HEV1. For these outputs, the service writes parameter set NAL units directly into the samples.",
  })

export type H265WriteMp4PackagingTypeSchema = z.infer<typeof H265WriteMp4PackagingTypeSchema>

export const H265SettingsSchema = z
  .object({
    AdaptiveQuantization: z
      .intersection(
        H265AdaptiveQuantizationSchema,
        z
          .any()
          .meta({
            description:
              'When you set Adaptive Quantization (H265AdaptiveQuantization) to Auto (AUTO), or leave blank, MediaConvert automatically applies quantization to improve the video quality of your output. Set Adaptive Quantization to Low (LOW), Medium (MEDIUM), High (HIGH), Higher (HIGHER), or Max (MAX) to manually control the strength of the quantization filter. When you do, you can specify a value for Spatial Adaptive Quantization (H265SpatialAdaptiveQuantization), Temporal Adaptive Quantization (H265TemporalAdaptiveQuantization), and Flicker Adaptive Quantization (H265FlickerAdaptiveQuantization), to further control the quantization filter. Set Adaptive Quantization to Off (OFF) to apply no quantization to your output.',
          }),
      )
      .exactOptional(),
    AlternateTransferFunctionSei: z
      .intersection(
        H265AlternateTransferFunctionSeiSchema,
        z
          .any()
          .meta({
            description:
              'Enables Alternate Transfer Function SEI message for outputs using Hybrid Log Gamma (HLG) Electro-Optical Transfer Function (EOTF).',
          }),
      )
      .exactOptional(),
    Bitrate: z
      .intersection(
        IntegerMin1000Max1466400000Schema,
        z
          .any()
          .meta({
            description:
              'Specify the average bitrate in bits per second. Required for VBR and CBR. For MS Smooth outputs, bitrates must be unique when rounded down to the nearest multiple of 1000.',
          }),
      )
      .exactOptional(),
    CodecLevel: z
      .intersection(H265CodecLevelSchema, z.any().meta({ description: 'H.265 Level.' }))
      .exactOptional(),
    CodecProfile: z
      .intersection(
        H265CodecProfileSchema,
        z
          .any()
          .meta({
            description:
              'Represents the Profile and Tier, per the HEVC (H.265) specification. Selections are grouped as [Profile] / [Tier], so "Main/High" represents Main Profile with High Tier. 4:2:2 profiles are only available with the HEVC 4:2:2 License.',
          }),
      )
      .exactOptional(),
    DynamicSubGop: z
      .intersection(
        H265DynamicSubGopSchema,
        z
          .any()
          .meta({
            description:
              'Choose Adaptive to improve subjective video quality for high-motion content. This will cause the service to use fewer B-frames (which infer information based on other frames) for high-motion portions of the video and more B-frames for low-motion portions. The maximum number of B-frames is limited by the value you provide for the setting B frames between reference frames (numberBFramesBetweenReferenceFrames).',
          }),
      )
      .exactOptional(),
    FlickerAdaptiveQuantization: z
      .intersection(
        H265FlickerAdaptiveQuantizationSchema,
        z
          .any()
          .meta({
            description:
              'Enable this setting to have the encoder reduce I-frame pop. I-frame pop appears as a visual flicker that can arise when the encoder saves bits by copying some macroblocks many times from frame to frame, and then refreshes them at the I-frame. When you enable this setting, the encoder updates these macroblocks slightly more often to smooth out the flicker. This setting is disabled by default. Related setting: In addition to enabling this setting, you must also set adaptiveQuantization to a value other than Off (OFF).',
          }),
      )
      .exactOptional(),
    FramerateControl: z
      .intersection(
        H265FramerateControlSchema,
        z
          .any()
          .meta({
            description:
              'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
          }),
      )
      .exactOptional(),
    FramerateConversionAlgorithm: z
      .intersection(
        H265FramerateConversionAlgorithmSchema,
        z
          .any()
          .meta({
            description:
              'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
          }),
      )
      .exactOptional(),
    FramerateDenominator: z
      .intersection(
        IntegerMin1Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateDenominator to specify the denominator of this fraction. In this example, use 1001 for the value of FramerateDenominator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
          }),
      )
      .exactOptional(),
    FramerateNumerator: z
      .intersection(
        IntegerMin1Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateNumerator to specify the numerator of this fraction. In this example, use 24000 for the value of FramerateNumerator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
          }),
      )
      .exactOptional(),
    GopBReference: z
      .intersection(
        H265GopBReferenceSchema,
        z
          .any()
          .meta({
            description:
              'If enable, use reference B frames for GOP structures that have B frames > 1.',
          }),
      )
      .exactOptional(),
    GopClosedCadence: z
      .intersection(
        IntegerMin0Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              "Specify the relative frequency of open to closed GOPs in this output. For example, if you want to allow four open GOPs and then require a closed GOP, set this value to 5. We recommend that you have the transcoder automatically choose this value for you based on characteristics of your input video. To enable this automatic behavior, keep the default value by leaving this setting out of your JSON job specification. In the console, do this by keeping the default empty value. If you do explicitly specify a value, for segmented outputs, don't set this value to 0.",
          }),
      )
      .exactOptional(),
    GopSize: z
      .intersection(
        DoubleMin0Schema,
        z
          .any()
          .meta({
            description:
              'Use this setting only when you set GOP mode control (GopSizeUnits) to Specified, frames (FRAMES) or Specified, seconds (SECONDS). Specify the GOP length using a whole number of frames or a decimal value of seconds. MediaConvert will interpret this value as frames or seconds depending on the value you choose for GOP mode control (GopSizeUnits). If you want to allow MediaConvert to automatically determine GOP size, leave GOP size blank and set GOP mode control to Auto (AUTO). If your output group specifies HLS, DASH, or CMAF, leave GOP size blank and set GOP mode control to Auto in each output in your output group.',
          }),
      )
      .exactOptional(),
    GopSizeUnits: z
      .intersection(
        H265GopSizeUnitsSchema,
        z
          .any()
          .meta({
            description:
              "Specify how the transcoder determines GOP size for this output. We recommend that you have the transcoder automatically choose this value for you based on characteristics of your input video. To enable this automatic behavior, choose Auto (AUTO) and and leave GOP size (GopSize) blank. By default, if you don't specify GOP mode control (GopSizeUnits), MediaConvert will use automatic behavior. If your output group specifies HLS, DASH, or CMAF, set GOP mode control to Auto and leave GOP size blank in each output in your output group. To explicitly specify the GOP length, choose Specified, frames (FRAMES) or Specified, seconds (SECONDS) and then provide the GOP length in the related setting GOP size (GopSize).",
          }),
      )
      .exactOptional(),
    HrdBufferFinalFillPercentage: z
      .intersection(
        IntegerMin0Max100Schema,
        z
          .any()
          .meta({
            description:
              "If your downstream systems have strict buffer requirements: Specify the minimum percentage of the HRD buffer that's available at the end of each encoded video segment. For the best video quality: Set to 0 or leave blank to automatically determine the final buffer fill percentage.",
          }),
      )
      .exactOptional(),
    HrdBufferInitialFillPercentage: z
      .intersection(
        IntegerMin0Max100Schema,
        z
          .any()
          .meta({
            description:
              'Percentage of the buffer that should initially be filled (HRD buffer model).',
          }),
      )
      .exactOptional(),
    HrdBufferSize: z
      .intersection(
        IntegerMin0Max1466400000Schema,
        z
          .any()
          .meta({
            description:
              'Size of buffer (HRD buffer model) in bits. For example, enter five megabits as 5000000.',
          }),
      )
      .exactOptional(),
    InterlaceMode: z
      .intersection(
        H265InterlaceModeSchema,
        z
          .any()
          .meta({
            description:
              "Choose the scan line type for the output. Keep the default value, Progressive (PROGRESSIVE) to create a progressive output, regardless of the scan type of your input. Use Top field first (TOP_FIELD) or Bottom field first (BOTTOM_FIELD) to create an output that's interlaced with the same field polarity throughout. Use Follow, default top (FOLLOW_TOP_FIELD) or Follow, default bottom (FOLLOW_BOTTOM_FIELD) to produce outputs with the same field polarity as the source. For jobs that have multiple inputs, the output field polarity might change over the course of the output. Follow behavior depends on the input scan type. If the source is interlaced, the output will be interlaced with the same polarity as the source. If the source is progressive, the output will be interlaced with top field bottom field first, depending on which of the Follow options you choose.",
          }),
      )
      .exactOptional(),
    MaxBitrate: z
      .intersection(
        IntegerMin1000Max1466400000Schema,
        z
          .any()
          .meta({
            description:
              'Maximum bitrate in bits/second. For example, enter five megabits per second as 5000000. Required when Rate control mode is QVBR.',
          }),
      )
      .exactOptional(),
    MinIInterval: z
      .intersection(
        IntegerMin0Max30Schema,
        z
          .any()
          .meta({
            description:
              'Use this setting only when you also enable Scene change detection (SceneChangeDetect). This setting determines how the encoder manages the spacing between I-frames that it inserts as part of the I-frame cadence and the I-frames that it inserts for Scene change detection. We recommend that you have the transcoder automatically choose this value for you based on characteristics of your input video. To enable this automatic behavior, keep the default value by leaving this setting out of your JSON job specification. In the console, do this by keeping the default empty value. When you explicitly specify a value for this setting, the encoder determines whether to skip a cadence-driven I-frame by the value you set. For example, if you set Min I interval (minIInterval) to 5 and a cadence-driven I-frame would fall within 5 frames of a scene-change I-frame, then the encoder skips the cadence-driven I-frame. In this way, one GOP is shrunk slightly and one GOP is stretched slightly. When the cadence-driven I-frames are farther from the scene-change I-frame than the value you set, then the encoder leaves all I-frames in place and the GOPs surrounding the scene change are smaller than the usual cadence GOPs.',
          }),
      )
      .exactOptional(),
    NumberBFramesBetweenReferenceFrames: z
      .intersection(
        IntegerMin0Max7Schema,
        z
          .any()
          .meta({
            description:
              "Specify the number of B-frames that MediaConvert puts between reference frames in this output. Valid values are whole numbers from 0 through 7. When you don't specify a value, MediaConvert defaults to 2.",
          }),
      )
      .exactOptional(),
    NumberReferenceFrames: z
      .intersection(
        IntegerMin1Max6Schema,
        z
          .any()
          .meta({
            description:
              'Number of reference frames to use. The encoder may use more than requested if using B-frames and/or interlaced encoding.',
          }),
      )
      .exactOptional(),
    ParControl: z
      .intersection(
        H265ParControlSchema,
        z
          .any()
          .meta({
            description:
              'Optional. Specify how the service determines the pixel aspect ratio (PAR) for this output. The default behavior, Follow source (INITIALIZE_FROM_SOURCE), uses the PAR from your input video for your output. To specify a different PAR in the console, choose any value other than Follow source. To specify a different PAR by editing the JSON job specification, choose SPECIFIED. When you choose SPECIFIED for this setting, you must also specify values for the parNumerator and parDenominator settings.',
          }),
      )
      .exactOptional(),
    ParDenominator: z
      .intersection(
        IntegerMin1Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Required when you set Pixel aspect ratio (parControl) to SPECIFIED. On the console, this corresponds to any value other than Follow source. When you specify an output pixel aspect ratio (PAR) that is different from your input video PAR, provide your output PAR as a ratio. For example, for D1/DV NTSC widescreen, you would specify the ratio 40:33. In this example, the value for parDenominator is 33.',
          }),
      )
      .exactOptional(),
    ParNumerator: z
      .intersection(
        IntegerMin1Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Required when you set Pixel aspect ratio (parControl) to SPECIFIED. On the console, this corresponds to any value other than Follow source. When you specify an output pixel aspect ratio (PAR) that is different from your input video PAR, provide your output PAR as a ratio. For example, for D1/DV NTSC widescreen, you would specify the ratio 40:33. In this example, the value for parNumerator is 40.',
          }),
      )
      .exactOptional(),
    QualityTuningLevel: z
      .intersection(
        H265QualityTuningLevelSchema,
        z
          .any()
          .meta({
            description:
              'Optional. Use Quality tuning level (qualityTuningLevel) to choose how you want to trade off encoding speed for output video quality. The default behavior is faster, lower quality, single-pass encoding.',
          }),
      )
      .exactOptional(),
    QvbrSettings: z
      .intersection(
        H265QvbrSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings for quality-defined variable bitrate encoding with the H.265 codec. Use these settings only when you set QVBR for Rate control mode (RateControlMode).',
          }),
      )
      .exactOptional(),
    RateControlMode: z
      .intersection(
        H265RateControlModeSchema,
        z
          .any()
          .meta({
            description:
              'Use this setting to specify whether this output has a variable bitrate (VBR), constant bitrate (CBR) or quality-defined variable bitrate (QVBR).',
          }),
      )
      .exactOptional(),
    SampleAdaptiveOffsetFilterMode: z
      .intersection(
        H265SampleAdaptiveOffsetFilterModeSchema,
        z
          .any()
          .meta({
            description:
              'Specify Sample Adaptive Offset (SAO) filter strength. Adaptive mode dynamically selects best strength based on content',
          }),
      )
      .exactOptional(),
    ScanTypeConversionMode: z
      .intersection(
        H265ScanTypeConversionModeSchema,
        z
          .any()
          .meta({
            description:
              "Use this setting for interlaced outputs, when your output frame rate is half of your input frame rate. In this situation, choose Optimized interlacing (INTERLACED_OPTIMIZE) to create a better quality interlaced output. In this case, each progressive frame from the input corresponds to an interlaced field in the output. Keep the default value, Basic interlacing (INTERLACED), for all other output frame rates. With basic interlacing, MediaConvert performs any frame rate conversion first and then interlaces the frames. When you choose Optimized interlacing and you set your output frame rate to a value that isn't suitable for optimized interlacing, MediaConvert automatically falls back to basic interlacing. Required settings: To use optimized interlacing, you must set Telecine (telecine) to None (NONE) or Soft (SOFT). You can't use optimized interlacing for hard telecine outputs. You must also set Interlace mode (interlaceMode) to a value other than Progressive (PROGRESSIVE).",
          }),
      )
      .exactOptional(),
    SceneChangeDetect: z
      .intersection(
        H265SceneChangeDetectSchema,
        z
          .any()
          .meta({
            description:
              'Enable this setting to insert I-frames at scene changes that the service automatically detects. This improves video quality and is enabled by default. If this output uses QVBR, choose Transition detection (TRANSITION_DETECTION) for further video quality improvement. For more information about QVBR, see https://docs.aws.amazon.com/console/mediaconvert/cbr-vbr-qvbr.',
          }),
      )
      .exactOptional(),
    Slices: z
      .intersection(
        IntegerMin1Max32Schema,
        z
          .any()
          .meta({
            description:
              'Number of slices per picture. Must be less than or equal to the number of macroblock rows for progressive pictures, and less than or equal to half the number of macroblock rows for interlaced pictures.',
          }),
      )
      .exactOptional(),
    SlowPal: z
      .intersection(
        H265SlowPalSchema,
        z
          .any()
          .meta({
            description:
              'Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable slow PAL to create a 25 fps output. When you enable slow PAL, MediaConvert relabels the video frames to 25 fps and resamples your audio to keep it synchronized with the video. Note that enabling this setting will slightly reduce the duration of your video. Required settings: You must also set Framerate to 25. In your JSON job specification, set (framerateControl) to (SPECIFIED), (framerateNumerator) to 25 and (framerateDenominator) to 1.',
          }),
      )
      .exactOptional(),
    SpatialAdaptiveQuantization: z
      .intersection(
        H265SpatialAdaptiveQuantizationSchema,
        z
          .any()
          .meta({
            description:
              "Keep the default value, Enabled (ENABLED), to adjust quantization within each frame based on spatial variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas that can sustain more distortion with no noticeable visual degradation and uses more bits on areas where any small distortion will be noticeable. For example, complex textured blocks are encoded with fewer bits and smooth textured blocks are encoded with more bits. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen with a lot of complex texture, you might choose to disable this feature. Related setting: When you enable spatial adaptive quantization, set the value for Adaptive quantization (adaptiveQuantization) depending on your content. For homogeneous content, such as cartoons and video games, set it to Low. For content with a wider variety of textures, set it to High or Higher.",
          }),
      )
      .exactOptional(),
    Telecine: z
      .intersection(
        H265TelecineSchema,
        z
          .any()
          .meta({
            description:
              'This field applies only if the Streams > Advanced > Framerate (framerate) field is set to 29.970. This field works with the Streams > Advanced > Preprocessors > Deinterlacer field (deinterlace_mode) and the Streams > Advanced > Interlaced Mode field (interlace_mode) to identify the scan type for the output: Progressive, Interlaced, Hard Telecine or Soft Telecine. - Hard: produces 29.97i output from 23.976 input. - Soft: produces 23.976; the player converts this output to 29.97i.',
          }),
      )
      .exactOptional(),
    TemporalAdaptiveQuantization: z
      .intersection(
        H265TemporalAdaptiveQuantizationSchema,
        z
          .any()
          .meta({
            description:
              "Keep the default value, Enabled (ENABLED), to adjust quantization within each frame based on temporal variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas of the frame that aren't moving and uses more bits on complex objects with sharp edges that move a lot. For example, this feature improves the readability of text tickers on newscasts and scoreboards on sports matches. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen that doesn't have moving objects with sharp edges, such as sports athletes' faces, you might choose to disable this feature. Related setting: When you enable temporal quantization, adjust the strength of the filter with the setting Adaptive quantization (adaptiveQuantization).",
          }),
      )
      .exactOptional(),
    TemporalIds: z
      .intersection(
        H265TemporalIdsSchema,
        z
          .any()
          .meta({
            description:
              'Enables temporal layer identifiers in the encoded bitstream. Up to 3 layers are supported depending on GOP structure: I- and P-frames form one layer, reference B-frames can form a second layer and non-reference b-frames can form a third layer. Decoders can optionally decode only the lower temporal layers to generate a lower frame rate output. For example, given a bitstream with temporal IDs and with b-frames = 1 (i.e. IbPbPb display order), a decoder could decode all the frames for full frame rate output or only the I and P frames (lowest temporal layer) for a half frame rate output.',
          }),
      )
      .exactOptional(),
    Tiles: z
      .intersection(
        H265TilesSchema,
        z
          .any()
          .meta({
            description:
              'Enable use of tiles, allowing horizontal as well as vertical subdivision of the encoded pictures.',
          }),
      )
      .exactOptional(),
    UnregisteredSeiTimecode: z
      .intersection(
        H265UnregisteredSeiTimecodeSchema,
        z
          .any()
          .meta({
            description:
              'Inserts timecode for each frame as 4 bytes of an unregistered SEI message.',
          }),
      )
      .exactOptional(),
    WriteMp4PackagingType: z
      .intersection(
        H265WriteMp4PackagingTypeSchema,
        z
          .any()
          .meta({
            description:
              "If the location of parameter set NAL units doesn't matter in your workflow, ignore this setting. Use this setting only with CMAF or DASH outputs, or with standalone file outputs in an MPEG-4 container (MP4 outputs). Choose HVC1 to mark your output as HVC1. This makes your output compliant with the following specification: ISO IECJTC1 SC29 N13798 Text ISO/IEC FDIS 14496-15 3rd Edition. For these outputs, the service stores parameter set NAL units in the sample headers but not in the samples directly. For MP4 outputs, when you choose HVC1, your output video might not work properly with some downstream systems and video players. The service defaults to marking your output as HEV1. For these outputs, the service writes parameter set NAL units directly into the samples.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Settings for H265 codec' })

export type H265SettingsSchema = z.infer<typeof H265SettingsSchema>

export const Mpeg2AdaptiveQuantizationSchema = z
  .enum(['OFF', 'LOW', 'MEDIUM', 'HIGH'])
  .meta({
    description:
      'Specify the strength of any adaptive quantization filters that you enable. The value that you choose here applies to the following settings: Spatial adaptive quantization (spatialAdaptiveQuantization), and Temporal adaptive quantization (temporalAdaptiveQuantization).',
  })

export type Mpeg2AdaptiveQuantizationSchema = z.infer<typeof Mpeg2AdaptiveQuantizationSchema>

export const IntegerMin1000Max288000000Schema = z.int().min(1000).max(288000000)

export type IntegerMin1000Max288000000Schema = z.infer<typeof IntegerMin1000Max288000000Schema>

export const Mpeg2CodecLevelSchema = z
  .enum(['AUTO', 'LOW', 'MAIN', 'HIGH1440', 'HIGH'])
  .meta({
    description: 'Use Level (Mpeg2CodecLevel) to set the MPEG-2 level for the video output.',
  })

export type Mpeg2CodecLevelSchema = z.infer<typeof Mpeg2CodecLevelSchema>

export const Mpeg2CodecProfileSchema = z
  .enum(['MAIN', 'PROFILE_422'])
  .meta({
    description: 'Use Profile (Mpeg2CodecProfile) to set the MPEG-2 profile for the video output.',
  })

export type Mpeg2CodecProfileSchema = z.infer<typeof Mpeg2CodecProfileSchema>

export const Mpeg2DynamicSubGopSchema = z
  .enum(['ADAPTIVE', 'STATIC'])
  .meta({
    description:
      'Choose Adaptive to improve subjective video quality for high-motion content. This will cause the service to use fewer B-frames (which infer information based on other frames) for high-motion portions of the video and more B-frames for low-motion portions. The maximum number of B-frames is limited by the value you provide for the setting B frames between reference frames (numberBFramesBetweenReferenceFrames).',
  })

export type Mpeg2DynamicSubGopSchema = z.infer<typeof Mpeg2DynamicSubGopSchema>

export const Mpeg2FramerateControlSchema = z
  .enum(['INITIALIZE_FROM_SOURCE', 'SPECIFIED'])
  .meta({
    description:
      'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
  })

export type Mpeg2FramerateControlSchema = z.infer<typeof Mpeg2FramerateControlSchema>

export const Mpeg2FramerateConversionAlgorithmSchema = z
  .enum(['DUPLICATE_DROP', 'INTERPOLATE', 'FRAMEFORMER'])
  .meta({
    description:
      'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
  })

export type Mpeg2FramerateConversionAlgorithmSchema = z.infer<
  typeof Mpeg2FramerateConversionAlgorithmSchema
>

export const Mpeg2GopSizeUnitsSchema = z
  .enum(['FRAMES', 'SECONDS'])
  .meta({
    description:
      "Specify the units for GOP size (GopSize). If you don't specify a value here, by default the encoder measures GOP size in frames.",
  })

export type Mpeg2GopSizeUnitsSchema = z.infer<typeof Mpeg2GopSizeUnitsSchema>

export const IntegerMin0Max47185920Schema = z.int().min(0).max(47185920)

export type IntegerMin0Max47185920Schema = z.infer<typeof IntegerMin0Max47185920Schema>

export const Mpeg2InterlaceModeSchema = z
  .enum(['PROGRESSIVE', 'TOP_FIELD', 'BOTTOM_FIELD', 'FOLLOW_TOP_FIELD', 'FOLLOW_BOTTOM_FIELD'])
  .meta({
    description:
      "Choose the scan line type for the output. Keep the default value, Progressive (PROGRESSIVE) to create a progressive output, regardless of the scan type of your input. Use Top field first (TOP_FIELD) or Bottom field first (BOTTOM_FIELD) to create an output that's interlaced with the same field polarity throughout. Use Follow, default top (FOLLOW_TOP_FIELD) or Follow, default bottom (FOLLOW_BOTTOM_FIELD) to produce outputs with the same field polarity as the source. For jobs that have multiple inputs, the output field polarity might change over the course of the output. Follow behavior depends on the input scan type. If the source is interlaced, the output will be interlaced with the same polarity as the source. If the source is progressive, the output will be interlaced with top field bottom field first, depending on which of the Follow options you choose.",
  })

export type Mpeg2InterlaceModeSchema = z.infer<typeof Mpeg2InterlaceModeSchema>

export const Mpeg2IntraDcPrecisionSchema = z
  .enum([
    'AUTO',
    'INTRA_DC_PRECISION_8',
    'INTRA_DC_PRECISION_9',
    'INTRA_DC_PRECISION_10',
    'INTRA_DC_PRECISION_11',
  ])
  .meta({
    description:
      'Use Intra DC precision (Mpeg2IntraDcPrecision) to set quantization precision for intra-block DC coefficients. If you choose the value auto, the service will automatically select the precision based on the per-frame compression ratio.',
  })

export type Mpeg2IntraDcPrecisionSchema = z.infer<typeof Mpeg2IntraDcPrecisionSchema>

export const IntegerMin1000Max300000000Schema = z.int().min(1000).max(300000000)

export type IntegerMin1000Max300000000Schema = z.infer<typeof IntegerMin1000Max300000000Schema>

export const Mpeg2ParControlSchema = z
  .enum(['INITIALIZE_FROM_SOURCE', 'SPECIFIED'])
  .meta({
    description:
      'Optional. Specify how the service determines the pixel aspect ratio (PAR) for this output. The default behavior, Follow source (INITIALIZE_FROM_SOURCE), uses the PAR from your input video for your output. To specify a different PAR in the console, choose any value other than Follow source. To specify a different PAR by editing the JSON job specification, choose SPECIFIED. When you choose SPECIFIED for this setting, you must also specify values for the parNumerator and parDenominator settings.',
  })

export type Mpeg2ParControlSchema = z.infer<typeof Mpeg2ParControlSchema>

export const Mpeg2QualityTuningLevelSchema = z
  .enum(['SINGLE_PASS', 'MULTI_PASS'])
  .meta({
    description:
      'Optional. Use Quality tuning level (qualityTuningLevel) to choose how you want to trade off encoding speed for output video quality. The default behavior is faster, lower quality, single-pass encoding.',
  })

export type Mpeg2QualityTuningLevelSchema = z.infer<typeof Mpeg2QualityTuningLevelSchema>

export const Mpeg2RateControlModeSchema = z
  .enum(['VBR', 'CBR'])
  .meta({
    description:
      'Use Rate control mode (Mpeg2RateControlMode) to specify whether the bitrate is variable (vbr) or constant (cbr).',
  })

export type Mpeg2RateControlModeSchema = z.infer<typeof Mpeg2RateControlModeSchema>

export const Mpeg2ScanTypeConversionModeSchema = z
  .enum(['INTERLACED', 'INTERLACED_OPTIMIZE'])
  .meta({
    description:
      "Use this setting for interlaced outputs, when your output frame rate is half of your input frame rate. In this situation, choose Optimized interlacing (INTERLACED_OPTIMIZE) to create a better quality interlaced output. In this case, each progressive frame from the input corresponds to an interlaced field in the output. Keep the default value, Basic interlacing (INTERLACED), for all other output frame rates. With basic interlacing, MediaConvert performs any frame rate conversion first and then interlaces the frames. When you choose Optimized interlacing and you set your output frame rate to a value that isn't suitable for optimized interlacing, MediaConvert automatically falls back to basic interlacing. Required settings: To use optimized interlacing, you must set Telecine (telecine) to None (NONE) or Soft (SOFT). You can't use optimized interlacing for hard telecine outputs. You must also set Interlace mode (interlaceMode) to a value other than Progressive (PROGRESSIVE).",
  })

export type Mpeg2ScanTypeConversionModeSchema = z.infer<typeof Mpeg2ScanTypeConversionModeSchema>

export const Mpeg2SceneChangeDetectSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({
    description:
      'Enable this setting to insert I-frames at scene changes that the service automatically detects. This improves video quality and is enabled by default.',
  })

export type Mpeg2SceneChangeDetectSchema = z.infer<typeof Mpeg2SceneChangeDetectSchema>

export const Mpeg2SlowPalSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({
    description:
      'Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable slow PAL to create a 25 fps output. When you enable slow PAL, MediaConvert relabels the video frames to 25 fps and resamples your audio to keep it synchronized with the video. Note that enabling this setting will slightly reduce the duration of your video. Required settings: You must also set Framerate to 25. In your JSON job specification, set (framerateControl) to (SPECIFIED), (framerateNumerator) to 25 and (framerateDenominator) to 1.',
  })

export type Mpeg2SlowPalSchema = z.infer<typeof Mpeg2SlowPalSchema>

export const Mpeg2SpatialAdaptiveQuantizationSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({
    description:
      "Keep the default value, Enabled (ENABLED), to adjust quantization within each frame based on spatial variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas that can sustain more distortion with no noticeable visual degradation and uses more bits on areas where any small distortion will be noticeable. For example, complex textured blocks are encoded with fewer bits and smooth textured blocks are encoded with more bits. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen with a lot of complex texture, you might choose to disable this feature. Related setting: When you enable spatial adaptive quantization, set the value for Adaptive quantization (adaptiveQuantization) depending on your content. For homogeneous content, such as cartoons and video games, set it to Low. For content with a wider variety of textures, set it to High or Higher.",
  })

export type Mpeg2SpatialAdaptiveQuantizationSchema = z.infer<
  typeof Mpeg2SpatialAdaptiveQuantizationSchema
>

export const Mpeg2SyntaxSchema = z
  .enum(['DEFAULT', 'D_10'])
  .meta({
    description:
      "Specify whether this output's video uses the D10 syntax. Keep the default value to not use the syntax. Related settings: When you choose D10 (D_10) for your MXF profile (profile), you must also set this value to D10 (D_10).",
  })

export type Mpeg2SyntaxSchema = z.infer<typeof Mpeg2SyntaxSchema>

export const Mpeg2TelecineSchema = z
  .enum(['NONE', 'SOFT', 'HARD'])
  .meta({
    description:
      'When you do frame rate conversion from 23.976 frames per second (fps) to 29.97 fps, and your output scan type is interlaced, you can optionally enable hard or soft telecine to create a smoother picture. Hard telecine (HARD) produces a 29.97i output. Soft telecine (SOFT) produces an output with a 23.976 output that signals to the video player device to do the conversion during play back. When you keep the default value, None (NONE), MediaConvert does a standard frame rate conversion to 29.97 without doing anything with the field polarity to create a smoother picture.',
  })

export type Mpeg2TelecineSchema = z.infer<typeof Mpeg2TelecineSchema>

export const Mpeg2TemporalAdaptiveQuantizationSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({
    description:
      "Keep the default value, Enabled (ENABLED), to adjust quantization within each frame based on temporal variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas of the frame that aren't moving and uses more bits on complex objects with sharp edges that move a lot. For example, this feature improves the readability of text tickers on newscasts and scoreboards on sports matches. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen that doesn't have moving objects with sharp edges, such as sports athletes' faces, you might choose to disable this feature. Related setting: When you enable temporal quantization, adjust the strength of the filter with the setting Adaptive quantization (adaptiveQuantization).",
  })

export type Mpeg2TemporalAdaptiveQuantizationSchema = z.infer<
  typeof Mpeg2TemporalAdaptiveQuantizationSchema
>

export const Mpeg2SettingsSchema = z
  .object({
    AdaptiveQuantization: z
      .intersection(
        Mpeg2AdaptiveQuantizationSchema,
        z
          .any()
          .meta({
            description:
              'Specify the strength of any adaptive quantization filters that you enable. The value that you choose here applies to the following settings: Spatial adaptive quantization (spatialAdaptiveQuantization), and Temporal adaptive quantization (temporalAdaptiveQuantization).',
          }),
      )
      .exactOptional(),
    Bitrate: z
      .intersection(
        IntegerMin1000Max288000000Schema,
        z
          .any()
          .meta({
            description:
              'Specify the average bitrate in bits per second. Required for VBR and CBR. For MS Smooth outputs, bitrates must be unique when rounded down to the nearest multiple of 1000.',
          }),
      )
      .exactOptional(),
    CodecLevel: z
      .intersection(
        Mpeg2CodecLevelSchema,
        z
          .any()
          .meta({
            description:
              'Use Level (Mpeg2CodecLevel) to set the MPEG-2 level for the video output.',
          }),
      )
      .exactOptional(),
    CodecProfile: z
      .intersection(
        Mpeg2CodecProfileSchema,
        z
          .any()
          .meta({
            description:
              'Use Profile (Mpeg2CodecProfile) to set the MPEG-2 profile for the video output.',
          }),
      )
      .exactOptional(),
    DynamicSubGop: z
      .intersection(
        Mpeg2DynamicSubGopSchema,
        z
          .any()
          .meta({
            description:
              'Choose Adaptive to improve subjective video quality for high-motion content. This will cause the service to use fewer B-frames (which infer information based on other frames) for high-motion portions of the video and more B-frames for low-motion portions. The maximum number of B-frames is limited by the value you provide for the setting B frames between reference frames (numberBFramesBetweenReferenceFrames).',
          }),
      )
      .exactOptional(),
    FramerateControl: z
      .intersection(
        Mpeg2FramerateControlSchema,
        z
          .any()
          .meta({
            description:
              'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
          }),
      )
      .exactOptional(),
    FramerateConversionAlgorithm: z
      .intersection(
        Mpeg2FramerateConversionAlgorithmSchema,
        z
          .any()
          .meta({
            description:
              'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
          }),
      )
      .exactOptional(),
    FramerateDenominator: z
      .intersection(
        IntegerMin1Max1001Schema,
        z
          .any()
          .meta({
            description:
              'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateDenominator to specify the denominator of this fraction. In this example, use 1001 for the value of FramerateDenominator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
          }),
      )
      .exactOptional(),
    FramerateNumerator: z
      .intersection(
        IntegerMin24Max60000Schema,
        z
          .any()
          .meta({
            description:
              'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateNumerator to specify the numerator of this fraction. In this example, use 24000 for the value of FramerateNumerator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
          }),
      )
      .exactOptional(),
    GopClosedCadence: z
      .intersection(
        IntegerMin0Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              "Specify the relative frequency of open to closed GOPs in this output. For example, if you want to allow four open GOPs and then require a closed GOP, set this value to 5. When you create a streaming output, we recommend that you keep the default value, 1, so that players starting mid-stream receive an IDR frame as quickly as possible. Don't set this value to 0; that would break output segmenting.",
          }),
      )
      .exactOptional(),
    GopSize: z
      .intersection(
        DoubleMin0Schema,
        z
          .any()
          .meta({
            description:
              'Specify the interval between keyframes, in seconds or frames, for this output. Default: 12 Related settings: When you specify the GOP size in seconds, set GOP mode control (GopSizeUnits) to Specified, seconds (SECONDS). The default value for GOP mode control (GopSizeUnits) is Frames (FRAMES).',
          }),
      )
      .exactOptional(),
    GopSizeUnits: z
      .intersection(
        Mpeg2GopSizeUnitsSchema,
        z
          .any()
          .meta({
            description:
              "Specify the units for GOP size (GopSize). If you don't specify a value here, by default the encoder measures GOP size in frames.",
          }),
      )
      .exactOptional(),
    HrdBufferFinalFillPercentage: z
      .intersection(
        IntegerMin0Max100Schema,
        z
          .any()
          .meta({
            description:
              "If your downstream systems have strict buffer requirements: Specify the minimum percentage of the HRD buffer that's available at the end of each encoded video segment. For the best video quality: Set to 0 or leave blank to automatically determine the final buffer fill percentage.",
          }),
      )
      .exactOptional(),
    HrdBufferInitialFillPercentage: z
      .intersection(
        IntegerMin0Max100Schema,
        z
          .any()
          .meta({
            description:
              'Percentage of the buffer that should initially be filled (HRD buffer model).',
          }),
      )
      .exactOptional(),
    HrdBufferSize: z
      .intersection(
        IntegerMin0Max47185920Schema,
        z
          .any()
          .meta({
            description:
              'Size of buffer (HRD buffer model) in bits. For example, enter five megabits as 5000000.',
          }),
      )
      .exactOptional(),
    InterlaceMode: z
      .intersection(
        Mpeg2InterlaceModeSchema,
        z
          .any()
          .meta({
            description:
              "Choose the scan line type for the output. Keep the default value, Progressive (PROGRESSIVE) to create a progressive output, regardless of the scan type of your input. Use Top field first (TOP_FIELD) or Bottom field first (BOTTOM_FIELD) to create an output that's interlaced with the same field polarity throughout. Use Follow, default top (FOLLOW_TOP_FIELD) or Follow, default bottom (FOLLOW_BOTTOM_FIELD) to produce outputs with the same field polarity as the source. For jobs that have multiple inputs, the output field polarity might change over the course of the output. Follow behavior depends on the input scan type. If the source is interlaced, the output will be interlaced with the same polarity as the source. If the source is progressive, the output will be interlaced with top field bottom field first, depending on which of the Follow options you choose.",
          }),
      )
      .exactOptional(),
    IntraDcPrecision: z
      .intersection(
        Mpeg2IntraDcPrecisionSchema,
        z
          .any()
          .meta({
            description:
              'Use Intra DC precision (Mpeg2IntraDcPrecision) to set quantization precision for intra-block DC coefficients. If you choose the value auto, the service will automatically select the precision based on the per-frame compression ratio.',
          }),
      )
      .exactOptional(),
    MaxBitrate: z
      .intersection(
        IntegerMin1000Max300000000Schema,
        z
          .any()
          .meta({
            description:
              'Maximum bitrate in bits/second. For example, enter five megabits per second as 5000000.',
          }),
      )
      .exactOptional(),
    MinIInterval: z
      .intersection(
        IntegerMin0Max30Schema,
        z
          .any()
          .meta({
            description:
              'Use this setting only when you also enable Scene change detection (SceneChangeDetect). This setting determines how the encoder manages the spacing between I-frames that it inserts as part of the I-frame cadence and the I-frames that it inserts for Scene change detection. When you specify a value for this setting, the encoder determines whether to skip a cadence-driven I-frame by the value you set. For example, if you set Min I interval (minIInterval) to 5 and a cadence-driven I-frame would fall within 5 frames of a scene-change I-frame, then the encoder skips the cadence-driven I-frame. In this way, one GOP is shrunk slightly and one GOP is stretched slightly. When the cadence-driven I-frames are farther from the scene-change I-frame than the value you set, then the encoder leaves all I-frames in place and the GOPs surrounding the scene change are smaller than the usual cadence GOPs.',
          }),
      )
      .exactOptional(),
    NumberBFramesBetweenReferenceFrames: z
      .intersection(
        IntegerMin0Max7Schema,
        z
          .any()
          .meta({
            description:
              "Specify the number of B-frames that MediaConvert puts between reference frames in this output. Valid values are whole numbers from 0 through 7. When you don't specify a value, MediaConvert defaults to 2.",
          }),
      )
      .exactOptional(),
    ParControl: z
      .intersection(
        Mpeg2ParControlSchema,
        z
          .any()
          .meta({
            description:
              'Optional. Specify how the service determines the pixel aspect ratio (PAR) for this output. The default behavior, Follow source (INITIALIZE_FROM_SOURCE), uses the PAR from your input video for your output. To specify a different PAR in the console, choose any value other than Follow source. To specify a different PAR by editing the JSON job specification, choose SPECIFIED. When you choose SPECIFIED for this setting, you must also specify values for the parNumerator and parDenominator settings.',
          }),
      )
      .exactOptional(),
    ParDenominator: z
      .intersection(
        IntegerMin1Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Required when you set Pixel aspect ratio (parControl) to SPECIFIED. On the console, this corresponds to any value other than Follow source. When you specify an output pixel aspect ratio (PAR) that is different from your input video PAR, provide your output PAR as a ratio. For example, for D1/DV NTSC widescreen, you would specify the ratio 40:33. In this example, the value for parDenominator is 33.',
          }),
      )
      .exactOptional(),
    ParNumerator: z
      .intersection(
        IntegerMin1Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Required when you set Pixel aspect ratio (parControl) to SPECIFIED. On the console, this corresponds to any value other than Follow source. When you specify an output pixel aspect ratio (PAR) that is different from your input video PAR, provide your output PAR as a ratio. For example, for D1/DV NTSC widescreen, you would specify the ratio 40:33. In this example, the value for parNumerator is 40.',
          }),
      )
      .exactOptional(),
    QualityTuningLevel: z
      .intersection(
        Mpeg2QualityTuningLevelSchema,
        z
          .any()
          .meta({
            description:
              'Optional. Use Quality tuning level (qualityTuningLevel) to choose how you want to trade off encoding speed for output video quality. The default behavior is faster, lower quality, single-pass encoding.',
          }),
      )
      .exactOptional(),
    RateControlMode: z
      .intersection(
        Mpeg2RateControlModeSchema,
        z
          .any()
          .meta({
            description:
              'Use Rate control mode (Mpeg2RateControlMode) to specify whether the bitrate is variable (vbr) or constant (cbr).',
          }),
      )
      .exactOptional(),
    ScanTypeConversionMode: z
      .intersection(
        Mpeg2ScanTypeConversionModeSchema,
        z
          .any()
          .meta({
            description:
              "Use this setting for interlaced outputs, when your output frame rate is half of your input frame rate. In this situation, choose Optimized interlacing (INTERLACED_OPTIMIZE) to create a better quality interlaced output. In this case, each progressive frame from the input corresponds to an interlaced field in the output. Keep the default value, Basic interlacing (INTERLACED), for all other output frame rates. With basic interlacing, MediaConvert performs any frame rate conversion first and then interlaces the frames. When you choose Optimized interlacing and you set your output frame rate to a value that isn't suitable for optimized interlacing, MediaConvert automatically falls back to basic interlacing. Required settings: To use optimized interlacing, you must set Telecine (telecine) to None (NONE) or Soft (SOFT). You can't use optimized interlacing for hard telecine outputs. You must also set Interlace mode (interlaceMode) to a value other than Progressive (PROGRESSIVE).",
          }),
      )
      .exactOptional(),
    SceneChangeDetect: z
      .intersection(
        Mpeg2SceneChangeDetectSchema,
        z
          .any()
          .meta({
            description:
              'Enable this setting to insert I-frames at scene changes that the service automatically detects. This improves video quality and is enabled by default.',
          }),
      )
      .exactOptional(),
    SlowPal: z
      .intersection(
        Mpeg2SlowPalSchema,
        z
          .any()
          .meta({
            description:
              'Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable slow PAL to create a 25 fps output. When you enable slow PAL, MediaConvert relabels the video frames to 25 fps and resamples your audio to keep it synchronized with the video. Note that enabling this setting will slightly reduce the duration of your video. Required settings: You must also set Framerate to 25. In your JSON job specification, set (framerateControl) to (SPECIFIED), (framerateNumerator) to 25 and (framerateDenominator) to 1.',
          }),
      )
      .exactOptional(),
    Softness: z
      .intersection(
        IntegerMin0Max128Schema,
        z
          .any()
          .meta({
            description:
              "Ignore this setting unless you need to comply with a specification that requires a specific value. If you don't have a specification requirement, we recommend that you adjust the softness of your output by using a lower value for the setting Sharpness (sharpness) or by enabling a noise reducer filter (noiseReducerFilter). The Softness (softness) setting specifies the quantization matrices that the encoder uses. Keep the default value, 0, to use the AWS Elemental default matrices. Choose a value from 17 to 128 to use planar interpolation. Increasing values from 17 to 128 result in increasing reduction of high-frequency data. The value 128 results in the softest video.",
          }),
      )
      .exactOptional(),
    SpatialAdaptiveQuantization: z
      .intersection(
        Mpeg2SpatialAdaptiveQuantizationSchema,
        z
          .any()
          .meta({
            description:
              "Keep the default value, Enabled (ENABLED), to adjust quantization within each frame based on spatial variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas that can sustain more distortion with no noticeable visual degradation and uses more bits on areas where any small distortion will be noticeable. For example, complex textured blocks are encoded with fewer bits and smooth textured blocks are encoded with more bits. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen with a lot of complex texture, you might choose to disable this feature. Related setting: When you enable spatial adaptive quantization, set the value for Adaptive quantization (adaptiveQuantization) depending on your content. For homogeneous content, such as cartoons and video games, set it to Low. For content with a wider variety of textures, set it to High or Higher.",
          }),
      )
      .exactOptional(),
    Syntax: z
      .intersection(
        Mpeg2SyntaxSchema,
        z
          .any()
          .meta({
            description:
              "Specify whether this output's video uses the D10 syntax. Keep the default value to not use the syntax. Related settings: When you choose D10 (D_10) for your MXF profile (profile), you must also set this value to D10 (D_10).",
          }),
      )
      .exactOptional(),
    Telecine: z
      .intersection(
        Mpeg2TelecineSchema,
        z
          .any()
          .meta({
            description:
              'When you do frame rate conversion from 23.976 frames per second (fps) to 29.97 fps, and your output scan type is interlaced, you can optionally enable hard or soft telecine to create a smoother picture. Hard telecine (HARD) produces a 29.97i output. Soft telecine (SOFT) produces an output with a 23.976 output that signals to the video player device to do the conversion during play back. When you keep the default value, None (NONE), MediaConvert does a standard frame rate conversion to 29.97 without doing anything with the field polarity to create a smoother picture.',
          }),
      )
      .exactOptional(),
    TemporalAdaptiveQuantization: z
      .intersection(
        Mpeg2TemporalAdaptiveQuantizationSchema,
        z
          .any()
          .meta({
            description:
              "Keep the default value, Enabled (ENABLED), to adjust quantization within each frame based on temporal variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas of the frame that aren't moving and uses more bits on complex objects with sharp edges that move a lot. For example, this feature improves the readability of text tickers on newscasts and scoreboards on sports matches. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen that doesn't have moving objects with sharp edges, such as sports athletes' faces, you might choose to disable this feature. Related setting: When you enable temporal quantization, adjust the strength of the filter with the setting Adaptive quantization (adaptiveQuantization).",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value MPEG2.',
  })

export type Mpeg2SettingsSchema = z.infer<typeof Mpeg2SettingsSchema>

export const ProresChromaSamplingSchema = z
  .enum(['PRESERVE_444_SAMPLING', 'SUBSAMPLE_TO_422'])
  .meta({
    description:
      'This setting applies only to ProRes 4444 and ProRes 4444 XQ outputs that you create from inputs that use 4:4:4 chroma sampling. Set Preserve 4:4:4 sampling (PRESERVE_444_SAMPLING) to allow outputs to also use 4:4:4 chroma sampling. You must specify a value for this setting when your output codec profile supports 4:4:4 chroma sampling. Related Settings: When you set Chroma sampling to Preserve 4:4:4 sampling (PRESERVE_444_SAMPLING), you must choose an output codec profile that supports 4:4:4 chroma sampling. These values for Profile (CodecProfile) support 4:4:4 chroma sampling: Apple ProRes 4444 (APPLE_PRORES_4444) or Apple ProRes 4444 XQ (APPLE_PRORES_4444_XQ). When you set Chroma sampling to Preserve 4:4:4 sampling, you must disable all video preprocessors except for Nexguard file marker (PartnerWatermarking). When you set Chroma sampling to Preserve 4:4:4 sampling and use framerate conversion, you must set Frame rate conversion algorithm (FramerateConversionAlgorithm) to Drop duplicate (DUPLICATE_DROP).',
  })

export type ProresChromaSamplingSchema = z.infer<typeof ProresChromaSamplingSchema>

export const ProresCodecProfileSchema = z
  .enum([
    'APPLE_PRORES_422',
    'APPLE_PRORES_422_HQ',
    'APPLE_PRORES_422_LT',
    'APPLE_PRORES_422_PROXY',
    'APPLE_PRORES_4444',
    'APPLE_PRORES_4444_XQ',
  ])
  .meta({
    description:
      'Use Profile (ProResCodecProfile) to specify the type of Apple ProRes codec to use for this output.',
  })

export type ProresCodecProfileSchema = z.infer<typeof ProresCodecProfileSchema>

export const ProresFramerateControlSchema = z
  .enum(['INITIALIZE_FROM_SOURCE', 'SPECIFIED'])
  .meta({
    description:
      'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
  })

export type ProresFramerateControlSchema = z.infer<typeof ProresFramerateControlSchema>

export const ProresFramerateConversionAlgorithmSchema = z
  .enum(['DUPLICATE_DROP', 'INTERPOLATE', 'FRAMEFORMER'])
  .meta({
    description:
      'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
  })

export type ProresFramerateConversionAlgorithmSchema = z.infer<
  typeof ProresFramerateConversionAlgorithmSchema
>

export const ProresInterlaceModeSchema = z
  .enum(['PROGRESSIVE', 'TOP_FIELD', 'BOTTOM_FIELD', 'FOLLOW_TOP_FIELD', 'FOLLOW_BOTTOM_FIELD'])
  .meta({
    description:
      "Choose the scan line type for the output. Keep the default value, Progressive (PROGRESSIVE) to create a progressive output, regardless of the scan type of your input. Use Top field first (TOP_FIELD) or Bottom field first (BOTTOM_FIELD) to create an output that's interlaced with the same field polarity throughout. Use Follow, default top (FOLLOW_TOP_FIELD) or Follow, default bottom (FOLLOW_BOTTOM_FIELD) to produce outputs with the same field polarity as the source. For jobs that have multiple inputs, the output field polarity might change over the course of the output. Follow behavior depends on the input scan type. If the source is interlaced, the output will be interlaced with the same polarity as the source. If the source is progressive, the output will be interlaced with top field bottom field first, depending on which of the Follow options you choose.",
  })

export type ProresInterlaceModeSchema = z.infer<typeof ProresInterlaceModeSchema>

export const ProresParControlSchema = z
  .enum(['INITIALIZE_FROM_SOURCE', 'SPECIFIED'])
  .meta({
    description:
      'Optional. Specify how the service determines the pixel aspect ratio (PAR) for this output. The default behavior, Follow source (INITIALIZE_FROM_SOURCE), uses the PAR from your input video for your output. To specify a different PAR in the console, choose any value other than Follow source. To specify a different PAR by editing the JSON job specification, choose SPECIFIED. When you choose SPECIFIED for this setting, you must also specify values for the parNumerator and parDenominator settings.',
  })

export type ProresParControlSchema = z.infer<typeof ProresParControlSchema>

export const ProresScanTypeConversionModeSchema = z
  .enum(['INTERLACED', 'INTERLACED_OPTIMIZE'])
  .meta({
    description:
      "Use this setting for interlaced outputs, when your output frame rate is half of your input frame rate. In this situation, choose Optimized interlacing (INTERLACED_OPTIMIZE) to create a better quality interlaced output. In this case, each progressive frame from the input corresponds to an interlaced field in the output. Keep the default value, Basic interlacing (INTERLACED), for all other output frame rates. With basic interlacing, MediaConvert performs any frame rate conversion first and then interlaces the frames. When you choose Optimized interlacing and you set your output frame rate to a value that isn't suitable for optimized interlacing, MediaConvert automatically falls back to basic interlacing. Required settings: To use optimized interlacing, you must set Telecine (telecine) to None (NONE) or Soft (SOFT). You can't use optimized interlacing for hard telecine outputs. You must also set Interlace mode (interlaceMode) to a value other than Progressive (PROGRESSIVE).",
  })

export type ProresScanTypeConversionModeSchema = z.infer<typeof ProresScanTypeConversionModeSchema>

export const ProresSlowPalSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({
    description:
      'Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable slow PAL to create a 25 fps output. When you enable slow PAL, MediaConvert relabels the video frames to 25 fps and resamples your audio to keep it synchronized with the video. Note that enabling this setting will slightly reduce the duration of your video. Required settings: You must also set Framerate to 25. In your JSON job specification, set (framerateControl) to (SPECIFIED), (framerateNumerator) to 25 and (framerateDenominator) to 1.',
  })

export type ProresSlowPalSchema = z.infer<typeof ProresSlowPalSchema>

export const ProresTelecineSchema = z
  .enum(['NONE', 'HARD'])
  .meta({
    description:
      'When you do frame rate conversion from 23.976 frames per second (fps) to 29.97 fps, and your output scan type is interlaced, you can optionally enable hard telecine (HARD) to create a smoother picture. When you keep the default value, None (NONE), MediaConvert does a standard frame rate conversion to 29.97 without doing anything with the field polarity to create a smoother picture.',
  })

export type ProresTelecineSchema = z.infer<typeof ProresTelecineSchema>

export const ProresSettingsSchema = z
  .object({
    ChromaSampling: z
      .intersection(
        ProresChromaSamplingSchema,
        z
          .any()
          .meta({
            description:
              'This setting applies only to ProRes 4444 and ProRes 4444 XQ outputs that you create from inputs that use 4:4:4 chroma sampling. Set Preserve 4:4:4 sampling (PRESERVE_444_SAMPLING) to allow outputs to also use 4:4:4 chroma sampling. You must specify a value for this setting when your output codec profile supports 4:4:4 chroma sampling. Related Settings: When you set Chroma sampling to Preserve 4:4:4 sampling (PRESERVE_444_SAMPLING), you must choose an output codec profile that supports 4:4:4 chroma sampling. These values for Profile (CodecProfile) support 4:4:4 chroma sampling: Apple ProRes 4444 (APPLE_PRORES_4444) or Apple ProRes 4444 XQ (APPLE_PRORES_4444_XQ). When you set Chroma sampling to Preserve 4:4:4 sampling, you must disable all video preprocessors except for Nexguard file marker (PartnerWatermarking). When you set Chroma sampling to Preserve 4:4:4 sampling and use framerate conversion, you must set Frame rate conversion algorithm (FramerateConversionAlgorithm) to Drop duplicate (DUPLICATE_DROP).',
          }),
      )
      .exactOptional(),
    CodecProfile: z
      .intersection(
        ProresCodecProfileSchema,
        z
          .any()
          .meta({
            description:
              'Use Profile (ProResCodecProfile) to specify the type of Apple ProRes codec to use for this output.',
          }),
      )
      .exactOptional(),
    FramerateControl: z
      .intersection(
        ProresFramerateControlSchema,
        z
          .any()
          .meta({
            description:
              'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
          }),
      )
      .exactOptional(),
    FramerateConversionAlgorithm: z
      .intersection(
        ProresFramerateConversionAlgorithmSchema,
        z
          .any()
          .meta({
            description:
              'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
          }),
      )
      .exactOptional(),
    FramerateDenominator: z
      .intersection(
        IntegerMin1Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateDenominator to specify the denominator of this fraction. In this example, use 1001 for the value of FramerateDenominator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
          }),
      )
      .exactOptional(),
    FramerateNumerator: z
      .intersection(
        IntegerMin1Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateNumerator to specify the numerator of this fraction. In this example, use 24000 for the value of FramerateNumerator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
          }),
      )
      .exactOptional(),
    InterlaceMode: z
      .intersection(
        ProresInterlaceModeSchema,
        z
          .any()
          .meta({
            description:
              "Choose the scan line type for the output. Keep the default value, Progressive (PROGRESSIVE) to create a progressive output, regardless of the scan type of your input. Use Top field first (TOP_FIELD) or Bottom field first (BOTTOM_FIELD) to create an output that's interlaced with the same field polarity throughout. Use Follow, default top (FOLLOW_TOP_FIELD) or Follow, default bottom (FOLLOW_BOTTOM_FIELD) to produce outputs with the same field polarity as the source. For jobs that have multiple inputs, the output field polarity might change over the course of the output. Follow behavior depends on the input scan type. If the source is interlaced, the output will be interlaced with the same polarity as the source. If the source is progressive, the output will be interlaced with top field bottom field first, depending on which of the Follow options you choose.",
          }),
      )
      .exactOptional(),
    ParControl: z
      .intersection(
        ProresParControlSchema,
        z
          .any()
          .meta({
            description:
              'Optional. Specify how the service determines the pixel aspect ratio (PAR) for this output. The default behavior, Follow source (INITIALIZE_FROM_SOURCE), uses the PAR from your input video for your output. To specify a different PAR in the console, choose any value other than Follow source. To specify a different PAR by editing the JSON job specification, choose SPECIFIED. When you choose SPECIFIED for this setting, you must also specify values for the parNumerator and parDenominator settings.',
          }),
      )
      .exactOptional(),
    ParDenominator: z
      .intersection(
        IntegerMin1Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Required when you set Pixel aspect ratio (parControl) to SPECIFIED. On the console, this corresponds to any value other than Follow source. When you specify an output pixel aspect ratio (PAR) that is different from your input video PAR, provide your output PAR as a ratio. For example, for D1/DV NTSC widescreen, you would specify the ratio 40:33. In this example, the value for parDenominator is 33.',
          }),
      )
      .exactOptional(),
    ParNumerator: z
      .intersection(
        IntegerMin1Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Required when you set Pixel aspect ratio (parControl) to SPECIFIED. On the console, this corresponds to any value other than Follow source. When you specify an output pixel aspect ratio (PAR) that is different from your input video PAR, provide your output PAR as a ratio. For example, for D1/DV NTSC widescreen, you would specify the ratio 40:33. In this example, the value for parNumerator is 40.',
          }),
      )
      .exactOptional(),
    ScanTypeConversionMode: z
      .intersection(
        ProresScanTypeConversionModeSchema,
        z
          .any()
          .meta({
            description:
              "Use this setting for interlaced outputs, when your output frame rate is half of your input frame rate. In this situation, choose Optimized interlacing (INTERLACED_OPTIMIZE) to create a better quality interlaced output. In this case, each progressive frame from the input corresponds to an interlaced field in the output. Keep the default value, Basic interlacing (INTERLACED), for all other output frame rates. With basic interlacing, MediaConvert performs any frame rate conversion first and then interlaces the frames. When you choose Optimized interlacing and you set your output frame rate to a value that isn't suitable for optimized interlacing, MediaConvert automatically falls back to basic interlacing. Required settings: To use optimized interlacing, you must set Telecine (telecine) to None (NONE) or Soft (SOFT). You can't use optimized interlacing for hard telecine outputs. You must also set Interlace mode (interlaceMode) to a value other than Progressive (PROGRESSIVE).",
          }),
      )
      .exactOptional(),
    SlowPal: z
      .intersection(
        ProresSlowPalSchema,
        z
          .any()
          .meta({
            description:
              'Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable slow PAL to create a 25 fps output. When you enable slow PAL, MediaConvert relabels the video frames to 25 fps and resamples your audio to keep it synchronized with the video. Note that enabling this setting will slightly reduce the duration of your video. Required settings: You must also set Framerate to 25. In your JSON job specification, set (framerateControl) to (SPECIFIED), (framerateNumerator) to 25 and (framerateDenominator) to 1.',
          }),
      )
      .exactOptional(),
    Telecine: z
      .intersection(
        ProresTelecineSchema,
        z
          .any()
          .meta({
            description:
              'When you do frame rate conversion from 23.976 frames per second (fps) to 29.97 fps, and your output scan type is interlaced, you can optionally enable hard telecine (HARD) to create a smoother picture. When you keep the default value, None (NONE), MediaConvert does a standard frame rate conversion to 29.97 without doing anything with the field polarity to create a smoother picture.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value PRORES.',
  })

export type ProresSettingsSchema = z.infer<typeof ProresSettingsSchema>

export const Vc3FramerateControlSchema = z
  .enum(['INITIALIZE_FROM_SOURCE', 'SPECIFIED'])
  .meta({
    description:
      'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
  })

export type Vc3FramerateControlSchema = z.infer<typeof Vc3FramerateControlSchema>

export const Vc3FramerateConversionAlgorithmSchema = z
  .enum(['DUPLICATE_DROP', 'INTERPOLATE', 'FRAMEFORMER'])
  .meta({
    description:
      'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
  })

export type Vc3FramerateConversionAlgorithmSchema = z.infer<
  typeof Vc3FramerateConversionAlgorithmSchema
>

export const Vc3InterlaceModeSchema = z
  .enum(['INTERLACED', 'PROGRESSIVE'])
  .meta({
    description:
      "Optional. Choose the scan line type for this output. If you don't specify a value, MediaConvert will create a progressive output.",
  })

export type Vc3InterlaceModeSchema = z.infer<typeof Vc3InterlaceModeSchema>

export const Vc3ScanTypeConversionModeSchema = z
  .enum(['INTERLACED', 'INTERLACED_OPTIMIZE'])
  .meta({
    description:
      "Use this setting for interlaced outputs, when your output frame rate is half of your input frame rate. In this situation, choose Optimized interlacing (INTERLACED_OPTIMIZE) to create a better quality interlaced output. In this case, each progressive frame from the input corresponds to an interlaced field in the output. Keep the default value, Basic interlacing (INTERLACED), for all other output frame rates. With basic interlacing, MediaConvert performs any frame rate conversion first and then interlaces the frames. When you choose Optimized interlacing and you set your output frame rate to a value that isn't suitable for optimized interlacing, MediaConvert automatically falls back to basic interlacing. Required settings: To use optimized interlacing, you must set Telecine (telecine) to None (NONE) or Soft (SOFT). You can't use optimized interlacing for hard telecine outputs. You must also set Interlace mode (interlaceMode) to a value other than Progressive (PROGRESSIVE).",
  })

export type Vc3ScanTypeConversionModeSchema = z.infer<typeof Vc3ScanTypeConversionModeSchema>

export const Vc3SlowPalSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({
    description:
      'Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable slow PAL to create a 25 fps output by relabeling the video frames and resampling your audio. Note that enabling this setting will slightly reduce the duration of your video. Related settings: You must also set Framerate to 25. In your JSON job specification, set (framerateControl) to (SPECIFIED), (framerateNumerator) to 25 and (framerateDenominator) to 1.',
  })

export type Vc3SlowPalSchema = z.infer<typeof Vc3SlowPalSchema>

export const Vc3TelecineSchema = z
  .enum(['NONE', 'HARD'])
  .meta({
    description:
      'When you do frame rate conversion from 23.976 frames per second (fps) to 29.97 fps, and your output scan type is interlaced, you can optionally enable hard telecine (HARD) to create a smoother picture. When you keep the default value, None (NONE), MediaConvert does a standard frame rate conversion to 29.97 without doing anything with the field polarity to create a smoother picture.',
  })

export type Vc3TelecineSchema = z.infer<typeof Vc3TelecineSchema>

export const Vc3ClassSchema = z
  .enum(['CLASS_145_8BIT', 'CLASS_220_8BIT', 'CLASS_220_10BIT'])
  .meta({
    description:
      'Specify the VC3 class to choose the quality characteristics for this output. VC3 class, together with the settings Framerate (framerateNumerator and framerateDenominator) and Resolution (height and width), determine your output bitrate. For example, say that your video resolution is 1920x1080 and your framerate is 29.97. Then Class 145 (CLASS_145) gives you an output with a bitrate of approximately 145 Mbps and Class 220 (CLASS_220) gives you and output with a bitrate of approximately 220 Mbps. VC3 class also specifies the color bit depth of your output.',
  })

export type Vc3ClassSchema = z.infer<typeof Vc3ClassSchema>

export const Vc3SettingsSchema = z
  .object({
    FramerateControl: z
      .intersection(
        Vc3FramerateControlSchema,
        z
          .any()
          .meta({
            description:
              'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
          }),
      )
      .exactOptional(),
    FramerateConversionAlgorithm: z
      .intersection(
        Vc3FramerateConversionAlgorithmSchema,
        z
          .any()
          .meta({
            description:
              'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
          }),
      )
      .exactOptional(),
    FramerateDenominator: z
      .intersection(
        IntegerMin1Max1001Schema,
        z
          .any()
          .meta({
            description:
              'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateDenominator to specify the denominator of this fraction. In this example, use 1001 for the value of FramerateDenominator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
          }),
      )
      .exactOptional(),
    FramerateNumerator: z
      .intersection(
        IntegerMin24Max60000Schema,
        z
          .any()
          .meta({
            description:
              'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateNumerator to specify the numerator of this fraction. In this example, use 24000 for the value of FramerateNumerator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
          }),
      )
      .exactOptional(),
    InterlaceMode: z
      .intersection(
        Vc3InterlaceModeSchema,
        z
          .any()
          .meta({
            description:
              "Optional. Choose the scan line type for this output. If you don't specify a value, MediaConvert will create a progressive output.",
          }),
      )
      .exactOptional(),
    ScanTypeConversionMode: z
      .intersection(
        Vc3ScanTypeConversionModeSchema,
        z
          .any()
          .meta({
            description:
              "Use this setting for interlaced outputs, when your output frame rate is half of your input frame rate. In this situation, choose Optimized interlacing (INTERLACED_OPTIMIZE) to create a better quality interlaced output. In this case, each progressive frame from the input corresponds to an interlaced field in the output. Keep the default value, Basic interlacing (INTERLACED), for all other output frame rates. With basic interlacing, MediaConvert performs any frame rate conversion first and then interlaces the frames. When you choose Optimized interlacing and you set your output frame rate to a value that isn't suitable for optimized interlacing, MediaConvert automatically falls back to basic interlacing. Required settings: To use optimized interlacing, you must set Telecine (telecine) to None (NONE) or Soft (SOFT). You can't use optimized interlacing for hard telecine outputs. You must also set Interlace mode (interlaceMode) to a value other than Progressive (PROGRESSIVE).",
          }),
      )
      .exactOptional(),
    SlowPal: z
      .intersection(
        Vc3SlowPalSchema,
        z
          .any()
          .meta({
            description:
              'Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable slow PAL to create a 25 fps output by relabeling the video frames and resampling your audio. Note that enabling this setting will slightly reduce the duration of your video. Related settings: You must also set Framerate to 25. In your JSON job specification, set (framerateControl) to (SPECIFIED), (framerateNumerator) to 25 and (framerateDenominator) to 1.',
          }),
      )
      .exactOptional(),
    Telecine: z
      .intersection(
        Vc3TelecineSchema,
        z
          .any()
          .meta({
            description:
              'When you do frame rate conversion from 23.976 frames per second (fps) to 29.97 fps, and your output scan type is interlaced, you can optionally enable hard telecine (HARD) to create a smoother picture. When you keep the default value, None (NONE), MediaConvert does a standard frame rate conversion to 29.97 without doing anything with the field polarity to create a smoother picture.',
          }),
      )
      .exactOptional(),
    Vc3Class: z
      .intersection(
        Vc3ClassSchema,
        z
          .any()
          .meta({
            description:
              'Specify the VC3 class to choose the quality characteristics for this output. VC3 class, together with the settings Framerate (framerateNumerator and framerateDenominator) and Resolution (height and width), determine your output bitrate. For example, say that your video resolution is 1920x1080 and your framerate is 29.97. Then Class 145 (CLASS_145) gives you an output with a bitrate of approximately 145 Mbps and Class 220 (CLASS_220) gives you and output with a bitrate of approximately 220 Mbps. VC3 class also specifies the color bit depth of your output.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value VC3',
  })

export type Vc3SettingsSchema = z.infer<typeof Vc3SettingsSchema>

export const Vp8FramerateControlSchema = z
  .enum(['INITIALIZE_FROM_SOURCE', 'SPECIFIED'])
  .meta({
    description:
      'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
  })

export type Vp8FramerateControlSchema = z.infer<typeof Vp8FramerateControlSchema>

export const Vp8FramerateConversionAlgorithmSchema = z
  .enum(['DUPLICATE_DROP', 'INTERPOLATE', 'FRAMEFORMER'])
  .meta({
    description:
      'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
  })

export type Vp8FramerateConversionAlgorithmSchema = z.infer<
  typeof Vp8FramerateConversionAlgorithmSchema
>

export const Vp8ParControlSchema = z
  .enum(['INITIALIZE_FROM_SOURCE', 'SPECIFIED'])
  .meta({
    description:
      'Optional. Specify how the service determines the pixel aspect ratio (PAR) for this output. The default behavior, Follow source (INITIALIZE_FROM_SOURCE), uses the PAR from your input video for your output. To specify a different PAR in the console, choose any value other than Follow source. To specify a different PAR by editing the JSON job specification, choose SPECIFIED. When you choose SPECIFIED for this setting, you must also specify values for the parNumerator and parDenominator settings.',
  })

export type Vp8ParControlSchema = z.infer<typeof Vp8ParControlSchema>

export const Vp8QualityTuningLevelSchema = z
  .enum(['MULTI_PASS', 'MULTI_PASS_HQ'])
  .meta({
    description:
      'Optional. Use Quality tuning level (qualityTuningLevel) to choose how you want to trade off encoding speed for output video quality. The default behavior is faster, lower quality, multi-pass encoding.',
  })

export type Vp8QualityTuningLevelSchema = z.infer<typeof Vp8QualityTuningLevelSchema>

export const Vp8RateControlModeSchema = z
  .literal('VBR')
  .meta({
    description:
      'With the VP8 codec, you can use only the variable bitrate (VBR) rate control mode.',
  })

export type Vp8RateControlModeSchema = z.infer<typeof Vp8RateControlModeSchema>

export const Vp8SettingsSchema = z
  .object({
    Bitrate: z
      .intersection(
        IntegerMin1000Max1152000000Schema,
        z
          .any()
          .meta({
            description:
              'Target bitrate in bits/second. For example, enter five megabits per second as 5000000.',
          }),
      )
      .exactOptional(),
    FramerateControl: z
      .intersection(
        Vp8FramerateControlSchema,
        z
          .any()
          .meta({
            description:
              'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
          }),
      )
      .exactOptional(),
    FramerateConversionAlgorithm: z
      .intersection(
        Vp8FramerateConversionAlgorithmSchema,
        z
          .any()
          .meta({
            description:
              'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
          }),
      )
      .exactOptional(),
    FramerateDenominator: z
      .intersection(
        IntegerMin1Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateDenominator to specify the denominator of this fraction. In this example, use 1001 for the value of FramerateDenominator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
          }),
      )
      .exactOptional(),
    FramerateNumerator: z
      .intersection(
        IntegerMin1Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateNumerator to specify the numerator of this fraction. In this example, use 24000 for the value of FramerateNumerator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
          }),
      )
      .exactOptional(),
    GopSize: z
      .intersection(
        DoubleMin0Schema,
        z
          .any()
          .meta({
            description: 'GOP Length (keyframe interval) in frames. Must be greater than zero.',
          }),
      )
      .exactOptional(),
    HrdBufferSize: z
      .intersection(
        IntegerMin0Max47185920Schema,
        z
          .any()
          .meta({
            description:
              'Optional. Size of buffer (HRD buffer model) in bits. For example, enter five megabits as 5000000.',
          }),
      )
      .exactOptional(),
    MaxBitrate: z
      .intersection(
        IntegerMin1000Max1152000000Schema,
        z
          .any()
          .meta({
            description:
              'Ignore this setting unless you set qualityTuningLevel to MULTI_PASS. Optional. Specify the maximum bitrate in bits/second. For example, enter five megabits per second as 5000000. The default behavior uses twice the target bitrate as the maximum bitrate.',
          }),
      )
      .exactOptional(),
    ParControl: z
      .intersection(
        Vp8ParControlSchema,
        z
          .any()
          .meta({
            description:
              'Optional. Specify how the service determines the pixel aspect ratio (PAR) for this output. The default behavior, Follow source (INITIALIZE_FROM_SOURCE), uses the PAR from your input video for your output. To specify a different PAR in the console, choose any value other than Follow source. To specify a different PAR by editing the JSON job specification, choose SPECIFIED. When you choose SPECIFIED for this setting, you must also specify values for the parNumerator and parDenominator settings.',
          }),
      )
      .exactOptional(),
    ParDenominator: z
      .intersection(
        IntegerMin1Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Required when you set Pixel aspect ratio (parControl) to SPECIFIED. On the console, this corresponds to any value other than Follow source. When you specify an output pixel aspect ratio (PAR) that is different from your input video PAR, provide your output PAR as a ratio. For example, for D1/DV NTSC widescreen, you would specify the ratio 40:33. In this example, the value for parDenominator is 33.',
          }),
      )
      .exactOptional(),
    ParNumerator: z
      .intersection(
        IntegerMin1Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Required when you set Pixel aspect ratio (parControl) to SPECIFIED. On the console, this corresponds to any value other than Follow source. When you specify an output pixel aspect ratio (PAR) that is different from your input video PAR, provide your output PAR as a ratio. For example, for D1/DV NTSC widescreen, you would specify the ratio 40:33. In this example, the value for parNumerator is 40.',
          }),
      )
      .exactOptional(),
    QualityTuningLevel: z
      .intersection(
        Vp8QualityTuningLevelSchema,
        z
          .any()
          .meta({
            description:
              'Optional. Use Quality tuning level (qualityTuningLevel) to choose how you want to trade off encoding speed for output video quality. The default behavior is faster, lower quality, multi-pass encoding.',
          }),
      )
      .exactOptional(),
    RateControlMode: z
      .intersection(
        Vp8RateControlModeSchema,
        z
          .any()
          .meta({
            description:
              'With the VP8 codec, you can use only the variable bitrate (VBR) rate control mode.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value VP8.',
  })

export type Vp8SettingsSchema = z.infer<typeof Vp8SettingsSchema>

export const IntegerMin1000Max480000000Schema = z.int().min(1000).max(480000000)

export type IntegerMin1000Max480000000Schema = z.infer<typeof IntegerMin1000Max480000000Schema>

export const Vp9FramerateControlSchema = z
  .enum(['INITIALIZE_FROM_SOURCE', 'SPECIFIED'])
  .meta({
    description:
      'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
  })

export type Vp9FramerateControlSchema = z.infer<typeof Vp9FramerateControlSchema>

export const Vp9FramerateConversionAlgorithmSchema = z
  .enum(['DUPLICATE_DROP', 'INTERPOLATE', 'FRAMEFORMER'])
  .meta({
    description:
      'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
  })

export type Vp9FramerateConversionAlgorithmSchema = z.infer<
  typeof Vp9FramerateConversionAlgorithmSchema
>

export const Vp9ParControlSchema = z
  .enum(['INITIALIZE_FROM_SOURCE', 'SPECIFIED'])
  .meta({
    description:
      'Optional. Specify how the service determines the pixel aspect ratio (PAR) for this output. The default behavior, Follow source (INITIALIZE_FROM_SOURCE), uses the PAR from your input video for your output. To specify a different PAR in the console, choose any value other than Follow source. To specify a different PAR by editing the JSON job specification, choose SPECIFIED. When you choose SPECIFIED for this setting, you must also specify values for the parNumerator and parDenominator settings.',
  })

export type Vp9ParControlSchema = z.infer<typeof Vp9ParControlSchema>

export const Vp9QualityTuningLevelSchema = z
  .enum(['MULTI_PASS', 'MULTI_PASS_HQ'])
  .meta({
    description:
      'Optional. Use Quality tuning level (qualityTuningLevel) to choose how you want to trade off encoding speed for output video quality. The default behavior is faster, lower quality, multi-pass encoding.',
  })

export type Vp9QualityTuningLevelSchema = z.infer<typeof Vp9QualityTuningLevelSchema>

export const Vp9RateControlModeSchema = z
  .literal('VBR')
  .meta({
    description:
      'With the VP9 codec, you can use only the variable bitrate (VBR) rate control mode.',
  })

export type Vp9RateControlModeSchema = z.infer<typeof Vp9RateControlModeSchema>

export const Vp9SettingsSchema = z
  .object({
    Bitrate: z
      .intersection(
        IntegerMin1000Max480000000Schema,
        z
          .any()
          .meta({
            description:
              'Target bitrate in bits/second. For example, enter five megabits per second as 5000000.',
          }),
      )
      .exactOptional(),
    FramerateControl: z
      .intersection(
        Vp9FramerateControlSchema,
        z
          .any()
          .meta({
            description:
              'If you are using the console, use the Framerate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list or choose Custom. The framerates shown in the dropdown list are decimal approximations of fractions. If you choose Custom, specify your frame rate as a fraction. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate you specify in the settings FramerateNumerator and FramerateDenominator.',
          }),
      )
      .exactOptional(),
    FramerateConversionAlgorithm: z
      .intersection(
        Vp9FramerateConversionAlgorithmSchema,
        z
          .any()
          .meta({
            description:
              'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
          }),
      )
      .exactOptional(),
    FramerateDenominator: z
      .intersection(
        IntegerMin1Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateDenominator to specify the denominator of this fraction. In this example, use 1001 for the value of FramerateDenominator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
          }),
      )
      .exactOptional(),
    FramerateNumerator: z
      .intersection(
        IntegerMin1Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateNumerator to specify the numerator of this fraction. In this example, use 24000 for the value of FramerateNumerator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
          }),
      )
      .exactOptional(),
    GopSize: z
      .intersection(
        DoubleMin0Schema,
        z
          .any()
          .meta({
            description: 'GOP Length (keyframe interval) in frames. Must be greater than zero.',
          }),
      )
      .exactOptional(),
    HrdBufferSize: z
      .intersection(
        IntegerMin0Max47185920Schema,
        z
          .any()
          .meta({
            description:
              'Size of buffer (HRD buffer model) in bits. For example, enter five megabits as 5000000.',
          }),
      )
      .exactOptional(),
    MaxBitrate: z
      .intersection(
        IntegerMin1000Max480000000Schema,
        z
          .any()
          .meta({
            description:
              'Ignore this setting unless you set qualityTuningLevel to MULTI_PASS. Optional. Specify the maximum bitrate in bits/second. For example, enter five megabits per second as 5000000. The default behavior uses twice the target bitrate as the maximum bitrate.',
          }),
      )
      .exactOptional(),
    ParControl: z
      .intersection(
        Vp9ParControlSchema,
        z
          .any()
          .meta({
            description:
              'Optional. Specify how the service determines the pixel aspect ratio for this output. The default behavior is to use the same pixel aspect ratio as your input video.',
          }),
      )
      .exactOptional(),
    ParDenominator: z
      .intersection(
        IntegerMin1Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Required when you set Pixel aspect ratio (parControl) to SPECIFIED. On the console, this corresponds to any value other than Follow source. When you specify an output pixel aspect ratio (PAR) that is different from your input video PAR, provide your output PAR as a ratio. For example, for D1/DV NTSC widescreen, you would specify the ratio 40:33. In this example, the value for parDenominator is 33.',
          }),
      )
      .exactOptional(),
    ParNumerator: z
      .intersection(
        IntegerMin1Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Required when you set Pixel aspect ratio (parControl) to SPECIFIED. On the console, this corresponds to any value other than Follow source. When you specify an output pixel aspect ratio (PAR) that is different from your input video PAR, provide your output PAR as a ratio. For example, for D1/DV NTSC widescreen, you would specify the ratio 40:33. In this example, the value for parNumerator is 40.',
          }),
      )
      .exactOptional(),
    QualityTuningLevel: z
      .intersection(
        Vp9QualityTuningLevelSchema,
        z
          .any()
          .meta({
            description:
              'Optional. Use Quality tuning level (qualityTuningLevel) to choose how you want to trade off encoding speed for output video quality. The default behavior is faster, lower quality, multi-pass encoding.',
          }),
      )
      .exactOptional(),
    RateControlMode: z
      .intersection(
        Vp9RateControlModeSchema,
        z
          .any()
          .meta({
            description:
              'With the VP9 codec, you can use only the variable bitrate (VBR) rate control mode.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value VP9.',
  })

export type Vp9SettingsSchema = z.infer<typeof Vp9SettingsSchema>

export const XavcAdaptiveQuantizationSchema = z
  .enum(['OFF', 'AUTO', 'LOW', 'MEDIUM', 'HIGH', 'HIGHER', 'MAX'])
  .meta({
    description:
      "Keep the default value, Auto (AUTO), for this setting to have MediaConvert automatically apply the best types of quantization for your video content. When you want to apply your quantization settings manually, you must set Adaptive quantization (adaptiveQuantization) to a value other than Auto (AUTO). Use this setting to specify the strength of any adaptive quantization filters that you enable. If you don't want MediaConvert to do any adaptive quantization in this transcode, set Adaptive quantization to Off (OFF). Related settings: The value that you choose here applies to the following settings: Flicker adaptive quantization (flickerAdaptiveQuantization), Spatial adaptive quantization (spatialAdaptiveQuantization), and Temporal adaptive quantization (temporalAdaptiveQuantization).",
  })

export type XavcAdaptiveQuantizationSchema = z.infer<typeof XavcAdaptiveQuantizationSchema>

export const XavcEntropyEncodingSchema = z
  .enum(['AUTO', 'CABAC', 'CAVLC'])
  .meta({
    description:
      "Optional. Choose a specific entropy encoding mode only when you want to override XAVC recommendations. If you choose the value auto, MediaConvert uses the mode that the XAVC file format specifies given this output's operating point.",
  })

export type XavcEntropyEncodingSchema = z.infer<typeof XavcEntropyEncodingSchema>

export const XavcFramerateControlSchema = z
  .enum(['INITIALIZE_FROM_SOURCE', 'SPECIFIED'])
  .meta({
    description:
      'If you are using the console, use the Frame rate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list. The framerates shown in the dropdown list are decimal approximations of fractions. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate that you specify in the settings FramerateNumerator and FramerateDenominator.',
  })

export type XavcFramerateControlSchema = z.infer<typeof XavcFramerateControlSchema>

export const XavcFramerateConversionAlgorithmSchema = z
  .enum(['DUPLICATE_DROP', 'INTERPOLATE', 'FRAMEFORMER'])
  .meta({
    description:
      'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
  })

export type XavcFramerateConversionAlgorithmSchema = z.infer<
  typeof XavcFramerateConversionAlgorithmSchema
>

export const XavcProfileSchema = z
  .enum(['XAVC_HD_INTRA_CBG', 'XAVC_4K_INTRA_CBG', 'XAVC_4K_INTRA_VBR', 'XAVC_HD', 'XAVC_4K'])
  .meta({
    description:
      "Specify the XAVC profile for this output. For more information, see the Sony documentation at https://www.xavc-info.org/. Note that MediaConvert doesn't support the interlaced video XAVC operating points for XAVC_HD_INTRA_CBG. To create an interlaced XAVC output, choose the profile XAVC_HD.",
  })

export type XavcProfileSchema = z.infer<typeof XavcProfileSchema>

export const XavcSlowPalSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({
    description:
      'Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable slow PAL to create a 25 fps output by relabeling the video frames and resampling your audio. Note that enabling this setting will slightly reduce the duration of your video. Related settings: You must also set Frame rate to 25. In your JSON job specification, set (framerateControl) to (SPECIFIED), (framerateNumerator) to 25 and (framerateDenominator) to 1.',
  })

export type XavcSlowPalSchema = z.infer<typeof XavcSlowPalSchema>

export const XavcSpatialAdaptiveQuantizationSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({
    description:
      "The best way to set up adaptive quantization is to keep the default value, Auto (AUTO), for the setting Adaptive quantization (adaptiveQuantization). When you do so, MediaConvert automatically applies the best types of quantization for your video content. Include this setting in your JSON job specification only when you choose to change the default value for Adaptive quantization. For this setting, keep the default value, Enabled (ENABLED), to adjust quantization within each frame based on spatial variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas that can sustain more distortion with no noticeable visual degradation and uses more bits on areas where any small distortion will be noticeable. For example, complex textured blocks are encoded with fewer bits and smooth textured blocks are encoded with more bits. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen with a lot of complex texture, you might choose to disable this feature. Related setting: When you enable spatial adaptive quantization, set the value for Adaptive quantization (adaptiveQuantization) depending on your content. For homogeneous content, such as cartoons and video games, set it to Low. For content with a wider variety of textures, set it to High or Higher.",
  })

export type XavcSpatialAdaptiveQuantizationSchema = z.infer<
  typeof XavcSpatialAdaptiveQuantizationSchema
>

export const XavcTemporalAdaptiveQuantizationSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({
    description:
      "The best way to set up adaptive quantization is to keep the default value, Auto (AUTO), for the setting Adaptive quantization (adaptiveQuantization). When you do so, MediaConvert automatically applies the best types of quantization for your video content. Include this setting in your JSON job specification only when you choose to change the default value for Adaptive quantization. For this setting, keep the default value, Enabled (ENABLED), to adjust quantization within each frame based on temporal variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas of the frame that aren't moving and uses more bits on complex objects with sharp edges that move a lot. For example, this feature improves the readability of text tickers on newscasts and scoreboards on sports matches. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen that doesn't have moving objects with sharp edges, such as sports athletes' faces, you might choose to disable this feature. Related setting: When you enable temporal adaptive quantization, adjust the strength of the filter with the setting Adaptive quantization (adaptiveQuantization).",
  })

export type XavcTemporalAdaptiveQuantizationSchema = z.infer<
  typeof XavcTemporalAdaptiveQuantizationSchema
>

export const Xavc4kIntraCbgProfileClassSchema = z
  .enum(['CLASS_100', 'CLASS_300', 'CLASS_480'])
  .meta({
    description:
      'Specify the XAVC Intra 4k (CBG) Class to set the bitrate of your output. Outputs of the same class have similar image quality over the operating points that are valid for that class.',
  })

export type Xavc4kIntraCbgProfileClassSchema = z.infer<typeof Xavc4kIntraCbgProfileClassSchema>

export const Xavc4kIntraCbgProfileSettingsSchema = z
  .object({
    XavcClass: z
      .intersection(
        Xavc4kIntraCbgProfileClassSchema,
        z
          .any()
          .meta({
            description:
              'Specify the XAVC Intra 4k (CBG) Class to set the bitrate of your output. Outputs of the same class have similar image quality over the operating points that are valid for that class.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Required when you set (Profile) under (VideoDescription)>(CodecSettings)>(XavcSettings) to the value XAVC_4K_INTRA_CBG.',
  })

export type Xavc4kIntraCbgProfileSettingsSchema = z.infer<
  typeof Xavc4kIntraCbgProfileSettingsSchema
>

export const Xavc4kIntraVbrProfileClassSchema = z
  .enum(['CLASS_100', 'CLASS_300', 'CLASS_480'])
  .meta({
    description:
      'Specify the XAVC Intra 4k (VBR) Class to set the bitrate of your output. Outputs of the same class have similar image quality over the operating points that are valid for that class.',
  })

export type Xavc4kIntraVbrProfileClassSchema = z.infer<typeof Xavc4kIntraVbrProfileClassSchema>

export const Xavc4kIntraVbrProfileSettingsSchema = z
  .object({
    XavcClass: z
      .intersection(
        Xavc4kIntraVbrProfileClassSchema,
        z
          .any()
          .meta({
            description:
              'Specify the XAVC Intra 4k (VBR) Class to set the bitrate of your output. Outputs of the same class have similar image quality over the operating points that are valid for that class.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Required when you set (Profile) under (VideoDescription)>(CodecSettings)>(XavcSettings) to the value XAVC_4K_INTRA_VBR.',
  })

export type Xavc4kIntraVbrProfileSettingsSchema = z.infer<
  typeof Xavc4kIntraVbrProfileSettingsSchema
>

export const Xavc4kProfileBitrateClassSchema = z
  .enum(['BITRATE_CLASS_100', 'BITRATE_CLASS_140', 'BITRATE_CLASS_200'])
  .meta({
    description:
      'Specify the XAVC 4k (Long GOP) Bitrate Class to set the bitrate of your output. Outputs of the same class have similar image quality over the operating points that are valid for that class.',
  })

export type Xavc4kProfileBitrateClassSchema = z.infer<typeof Xavc4kProfileBitrateClassSchema>

export const Xavc4kProfileCodecProfileSchema = z
  .enum(['HIGH', 'HIGH_422'])
  .meta({
    description:
      'Specify the codec profile for this output. Choose High, 8-bit, 4:2:0 (HIGH) or High, 10-bit, 4:2:2 (HIGH_422). These profiles are specified in ITU-T H.264.',
  })

export type Xavc4kProfileCodecProfileSchema = z.infer<typeof Xavc4kProfileCodecProfileSchema>

export const XavcFlickerAdaptiveQuantizationSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({
    description:
      'The best way to set up adaptive quantization is to keep the default value, Auto (AUTO), for the setting Adaptive quantization (XavcAdaptiveQuantization). When you do so, MediaConvert automatically applies the best types of quantization for your video content. Include this setting in your JSON job specification only when you choose to change the default value for Adaptive quantization. Enable this setting to have the encoder reduce I-frame pop. I-frame pop appears as a visual flicker that can arise when the encoder saves bits by copying some macroblocks many times from frame to frame, and then refreshes them at the I-frame. When you enable this setting, the encoder updates these macroblocks slightly more often to smooth out the flicker. This setting is disabled by default. Related setting: In addition to enabling this setting, you must also set Adaptive quantization (adaptiveQuantization) to a value other than Off (OFF) or Auto (AUTO). Use Adaptive quantization to adjust the degree of smoothing that Flicker adaptive quantization provides.',
  })

export type XavcFlickerAdaptiveQuantizationSchema = z.infer<
  typeof XavcFlickerAdaptiveQuantizationSchema
>

export const XavcGopBReferenceSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({
    description:
      "Specify whether the encoder uses B-frames as reference frames for other pictures in the same GOP. Choose Allow (ENABLED) to allow the encoder to use B-frames as reference frames. Choose Don't allow (DISABLED) to prevent the encoder from using B-frames as reference frames.",
  })

export type XavcGopBReferenceSchema = z.infer<typeof XavcGopBReferenceSchema>

export const Xavc4kProfileQualityTuningLevelSchema = z
  .enum(['SINGLE_PASS', 'SINGLE_PASS_HQ', 'MULTI_PASS_HQ'])
  .meta({
    description:
      'Optional. Use Quality tuning level (qualityTuningLevel) to choose how you want to trade off encoding speed for output video quality. The default behavior is faster, lower quality, single-pass encoding.',
  })

export type Xavc4kProfileQualityTuningLevelSchema = z.infer<
  typeof Xavc4kProfileQualityTuningLevelSchema
>

export const IntegerMin8Max12Schema = z.int().min(8).max(12)

export type IntegerMin8Max12Schema = z.infer<typeof IntegerMin8Max12Schema>

export const Xavc4kProfileSettingsSchema = z
  .object({
    BitrateClass: z
      .intersection(
        Xavc4kProfileBitrateClassSchema,
        z
          .any()
          .meta({
            description:
              'Specify the XAVC 4k (Long GOP) Bitrate Class to set the bitrate of your output. Outputs of the same class have similar image quality over the operating points that are valid for that class.',
          }),
      )
      .exactOptional(),
    CodecProfile: z
      .intersection(
        Xavc4kProfileCodecProfileSchema,
        z
          .any()
          .meta({
            description:
              'Specify the codec profile for this output. Choose High, 8-bit, 4:2:0 (HIGH) or High, 10-bit, 4:2:2 (HIGH_422). These profiles are specified in ITU-T H.264.',
          }),
      )
      .exactOptional(),
    FlickerAdaptiveQuantization: z
      .intersection(
        XavcFlickerAdaptiveQuantizationSchema,
        z
          .any()
          .meta({
            description:
              'The best way to set up adaptive quantization is to keep the default value, Auto (AUTO), for the setting Adaptive quantization (XavcAdaptiveQuantization). When you do so, MediaConvert automatically applies the best types of quantization for your video content. Include this setting in your JSON job specification only when you choose to change the default value for Adaptive quantization. Enable this setting to have the encoder reduce I-frame pop. I-frame pop appears as a visual flicker that can arise when the encoder saves bits by copying some macroblocks many times from frame to frame, and then refreshes them at the I-frame. When you enable this setting, the encoder updates these macroblocks slightly more often to smooth out the flicker. This setting is disabled by default. Related setting: In addition to enabling this setting, you must also set Adaptive quantization (adaptiveQuantization) to a value other than Off (OFF) or Auto (AUTO). Use Adaptive quantization to adjust the degree of smoothing that Flicker adaptive quantization provides.',
          }),
      )
      .exactOptional(),
    GopBReference: z
      .intersection(
        XavcGopBReferenceSchema,
        z
          .any()
          .meta({
            description:
              "Specify whether the encoder uses B-frames as reference frames for other pictures in the same GOP. Choose Allow (ENABLED) to allow the encoder to use B-frames as reference frames. Choose Don't allow (DISABLED) to prevent the encoder from using B-frames as reference frames.",
          }),
      )
      .exactOptional(),
    GopClosedCadence: z
      .intersection(
        IntegerMin0Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Frequency of closed GOPs. In streaming applications, it is recommended that this be set to 1 so a decoder joining mid-stream will receive an IDR frame as quickly as possible. Setting this value to 0 will break output segmenting.',
          }),
      )
      .exactOptional(),
    HrdBufferSize: z
      .intersection(
        IntegerMin0Max1152000000Schema,
        z
          .any()
          .meta({
            description:
              "Specify the size of the buffer that MediaConvert uses in the HRD buffer model for this output. Specify this value in bits; for example, enter five megabits as 5000000. When you don't set this value, or you set it to zero, MediaConvert calculates the default by doubling the bitrate of this output point.",
          }),
      )
      .exactOptional(),
    QualityTuningLevel: z
      .intersection(
        Xavc4kProfileQualityTuningLevelSchema,
        z
          .any()
          .meta({
            description:
              'Optional. Use Quality tuning level (qualityTuningLevel) to choose how you want to trade off encoding speed for output video quality. The default behavior is faster, lower quality, single-pass encoding.',
          }),
      )
      .exactOptional(),
    Slices: z
      .intersection(
        IntegerMin8Max12Schema,
        z
          .any()
          .meta({
            description:
              'Number of slices per picture. Must be less than or equal to the number of macroblock rows for progressive pictures, and less than or equal to half the number of macroblock rows for interlaced pictures.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Required when you set (Profile) under (VideoDescription)>(CodecSettings)>(XavcSettings) to the value XAVC_4K.',
  })

export type Xavc4kProfileSettingsSchema = z.infer<typeof Xavc4kProfileSettingsSchema>

export const XavcHdIntraCbgProfileClassSchema = z
  .enum(['CLASS_50', 'CLASS_100', 'CLASS_200'])
  .meta({
    description:
      'Specify the XAVC Intra HD (CBG) Class to set the bitrate of your output. Outputs of the same class have similar image quality over the operating points that are valid for that class.',
  })

export type XavcHdIntraCbgProfileClassSchema = z.infer<typeof XavcHdIntraCbgProfileClassSchema>

export const XavcHdIntraCbgProfileSettingsSchema = z
  .object({
    XavcClass: z
      .intersection(
        XavcHdIntraCbgProfileClassSchema,
        z
          .any()
          .meta({
            description:
              'Specify the XAVC Intra HD (CBG) Class to set the bitrate of your output. Outputs of the same class have similar image quality over the operating points that are valid for that class.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Required when you set (Profile) under (VideoDescription)>(CodecSettings)>(XavcSettings) to the value XAVC_HD_INTRA_CBG.',
  })

export type XavcHdIntraCbgProfileSettingsSchema = z.infer<
  typeof XavcHdIntraCbgProfileSettingsSchema
>

export const XavcHdProfileBitrateClassSchema = z
  .enum(['BITRATE_CLASS_25', 'BITRATE_CLASS_35', 'BITRATE_CLASS_50'])
  .meta({
    description:
      'Specify the XAVC HD (Long GOP) Bitrate Class to set the bitrate of your output. Outputs of the same class have similar image quality over the operating points that are valid for that class.',
  })

export type XavcHdProfileBitrateClassSchema = z.infer<typeof XavcHdProfileBitrateClassSchema>

export const XavcInterlaceModeSchema = z
  .enum(['PROGRESSIVE', 'TOP_FIELD', 'BOTTOM_FIELD', 'FOLLOW_TOP_FIELD', 'FOLLOW_BOTTOM_FIELD'])
  .meta({
    description:
      "Choose the scan line type for the output. Keep the default value, Progressive (PROGRESSIVE) to create a progressive output, regardless of the scan type of your input. Use Top field first (TOP_FIELD) or Bottom field first (BOTTOM_FIELD) to create an output that's interlaced with the same field polarity throughout. Use Follow, default top (FOLLOW_TOP_FIELD) or Follow, default bottom (FOLLOW_BOTTOM_FIELD) to produce outputs with the same field polarity as the source. For jobs that have multiple inputs, the output field polarity might change over the course of the output. Follow behavior depends on the input scan type. If the source is interlaced, the output will be interlaced with the same polarity as the source. If the source is progressive, the output will be interlaced with top field bottom field first, depending on which of the Follow options you choose.",
  })

export type XavcInterlaceModeSchema = z.infer<typeof XavcInterlaceModeSchema>

export const XavcHdProfileQualityTuningLevelSchema = z
  .enum(['SINGLE_PASS', 'SINGLE_PASS_HQ', 'MULTI_PASS_HQ'])
  .meta({
    description:
      'Optional. Use Quality tuning level (qualityTuningLevel) to choose how you want to trade off encoding speed for output video quality. The default behavior is faster, lower quality, single-pass encoding.',
  })

export type XavcHdProfileQualityTuningLevelSchema = z.infer<
  typeof XavcHdProfileQualityTuningLevelSchema
>

export const IntegerMin4Max12Schema = z.int().min(4).max(12)

export type IntegerMin4Max12Schema = z.infer<typeof IntegerMin4Max12Schema>

export const XavcHdProfileTelecineSchema = z
  .enum(['NONE', 'HARD'])
  .meta({
    description:
      'Ignore this setting unless you set Frame rate (framerateNumerator divided by framerateDenominator) to 29.970. If your input framerate is 23.976, choose Hard (HARD). Otherwise, keep the default value None (NONE). For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/working-with-telecine-and-inverse-telecine.html.',
  })

export type XavcHdProfileTelecineSchema = z.infer<typeof XavcHdProfileTelecineSchema>

export const XavcHdProfileSettingsSchema = z
  .object({
    BitrateClass: z
      .intersection(
        XavcHdProfileBitrateClassSchema,
        z
          .any()
          .meta({
            description:
              'Specify the XAVC HD (Long GOP) Bitrate Class to set the bitrate of your output. Outputs of the same class have similar image quality over the operating points that are valid for that class.',
          }),
      )
      .exactOptional(),
    FlickerAdaptiveQuantization: z
      .intersection(
        XavcFlickerAdaptiveQuantizationSchema,
        z
          .any()
          .meta({
            description:
              'The best way to set up adaptive quantization is to keep the default value, Auto (AUTO), for the setting Adaptive quantization (XavcAdaptiveQuantization). When you do so, MediaConvert automatically applies the best types of quantization for your video content. Include this setting in your JSON job specification only when you choose to change the default value for Adaptive quantization. Enable this setting to have the encoder reduce I-frame pop. I-frame pop appears as a visual flicker that can arise when the encoder saves bits by copying some macroblocks many times from frame to frame, and then refreshes them at the I-frame. When you enable this setting, the encoder updates these macroblocks slightly more often to smooth out the flicker. This setting is disabled by default. Related setting: In addition to enabling this setting, you must also set Adaptive quantization (adaptiveQuantization) to a value other than Off (OFF) or Auto (AUTO). Use Adaptive quantization to adjust the degree of smoothing that Flicker adaptive quantization provides.',
          }),
      )
      .exactOptional(),
    GopBReference: z
      .intersection(
        XavcGopBReferenceSchema,
        z
          .any()
          .meta({
            description:
              "Specify whether the encoder uses B-frames as reference frames for other pictures in the same GOP. Choose Allow (ENABLED) to allow the encoder to use B-frames as reference frames. Choose Don't allow (DISABLED) to prevent the encoder from using B-frames as reference frames.",
          }),
      )
      .exactOptional(),
    GopClosedCadence: z
      .intersection(
        IntegerMin0Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              'Frequency of closed GOPs. In streaming applications, it is recommended that this be set to 1 so a decoder joining mid-stream will receive an IDR frame as quickly as possible. Setting this value to 0 will break output segmenting.',
          }),
      )
      .exactOptional(),
    HrdBufferSize: z
      .intersection(
        IntegerMin0Max1152000000Schema,
        z
          .any()
          .meta({
            description:
              "Specify the size of the buffer that MediaConvert uses in the HRD buffer model for this output. Specify this value in bits; for example, enter five megabits as 5000000. When you don't set this value, or you set it to zero, MediaConvert calculates the default by doubling the bitrate of this output point.",
          }),
      )
      .exactOptional(),
    InterlaceMode: z
      .intersection(
        XavcInterlaceModeSchema,
        z
          .any()
          .meta({
            description:
              "Choose the scan line type for the output. Keep the default value, Progressive (PROGRESSIVE) to create a progressive output, regardless of the scan type of your input. Use Top field first (TOP_FIELD) or Bottom field first (BOTTOM_FIELD) to create an output that's interlaced with the same field polarity throughout. Use Follow, default top (FOLLOW_TOP_FIELD) or Follow, default bottom (FOLLOW_BOTTOM_FIELD) to produce outputs with the same field polarity as the source. For jobs that have multiple inputs, the output field polarity might change over the course of the output. Follow behavior depends on the input scan type. If the source is interlaced, the output will be interlaced with the same polarity as the source. If the source is progressive, the output will be interlaced with top field bottom field first, depending on which of the Follow options you choose.",
          }),
      )
      .exactOptional(),
    QualityTuningLevel: z
      .intersection(
        XavcHdProfileQualityTuningLevelSchema,
        z
          .any()
          .meta({
            description:
              'Optional. Use Quality tuning level (qualityTuningLevel) to choose how you want to trade off encoding speed for output video quality. The default behavior is faster, lower quality, single-pass encoding.',
          }),
      )
      .exactOptional(),
    Slices: z
      .intersection(
        IntegerMin4Max12Schema,
        z
          .any()
          .meta({
            description:
              'Number of slices per picture. Must be less than or equal to the number of macroblock rows for progressive pictures, and less than or equal to half the number of macroblock rows for interlaced pictures.',
          }),
      )
      .exactOptional(),
    Telecine: z
      .intersection(
        XavcHdProfileTelecineSchema,
        z
          .any()
          .meta({
            description:
              'Ignore this setting unless you set Frame rate (framerateNumerator divided by framerateDenominator) to 29.970. If your input framerate is 23.976, choose Hard (HARD). Otherwise, keep the default value None (NONE). For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/working-with-telecine-and-inverse-telecine.html.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Required when you set (Profile) under (VideoDescription)>(CodecSettings)>(XavcSettings) to the value XAVC_HD.',
  })

export type XavcHdProfileSettingsSchema = z.infer<typeof XavcHdProfileSettingsSchema>

export const XavcSettingsSchema = z
  .object({
    AdaptiveQuantization: z
      .intersection(
        XavcAdaptiveQuantizationSchema,
        z
          .any()
          .meta({
            description:
              "Keep the default value, Auto (AUTO), for this setting to have MediaConvert automatically apply the best types of quantization for your video content. When you want to apply your quantization settings manually, you must set Adaptive quantization (adaptiveQuantization) to a value other than Auto (AUTO). Use this setting to specify the strength of any adaptive quantization filters that you enable. If you don't want MediaConvert to do any adaptive quantization in this transcode, set Adaptive quantization to Off (OFF). Related settings: The value that you choose here applies to the following settings: Flicker adaptive quantization (flickerAdaptiveQuantization), Spatial adaptive quantization (spatialAdaptiveQuantization), and Temporal adaptive quantization (temporalAdaptiveQuantization).",
          }),
      )
      .exactOptional(),
    EntropyEncoding: z
      .intersection(
        XavcEntropyEncodingSchema,
        z
          .any()
          .meta({
            description:
              "Optional. Choose a specific entropy encoding mode only when you want to override XAVC recommendations. If you choose the value auto, MediaConvert uses the mode that the XAVC file format specifies given this output's operating point.",
          }),
      )
      .exactOptional(),
    FramerateControl: z
      .intersection(
        XavcFramerateControlSchema,
        z
          .any()
          .meta({
            description:
              'If you are using the console, use the Frame rate setting to specify the frame rate for this output. If you want to keep the same frame rate as the input video, choose Follow source. If you want to do frame rate conversion, choose a frame rate from the dropdown list. The framerates shown in the dropdown list are decimal approximations of fractions. If you are creating your transcoding job specification as a JSON file without the console, use FramerateControl to specify which value the service uses for the frame rate for this output. Choose INITIALIZE_FROM_SOURCE if you want the service to use the frame rate from the input. Choose SPECIFIED if you want the service to use the frame rate that you specify in the settings FramerateNumerator and FramerateDenominator.',
          }),
      )
      .exactOptional(),
    FramerateConversionAlgorithm: z
      .intersection(
        XavcFramerateConversionAlgorithmSchema,
        z
          .any()
          .meta({
            description:
              'Choose the method that you want MediaConvert to use when increasing or decreasing the frame rate. We recommend using drop duplicate (DUPLICATE_DROP) for numerically simple conversions, such as 60 fps to 30 fps. For numerically complex conversions, you can use interpolate (INTERPOLATE) to avoid stutter. This results in a smooth picture, but might introduce undesirable video artifacts. For complex frame rate conversions, especially if your source video has already been converted from its original cadence, use FrameFormer (FRAMEFORMER) to do motion-compensated interpolation. FrameFormer chooses the best conversion method frame by frame. Note that using FrameFormer increases the transcoding time and incurs a significant add-on cost.',
          }),
      )
      .exactOptional(),
    FramerateDenominator: z
      .intersection(
        IntegerMin1Max1001Schema,
        z
          .any()
          .meta({
            description:
              'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateDenominator to specify the denominator of this fraction. In this example, use 1001 for the value of FramerateDenominator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Frame rate. In this example, specify 23.976.',
          }),
      )
      .exactOptional(),
    FramerateNumerator: z
      .intersection(
        IntegerMin24Max60000Schema,
        z
          .any()
          .meta({
            description:
              'When you use the API for transcode jobs that use frame rate conversion, specify the frame rate as a fraction. For example, 24000 / 1001 = 23.976 fps. Use FramerateNumerator to specify the numerator of this fraction. In this example, use 24000 for the value of FramerateNumerator. When you use the console for transcode jobs that use frame rate conversion, provide the value as a decimal number for Framerate. In this example, specify 23.976.',
          }),
      )
      .exactOptional(),
    Profile: z
      .intersection(
        XavcProfileSchema,
        z
          .any()
          .meta({
            description:
              "Specify the XAVC profile for this output. For more information, see the Sony documentation at https://www.xavc-info.org/. Note that MediaConvert doesn't support the interlaced video XAVC operating points for XAVC_HD_INTRA_CBG. To create an interlaced XAVC output, choose the profile XAVC_HD.",
          }),
      )
      .exactOptional(),
    SlowPal: z
      .intersection(
        XavcSlowPalSchema,
        z
          .any()
          .meta({
            description:
              'Ignore this setting unless your input frame rate is 23.976 or 24 frames per second (fps). Enable slow PAL to create a 25 fps output by relabeling the video frames and resampling your audio. Note that enabling this setting will slightly reduce the duration of your video. Related settings: You must also set Frame rate to 25. In your JSON job specification, set (framerateControl) to (SPECIFIED), (framerateNumerator) to 25 and (framerateDenominator) to 1.',
          }),
      )
      .exactOptional(),
    Softness: z
      .intersection(
        IntegerMin0Max128Schema,
        z
          .any()
          .meta({
            description:
              'Ignore this setting unless your downstream workflow requires that you specify it explicitly. Otherwise, we recommend that you adjust the softness of your output by using a lower value for the setting Sharpness (sharpness) or by enabling a noise reducer filter (noiseReducerFilter). The Softness (softness) setting specifies the quantization matrices that the encoder uses. Keep the default value, 0, for flat quantization. Choose the value 1 or 16 to use the default JVT softening quantization matricies from the H.264 specification. Choose a value from 17 to 128 to use planar interpolation. Increasing values from 17 to 128 result in increasing reduction of high-frequency data. The value 128 results in the softest video.',
          }),
      )
      .exactOptional(),
    SpatialAdaptiveQuantization: z
      .intersection(
        XavcSpatialAdaptiveQuantizationSchema,
        z
          .any()
          .meta({
            description:
              "The best way to set up adaptive quantization is to keep the default value, Auto (AUTO), for the setting Adaptive quantization (adaptiveQuantization). When you do so, MediaConvert automatically applies the best types of quantization for your video content. Include this setting in your JSON job specification only when you choose to change the default value for Adaptive quantization. For this setting, keep the default value, Enabled (ENABLED), to adjust quantization within each frame based on spatial variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas that can sustain more distortion with no noticeable visual degradation and uses more bits on areas where any small distortion will be noticeable. For example, complex textured blocks are encoded with fewer bits and smooth textured blocks are encoded with more bits. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen with a lot of complex texture, you might choose to disable this feature. Related setting: When you enable spatial adaptive quantization, set the value for Adaptive quantization (adaptiveQuantization) depending on your content. For homogeneous content, such as cartoons and video games, set it to Low. For content with a wider variety of textures, set it to High or Higher.",
          }),
      )
      .exactOptional(),
    TemporalAdaptiveQuantization: z
      .intersection(
        XavcTemporalAdaptiveQuantizationSchema,
        z
          .any()
          .meta({
            description:
              "The best way to set up adaptive quantization is to keep the default value, Auto (AUTO), for the setting Adaptive quantization (adaptiveQuantization). When you do so, MediaConvert automatically applies the best types of quantization for your video content. Include this setting in your JSON job specification only when you choose to change the default value for Adaptive quantization. For this setting, keep the default value, Enabled (ENABLED), to adjust quantization within each frame based on temporal variation of content complexity. When you enable this feature, the encoder uses fewer bits on areas of the frame that aren't moving and uses more bits on complex objects with sharp edges that move a lot. For example, this feature improves the readability of text tickers on newscasts and scoreboards on sports matches. Enabling this feature will almost always improve your video quality. Note, though, that this feature doesn't take into account where the viewer's attention is likely to be. If viewers are likely to be focusing their attention on a part of the screen that doesn't have moving objects with sharp edges, such as sports athletes' faces, you might choose to disable this feature. Related setting: When you enable temporal adaptive quantization, adjust the strength of the filter with the setting Adaptive quantization (adaptiveQuantization).",
          }),
      )
      .exactOptional(),
    Xavc4kIntraCbgProfileSettings: z
      .intersection(
        Xavc4kIntraCbgProfileSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Required when you set (Profile) under (VideoDescription)>(CodecSettings)>(XavcSettings) to the value XAVC_4K_INTRA_CBG.',
          }),
      )
      .exactOptional(),
    Xavc4kIntraVbrProfileSettings: z
      .intersection(
        Xavc4kIntraVbrProfileSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Required when you set (Profile) under (VideoDescription)>(CodecSettings)>(XavcSettings) to the value XAVC_4K_INTRA_VBR.',
          }),
      )
      .exactOptional(),
    Xavc4kProfileSettings: z
      .intersection(
        Xavc4kProfileSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Required when you set (Profile) under (VideoDescription)>(CodecSettings)>(XavcSettings) to the value XAVC_4K.',
          }),
      )
      .exactOptional(),
    XavcHdIntraCbgProfileSettings: z
      .intersection(
        XavcHdIntraCbgProfileSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Required when you set (Profile) under (VideoDescription)>(CodecSettings)>(XavcSettings) to the value XAVC_HD_INTRA_CBG.',
          }),
      )
      .exactOptional(),
    XavcHdProfileSettings: z
      .intersection(
        XavcHdProfileSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Required when you set (Profile) under (VideoDescription)>(CodecSettings)>(XavcSettings) to the value XAVC_HD.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value XAVC.',
  })

export type XavcSettingsSchema = z.infer<typeof XavcSettingsSchema>

export const VideoCodecSettingsSchema = z
  .object({
    Av1Settings: z
      .intersection(
        Av1SettingsSchema,
        z
          .any()
          .meta({
            description:
              'Required when you set Codec, under VideoDescription>CodecSettings to the value AV1.',
          }),
      )
      .exactOptional(),
    AvcIntraSettings: z
      .intersection(
        AvcIntraSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Required when you choose AVC-Intra for your output video codec. For more information about the AVC-Intra settings, see the relevant specification. For detailed information about SD and HD in AVC-Intra, see https://ieeexplore.ieee.org/document/7290936. For information about 4K/2K in AVC-Intra, see https://pro-av.panasonic.net/en/avc-ultra/AVC-ULTRAoverview.pdf.',
          }),
      )
      .exactOptional(),
    Codec: z
      .intersection(
        VideoCodecSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the video codec. This must be equal to one of the enum values defined by the object VideoCodec.',
          }),
      )
      .exactOptional(),
    FrameCaptureSettings: z
      .intersection(
        FrameCaptureSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value FRAME_CAPTURE.',
          }),
      )
      .exactOptional(),
    H264Settings: z
      .intersection(
        H264SettingsSchema,
        z
          .any()
          .meta({
            description:
              'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value H_264.',
          }),
      )
      .exactOptional(),
    H265Settings: z
      .intersection(H265SettingsSchema, z.any().meta({ description: 'Settings for H265 codec' }))
      .exactOptional(),
    Mpeg2Settings: z
      .intersection(
        Mpeg2SettingsSchema,
        z
          .any()
          .meta({
            description:
              'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value MPEG2.',
          }),
      )
      .exactOptional(),
    ProresSettings: z
      .intersection(
        ProresSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value PRORES.',
          }),
      )
      .exactOptional(),
    Vc3Settings: z
      .intersection(
        Vc3SettingsSchema,
        z
          .any()
          .meta({
            description:
              'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value VC3',
          }),
      )
      .exactOptional(),
    Vp8Settings: z
      .intersection(
        Vp8SettingsSchema,
        z
          .any()
          .meta({
            description:
              'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value VP8.',
          }),
      )
      .exactOptional(),
    Vp9Settings: z
      .intersection(
        Vp9SettingsSchema,
        z
          .any()
          .meta({
            description:
              'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value VP9.',
          }),
      )
      .exactOptional(),
    XavcSettings: z
      .intersection(
        XavcSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Required when you set (Codec) under (VideoDescription)>(CodecSettings) to the value XAVC.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Video codec settings, (CodecSettings) under (VideoDescription), contains the group of settings related to video encoding. The settings in this group vary depending on the value that you choose for Video codec (Codec). For each codec enum that you choose, define the corresponding settings object. The following lists the codec enum, settings object pairs. * AV1, Av1Settings * AVC_INTRA, AvcIntraSettings * FRAME_CAPTURE, FrameCaptureSettings * H_264, H264Settings * H_265, H265Settings * MPEG2, Mpeg2Settings * PRORES, ProresSettings * VC3, Vc3Settings * VP8, Vp8Settings * VP9, Vp9Settings * XAVC, XavcSettings',
  })

export type VideoCodecSettingsSchema = z.infer<typeof VideoCodecSettingsSchema>

export const ColorMetadataSchema = z
  .enum(['IGNORE', 'INSERT'])
  .meta({
    description:
      "Choose Insert (INSERT) for this setting to include color metadata in this output. Choose Ignore (IGNORE) to exclude color metadata from this output. If you don't specify a value, the service sets this to Insert by default.",
  })

export type ColorMetadataSchema = z.infer<typeof ColorMetadataSchema>

export const DropFrameTimecodeSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({
    description:
      'Applies only to 29.97 fps outputs. When this feature is enabled, the service will use drop-frame timecode on outputs. If it is not possible to use drop-frame timecode, the system will fall back to non-drop-frame. This setting is enabled by default when Timecode insertion (TimecodeInsertion) is enabled.',
  })

export type DropFrameTimecodeSchema = z.infer<typeof DropFrameTimecodeSchema>

export const RespondToAfdSchema = z
  .enum(['NONE', 'RESPOND', 'PASSTHROUGH'])
  .meta({
    description:
      'Use Respond to AFD (RespondToAfd) to specify how the service changes the video itself in response to AFD values in the input. * Choose Respond to clip the input video frame according to the AFD value, input display aspect ratio, and output display aspect ratio. * Choose Passthrough to include the input AFD values. Do not choose this when AfdSignaling is set to (NONE). A preferred implementation of this workflow is to set RespondToAfd to (NONE) and set AfdSignaling to (AUTO). * Choose None to remove all input AFD values from this output.',
  })

export type RespondToAfdSchema = z.infer<typeof RespondToAfdSchema>

export const ScalingBehaviorSchema = z
  .enum(['DEFAULT', 'STRETCH_TO_OUTPUT'])
  .meta({
    description:
      'Specify how the service handles outputs that have a different aspect ratio from the input aspect ratio. Choose Stretch to output (STRETCH_TO_OUTPUT) to have the service stretch your video image to fit. Keep the setting Default (DEFAULT) to have the service letterbox your video instead. This setting overrides any value that you specify for the setting Selection placement (position) in this output.',
  })

export type ScalingBehaviorSchema = z.infer<typeof ScalingBehaviorSchema>

export const VideoTimecodeInsertionSchema = z
  .enum(['DISABLED', 'PIC_TIMING_SEI'])
  .meta({
    description:
      'Applies only to H.264, H.265, MPEG2, and ProRes outputs. Only enable Timecode insertion when the input frame rate is identical to the output frame rate. To include timecodes in this output, set Timecode insertion (VideoTimecodeInsertion) to PIC_TIMING_SEI. To leave them out, set it to DISABLED. Default is DISABLED. When the service inserts timecodes in an output, by default, it uses any embedded timecodes from the input. If none are present, the service will set the timecode for the first output frame to zero. To change this default behavior, adjust the settings under Timecode configuration (TimecodeConfig). In the console, these settings are located under Job > Job settings > Timecode configuration. Note - Timecode source under input settings (InputTimecodeSource) does not affect the timecodes that are inserted in the output. Source under Job settings > Timecode configuration (TimecodeSource) does.',
  })

export type VideoTimecodeInsertionSchema = z.infer<typeof VideoTimecodeInsertionSchema>

export const IntegerMin90Max105Schema = z.int().min(90).max(105)

export type IntegerMin90Max105Schema = z.infer<typeof IntegerMin90Max105Schema>

export const IntegerMin920Max1023Schema = z.int().min(920).max(1023)

export type IntegerMin920Max1023Schema = z.infer<typeof IntegerMin920Max1023Schema>

export const IntegerMinNegative5Max10Schema = z.int().min(-5).max(10)

export type IntegerMinNegative5Max10Schema = z.infer<typeof IntegerMinNegative5Max10Schema>

export const ClipLimitsSchema = z
  .object({
    MaximumRGBTolerance: z
      .intersection(
        IntegerMin90Max105Schema,
        z
          .any()
          .meta({
            description:
              'Specify the Maximum RGB color sample range tolerance for your output. MediaConvert corrects any YUV values that, when converted to RGB, would be outside the upper tolerance that you specify. Enter an integer from 90 to 105 as an offset percentage to the maximum possible value. Leave blank to use the default value 100. When you specify a value for Maximum RGB tolerance, you must set Sample range conversion to Limited range clip.',
          }),
      )
      .exactOptional(),
    MaximumYUV: z
      .intersection(
        IntegerMin920Max1023Schema,
        z
          .any()
          .meta({
            description:
              'Specify the Maximum YUV color sample limit. MediaConvert conforms any pixels in your input above the value that you specify to typical limited range bounds. Enter an integer from 920 to 1023. Leave blank to use the default value 940. The value that you enter applies to 10-bit ranges. For 8-bit ranges, MediaConvert automatically scales this value down. When you specify a value for Maximum YUV, you must set Sample range conversion to Limited range clip.',
          }),
      )
      .exactOptional(),
    MinimumRGBTolerance: z
      .intersection(
        IntegerMinNegative5Max10Schema,
        z
          .any()
          .meta({
            description:
              'Specify the Minimum RGB color sample range tolerance for your output. MediaConvert corrects any YUV values that, when converted to RGB, would be outside the lower tolerance that you specify. Enter an integer from -5 to 10 as an offset percentage to the minimum possible value. Leave blank to use the default value 0. When you specify a value for Minimum RGB tolerance, you must set Sample range conversion to Limited range clip.',
          }),
      )
      .exactOptional(),
    MinimumYUV: z
      .intersection(
        IntegerMin0Max128Schema,
        z
          .any()
          .meta({
            description:
              'Specify the Minimum YUV color sample limit. MediaConvert conforms any pixels in your input below the value that you specify to typical limited range bounds. Enter an integer from 0 to 128. Leave blank to use the default value 64. The value that you enter applies to 10-bit ranges. For 8-bit ranges, MediaConvert automatically scales this value down. When you specify a value for Minumum YUV, you must set Sample range conversion to Limited range clip.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specify YUV limits and RGB tolerances when you set Sample range conversion to Limited range clip.',
  })

export type ClipLimitsSchema = z.infer<typeof ClipLimitsSchema>

export const ColorSpaceConversionSchema = z
  .enum([
    'NONE',
    'FORCE_601',
    'FORCE_709',
    'FORCE_HDR10',
    'FORCE_HLG_2020',
    'FORCE_P3DCI',
    'FORCE_P3D65_SDR',
    'FORCE_P3D65_HDR',
  ])
  .meta({
    description:
      "Specify the color space you want for this output. The service supports conversion between HDR formats, between SDR formats, from SDR to HDR, and from HDR to SDR. SDR to HDR conversion doesn't upgrade the dynamic range. The converted video has an HDR format, but visually appears the same as an unconverted output. HDR to SDR conversion uses tone mapping to approximate the outcome of manually regrading from HDR to SDR. When you specify an output color space, MediaConvert uses the following color space metadata, which includes color primaries, transfer characteristics, and matrix coefficients:\n  * HDR 10: BT.2020, PQ, BT.2020 non-constant\n  * HLG 2020: BT.2020, HLG, BT.2020 non-constant\n  * P3DCI (Theater): DCIP3, SMPTE 428M, BT.709\n  * P3D65 (SDR): Display P3, sRGB, BT.709\n  * P3D65 (HDR): Display P3, PQ, BT.709",
  })

export type ColorSpaceConversionSchema = z.infer<typeof ColorSpaceConversionSchema>

export const HDRToSDRToneMapperSchema = z
  .enum(['PRESERVE_DETAILS', 'VIBRANT'])
  .meta({
    description:
      'Specify how MediaConvert maps brightness and colors from your HDR input to your SDR output. The mode that you select represents a creative choice, with different tradeoffs in the details and tones of your output. To maintain details in bright or saturated areas of your output: Choose Preserve details. For some sources, your SDR output may look less bright and less saturated when compared to your HDR source. MediaConvert automatically applies this mode for HLG sources, regardless of your choice. For a bright and saturated output: Choose Vibrant. We recommend that you choose this mode when any of your source content is HDR10, and for the best results when it is mastered for 1000 nits. You may notice loss of details in bright or saturated areas of your output. HDR to SDR tone mapping has no effect when your input is SDR.',
  })

export type HDRToSDRToneMapperSchema = z.infer<typeof HDRToSDRToneMapperSchema>

export const IntegerMinNegative180Max180Schema = z.int().min(-180).max(180)

export type IntegerMinNegative180Max180Schema = z.infer<typeof IntegerMinNegative180Max180Schema>

export const SampleRangeConversionSchema = z
  .enum(['LIMITED_RANGE_SQUEEZE', 'NONE', 'LIMITED_RANGE_CLIP'])
  .meta({
    description:
      'Specify how MediaConvert limits the color sample range for this output. To create a limited range output from a full range input: Choose Limited range squeeze. For full range inputs, MediaConvert performs a linear offset to color samples equally across all pixels and frames. Color samples in 10-bit outputs are limited to 64 through 940, and 8-bit outputs are limited to 16 through 235. Note: For limited range inputs, values for color samples are passed through to your output unchanged. MediaConvert does not limit the sample range. To correct pixels in your input that are out of range or out of gamut: Choose Limited range clip. Use for broadcast applications. MediaConvert conforms any pixels outside of the values that you specify under Minimum YUV and Maximum YUV to limited range bounds. MediaConvert also corrects any YUV values that, when converted to RGB, would be outside the bounds you specify under Minimum RGB tolerance and Maximum RGB tolerance. With either limited range conversion, MediaConvert writes the sample range metadata in the output.',
  })

export type SampleRangeConversionSchema = z.infer<typeof SampleRangeConversionSchema>

export const ColorCorrectorSchema = z
  .object({
    Brightness: z
      .intersection(IntegerMin1Max100Schema, z.any().meta({ description: 'Brightness level.' }))
      .exactOptional(),
    ClipLimits: z
      .intersection(
        ClipLimitsSchema,
        z
          .any()
          .meta({
            description:
              'Specify YUV limits and RGB tolerances when you set Sample range conversion to Limited range clip.',
          }),
      )
      .exactOptional(),
    ColorSpaceConversion: z
      .intersection(
        ColorSpaceConversionSchema,
        z
          .any()
          .meta({
            description:
              "Specify the color space you want for this output. The service supports conversion between HDR formats, between SDR formats, from SDR to HDR, and from HDR to SDR. SDR to HDR conversion doesn't upgrade the dynamic range. The converted video has an HDR format, but visually appears the same as an unconverted output. HDR to SDR conversion uses tone mapping to approximate the outcome of manually regrading from HDR to SDR. When you specify an output color space, MediaConvert uses the following color space metadata, which includes color primaries, transfer characteristics, and matrix coefficients:\n  * HDR 10: BT.2020, PQ, BT.2020 non-constant\n  * HLG 2020: BT.2020, HLG, BT.2020 non-constant\n  * P3DCI (Theater): DCIP3, SMPTE 428M, BT.709\n  * P3D65 (SDR): Display P3, sRGB, BT.709\n  * P3D65 (HDR): Display P3, PQ, BT.709",
          }),
      )
      .exactOptional(),
    Contrast: z
      .intersection(IntegerMin1Max100Schema, z.any().meta({ description: 'Contrast level.' }))
      .exactOptional(),
    Hdr10Metadata: z
      .intersection(
        Hdr10MetadataSchema,
        z
          .any()
          .meta({
            description:
              "Use these settings when you convert to the HDR 10 color space. Specify the SMPTE ST 2086 Mastering Display Color Volume static metadata that you want signaled in the output. These values don't affect the pixel values that are encoded in the video stream. They are intended to help the downstream video player display content in a way that reflects the intentions of the the content creator. When you set Color space conversion (ColorSpaceConversion) to HDR 10 (FORCE_HDR10), these settings are required. You must set values for Max frame average light level (maxFrameAverageLightLevel) and Max content light level (maxContentLightLevel); these settings don't have a default value. The default values for the other HDR 10 metadata settings are defined by the P3D65 color space. For more information about MediaConvert HDR jobs, see https://docs.aws.amazon.com/console/mediaconvert/hdr.",
          }),
      )
      .exactOptional(),
    HdrToSdrToneMapper: z
      .intersection(
        HDRToSDRToneMapperSchema,
        z
          .any()
          .meta({
            description:
              'Specify how MediaConvert maps brightness and colors from your HDR input to your SDR output. The mode that you select represents a creative choice, with different tradeoffs in the details and tones of your output. To maintain details in bright or saturated areas of your output: Choose Preserve details. For some sources, your SDR output may look less bright and less saturated when compared to your HDR source. MediaConvert automatically applies this mode for HLG sources, regardless of your choice. For a bright and saturated output: Choose Vibrant. We recommend that you choose this mode when any of your source content is HDR10, and for the best results when it is mastered for 1000 nits. You may notice loss of details in bright or saturated areas of your output. HDR to SDR tone mapping has no effect when your input is SDR.',
          }),
      )
      .exactOptional(),
    Hue: z
      .intersection(
        IntegerMinNegative180Max180Schema,
        z.any().meta({ description: 'Hue in degrees.' }),
      )
      .exactOptional(),
    SampleRangeConversion: z
      .intersection(
        SampleRangeConversionSchema,
        z
          .any()
          .meta({
            description:
              'Specify how MediaConvert limits the color sample range for this output. To create a limited range output from a full range input: Choose Limited range squeeze. For full range inputs, MediaConvert performs a linear offset to color samples equally across all pixels and frames. Color samples in 10-bit outputs are limited to 64 through 940, and 8-bit outputs are limited to 16 through 235. Note: For limited range inputs, values for color samples are passed through to your output unchanged. MediaConvert does not limit the sample range. To correct pixels in your input that are out of range or out of gamut: Choose Limited range clip. Use for broadcast applications. MediaConvert conforms any pixels outside of the values that you specify under Minimum YUV and Maximum YUV to limited range bounds. MediaConvert also corrects any YUV values that, when converted to RGB, would be outside the bounds you specify under Minimum RGB tolerance and Maximum RGB tolerance. With either limited range conversion, MediaConvert writes the sample range metadata in the output.',
          }),
      )
      .exactOptional(),
    Saturation: z
      .intersection(IntegerMin1Max100Schema, z.any().meta({ description: 'Saturation level.' }))
      .exactOptional(),
    SdrReferenceWhiteLevel: z
      .intersection(
        IntegerMin100Max1000Schema,
        z
          .any()
          .meta({
            description:
              'Specify the reference white level, in nits, for all of your SDR inputs. Use to correct brightness levels within HDR10 outputs. The following color metadata must be present in your SDR input: color primaries, transfer characteristics, and matrix coefficients. If your SDR input has missing color metadata, or if you want to correct input color metadata, manually specify a color space in the input video selector. For 1,000 nit peak brightness displays, we recommend that you set SDR reference white level to 203 (according to ITU-R BT.2408). Leave blank to use the default value of 100, or specify an integer from 100 to 1000.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Settings for color correction.' })

export type ColorCorrectorSchema = z.infer<typeof ColorCorrectorSchema>

export const DeinterlaceAlgorithmSchema = z
  .enum(['INTERPOLATE', 'INTERPOLATE_TICKER', 'BLEND', 'BLEND_TICKER'])
  .meta({
    description:
      'Only applies when you set Deinterlacer (DeinterlaceMode) to Deinterlace (DEINTERLACE) or Adaptive (ADAPTIVE). Motion adaptive interpolate (INTERPOLATE) produces sharper pictures, while blend (BLEND) produces smoother motion. Use (INTERPOLATE_TICKER) OR (BLEND_TICKER) if your source file includes a ticker, such as a scrolling headline at the bottom of the frame.',
  })

export type DeinterlaceAlgorithmSchema = z.infer<typeof DeinterlaceAlgorithmSchema>

export const DeinterlacerControlSchema = z
  .enum(['FORCE_ALL_FRAMES', 'NORMAL'])
  .meta({
    description:
      '- When set to NORMAL (default), the deinterlacer does not convert frames that are tagged in metadata as progressive. It will only convert those that are tagged as some other type. - When set to FORCE_ALL_FRAMES, the deinterlacer converts every frame to progressive - even those that are already tagged as progressive. Turn Force mode on only if there is a good chance that the metadata has tagged frames as progressive when they are not progressive. Do not turn on otherwise; processing frames that are already progressive into progressive will probably result in lower quality video.',
  })

export type DeinterlacerControlSchema = z.infer<typeof DeinterlacerControlSchema>

export const DeinterlacerModeSchema = z
  .enum(['DEINTERLACE', 'INVERSE_TELECINE', 'ADAPTIVE'])
  .meta({
    description:
      'Use Deinterlacer (DeinterlaceMode) to choose how the service will do deinterlacing. Default is Deinterlace. - Deinterlace converts interlaced to progressive. - Inverse telecine converts Hard Telecine 29.97i to progressive 23.976p. - Adaptive auto-detects and converts to progressive.',
  })

export type DeinterlacerModeSchema = z.infer<typeof DeinterlacerModeSchema>

export const DeinterlacerSchema = z
  .object({
    Algorithm: z
      .intersection(
        DeinterlaceAlgorithmSchema,
        z
          .any()
          .meta({
            description:
              'Only applies when you set Deinterlacer (DeinterlaceMode) to Deinterlace (DEINTERLACE) or Adaptive (ADAPTIVE). Motion adaptive interpolate (INTERPOLATE) produces sharper pictures, while blend (BLEND) produces smoother motion. Use (INTERPOLATE_TICKER) OR (BLEND_TICKER) if your source file includes a ticker, such as a scrolling headline at the bottom of the frame.',
          }),
      )
      .exactOptional(),
    Control: z
      .intersection(
        DeinterlacerControlSchema,
        z
          .any()
          .meta({
            description:
              '- When set to NORMAL (default), the deinterlacer does not convert frames that are tagged in metadata as progressive. It will only convert those that are tagged as some other type. - When set to FORCE_ALL_FRAMES, the deinterlacer converts every frame to progressive - even those that are already tagged as progressive. Turn Force mode on only if there is a good chance that the metadata has tagged frames as progressive when they are not progressive. Do not turn on otherwise; processing frames that are already progressive into progressive will probably result in lower quality video.',
          }),
      )
      .exactOptional(),
    Mode: z
      .intersection(
        DeinterlacerModeSchema,
        z
          .any()
          .meta({
            description:
              'Use Deinterlacer (DeinterlaceMode) to choose how the service will do deinterlacing. Default is Deinterlace. - Deinterlace converts interlaced to progressive. - Inverse telecine converts Hard Telecine 29.97i to progressive 23.976p. - Adaptive auto-detects and converts to progressive.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Settings for deinterlacer' })

export type DeinterlacerSchema = z.infer<typeof DeinterlacerSchema>

export const DolbyVisionLevel6MetadataSchema = z
  .object({
    MaxCll: z
      .intersection(
        IntegerMin0Max65535Schema,
        z
          .any()
          .meta({
            description:
              'Maximum Content Light Level. Static HDR metadata that corresponds to the brightest pixel in the entire stream. Measured in nits.',
          }),
      )
      .exactOptional(),
    MaxFall: z
      .intersection(
        IntegerMin0Max65535Schema,
        z
          .any()
          .meta({
            description:
              'Maximum Frame-Average Light Level. Static HDR metadata that corresponds to the highest frame-average brightness in the entire stream. Measured in nits.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Use these settings when you set DolbyVisionLevel6Mode to SPECIFY to override the MaxCLL and MaxFALL values in your input with new values.',
  })

export type DolbyVisionLevel6MetadataSchema = z.infer<typeof DolbyVisionLevel6MetadataSchema>

export const DolbyVisionLevel6ModeSchema = z
  .enum(['PASSTHROUGH', 'RECALCULATE', 'SPECIFY'])
  .meta({
    description:
      'Use Dolby Vision Mode to choose how the service will handle Dolby Vision MaxCLL and MaxFALL properies.',
  })

export type DolbyVisionLevel6ModeSchema = z.infer<typeof DolbyVisionLevel6ModeSchema>

export const DolbyVisionMappingSchema = z
  .enum(['HDR10_NOMAP', 'HDR10_1000'])
  .meta({
    description:
      'Required when you set Dolby Vision Profile to Profile 8.1. When you set Content mapping to None, content mapping is not applied to the HDR10-compatible signal. Depending on the source peak nit level, clipping might occur on HDR devices without Dolby Vision. When you set Content mapping to HDR10 1000, the transcoder creates a 1,000 nits peak HDR10-compatible signal by applying static content mapping to the source. This mode is speed-optimized for PQ10 sources with metadata that is created from analysis. For graded Dolby Vision content, be aware that creative intent might not be guaranteed with extreme 1,000 nits trims.',
  })

export type DolbyVisionMappingSchema = z.infer<typeof DolbyVisionMappingSchema>

export const DolbyVisionProfileSchema = z
  .enum(['PROFILE_5', 'PROFILE_8_1'])
  .meta({
    description:
      'Required when you enable Dolby Vision. Use Profile 5 to include frame-interleaved Dolby Vision metadata in your output. Your input must include Dolby Vision metadata or an HDR10 YUV color space. Use Profile 8.1 to include frame-interleaved Dolby Vision metadata and HDR10 metadata in your output. Your input must include Dolby Vision metadata.',
  })

export type DolbyVisionProfileSchema = z.infer<typeof DolbyVisionProfileSchema>

export const DolbyVisionSchema = z
  .object({
    L6Metadata: z
      .intersection(
        DolbyVisionLevel6MetadataSchema,
        z
          .any()
          .meta({
            description:
              'Use these settings when you set DolbyVisionLevel6Mode to SPECIFY to override the MaxCLL and MaxFALL values in your input with new values.',
          }),
      )
      .exactOptional(),
    L6Mode: z
      .intersection(
        DolbyVisionLevel6ModeSchema,
        z
          .any()
          .meta({
            description:
              'Use Dolby Vision Mode to choose how the service will handle Dolby Vision MaxCLL and MaxFALL properies.',
          }),
      )
      .exactOptional(),
    Mapping: z
      .intersection(
        DolbyVisionMappingSchema,
        z
          .any()
          .meta({
            description:
              'Required when you set Dolby Vision Profile to Profile 8.1. When you set Content mapping to None, content mapping is not applied to the HDR10-compatible signal. Depending on the source peak nit level, clipping might occur on HDR devices without Dolby Vision. When you set Content mapping to HDR10 1000, the transcoder creates a 1,000 nits peak HDR10-compatible signal by applying static content mapping to the source. This mode is speed-optimized for PQ10 sources with metadata that is created from analysis. For graded Dolby Vision content, be aware that creative intent might not be guaranteed with extreme 1,000 nits trims.',
          }),
      )
      .exactOptional(),
    Profile: z
      .intersection(
        DolbyVisionProfileSchema,
        z
          .any()
          .meta({
            description:
              'Required when you enable Dolby Vision. Use Profile 5 to include frame-interleaved Dolby Vision metadata in your output. Your input must include Dolby Vision metadata or an HDR10 YUV color space. Use Profile 8.1 to include frame-interleaved Dolby Vision metadata and HDR10 metadata in your output. Your input must include Dolby Vision metadata.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Create Dolby Vision Profile 5 or Profile 8.1 compatible video output.' })

export type DolbyVisionSchema = z.infer<typeof DolbyVisionSchema>

export const IntegerMin0Max4000Schema = z.int().min(0).max(4000)

export type IntegerMin0Max4000Schema = z.infer<typeof IntegerMin0Max4000Schema>

export const Hdr10PlusSchema = z
  .object({
    MasteringMonitorNits: z
      .intersection(
        IntegerMin0Max4000Schema,
        z
          .any()
          .meta({
            description:
              'Specify the HDR10+ mastering display normalized peak luminance, in nits. This is the normalized actual peak luminance of the mastering display, as defined by ST 2094-40.',
          }),
      )
      .exactOptional(),
    TargetMonitorNits: z
      .intersection(
        IntegerMin0Max4000Schema,
        z
          .any()
          .meta({
            description:
              'Specify the HDR10+ target display nominal peak luminance, in nits. This is the nominal maximum luminance of the target display as defined by ST 2094-40.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Setting for HDR10+ metadata insertion' })

export type Hdr10PlusSchema = z.infer<typeof Hdr10PlusSchema>

export const NoiseReducerFilterSchema = z
  .enum(['BILATERAL', 'MEAN', 'GAUSSIAN', 'LANCZOS', 'SHARPEN', 'CONSERVE', 'SPATIAL', 'TEMPORAL'])
  .meta({
    description:
      'Use Noise reducer filter (NoiseReducerFilter) to select one of the following spatial image filtering functions. To use this setting, you must also enable Noise reducer (NoiseReducer). * Bilateral preserves edges while reducing noise. * Mean (softest), Gaussian, Lanczos, and Sharpen (sharpest) do convolution filtering. * Conserve does min/max noise reduction. * Spatial does frequency-domain filtering based on JND principles. * Temporal optimizes video quality for complex motion.',
  })

export type NoiseReducerFilterSchema = z.infer<typeof NoiseReducerFilterSchema>

export const IntegerMin0Max3Schema = z.int().min(0).max(3)

export type IntegerMin0Max3Schema = z.infer<typeof IntegerMin0Max3Schema>

export const NoiseReducerFilterSettingsSchema = z
  .object({
    Strength: z
      .intersection(
        IntegerMin0Max3Schema,
        z
          .any()
          .meta({
            description:
              'Relative strength of noise reducing filter. Higher values produce stronger filtering.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Settings for a noise reducer filter' })

export type NoiseReducerFilterSettingsSchema = z.infer<typeof NoiseReducerFilterSettingsSchema>

export const IntegerMinNegative2Max3Schema = z.int().min(-2).max(3)

export type IntegerMinNegative2Max3Schema = z.infer<typeof IntegerMinNegative2Max3Schema>

export const IntegerMin0Max16Schema = z.int().min(0).max(16)

export type IntegerMin0Max16Schema = z.infer<typeof IntegerMin0Max16Schema>

export const NoiseReducerSpatialFilterSettingsSchema = z
  .object({
    PostFilterSharpenStrength: z
      .intersection(
        IntegerMin0Max3Schema,
        z
          .any()
          .meta({
            description:
              'Specify strength of post noise reduction sharpening filter, with 0 disabling the filter and 3 enabling it at maximum strength.',
          }),
      )
      .exactOptional(),
    Speed: z
      .intersection(
        IntegerMinNegative2Max3Schema,
        z
          .any()
          .meta({
            description:
              'The speed of the filter, from -2 (lower speed) to 3 (higher speed), with 0 being the nominal value.',
          }),
      )
      .exactOptional(),
    Strength: z
      .intersection(
        IntegerMin0Max16Schema,
        z
          .any()
          .meta({
            description:
              'Relative strength of noise reducing filter. Higher values produce stronger filtering.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Noise reducer filter settings for spatial filter.' })

export type NoiseReducerSpatialFilterSettingsSchema = z.infer<
  typeof NoiseReducerSpatialFilterSettingsSchema
>

export const IntegerMin0Max4Schema = z.int().min(0).max(4)

export type IntegerMin0Max4Schema = z.infer<typeof IntegerMin0Max4Schema>

export const NoiseFilterPostTemporalSharpeningSchema = z
  .enum(['DISABLED', 'ENABLED', 'AUTO'])
  .meta({
    description:
      'When you set Noise reducer (noiseReducer) to Temporal (TEMPORAL), the bandwidth and sharpness of your output is reduced. You can optionally use Post temporal sharpening (postTemporalSharpening) to apply sharpening to the edges of your output. Note that Post temporal sharpening will also make the bandwidth reduction from the Noise reducer smaller. The default behavior, Auto (AUTO), allows the transcoder to determine whether to apply sharpening, depending on your input type and quality. When you set Post temporal sharpening to Enabled (ENABLED), specify how much sharpening is applied using Post temporal sharpening strength (postTemporalSharpeningStrength). Set Post temporal sharpening to Disabled (DISABLED) to not apply sharpening.',
  })

export type NoiseFilterPostTemporalSharpeningSchema = z.infer<
  typeof NoiseFilterPostTemporalSharpeningSchema
>

export const NoiseFilterPostTemporalSharpeningStrengthSchema = z
  .enum(['LOW', 'MEDIUM', 'HIGH'])
  .meta({
    description:
      'Use Post temporal sharpening strength (postTemporalSharpeningStrength) to define the amount of sharpening the transcoder applies to your output. Set Post temporal sharpening strength to Low (LOW), Medium (MEDIUM), or High (HIGH) to indicate the amount of sharpening.',
  })

export type NoiseFilterPostTemporalSharpeningStrengthSchema = z.infer<
  typeof NoiseFilterPostTemporalSharpeningStrengthSchema
>

export const IntegerMinNegative1Max3Schema = z.int().min(-1).max(3)

export type IntegerMinNegative1Max3Schema = z.infer<typeof IntegerMinNegative1Max3Schema>

export const NoiseReducerTemporalFilterSettingsSchema = z
  .object({
    AggressiveMode: z
      .intersection(
        IntegerMin0Max4Schema,
        z
          .any()
          .meta({
            description:
              'Use Aggressive mode for content that has complex motion. Higher values produce stronger temporal filtering. This filters highly complex scenes more aggressively and creates better VQ for low bitrate outputs.',
          }),
      )
      .exactOptional(),
    PostTemporalSharpening: z
      .intersection(
        NoiseFilterPostTemporalSharpeningSchema,
        z
          .any()
          .meta({
            description:
              'When you set Noise reducer (noiseReducer) to Temporal (TEMPORAL), the bandwidth and sharpness of your output is reduced. You can optionally use Post temporal sharpening (postTemporalSharpening) to apply sharpening to the edges of your output. Note that Post temporal sharpening will also make the bandwidth reduction from the Noise reducer smaller. The default behavior, Auto (AUTO), allows the transcoder to determine whether to apply sharpening, depending on your input type and quality. When you set Post temporal sharpening to Enabled (ENABLED), specify how much sharpening is applied using Post temporal sharpening strength (postTemporalSharpeningStrength). Set Post temporal sharpening to Disabled (DISABLED) to not apply sharpening.',
          }),
      )
      .exactOptional(),
    PostTemporalSharpeningStrength: z
      .intersection(
        NoiseFilterPostTemporalSharpeningStrengthSchema,
        z
          .any()
          .meta({
            description:
              'Use Post temporal sharpening strength (postTemporalSharpeningStrength) to define the amount of sharpening the transcoder applies to your output. Set Post temporal sharpening strength to Low (LOW), Medium (MEDIUM), or High (HIGH) to indicate the amount of sharpening.',
          }),
      )
      .exactOptional(),
    Speed: z
      .intersection(
        IntegerMinNegative1Max3Schema,
        z
          .any()
          .meta({
            description:
              'The speed of the filter (higher number is faster). Low setting reduces bit rate at the cost of transcode time, high setting improves transcode time at the cost of bit rate.',
          }),
      )
      .exactOptional(),
    Strength: z
      .intersection(
        IntegerMin0Max16Schema,
        z
          .any()
          .meta({
            description:
              'Specify the strength of the noise reducing filter on this output. Higher values produce stronger filtering. We recommend the following value ranges, depending on the result that you want: * 0-2 for complexity reduction with minimal sharpness loss * 2-8 for complexity reduction with image preservation * 8-16 for a high level of complexity reduction',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Noise reducer filter settings for temporal filter.' })

export type NoiseReducerTemporalFilterSettingsSchema = z.infer<
  typeof NoiseReducerTemporalFilterSettingsSchema
>

export const NoiseReducerSchema = z
  .object({
    Filter: z
      .intersection(
        NoiseReducerFilterSchema,
        z
          .any()
          .meta({
            description:
              'Use Noise reducer filter (NoiseReducerFilter) to select one of the following spatial image filtering functions. To use this setting, you must also enable Noise reducer (NoiseReducer). * Bilateral preserves edges while reducing noise. * Mean (softest), Gaussian, Lanczos, and Sharpen (sharpest) do convolution filtering. * Conserve does min/max noise reduction. * Spatial does frequency-domain filtering based on JND principles. * Temporal optimizes video quality for complex motion.',
          }),
      )
      .exactOptional(),
    FilterSettings: z
      .intersection(
        NoiseReducerFilterSettingsSchema,
        z.any().meta({ description: 'Settings for a noise reducer filter' }),
      )
      .exactOptional(),
    SpatialFilterSettings: z
      .intersection(
        NoiseReducerSpatialFilterSettingsSchema,
        z.any().meta({ description: 'Noise reducer filter settings for spatial filter.' }),
      )
      .exactOptional(),
    TemporalFilterSettings: z
      .intersection(
        NoiseReducerTemporalFilterSettingsSchema,
        z.any().meta({ description: 'Noise reducer filter settings for temporal filter.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Enable the Noise reducer feature to remove noise from your video output if necessary. Enable or disable this feature for each output individually. This setting is disabled by default. When you enable Noise reducer, you must also select a value for Noise reducer filter. For AVC outputs, when you include Noise reducer, you cannot include the Bandwidth reduction filter.',
  })

export type NoiseReducerSchema = z.infer<typeof NoiseReducerSchema>

export const StringMin1Max100000Schema = z.string().min(1).max(100000)

export type StringMin1Max100000Schema = z.infer<typeof StringMin1Max100000Schema>

export const IntegerMin0Max4194303Schema = z.int().min(0).max(4194303)

export type IntegerMin0Max4194303Schema = z.infer<typeof IntegerMin0Max4194303Schema>

export const WatermarkingStrengthSchema = z
  .enum(['LIGHTEST', 'LIGHTER', 'DEFAULT', 'STRONGER', 'STRONGEST'])
  .meta({
    description:
      "Optional. Ignore this setting unless Nagra support directs you to specify a value. When you don't specify a value here, the Nagra NexGuard library uses its default value.",
  })

export type WatermarkingStrengthSchema = z.infer<typeof WatermarkingStrengthSchema>

export const NexGuardFileMarkerSettingsSchema = z
  .object({
    License: z
      .intersection(
        StringMin1Max100000Schema,
        z
          .any()
          .meta({
            description:
              'Use the base64 license string that Nagra provides you. Enter it directly in your JSON job specification or in the console. Required when you include Nagra NexGuard File Marker watermarking (NexGuardWatermarkingSettings) in your job.',
          }),
      )
      .exactOptional(),
    Payload: z
      .intersection(
        IntegerMin0Max4194303Schema,
        z
          .any()
          .meta({
            description:
              'Specify the payload ID that you want associated with this output. Valid values vary depending on your Nagra NexGuard forensic watermarking workflow. Required when you include Nagra NexGuard File Marker watermarking (NexGuardWatermarkingSettings) in your job. For PreRelease Content (NGPR/G2), specify an integer from 1 through 4,194,303. You must generate a unique ID for each asset you watermark, and keep a record of which ID you have assigned to each asset. Neither Nagra nor MediaConvert keep track of the relationship between output files and your IDs. For OTT Streaming, create two adaptive bitrate (ABR) stacks for each asset. Do this by setting up two output groups. For one output group, set the value of Payload ID (payload) to 0 in every output. For the other output group, set Payload ID (payload) to 1 in every output.',
          }),
      )
      .exactOptional(),
    Preset: z
      .intersection(
        StringMin1Max256Schema,
        z
          .any()
          .meta({
            description:
              'Enter one of the watermarking preset strings that Nagra provides you. Required when you include Nagra NexGuard File Marker watermarking (NexGuardWatermarkingSettings) in your job.',
          }),
      )
      .exactOptional(),
    Strength: z
      .intersection(
        WatermarkingStrengthSchema,
        z
          .any()
          .meta({
            description:
              "Optional. Ignore this setting unless Nagra support directs you to specify a value. When you don't specify a value here, the Nagra NexGuard library uses its default value.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'For forensic video watermarking, MediaConvert supports Nagra NexGuard File Marker watermarking. MediaConvert supports both PreRelease Content (NGPR/G2) and OTT Streaming workflows.',
  })

export type NexGuardFileMarkerSettingsSchema = z.infer<typeof NexGuardFileMarkerSettingsSchema>

export const PartnerWatermarkingSchema = z
  .object({
    NexguardFileMarkerSettings: z
      .intersection(
        NexGuardFileMarkerSettingsSchema,
        z
          .any()
          .meta({
            description:
              'For forensic video watermarking, MediaConvert supports Nagra NexGuard File Marker watermarking. MediaConvert supports both PreRelease Content (NGPR/G2) and OTT Streaming workflows.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'If you work with a third party video watermarking partner, use the group of settings that correspond with your watermarking partner to include watermarks in your output.',
  })

export type PartnerWatermarkingSchema = z.infer<typeof PartnerWatermarkingSchema>

export const IntegerMin10Max48Schema = z.int().min(10).max(48)

export type IntegerMin10Max48Schema = z.infer<typeof IntegerMin10Max48Schema>

export const TimecodeBurninPositionSchema = z
  .enum([
    'TOP_CENTER',
    'TOP_LEFT',
    'TOP_RIGHT',
    'MIDDLE_LEFT',
    'MIDDLE_CENTER',
    'MIDDLE_RIGHT',
    'BOTTOM_LEFT',
    'BOTTOM_CENTER',
    'BOTTOM_RIGHT',
  ])
  .meta({
    description:
      'Use Position (Position) under under Timecode burn-in (TimecodeBurnIn) to specify the location the burned-in timecode on output video.',
  })

export type TimecodeBurninPositionSchema = z.infer<typeof TimecodeBurninPositionSchema>

export const StringPatternSchema = z.string().regex(/^[ -~]+$/)

export type StringPatternSchema = z.infer<typeof StringPatternSchema>

export const TimecodeBurninSchema = z
  .object({
    FontSize: z
      .intersection(
        IntegerMin10Max48Schema,
        z
          .any()
          .meta({
            description:
              'Use Font Size (FontSize) to set the font size of any burned-in timecode. Valid values are 10, 16, 32, 48.',
          }),
      )
      .exactOptional(),
    Position: z
      .intersection(
        TimecodeBurninPositionSchema,
        z
          .any()
          .meta({
            description:
              'Use Position (Position) under under Timecode burn-in (TimecodeBurnIn) to specify the location the burned-in timecode on output video.',
          }),
      )
      .exactOptional(),
    Prefix: z
      .intersection(
        StringPatternSchema,
        z
          .any()
          .meta({
            description:
              'Use Prefix (Prefix) to place ASCII characters before any burned-in timecode. For example, a prefix of "EZ-" will result in the timecode "EZ-00:00:00:00". Provide either the characters themselves or the ASCII code equivalents. The supported range of characters is 0x20 through 0x7e. This includes letters, numbers, and all special characters represented on a standard English keyboard.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Settings for burning the output timecode and specified prefix into the output.',
  })

export type TimecodeBurninSchema = z.infer<typeof TimecodeBurninSchema>

export const VideoPreprocessorSchema = z
  .object({
    ColorCorrector: z
      .intersection(
        ColorCorrectorSchema,
        z
          .any()
          .meta({
            description:
              'Use these settings to convert the color space or to modify properties such as hue and contrast for this output. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/converting-the-color-space.html.',
          }),
      )
      .exactOptional(),
    Deinterlacer: z
      .intersection(
        DeinterlacerSchema,
        z
          .any()
          .meta({
            description:
              'Use the deinterlacer to produce smoother motion and a clearer picture. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/working-with-scan-type.html.',
          }),
      )
      .exactOptional(),
    DolbyVision: z
      .intersection(
        DolbyVisionSchema,
        z
          .any()
          .meta({
            description:
              'Enable Dolby Vision feature to produce Dolby Vision compatible video output.',
          }),
      )
      .exactOptional(),
    Hdr10Plus: z
      .intersection(
        Hdr10PlusSchema,
        z
          .any()
          .meta({
            description: 'Enable HDR10+ analyis and metadata injection. Compatible with HEVC only.',
          }),
      )
      .exactOptional(),
    ImageInserter: z
      .intersection(
        ImageInserterSchema,
        z
          .any()
          .meta({
            description:
              'Enable the Image inserter (ImageInserter) feature to include a graphic overlay on your video. Enable or disable this feature for each output individually. This setting is disabled by default.',
          }),
      )
      .exactOptional(),
    NoiseReducer: z
      .intersection(
        NoiseReducerSchema,
        z
          .any()
          .meta({
            description:
              'Enable the Noise reducer feature to remove noise from your video output if necessary. Enable or disable this feature for each output individually. This setting is disabled by default. When you enable Noise reducer, you must also select a value for Noise reducer filter. For AVC outputs, when you include Noise reducer, you cannot include the Bandwidth reduction filter.',
          }),
      )
      .exactOptional(),
    PartnerWatermarking: z
      .intersection(
        PartnerWatermarkingSchema,
        z
          .any()
          .meta({
            description:
              'If you work with a third party video watermarking partner, use the group of settings that correspond with your watermarking partner to include watermarks in your output.',
          }),
      )
      .exactOptional(),
    TimecodeBurnin: z
      .intersection(
        TimecodeBurninSchema,
        z
          .any()
          .meta({
            description:
              'Settings for burning the output timecode and specified prefix into the output.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Find additional transcoding features under Preprocessors (VideoPreprocessors). Enable the features at each output individually. These features are disabled by default.',
  })

export type VideoPreprocessorSchema = z.infer<typeof VideoPreprocessorSchema>

export const VideoDescriptionSchema = z
  .object({
    AfdSignaling: z
      .intersection(
        AfdSignalingSchema,
        z
          .any()
          .meta({
            description:
              'This setting only applies to H.264, H.265, and MPEG2 outputs. Use Insert AFD signaling (AfdSignaling) to specify whether the service includes AFD values in the output video data and what those values are. * Choose None to remove all AFD values from this output. * Choose Fixed to ignore input AFD values and instead encode the value specified in the job. * Choose Auto to calculate output AFD values based on the input AFD scaler data.',
          }),
      )
      .exactOptional(),
    AntiAlias: z
      .intersection(
        AntiAliasSchema,
        z
          .any()
          .meta({
            description:
              'The anti-alias filter is automatically applied to all outputs. The service no longer accepts the value DISABLED for AntiAlias. If you specify that in your job, the service will ignore the setting.',
          }),
      )
      .exactOptional(),
    CodecSettings: z
      .intersection(
        VideoCodecSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Video codec settings, (CodecSettings) under (VideoDescription), contains the group of settings related to video encoding. The settings in this group vary depending on the value that you choose for Video codec (Codec). For each codec enum that you choose, define the corresponding settings object. The following lists the codec enum, settings object pairs. * AV1, Av1Settings * AVC_INTRA, AvcIntraSettings * FRAME_CAPTURE, FrameCaptureSettings * H_264, H264Settings * H_265, H265Settings * MPEG2, Mpeg2Settings * PRORES, ProresSettings * VC3, Vc3Settings * VP8, Vp8Settings * VP9, Vp9Settings * XAVC, XavcSettings',
          }),
      )
      .exactOptional(),
    ColorMetadata: z
      .intersection(
        ColorMetadataSchema,
        z
          .any()
          .meta({
            description:
              "Choose Insert (INSERT) for this setting to include color metadata in this output. Choose Ignore (IGNORE) to exclude color metadata from this output. If you don't specify a value, the service sets this to Insert by default.",
          }),
      )
      .exactOptional(),
    Crop: z
      .intersection(
        RectangleSchema,
        z
          .any()
          .meta({
            description:
              'Use Cropping selection (crop) to specify the video area that the service will include in the output video frame.',
          }),
      )
      .exactOptional(),
    DropFrameTimecode: z
      .intersection(
        DropFrameTimecodeSchema,
        z
          .any()
          .meta({
            description:
              'Applies only to 29.97 fps outputs. When this feature is enabled, the service will use drop-frame timecode on outputs. If it is not possible to use drop-frame timecode, the system will fall back to non-drop-frame. This setting is enabled by default when Timecode insertion (TimecodeInsertion) is enabled.',
          }),
      )
      .exactOptional(),
    FixedAfd: z
      .intersection(
        IntegerMin0Max15Schema,
        z
          .any()
          .meta({
            description:
              'Applies only if you set AFD Signaling(AfdSignaling) to Fixed (FIXED). Use Fixed (FixedAfd) to specify a four-bit AFD value which the service will write on all frames of this video output.',
          }),
      )
      .exactOptional(),
    Height: z
      .intersection(
        IntegerMin32Max8192Schema,
        z
          .any()
          .meta({
            description:
              "Use the Height (Height) setting to define the video resolution height for this output. Specify in pixels. If you don't provide a value here, the service will use the input height.",
          }),
      )
      .exactOptional(),
    Position: z
      .intersection(
        RectangleSchema,
        z
          .any()
          .meta({
            description:
              'Use Selection placement (position) to define the video area in your output frame. The area outside of the rectangle that you specify here is black.',
          }),
      )
      .exactOptional(),
    RespondToAfd: z
      .intersection(
        RespondToAfdSchema,
        z
          .any()
          .meta({
            description:
              'Use Respond to AFD (RespondToAfd) to specify how the service changes the video itself in response to AFD values in the input. * Choose Respond to clip the input video frame according to the AFD value, input display aspect ratio, and output display aspect ratio. * Choose Passthrough to include the input AFD values. Do not choose this when AfdSignaling is set to (NONE). A preferred implementation of this workflow is to set RespondToAfd to (NONE) and set AfdSignaling to (AUTO). * Choose None to remove all input AFD values from this output.',
          }),
      )
      .exactOptional(),
    ScalingBehavior: z
      .intersection(
        ScalingBehaviorSchema,
        z
          .any()
          .meta({
            description:
              'Specify how the service handles outputs that have a different aspect ratio from the input aspect ratio. Choose Stretch to output (STRETCH_TO_OUTPUT) to have the service stretch your video image to fit. Keep the setting Default (DEFAULT) to have the service letterbox your video instead. This setting overrides any value that you specify for the setting Selection placement (position) in this output.',
          }),
      )
      .exactOptional(),
    Sharpness: z
      .intersection(
        IntegerMin0Max100Schema,
        z
          .any()
          .meta({
            description:
              'Use Sharpness (Sharpness) setting to specify the strength of anti-aliasing. This setting changes the width of the anti-alias filter kernel used for scaling. Sharpness only applies if your output resolution is different from your input resolution. 0 is the softest setting, 100 the sharpest, and 50 recommended for most content.',
          }),
      )
      .exactOptional(),
    TimecodeInsertion: z
      .intersection(
        VideoTimecodeInsertionSchema,
        z
          .any()
          .meta({
            description:
              'Applies only to H.264, H.265, MPEG2, and ProRes outputs. Only enable Timecode insertion when the input frame rate is identical to the output frame rate. To include timecodes in this output, set Timecode insertion (VideoTimecodeInsertion) to PIC_TIMING_SEI. To leave them out, set it to DISABLED. Default is DISABLED. When the service inserts timecodes in an output, by default, it uses any embedded timecodes from the input. If none are present, the service will set the timecode for the first output frame to zero. To change this default behavior, adjust the settings under Timecode configuration (TimecodeConfig). In the console, these settings are located under Job > Job settings > Timecode configuration. Note - Timecode source under input settings (InputTimecodeSource) does not affect the timecodes that are inserted in the output. Source under Job settings > Timecode configuration (TimecodeSource) does.',
          }),
      )
      .exactOptional(),
    VideoPreprocessors: z
      .intersection(
        VideoPreprocessorSchema,
        z
          .any()
          .meta({
            description:
              'Find additional transcoding features under Preprocessors (VideoPreprocessors). Enable the features at each output individually. These features are disabled by default.',
          }),
      )
      .exactOptional(),
    Width: z
      .intersection(
        IntegerMin32Max8192Schema,
        z
          .any()
          .meta({
            description:
              "Use Width (Width) to define the video resolution width, in pixels, for this output. If you don't provide a value here, the service will use the input width.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Settings related to video encoding of your output. The specific video settings depend on the video codec that you choose. When you work directly in your JSON job specification, include one instance of Video description (VideoDescription) per output.',
  })

export type VideoDescriptionSchema = z.infer<typeof VideoDescriptionSchema>

export const OutputSchema = z
  .object({
    AudioDescriptions: z
      .intersection(
        ListOfAudioDescriptionSchema,
        z
          .any()
          .meta({
            description:
              '(AudioDescriptions) contains groups of audio encoding settings organized by audio codec. Include one instance of (AudioDescriptions) per output. (AudioDescriptions) can contain multiple groups of encoding settings.',
          }),
      )
      .exactOptional(),
    CaptionDescriptions: z
      .intersection(
        ListOfCaptionDescriptionSchema,
        z
          .any()
          .meta({
            description:
              '(CaptionDescriptions) contains groups of captions settings. For each output that has captions, include one instance of (CaptionDescriptions). (CaptionDescriptions) can contain multiple groups of captions settings.',
          }),
      )
      .exactOptional(),
    ContainerSettings: z
      .intersection(
        ContainerSettingsSchema,
        z.any().meta({ description: 'Container specific settings.' }),
      )
      .exactOptional(),
    Extension: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Use Extension (Extension) to specify the file extension for outputs in File output groups. If you do not specify a value, the service will use default extensions by container type as follows * MPEG-2 transport stream, m2ts * Quicktime, mov * MXF container, mxf * MPEG-4 container, mp4 * WebM container, webm * No Container, the service will use codec extensions (e.g. AAC, H265, H265, AC3)',
          }),
      )
      .exactOptional(),
    NameModifier: z
      .intersection(
        StringMin1Schema,
        z
          .any()
          .meta({
            description:
              'Use Name modifier (NameModifier) to have the service add a string to the end of each output filename. You specify the base filename as part of your destination URI. When you create multiple outputs in the same output group, Name modifier (NameModifier) is required. Name modifier also accepts format identifiers. For DASH ISO outputs, if you use the format identifiers $Number$ or $Time$ in one output, you must use them in the same way in all outputs of the output group.',
          }),
      )
      .exactOptional(),
    OutputSettings: z
      .intersection(
        OutputSettingsSchema,
        z.any().meta({ description: 'Specific settings for this type of output.' }),
      )
      .exactOptional(),
    Preset: z
      .intersection(
        StringMin0Schema,
        z
          .any()
          .meta({
            description:
              'Use Preset (Preset) to specify a preset for your transcoding settings. Provide the system or custom preset name. You can specify either Preset (Preset) or Container settings (ContainerSettings), but not both.',
          }),
      )
      .exactOptional(),
    VideoDescription: z
      .intersection(
        VideoDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'VideoDescription contains a group of video encoding settings. The specific video settings depend on the video codec that you choose for the property codec. Include one instance of VideoDescription per output.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Each output in your job is a collection of settings that describes how you want MediaConvert to encode a single output file or stream. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/create-outputs.html.',
  })

export type OutputSchema = z.infer<typeof OutputSchema>

export const ListOfOutputSchema = z.array(OutputSchema)

export type ListOfOutputSchema = z.infer<typeof ListOfOutputSchema>

export const OutputGroupSchema = z
  .object({
    AutomatedEncodingSettings: z
      .intersection(
        AutomatedEncodingSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Use automated encoding to have MediaConvert choose your encoding settings for you, based on characteristics of your input video.',
          }),
      )
      .exactOptional(),
    CustomName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Use Custom Group Name (CustomName) to specify a name for the output group. This value is displayed on the console and can make your job settings JSON more human-readable. It does not affect your outputs. Use up to twelve characters that are either letters, numbers, spaces, or underscores.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'Name of the output group' }))
      .exactOptional(),
    OutputGroupSettings: z
      .intersection(
        OutputGroupSettingsSchema,
        z.any().meta({ description: 'Output Group settings, including type' }),
      )
      .exactOptional(),
    Outputs: z
      .intersection(
        ListOfOutputSchema,
        z
          .any()
          .meta({
            description:
              'This object holds groups of encoding settings, one group of settings per output.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Group of outputs' })

export type OutputGroupSchema = z.infer<typeof OutputGroupSchema>

export const ListOfOutputGroupSchema = z.array(OutputGroupSchema)

export type ListOfOutputGroupSchema = z.infer<typeof ListOfOutputGroupSchema>

export const TimecodeSourceSchema = z
  .enum(['EMBEDDED', 'ZEROBASED', 'SPECIFIEDSTART'])
  .meta({
    description:
      'Use Source (TimecodeSource) to set how timecodes are handled within this job. To make sure that your video, audio, captions, and markers are synchronized and that time-based features, such as image inserter, work correctly, choose the Timecode source option that matches your assets. All timecodes are in a 24-hour format with frame number (HH:MM:SS:FF). * Embedded (EMBEDDED) - Use the timecode that is in the input video. If no embedded timecode is in the source, the service will use Start at 0 (ZEROBASED) instead. * Start at 0 (ZEROBASED) - Set the timecode of the initial frame to 00:00:00:00. * Specified Start (SPECIFIEDSTART) - Set the timecode of the initial frame to a value other than zero. You use Start timecode (Start) to provide this value.',
  })

export type TimecodeSourceSchema = z.infer<typeof TimecodeSourceSchema>

export const StringPattern0940191020191209301Schema = z
  .string()
  .regex(/^([0-9]{4})-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$/)

export type StringPattern0940191020191209301Schema = z.infer<
  typeof StringPattern0940191020191209301Schema
>

export const TimecodeConfigSchema = z
  .object({
    Anchor: z
      .intersection(
        StringPattern010920405090509092Schema,
        z
          .any()
          .meta({
            description:
              'If you use an editing platform that relies on an anchor timecode, use Anchor Timecode (Anchor) to specify a timecode that will match the input video frame to the output video frame. Use 24-hour format with frame number, (HH:MM:SS:FF) or (HH:MM:SS;FF). This setting ignores frame rate conversion. System behavior for Anchor Timecode varies depending on your setting for Source (TimecodeSource). * If Source (TimecodeSource) is set to Specified Start (SPECIFIEDSTART), the first input frame is the specified value in Start Timecode (Start). Anchor Timecode (Anchor) and Start Timecode (Start) are used calculate output timecode. * If Source (TimecodeSource) is set to Start at 0 (ZEROBASED) the first frame is 00:00:00:00. * If Source (TimecodeSource) is set to Embedded (EMBEDDED), the first frame is the timecode value on the first input frame of the input.',
          }),
      )
      .exactOptional(),
    Source: z
      .intersection(
        TimecodeSourceSchema,
        z
          .any()
          .meta({
            description:
              'Use Source (TimecodeSource) to set how timecodes are handled within this job. To make sure that your video, audio, captions, and markers are synchronized and that time-based features, such as image inserter, work correctly, choose the Timecode source option that matches your assets. All timecodes are in a 24-hour format with frame number (HH:MM:SS:FF). * Embedded (EMBEDDED) - Use the timecode that is in the input video. If no embedded timecode is in the source, the service will use Start at 0 (ZEROBASED) instead. * Start at 0 (ZEROBASED) - Set the timecode of the initial frame to 00:00:00:00. * Specified Start (SPECIFIEDSTART) - Set the timecode of the initial frame to a value other than zero. You use Start timecode (Start) to provide this value.',
          }),
      )
      .exactOptional(),
    Start: z
      .intersection(
        StringPattern010920405090509092Schema,
        z
          .any()
          .meta({
            description:
              'Only use when you set Source (TimecodeSource) to Specified start (SPECIFIEDSTART). Use Start timecode (Start) to specify the timecode for the initial frame. Use 24-hour format with frame number, (HH:MM:SS:FF) or (HH:MM:SS;FF).',
          }),
      )
      .exactOptional(),
    TimestampOffset: z
      .intersection(
        StringPattern0940191020191209301Schema,
        z
          .any()
          .meta({
            description:
              'Only applies to outputs that support program-date-time stamp. Use Timestamp offset (TimestampOffset) to overwrite the timecode date without affecting the time and frame number. Provide the new date as a string in the format "yyyy-mm-dd". To use Time stamp offset, you must also enable Insert program-date-time (InsertProgramDateTime) in the output settings. For example, if the date part of your timecodes is 2002-1-25 and you want to change it to one year later, set Timestamp offset (TimestampOffset) to 2003-1-25.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "These settings control how the service handles timecodes throughout the job. These settings don't affect input clipping.",
  })

export type TimecodeConfigSchema = z.infer<typeof TimecodeConfigSchema>

export const Id3InsertionSchema = z
  .object({
    Id3: z
      .intersection(
        StringPatternAZaZ0902Schema,
        z
          .any()
          .meta({
            description:
              'Use ID3 tag (Id3) to provide a fully formed ID3 tag in base64-encode format.',
          }),
      )
      .exactOptional(),
    Timecode: z
      .intersection(
        StringPattern010920405090509092Schema,
        z
          .any()
          .meta({
            description: 'Provide a Timecode (TimeCode) in HH:MM:SS:FF or HH:MM:SS;FF format.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'To insert ID3 tags in your output, specify two values. Use ID3 tag (Id3) to specify the base 64 encoded string and use Timecode (TimeCode) to specify the time when the tag should be inserted. To insert multiple ID3 tags in your output, create multiple instances of ID3 insertion (Id3Insertion).',
  })

export type Id3InsertionSchema = z.infer<typeof Id3InsertionSchema>

export const ListOfId3InsertionSchema = z.array(Id3InsertionSchema)

export type ListOfId3InsertionSchema = z.infer<typeof ListOfId3InsertionSchema>

export const TimedMetadataInsertionSchema = z
  .object({
    Id3Insertions: z
      .intersection(
        ListOfId3InsertionSchema,
        z
          .any()
          .meta({ description: 'Id3Insertions contains the array of Id3Insertion instances.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Insert user-defined custom ID3 metadata (id3) at timecodes (timecode) that you specify. In each output that you want to include this metadata, you must set ID3 metadata (timedMetadata) to Passthrough (PASSTHROUGH).',
  })

export type TimedMetadataInsertionSchema = z.infer<typeof TimedMetadataInsertionSchema>

export const JobSettingsSchema = z
  .object({
    AdAvailOffset: z
      .intersection(
        IntegerMinNegative1000Max1000Schema,
        z
          .any()
          .meta({
            description:
              'When specified, this offset (in milliseconds) is added to the input Ad Avail PTS time.',
          }),
      )
      .exactOptional(),
    AvailBlanking: z
      .intersection(
        AvailBlankingSchema,
        z
          .any()
          .meta({
            description:
              'Settings for ad avail blanking. Video can be blanked or overlaid with an image, and audio muted during SCTE-35 triggered ad avails.',
          }),
      )
      .exactOptional(),
    Esam: z
      .intersection(
        EsamSettingsSchema,
        z
          .any()
          .meta({
            description:
              "Settings for Event Signaling And Messaging (ESAM). If you don't do ad insertion, you can ignore these settings.",
          }),
      )
      .exactOptional(),
    ExtendedDataServices: z
      .intersection(
        ExtendedDataServicesSchema,
        z
          .any()
          .meta({
            description:
              'If your source content has EIA-608 Line 21 Data Services, enable this feature to specify what MediaConvert does with the Extended Data Services (XDS) packets. You can choose to pass through XDS packets, or remove them from the output. For more information about XDS, see EIA-608 Line Data Services, section 9.5.1.5 05h Content Advisory.',
          }),
      )
      .exactOptional(),
    Inputs: z
      .intersection(
        ListOfInputSchema,
        z
          .any()
          .meta({
            description:
              'Use Inputs (inputs) to define source file used in the transcode job. There can be multiple inputs add in a job. These inputs will be concantenated together to create the output.',
          }),
      )
      .exactOptional(),
    KantarWatermark: z
      .intersection(
        KantarWatermarkSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Use these settings only when you use Kantar watermarking. Specify the values that MediaConvert uses to generate and place Kantar watermarks in your output audio. These settings apply to every output in your job. In addition to specifying these values, you also need to store your Kantar credentials in AWS Secrets Manager. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/kantar-watermarking.html.',
          }),
      )
      .exactOptional(),
    MotionImageInserter: z
      .intersection(
        MotionImageInserterSchema,
        z
          .any()
          .meta({
            description:
              'Overlay motion graphics on top of your video. The motion graphics that you specify here appear on all outputs in all output groups. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/motion-graphic-overlay.html.',
          }),
      )
      .exactOptional(),
    NielsenConfiguration: z
      .intersection(
        NielsenConfigurationSchema,
        z
          .any()
          .meta({
            description:
              "Settings for your Nielsen configuration. If you don't do Nielsen measurement and analytics, ignore these settings. When you enable Nielsen configuration (nielsenConfiguration), MediaConvert enables PCM to ID3 tagging for all outputs in the job. To enable Nielsen configuration programmatically, include an instance of nielsenConfiguration in your JSON job specification. Even if you don't include any children of nielsenConfiguration, you still enable the setting.",
          }),
      )
      .exactOptional(),
    NielsenNonLinearWatermark: z
      .intersection(
        NielsenNonLinearWatermarkSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Ignore these settings unless you are using Nielsen non-linear watermarking. Specify the values that MediaConvert uses to generate and place Nielsen watermarks in your output audio. In addition to specifying these values, you also need to set up your cloud TIC server. These settings apply to every output in your job. The MediaConvert implementation is currently with the following Nielsen versions: Nielsen Watermark SDK Version 5.2.1 Nielsen NLM Watermark Engine Version 1.2.7 Nielsen Watermark Authenticator [SID_TIC] Version [5.0.0]',
          }),
      )
      .exactOptional(),
    OutputGroups: z
      .intersection(
        ListOfOutputGroupSchema,
        z
          .any()
          .meta({
            description:
              '(OutputGroups) contains one group of settings for each set of outputs that share a common package type. All unpackaged files (MPEG-4, MPEG-2 TS, Quicktime, MXF, and no container) are grouped in a single output group as well. Required in (OutputGroups) is a group of settings that apply to the whole group. This required object depends on the value you set for (Type) under (OutputGroups)>(OutputGroupSettings). Type, settings object pairs are as follows. * FILE_GROUP_SETTINGS, FileGroupSettings * HLS_GROUP_SETTINGS, HlsGroupSettings * DASH_ISO_GROUP_SETTINGS, DashIsoGroupSettings * MS_SMOOTH_GROUP_SETTINGS, MsSmoothGroupSettings * CMAF_GROUP_SETTINGS, CmafGroupSettings',
          }),
      )
      .exactOptional(),
    TimecodeConfig: z
      .intersection(
        TimecodeConfigSchema,
        z
          .any()
          .meta({
            description:
              "These settings control how the service handles timecodes throughout the job. These settings don't affect input clipping.",
          }),
      )
      .exactOptional(),
    TimedMetadataInsertion: z
      .intersection(
        TimedMetadataInsertionSchema,
        z
          .any()
          .meta({
            description:
              'Insert user-defined custom ID3 metadata (id3) at timecodes (timecode) that you specify. In each output that you want to include this metadata, you must set ID3 metadata (timedMetadata) to Passthrough (PASSTHROUGH).',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'JobSettings contains all the transcode settings for a job.' })

export type JobSettingsSchema = z.infer<typeof JobSettingsSchema>

export const SimulateReservedQueueSchema = z
  .enum(['DISABLED', 'ENABLED'])
  .meta({
    description:
      'Enable this setting when you run a test job to estimate how many reserved transcoding slots (RTS) you need. When this is enabled, MediaConvert runs your job from an on-demand queue with similar performance to what you will see with one RTS in a reserved queue. This setting is disabled by default.',
  })

export type SimulateReservedQueueSchema = z.infer<typeof SimulateReservedQueueSchema>

export const JobStatusSchema = z
  .enum(['SUBMITTED', 'PROGRESSING', 'COMPLETE', 'CANCELED', 'ERROR'])
  .meta({
    description: "A job's status can be SUBMITTED, PROGRESSING, COMPLETE, CANCELED, or ERROR.",
  })

export type JobStatusSchema = z.infer<typeof JobStatusSchema>

export const StatusUpdateIntervalSchema = z
  .enum([
    'SECONDS_10',
    'SECONDS_12',
    'SECONDS_15',
    'SECONDS_20',
    'SECONDS_30',
    'SECONDS_60',
    'SECONDS_120',
    'SECONDS_180',
    'SECONDS_240',
    'SECONDS_300',
    'SECONDS_360',
    'SECONDS_420',
    'SECONDS_480',
    'SECONDS_540',
    'SECONDS_600',
  ])
  .meta({
    description:
      'Specify how often MediaConvert sends STATUS_UPDATE events to Amazon CloudWatch Events. Set the interval, in seconds, between status updates. MediaConvert sends an update at this interval from the time the service begins processing your job to the time it completes the transcode or encounters an error.',
  })

export type StatusUpdateIntervalSchema = z.infer<typeof StatusUpdateIntervalSchema>

export const TimingSchema = z
  .object({
    FinishTime: z
      .intersection(
        TimestampUnixSchema,
        z
          .any()
          .meta({
            description: 'The time, in Unix epoch format, that the transcoding job finished',
          }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        TimestampUnixSchema,
        z
          .any()
          .meta({
            description: 'The time, in Unix epoch format, that transcoding for the job began.',
          }),
      )
      .exactOptional(),
    SubmitTime: z
      .intersection(
        TimestampUnixSchema,
        z
          .any()
          .meta({ description: 'The time, in Unix epoch format, that you submitted the job.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about when jobs are submitted, started, and finished is specified in Unix epoch format in seconds.',
  })

export type TimingSchema = z.infer<typeof TimingSchema>

export const MapOfStringSchema = z.record(z.string(), StringSchema)

export type MapOfStringSchema = z.infer<typeof MapOfStringSchema>

export const WarningGroupSchema = z
  .object({
    Code: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'Warning code that identifies a specific warning in the job. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/warning_codes.html',
        }),
    ),
    Count: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The number of times this warning occurred in the job.' }),
    ),
  })
  .meta({ description: 'Contains any warning codes and their count for the job.' })

export type WarningGroupSchema = z.infer<typeof WarningGroupSchema>

export const ListOfWarningGroupSchema = z.array(WarningGroupSchema)

export type ListOfWarningGroupSchema = z.infer<typeof ListOfWarningGroupSchema>

export const JobSchema = z
  .object({
    AccelerationSettings: z
      .intersection(
        AccelerationSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Accelerated transcoding can significantly speed up jobs with long, visually complex content.',
          }),
      )
      .exactOptional(),
    AccelerationStatus: z
      .intersection(
        AccelerationStatusSchema,
        z
          .any()
          .meta({
            description:
              "Describes whether the current job is running with accelerated transcoding. For jobs that have Acceleration (AccelerationMode) set to DISABLED, AccelerationStatus is always NOT_APPLICABLE. For jobs that have Acceleration (AccelerationMode) set to ENABLED or PREFERRED, AccelerationStatus is one of the other states. AccelerationStatus is IN_PROGRESS initially, while the service determines whether the input files and job settings are compatible with accelerated transcoding. If they are, AcclerationStatus is ACCELERATED. If your input files and job settings aren't compatible with accelerated transcoding, the service either fails your job or runs it without accelerated transcoding, depending on how you set Acceleration (AccelerationMode). When the service runs your job without accelerated transcoding, AccelerationStatus is NOT_ACCELERATED.",
          }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'An identifier for this resource that is unique within all of AWS.',
          }),
      )
      .exactOptional(),
    BillingTagsSource: z
      .intersection(
        BillingTagsSourceSchema,
        z
          .any()
          .meta({
            description:
              'The tag type that AWS Billing and Cost Management will use to sort your AWS Elemental MediaConvert costs on any billing report that you set up.',
          }),
      )
      .exactOptional(),
    ClientRequestToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Prevent duplicate jobs from being created and ensure idempotency for your requests. A client request token can be any string that includes up to 64 ASCII characters. If you reuse a client request token within one minute of a successful request, the API returns the job details of the original request instead. For more information see https://docs.aws.amazon.com/mediaconvert/latest/apireference/idempotency.html.',
          }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        TimestampUnixSchema,
        z
          .any()
          .meta({
            description: 'The time, in Unix epoch format in seconds, when the job got created.',
          }),
      )
      .exactOptional(),
    CurrentPhase: z
      .intersection(
        JobPhaseSchema,
        z.any().meta({ description: "A job's phase can be PROBING, TRANSCODING OR UPLOADING" }),
      )
      .exactOptional(),
    ErrorCode: z
      .intersection(IntegerSchema, z.any().meta({ description: 'Error code for the job' }))
      .exactOptional(),
    ErrorMessage: z
      .intersection(StringSchema, z.any().meta({ description: 'Error message of Job' }))
      .exactOptional(),
    HopDestinations: z
      .intersection(
        ListOfHopDestinationSchema,
        z.any().meta({ description: 'Optional list of hop destinations.' }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "A portion of the job's ARN, unique within your AWS Elemental MediaConvert resources",
          }),
      )
      .exactOptional(),
    JobPercentComplete: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              "An estimate of how far your job has progressed. This estimate is shown as a percentage of the total time from when your job leaves its queue to when your output files appear in your output Amazon S3 bucket. AWS Elemental MediaConvert provides jobPercentComplete in CloudWatch STATUS_UPDATE events and in the response to GetJob and ListJobs requests. The jobPercentComplete estimate is reliable for the following input containers: Quicktime, Transport Stream, MP4, and MXF. For some jobs, the service can't provide information about job progress. In those cases, jobPercentComplete returns a null value.",
          }),
      )
      .exactOptional(),
    JobTemplate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The job template that the job is created from, if it is created from a job template.',
          }),
      )
      .exactOptional(),
    Messages: z
      .intersection(
        JobMessagesSchema,
        z
          .any()
          .meta({
            description:
              'Provides messages from the service about jobs that you have already successfully submitted.',
          }),
      )
      .exactOptional(),
    OutputGroupDetails: z
      .intersection(
        ListOfOutputGroupDetailSchema,
        z.any().meta({ description: 'List of output group details' }),
      )
      .exactOptional(),
    Priority: z
      .intersection(
        IntegerMinNegative50Max50Schema,
        z.any().meta({ description: 'Relative priority on the job.' }),
      )
      .exactOptional(),
    Queue: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "When you create a job, you can specify a queue to send it to. If you don't specify, the job will go to the default queue. For more about queues, see the User Guide topic at https://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html",
          }),
      )
      .exactOptional(),
    QueueTransitions: z
      .intersection(
        ListOfQueueTransitionSchema,
        z.any().meta({ description: "The job's queue hopping history." }),
      )
      .exactOptional(),
    RetryCount: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of times that the service automatically attempted to process your job after encountering an error.',
          }),
      )
      .exactOptional(),
    Role: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The IAM role you use for creating this job. For details about permissions, see the User Guide topic at the User Guide at https://docs.aws.amazon.com/mediaconvert/latest/ug/iam-role.html',
        }),
    ),
    Settings: z.intersection(
      JobSettingsSchema,
      z.any().meta({ description: 'JobSettings contains all the transcode settings for a job.' }),
    ),
    SimulateReservedQueue: z
      .intersection(
        SimulateReservedQueueSchema,
        z
          .any()
          .meta({
            description:
              'Enable this setting when you run a test job to estimate how many reserved transcoding slots (RTS) you need. When this is enabled, MediaConvert runs your job from an on-demand queue with similar performance to what you will see with one RTS in a reserved queue. This setting is disabled by default.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        JobStatusSchema,
        z
          .any()
          .meta({
            description:
              "A job's status can be SUBMITTED, PROGRESSING, COMPLETE, CANCELED, or ERROR.",
          }),
      )
      .exactOptional(),
    StatusUpdateInterval: z
      .intersection(
        StatusUpdateIntervalSchema,
        z
          .any()
          .meta({
            description:
              'Specify how often MediaConvert sends STATUS_UPDATE events to Amazon CloudWatch Events. Set the interval, in seconds, between status updates. MediaConvert sends an update at this interval from the time the service begins processing your job to the time it completes the transcode or encounters an error.',
          }),
      )
      .exactOptional(),
    Timing: z
      .intersection(
        TimingSchema,
        z
          .any()
          .meta({
            description:
              'Information about when jobs are submitted, started, and finished is specified in Unix epoch format in seconds.',
          }),
      )
      .exactOptional(),
    UserMetadata: z
      .intersection(
        MapOfStringSchema,
        z
          .any()
          .meta({
            description:
              'User-defined metadata that you want to associate with an MediaConvert job. You specify metadata in key/value pairs.',
          }),
      )
      .exactOptional(),
    Warnings: z
      .intersection(
        ListOfWarningGroupSchema,
        z
          .any()
          .meta({
            description:
              'Contains any warning messages for the job. Use to help identify potential issues with your input, output, or job. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/warning_codes.html',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Each job converts an input file into an output file or files. For more information, see the User Guide at https://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html',
  })

export type JobSchema = z.infer<typeof JobSchema>

export const CreateJobResponseSchema = z.object({
  Job: z
    .intersection(
      JobSchema,
      z
        .any()
        .meta({
          description:
            'Each job converts an input file into an output file or files. For more information, see the User Guide at https://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html',
        }),
    )
    .exactOptional(),
})

export type CreateJobResponseSchema = z.infer<typeof CreateJobResponseSchema>

export const InputTemplateSchema = z
  .object({
    AudioSelectorGroups: z
      .intersection(
        MapOfAudioSelectorGroupSchema,
        z
          .any()
          .meta({
            description:
              "Use audio selector groups to combine multiple sidecar audio inputs so that you can assign them to a single output audio tab (AudioDescription). Note that, if you're working with embedded audio, it's simpler to assign multiple input tracks into a single audio selector rather than use an audio selector group.",
          }),
      )
      .exactOptional(),
    AudioSelectors: z
      .intersection(
        MapOfAudioSelectorSchema,
        z
          .any()
          .meta({
            description:
              'Use Audio selectors (AudioSelectors) to specify a track or set of tracks from the input that you will use in your outputs. You can use multiple Audio selectors per input.',
          }),
      )
      .exactOptional(),
    CaptionSelectors: z
      .intersection(
        MapOfCaptionSelectorSchema,
        z
          .any()
          .meta({
            description:
              'Use captions selectors to specify the captions data from your input that you use in your outputs. You can use up to 20 captions selectors per input.',
          }),
      )
      .exactOptional(),
    Crop: z
      .intersection(
        RectangleSchema,
        z
          .any()
          .meta({
            description:
              'Use Cropping selection (crop) to specify the video area that the service will include in the output video frame. If you specify a value here, it will override any value that you specify in the output setting Cropping selection (crop).',
          }),
      )
      .exactOptional(),
    DeblockFilter: z
      .intersection(
        InputDeblockFilterSchema,
        z
          .any()
          .meta({
            description:
              'Enable Deblock (InputDeblockFilter) to produce smoother motion in the output. Default is disabled. Only manually controllable for MPEG2 and uncompressed video inputs.',
          }),
      )
      .exactOptional(),
    DenoiseFilter: z
      .intersection(
        InputDenoiseFilterSchema,
        z
          .any()
          .meta({
            description:
              'Enable Denoise (InputDenoiseFilter) to filter noise from the input. Default is disabled. Only applicable to MPEG2, H.264, H.265, and uncompressed video inputs.',
          }),
      )
      .exactOptional(),
    DolbyVisionMetadataXml: z
      .intersection(
        StringMin14PatternS3XmlXMLHttpsXmlXMLSchema,
        z
          .any()
          .meta({
            description:
              'Use this setting only when your video source has Dolby Vision studio mastering metadata that is carried in a separate XML file. Specify the Amazon S3 location for the metadata XML file. MediaConvert uses this file to provide global and frame-level metadata for Dolby Vision preprocessing. When you specify a file here and your input also has interleaved global and frame level metadata, MediaConvert ignores the interleaved metadata and uses only the the metadata from this external XML file. Note that your IAM service role must grant MediaConvert read permissions to this file. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/iam-role.html.',
          }),
      )
      .exactOptional(),
    FilterEnable: z
      .intersection(
        InputFilterEnableSchema,
        z
          .any()
          .meta({
            description:
              'Specify how the transcoding service applies the denoise and deblock filters. You must also enable the filters separately, with Denoise (InputDenoiseFilter) and Deblock (InputDeblockFilter). * Auto - The transcoding service determines whether to apply filtering, depending on input type and quality. * Disable - The input is not filtered. This is true even if you use the API to enable them in (InputDeblockFilter) and (InputDeblockFilter). * Force - The input is filtered regardless of input type.',
          }),
      )
      .exactOptional(),
    FilterStrength: z
      .intersection(
        IntegerMin0Max5Schema,
        z
          .any()
          .meta({
            description:
              'Use Filter strength (FilterStrength) to adjust the magnitude the input filter settings (Deblock and Denoise). The range is 0 to 5. Default is 0.',
          }),
      )
      .exactOptional(),
    ImageInserter: z
      .intersection(
        ImageInserterSchema,
        z
          .any()
          .meta({
            description:
              'Enable the image inserter feature to include a graphic overlay on your video. Enable or disable this feature for each input individually. This setting is disabled by default.',
          }),
      )
      .exactOptional(),
    InputClippings: z
      .intersection(
        ListOfInputClippingSchema,
        z
          .any()
          .meta({
            description:
              '(InputClippings) contains sets of start and end times that together specify a portion of the input to be used in the outputs. If you provide only a start time, the clip will be the entire input from that point to the end. If you provide only an end time, it will be the entire input up to that point. When you specify more than one input clip, the transcoding service creates the job outputs by stringing the clips together in the order you specify them.',
          }),
      )
      .exactOptional(),
    InputScanType: z
      .intersection(
        InputScanTypeSchema,
        z
          .any()
          .meta({
            description:
              "When you have a progressive segmented frame (PsF) input, use this setting to flag the input as PsF. MediaConvert doesn't automatically detect PsF. Therefore, flagging your input as PsF results in better preservation of video quality when you do deinterlacing and frame rate conversion. If you don't specify, the default value is Auto (AUTO). Auto is the correct setting for all inputs that are not PsF. Don't set this value to PsF when your input is interlaced. Doing so creates horizontal interlacing artifacts.",
          }),
      )
      .exactOptional(),
    Position: z
      .intersection(
        RectangleSchema,
        z
          .any()
          .meta({
            description:
              'Use Selection placement (position) to define the video area in your output frame. The area outside of the rectangle that you specify here is black. If you specify a value here, it will override any value that you specify in the output setting Selection placement (position). If you specify a value here, this will override any AFD values in your input, even if you set Respond to AFD (RespondToAfd) to Respond (RESPOND). If you specify a value here, this will ignore anything that you specify for the setting Scaling Behavior (scalingBehavior).',
          }),
      )
      .exactOptional(),
    ProgramNumber: z
      .intersection(
        IntegerMin1Max2147483647Schema,
        z
          .any()
          .meta({
            description:
              "Use Program (programNumber) to select a specific program from within a multi-program transport stream. Note that Quad 4K is not currently supported. Default is the first program within the transport stream. If the program you specify doesn't exist, the transcoding service will use this default.",
          }),
      )
      .exactOptional(),
    PsiControl: z
      .intersection(
        InputPsiControlSchema,
        z
          .any()
          .meta({
            description:
              'Set PSI control (InputPsiControl) for transport stream inputs to specify which data the demux process to scans. * Ignore PSI - Scan all PIDs for audio and video. * Use PSI - Scan only PSI data.',
          }),
      )
      .exactOptional(),
    TimecodeSource: z
      .intersection(
        InputTimecodeSourceSchema,
        z
          .any()
          .meta({
            description:
              "Use this Timecode source setting, located under the input settings (InputTimecodeSource), to specify how the service counts input video frames. This input frame count affects only the behavior of features that apply to a single input at a time, such as input clipping and synchronizing some captions formats. Choose Embedded (EMBEDDED) to use the timecodes in your input video. Choose Start at zero (ZEROBASED) to start the first frame at zero. Choose Specified start (SPECIFIEDSTART) to start the first frame at the timecode that you specify in the setting Start timecode (timecodeStart). If you don't specify a value for Timecode source, the service will use Embedded by default. For more information about timecodes, see https://docs.aws.amazon.com/console/mediaconvert/timecode.",
          }),
      )
      .exactOptional(),
    TimecodeStart: z
      .intersection(
        StringMin11Max11Pattern01D20305D205DSchema,
        z
          .any()
          .meta({
            description:
              "Specify the timecode that you want the service to use for this input's initial frame. To use this setting, you must set the Timecode source setting, located under the input settings (InputTimecodeSource), to Specified start (SPECIFIEDSTART). For more information about timecodes, see https://docs.aws.amazon.com/console/mediaconvert/timecode.",
          }),
      )
      .exactOptional(),
    VideoSelector: z
      .intersection(
        VideoSelectorSchema,
        z
          .any()
          .meta({
            description:
              'Input video selectors contain the video settings for the input. Each of your inputs can have up to one video selector.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specified video input in a template.' })

export type InputTemplateSchema = z.infer<typeof InputTemplateSchema>

export const ListOfInputTemplateSchema = z.array(InputTemplateSchema)

export type ListOfInputTemplateSchema = z.infer<typeof ListOfInputTemplateSchema>

export const JobTemplateSettingsSchema = z
  .object({
    AdAvailOffset: z
      .intersection(
        IntegerMinNegative1000Max1000Schema,
        z
          .any()
          .meta({
            description:
              'When specified, this offset (in milliseconds) is added to the input Ad Avail PTS time.',
          }),
      )
      .exactOptional(),
    AvailBlanking: z
      .intersection(
        AvailBlankingSchema,
        z
          .any()
          .meta({
            description:
              'Settings for ad avail blanking. Video can be blanked or overlaid with an image, and audio muted during SCTE-35 triggered ad avails.',
          }),
      )
      .exactOptional(),
    Esam: z
      .intersection(
        EsamSettingsSchema,
        z
          .any()
          .meta({
            description:
              "Settings for Event Signaling And Messaging (ESAM). If you don't do ad insertion, you can ignore these settings.",
          }),
      )
      .exactOptional(),
    ExtendedDataServices: z
      .intersection(
        ExtendedDataServicesSchema,
        z
          .any()
          .meta({
            description:
              'If your source content has EIA-608 Line 21 Data Services, enable this feature to specify what MediaConvert does with the Extended Data Services (XDS) packets. You can choose to pass through XDS packets, or remove them from the output. For more information about XDS, see EIA-608 Line Data Services, section 9.5.1.5 05h Content Advisory.',
          }),
      )
      .exactOptional(),
    Inputs: z
      .intersection(
        ListOfInputTemplateSchema,
        z
          .any()
          .meta({
            description:
              'Use Inputs (inputs) to define the source file used in the transcode job. There can only be one input in a job template. Using the API, you can include multiple inputs when referencing a job template.',
          }),
      )
      .exactOptional(),
    KantarWatermark: z
      .intersection(
        KantarWatermarkSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Use these settings only when you use Kantar watermarking. Specify the values that MediaConvert uses to generate and place Kantar watermarks in your output audio. These settings apply to every output in your job. In addition to specifying these values, you also need to store your Kantar credentials in AWS Secrets Manager. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/kantar-watermarking.html.',
          }),
      )
      .exactOptional(),
    MotionImageInserter: z
      .intersection(
        MotionImageInserterSchema,
        z
          .any()
          .meta({
            description:
              'Overlay motion graphics on top of your video. The motion graphics that you specify here appear on all outputs in all output groups. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/motion-graphic-overlay.html.',
          }),
      )
      .exactOptional(),
    NielsenConfiguration: z
      .intersection(
        NielsenConfigurationSchema,
        z
          .any()
          .meta({
            description:
              "Settings for your Nielsen configuration. If you don't do Nielsen measurement and analytics, ignore these settings. When you enable Nielsen configuration (nielsenConfiguration), MediaConvert enables PCM to ID3 tagging for all outputs in the job. To enable Nielsen configuration programmatically, include an instance of nielsenConfiguration in your JSON job specification. Even if you don't include any children of nielsenConfiguration, you still enable the setting.",
          }),
      )
      .exactOptional(),
    NielsenNonLinearWatermark: z
      .intersection(
        NielsenNonLinearWatermarkSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Ignore these settings unless you are using Nielsen non-linear watermarking. Specify the values that MediaConvert uses to generate and place Nielsen watermarks in your output audio. In addition to specifying these values, you also need to set up your cloud TIC server. These settings apply to every output in your job. The MediaConvert implementation is currently with the following Nielsen versions: Nielsen Watermark SDK Version 5.2.1 Nielsen NLM Watermark Engine Version 1.2.7 Nielsen Watermark Authenticator [SID_TIC] Version [5.0.0]',
          }),
      )
      .exactOptional(),
    OutputGroups: z
      .intersection(
        ListOfOutputGroupSchema,
        z
          .any()
          .meta({
            description:
              '(OutputGroups) contains one group of settings for each set of outputs that share a common package type. All unpackaged files (MPEG-4, MPEG-2 TS, Quicktime, MXF, and no container) are grouped in a single output group as well. Required in (OutputGroups) is a group of settings that apply to the whole group. This required object depends on the value you set for (Type) under (OutputGroups)>(OutputGroupSettings). Type, settings object pairs are as follows. * FILE_GROUP_SETTINGS, FileGroupSettings * HLS_GROUP_SETTINGS, HlsGroupSettings * DASH_ISO_GROUP_SETTINGS, DashIsoGroupSettings * MS_SMOOTH_GROUP_SETTINGS, MsSmoothGroupSettings * CMAF_GROUP_SETTINGS, CmafGroupSettings',
          }),
      )
      .exactOptional(),
    TimecodeConfig: z
      .intersection(
        TimecodeConfigSchema,
        z
          .any()
          .meta({
            description:
              "These settings control how the service handles timecodes throughout the job. These settings don't affect input clipping.",
          }),
      )
      .exactOptional(),
    TimedMetadataInsertion: z
      .intersection(
        TimedMetadataInsertionSchema,
        z
          .any()
          .meta({
            description:
              'Insert user-defined custom ID3 metadata (id3) at timecodes (timecode) that you specify. In each output that you want to include this metadata, you must set ID3 metadata (timedMetadata) to Passthrough (PASSTHROUGH).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'JobTemplateSettings contains all the transcode settings saved in the template that will be applied to jobs created from it.',
  })

export type JobTemplateSettingsSchema = z.infer<typeof JobTemplateSettingsSchema>

export const TypeSchema = z.enum(['SYSTEM', 'CUSTOM'])

export type TypeSchema = z.infer<typeof TypeSchema>

export const JobTemplateSchema = z
  .object({
    AccelerationSettings: z
      .intersection(
        AccelerationSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Accelerated transcoding can significantly speed up jobs with long, visually complex content.',
          }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'An identifier for this resource that is unique within all of AWS.',
          }),
      )
      .exactOptional(),
    Category: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'An optional category you create to organize your job templates.' }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        TimestampUnixSchema,
        z.any().meta({ description: 'The timestamp in epoch seconds for Job template creation.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'An optional description you create for each job template.' }),
      )
      .exactOptional(),
    HopDestinations: z
      .intersection(
        ListOfHopDestinationSchema,
        z.any().meta({ description: 'Optional list of hop destinations.' }),
      )
      .exactOptional(),
    LastUpdated: z
      .intersection(
        TimestampUnixSchema,
        z
          .any()
          .meta({
            description: 'The timestamp in epoch seconds when the Job template was last updated.',
          }),
      )
      .exactOptional(),
    Name: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A name you create for each job template. Each name must be unique within your account.',
        }),
    ),
    Priority: z
      .intersection(
        IntegerMinNegative50Max50Schema,
        z.any().meta({ description: 'Relative priority on the job.' }),
      )
      .exactOptional(),
    Queue: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "Optional. The queue that jobs created from this template are assigned to. If you don't specify this, jobs will go to the default queue.",
          }),
      )
      .exactOptional(),
    Settings: z.intersection(
      JobTemplateSettingsSchema,
      z
        .any()
        .meta({
          description:
            'JobTemplateSettings contains all the transcode settings saved in the template that will be applied to jobs created from it.',
        }),
    ),
    StatusUpdateInterval: z
      .intersection(
        StatusUpdateIntervalSchema,
        z
          .any()
          .meta({
            description:
              'Specify how often MediaConvert sends STATUS_UPDATE events to Amazon CloudWatch Events. Set the interval, in seconds, between status updates. MediaConvert sends an update at this interval from the time the service begins processing your job to the time it completes the transcode or encounters an error.',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        TypeSchema,
        z
          .any()
          .meta({
            description:
              "A job template can be of two types: system or custom. System or built-in job templates can't be modified or deleted by the user.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A job template is a pre-made set of encoding instructions that you can use to quickly create a job.',
  })

export type JobTemplateSchema = z.infer<typeof JobTemplateSchema>

export const CreateJobTemplateResponseSchema = z.object({
  JobTemplate: z
    .intersection(
      JobTemplateSchema,
      z
        .any()
        .meta({
          description:
            'A job template is a pre-made set of encoding instructions that you can use to quickly create a job.',
        }),
    )
    .exactOptional(),
})

export type CreateJobTemplateResponseSchema = z.infer<typeof CreateJobTemplateResponseSchema>

export const CaptionDescriptionPresetSchema = z
  .object({
    CustomLanguageCode: z
      .intersection(
        StringPatternAZaZ23AZaZSchema,
        z
          .any()
          .meta({
            description:
              'Specify the language for this captions output track. For most captions output formats, the encoder puts this language information in the output captions metadata. If your output captions format is DVB-Sub or Burn in, the encoder uses this language information when automatically selecting the font script for rendering the captions text. For all outputs, you can use an ISO 639-2 or ISO 639-3 code. For streaming outputs, you can also use any other code in the full RFC-5646 specification. Streaming outputs are those that are in one of the following output groups: CMAF, DASH ISO, Apple HLS, or Microsoft Smooth Streaming.',
          }),
      )
      .exactOptional(),
    DestinationSettings: z
      .intersection(
        CaptionDestinationSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings related to one captions tab on the MediaConvert console. In your job JSON, an instance of captions DestinationSettings is equivalent to one captions tab in the console. Usually, one captions tab corresponds to one output captions track. Depending on your output captions format, one tab might correspond to a set of output captions tracks. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/including-captions.html.',
          }),
      )
      .exactOptional(),
    LanguageCode: z
      .intersection(
        LanguageCodeSchema,
        z
          .any()
          .meta({
            description:
              'Specify the language of this captions output track. For most captions output formats, the encoder puts this language information in the output captions metadata. If your output captions format is DVB-Sub or Burn in, the encoder uses this language information to choose the font language for rendering the captions text.',
          }),
      )
      .exactOptional(),
    LanguageDescription: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specify a label for this set of output captions. For example, "English", "Director commentary", or "track_2". For streaming outputs, MediaConvert passes this information into destination manifests for display on the end-viewer\'s player device. For outputs in other output groups, the service ignores this setting.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Caption Description for preset' })

export type CaptionDescriptionPresetSchema = z.infer<typeof CaptionDescriptionPresetSchema>

export const ListOfCaptionDescriptionPresetSchema = z.array(CaptionDescriptionPresetSchema)

export type ListOfCaptionDescriptionPresetSchema = z.infer<
  typeof ListOfCaptionDescriptionPresetSchema
>

export const PresetSettingsSchema = z
  .object({
    AudioDescriptions: z
      .intersection(
        ListOfAudioDescriptionSchema,
        z
          .any()
          .meta({
            description:
              '(AudioDescriptions) contains groups of audio encoding settings organized by audio codec. Include one instance of (AudioDescriptions) per output. (AudioDescriptions) can contain multiple groups of encoding settings.',
          }),
      )
      .exactOptional(),
    CaptionDescriptions: z
      .intersection(
        ListOfCaptionDescriptionPresetSchema,
        z
          .any()
          .meta({
            description:
              'This object holds groups of settings related to captions for one output. For each output that has captions, include one instance of CaptionDescriptions.',
          }),
      )
      .exactOptional(),
    ContainerSettings: z
      .intersection(
        ContainerSettingsSchema,
        z.any().meta({ description: 'Container specific settings.' }),
      )
      .exactOptional(),
    VideoDescription: z
      .intersection(
        VideoDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'VideoDescription contains a group of video encoding settings. The specific video settings depend on the video codec that you choose for the property codec. Include one instance of VideoDescription per output.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Settings for preset' })

export type PresetSettingsSchema = z.infer<typeof PresetSettingsSchema>

export const PresetSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'An identifier for this resource that is unique within all of AWS.',
          }),
      )
      .exactOptional(),
    Category: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'An optional category you create to organize your presets.' }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        TimestampUnixSchema,
        z.any().meta({ description: 'The timestamp in epoch seconds for preset creation.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'An optional description you create for each preset.' }),
      )
      .exactOptional(),
    LastUpdated: z
      .intersection(
        TimestampUnixSchema,
        z
          .any()
          .meta({
            description: 'The timestamp in epoch seconds when the preset was last updated.',
          }),
      )
      .exactOptional(),
    Name: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A name you create for each preset. Each name must be unique within your account.',
        }),
    ),
    Settings: z.intersection(
      PresetSettingsSchema,
      z.any().meta({ description: 'Settings for preset' }),
    ),
    Type: z
      .intersection(
        TypeSchema,
        z
          .any()
          .meta({
            description:
              "A preset can be of two types: system or custom. System or built-in preset can't be modified or deleted by the user.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A preset is a collection of preconfigured media conversion settings that you want MediaConvert to apply to the output during the conversion process.',
  })

export type PresetSchema = z.infer<typeof PresetSchema>

export const CreatePresetResponseSchema = z.object({
  Preset: z
    .intersection(
      PresetSchema,
      z
        .any()
        .meta({
          description:
            'A preset is a collection of preconfigured media conversion settings that you want MediaConvert to apply to the output during the conversion process.',
        }),
    )
    .exactOptional(),
})

export type CreatePresetResponseSchema = z.infer<typeof CreatePresetResponseSchema>

export const PricingPlanSchema = z
  .enum(['ON_DEMAND', 'RESERVED'])
  .meta({
    description:
      'Specifies whether the pricing plan for the queue is on-demand or reserved. For on-demand, you pay per minute, billed in increments of .01 minute. For reserved, you pay for the transcoding capacity of the entire queue, regardless of how much or how little you use it. Reserved pricing requires a 12-month commitment.',
  })

export type PricingPlanSchema = z.infer<typeof PricingPlanSchema>

export const CommitmentSchema = z
  .literal('ONE_YEAR')
  .meta({ description: 'The length of the term of your reserved queue pricing plan commitment.' })

export type CommitmentSchema = z.infer<typeof CommitmentSchema>

export const RenewalTypeSchema = z
  .enum(['AUTO_RENEW', 'EXPIRE'])
  .meta({
    description:
      'Specifies whether the term of your reserved queue pricing plan is automatically extended (AUTO_RENEW) or expires (EXPIRE) at the end of the term.',
  })

export type RenewalTypeSchema = z.infer<typeof RenewalTypeSchema>

export const ReservationPlanStatusSchema = z
  .enum(['ACTIVE', 'EXPIRED'])
  .meta({
    description: 'Specifies whether the pricing plan for your reserved queue is ACTIVE or EXPIRED.',
  })

export type ReservationPlanStatusSchema = z.infer<typeof ReservationPlanStatusSchema>

export const ReservationPlanSchema = z
  .object({
    Commitment: z
      .intersection(
        CommitmentSchema,
        z
          .any()
          .meta({
            description: 'The length of the term of your reserved queue pricing plan commitment.',
          }),
      )
      .exactOptional(),
    ExpiresAt: z
      .intersection(
        TimestampUnixSchema,
        z
          .any()
          .meta({
            description:
              'The timestamp in epoch seconds for when the current pricing plan term for this reserved queue expires.',
          }),
      )
      .exactOptional(),
    PurchasedAt: z
      .intersection(
        TimestampUnixSchema,
        z
          .any()
          .meta({
            description:
              'The timestamp in epoch seconds for when you set up the current pricing plan for this reserved queue.',
          }),
      )
      .exactOptional(),
    RenewalType: z
      .intersection(
        RenewalTypeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the term of your reserved queue pricing plan is automatically extended (AUTO_RENEW) or expires (EXPIRE) at the end of the term.',
          }),
      )
      .exactOptional(),
    ReservedSlots: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the number of reserved transcode slots (RTS) for this queue. The number of RTS determines how many jobs the queue can process in parallel; each RTS can process one job at a time. When you increase this number, you extend your existing commitment with a new 12-month commitment for a larger number of RTS. The new commitment begins when you purchase the additional capacity. You can't decrease the number of RTS in your reserved queue.",
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ReservationPlanStatusSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the pricing plan for your reserved queue is ACTIVE or EXPIRED.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Details about the pricing plan for your reserved queue. Required for reserved queues and not applicable to on-demand queues.',
  })

export type ReservationPlanSchema = z.infer<typeof ReservationPlanSchema>

export const QueueStatusSchema = z
  .enum(['ACTIVE', 'PAUSED'])
  .meta({
    description:
      "Queues can be ACTIVE or PAUSED. If you pause a queue, jobs in that queue won't begin. Jobs that are running when you pause a queue continue to run until they finish or result in an error.",
  })

export type QueueStatusSchema = z.infer<typeof QueueStatusSchema>

export const QueueSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'An identifier for this resource that is unique within all of AWS.',
          }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        TimestampUnixSchema,
        z
          .any()
          .meta({ description: 'The timestamp in epoch seconds for when you created the queue.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'An optional description that you create for each queue.' }),
      )
      .exactOptional(),
    LastUpdated: z
      .intersection(
        TimestampUnixSchema,
        z
          .any()
          .meta({
            description:
              'The timestamp in epoch seconds for when you most recently updated the queue.',
          }),
      )
      .exactOptional(),
    Name: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A name that you create for each queue. Each name must be unique within your account.',
        }),
    ),
    PricingPlan: z
      .intersection(
        PricingPlanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the pricing plan for the queue is on-demand or reserved. For on-demand, you pay per minute, billed in increments of .01 minute. For reserved, you pay for the transcoding capacity of the entire queue, regardless of how much or how little you use it. Reserved pricing requires a 12-month commitment.',
          }),
      )
      .exactOptional(),
    ProgressingJobsCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The estimated number of jobs with a PROGRESSING status.' }),
      )
      .exactOptional(),
    ReservationPlan: z
      .intersection(
        ReservationPlanSchema,
        z
          .any()
          .meta({
            description:
              'Details about the pricing plan for your reserved queue. Required for reserved queues and not applicable to on-demand queues.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        QueueStatusSchema,
        z
          .any()
          .meta({
            description:
              "Queues can be ACTIVE or PAUSED. If you pause a queue, the service won't begin processing jobs in that queue. Jobs that are running when you pause the queue continue to run until they finish or result in an error.",
          }),
      )
      .exactOptional(),
    SubmittedJobsCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The estimated number of jobs with a SUBMITTED status.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        TypeSchema,
        z
          .any()
          .meta({
            description:
              "Specifies whether this on-demand queue is system or custom. System queues are built in. You can't modify or delete system queues. You can create and modify custom queues.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "You can use queues to manage the resources that are available to your AWS account for running multiple transcoding jobs at the same time. If you don't specify a queue, the service sends all jobs through the default queue. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/working-with-queues.html.",
  })

export type QueueSchema = z.infer<typeof QueueSchema>

export const CreateQueueResponseSchema = z.object({
  Queue: z
    .intersection(
      QueueSchema,
      z
        .any()
        .meta({
          description:
            "You can use queues to manage the resources that are available to your AWS account for running multiple transcoding jobs at the same time. If you don't specify a queue, the service sends all jobs through the default queue. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/working-with-queues.html.",
        }),
    )
    .exactOptional(),
})

export type CreateQueueResponseSchema = z.infer<typeof CreateQueueResponseSchema>

export const DeleteJobTemplateResponseSchema = z.object({})

export type DeleteJobTemplateResponseSchema = z.infer<typeof DeleteJobTemplateResponseSchema>

export const DeletePolicyResponseSchema = z.object({})

export type DeletePolicyResponseSchema = z.infer<typeof DeletePolicyResponseSchema>

export const DeletePresetResponseSchema = z.object({})

export type DeletePresetResponseSchema = z.infer<typeof DeletePresetResponseSchema>

export const DeleteQueueResponseSchema = z.object({})

export type DeleteQueueResponseSchema = z.infer<typeof DeleteQueueResponseSchema>

export const EndpointSchema = z
  .object({
    Url: z
      .intersection(StringSchema, z.any().meta({ description: 'URL of endpoint' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes an account-specific API endpoint.' })

export type EndpointSchema = z.infer<typeof EndpointSchema>

export const ListOfEndpointSchema = z.array(EndpointSchema)

export type ListOfEndpointSchema = z.infer<typeof ListOfEndpointSchema>

export const DescribeEndpointsResponseSchema = z.object({
  Endpoints: z
    .intersection(ListOfEndpointSchema, z.any().meta({ description: 'List of endpoints' }))
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Use this string to request the next batch of endpoints.' }),
    )
    .exactOptional(),
})

export type DescribeEndpointsResponseSchema = z.infer<typeof DescribeEndpointsResponseSchema>

export const DisassociateCertificateResponseSchema = z.object({})

export type DisassociateCertificateResponseSchema = z.infer<
  typeof DisassociateCertificateResponseSchema
>

export const GetJobResponseSchema = z.object({
  Job: z
    .intersection(
      JobSchema,
      z
        .any()
        .meta({
          description:
            'Each job converts an input file into an output file or files. For more information, see the User Guide at https://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html',
        }),
    )
    .exactOptional(),
})

export type GetJobResponseSchema = z.infer<typeof GetJobResponseSchema>

export const GetJobTemplateResponseSchema = z.object({
  JobTemplate: z
    .intersection(
      JobTemplateSchema,
      z
        .any()
        .meta({
          description:
            'A job template is a pre-made set of encoding instructions that you can use to quickly create a job.',
        }),
    )
    .exactOptional(),
})

export type GetJobTemplateResponseSchema = z.infer<typeof GetJobTemplateResponseSchema>

export const InputPolicySchema = z
  .enum(['ALLOWED', 'DISALLOWED'])
  .meta({
    description:
      'An input policy allows or disallows a job you submit to run based on the conditions that you specify.',
  })

export type InputPolicySchema = z.infer<typeof InputPolicySchema>

export const PolicySchema = z
  .object({
    HttpInputs: z
      .intersection(
        InputPolicySchema,
        z.any().meta({ description: 'Allow or disallow jobs that specify HTTP inputs.' }),
      )
      .exactOptional(),
    HttpsInputs: z
      .intersection(
        InputPolicySchema,
        z.any().meta({ description: 'Allow or disallow jobs that specify HTTPS inputs.' }),
      )
      .exactOptional(),
    S3Inputs: z
      .intersection(
        InputPolicySchema,
        z.any().meta({ description: 'Allow or disallow jobs that specify Amazon S3 inputs.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A policy configures behavior that you allow or disallow for your account. For information about MediaConvert policies, see the user guide at http://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html',
  })

export type PolicySchema = z.infer<typeof PolicySchema>

export const GetPolicyResponseSchema = z.object({
  Policy: z
    .intersection(
      PolicySchema,
      z
        .any()
        .meta({
          description:
            'A policy configures behavior that you allow or disallow for your account. For information about MediaConvert policies, see the user guide at http://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html',
        }),
    )
    .exactOptional(),
})

export type GetPolicyResponseSchema = z.infer<typeof GetPolicyResponseSchema>

export const GetPresetResponseSchema = z.object({
  Preset: z
    .intersection(
      PresetSchema,
      z
        .any()
        .meta({
          description:
            'A preset is a collection of preconfigured media conversion settings that you want MediaConvert to apply to the output during the conversion process.',
        }),
    )
    .exactOptional(),
})

export type GetPresetResponseSchema = z.infer<typeof GetPresetResponseSchema>

export const GetQueueResponseSchema = z.object({
  Queue: z
    .intersection(
      QueueSchema,
      z
        .any()
        .meta({
          description:
            "You can use queues to manage the resources that are available to your AWS account for running multiple transcoding jobs at the same time. If you don't specify a queue, the service sends all jobs through the default queue. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/working-with-queues.html.",
        }),
    )
    .exactOptional(),
})

export type GetQueueResponseSchema = z.infer<typeof GetQueueResponseSchema>

export const ListOfJobTemplateSchema = z.array(JobTemplateSchema)

export type ListOfJobTemplateSchema = z.infer<typeof ListOfJobTemplateSchema>

export const ListJobTemplatesResponseSchema = z.object({
  JobTemplates: z
    .intersection(ListOfJobTemplateSchema, z.any().meta({ description: 'List of Job templates.' }))
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Use this string to request the next batch of job templates.' }),
    )
    .exactOptional(),
})

export type ListJobTemplatesResponseSchema = z.infer<typeof ListJobTemplatesResponseSchema>

export const ListOfJobSchema = z.array(JobSchema)

export type ListOfJobSchema = z.infer<typeof ListOfJobSchema>

export const ListJobsResponseSchema = z.object({
  Jobs: z
    .intersection(ListOfJobSchema, z.any().meta({ description: 'List of jobs' }))
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Use this string to request the next batch of jobs.' }),
    )
    .exactOptional(),
})

export type ListJobsResponseSchema = z.infer<typeof ListJobsResponseSchema>

export const ListOfPresetSchema = z.array(PresetSchema)

export type ListOfPresetSchema = z.infer<typeof ListOfPresetSchema>

export const ListPresetsResponseSchema = z.object({
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Use this string to request the next batch of presets.' }),
    )
    .exactOptional(),
  Presets: z
    .intersection(ListOfPresetSchema, z.any().meta({ description: 'List of presets' }))
    .exactOptional(),
})

export type ListPresetsResponseSchema = z.infer<typeof ListPresetsResponseSchema>

export const ListOfQueueSchema = z.array(QueueSchema)

export type ListOfQueueSchema = z.infer<typeof ListOfQueueSchema>

export const ListQueuesResponseSchema = z.object({
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Use this string to request the next batch of queues.' }),
    )
    .exactOptional(),
  Queues: z
    .intersection(ListOfQueueSchema, z.any().meta({ description: 'List of queues.' }))
    .exactOptional(),
})

export type ListQueuesResponseSchema = z.infer<typeof ListQueuesResponseSchema>

export const ResourceTagsSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(MapOfStringSchema, z.any().meta({ description: 'The tags for the resource.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'The Amazon Resource Name (ARN) and tags for an AWS Elemental MediaConvert resource.',
  })

export type ResourceTagsSchema = z.infer<typeof ResourceTagsSchema>

export const ListTagsForResourceResponseSchema = z.object({
  ResourceTags: z
    .intersection(
      ResourceTagsSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) and tags for an AWS Elemental MediaConvert resource.',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponseSchema = z.infer<typeof ListTagsForResourceResponseSchema>

export const PutPolicyResponseSchema = z.object({
  Policy: z
    .intersection(
      PolicySchema,
      z
        .any()
        .meta({
          description:
            'A policy configures behavior that you allow or disallow for your account. For information about MediaConvert policies, see the user guide at http://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html',
        }),
    )
    .exactOptional(),
})

export type PutPolicyResponseSchema = z.infer<typeof PutPolicyResponseSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponseSchema = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponseSchema = z.infer<typeof UntagResourceResponseSchema>

export const UpdateJobTemplateResponseSchema = z.object({
  JobTemplate: z
    .intersection(
      JobTemplateSchema,
      z
        .any()
        .meta({
          description:
            'A job template is a pre-made set of encoding instructions that you can use to quickly create a job.',
        }),
    )
    .exactOptional(),
})

export type UpdateJobTemplateResponseSchema = z.infer<typeof UpdateJobTemplateResponseSchema>

export const UpdatePresetResponseSchema = z.object({
  Preset: z
    .intersection(
      PresetSchema,
      z
        .any()
        .meta({
          description:
            'A preset is a collection of preconfigured media conversion settings that you want MediaConvert to apply to the output during the conversion process.',
        }),
    )
    .exactOptional(),
})

export type UpdatePresetResponseSchema = z.infer<typeof UpdatePresetResponseSchema>

export const UpdateQueueResponseSchema = z.object({
  Queue: z
    .intersection(
      QueueSchema,
      z
        .any()
        .meta({
          description:
            "You can use queues to manage the resources that are available to your AWS account for running multiple transcoding jobs at the same time. If you don't specify a queue, the service sends all jobs through the default queue. For more information, see https://docs.aws.amazon.com/mediaconvert/latest/ug/working-with-queues.html.",
        }),
    )
    .exactOptional(),
})

export type UpdateQueueResponseSchema = z.infer<typeof UpdateQueueResponseSchema>

export const AssociateCertificateRequestSchema = z.object({
  Arn: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the ACM certificate that you want to associate with your MediaConvert resource.',
      }),
  ),
})

export type AssociateCertificateRequestSchema = z.infer<typeof AssociateCertificateRequestSchema>

export const CancelJobRequestSchema = z.object({})

export type CancelJobRequestSchema = z.infer<typeof CancelJobRequestSchema>

export const CreateJobRequestSchema = z.object({
  AccelerationSettings: z
    .intersection(
      AccelerationSettingsSchema,
      z
        .any()
        .meta({
          description:
            'Optional. Accelerated transcoding can significantly speed up jobs with long, visually complex content. Outputs that use this feature incur pro-tier pricing. For information about feature limitations, see the AWS Elemental MediaConvert User Guide.',
        }),
    )
    .exactOptional(),
  BillingTagsSource: z
    .intersection(
      BillingTagsSourceSchema,
      z
        .any()
        .meta({
          description:
            "Optional. Choose a tag type that AWS Billing and Cost Management will use to sort your AWS Elemental MediaConvert costs on any billing report that you set up. Any transcoding outputs that don't have an associated tag will appear in your billing report unsorted. If you don't choose a valid value for this field, your job outputs will appear on the billing report unsorted.",
        }),
    )
    .exactOptional(),
  ClientRequestToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Prevent duplicate jobs from being created and ensure idempotency for your requests. A client request token can be any string that includes up to 64 ASCII characters. If you reuse a client request token within one minute of a successful request, the API returns the job details of the original request instead. For more information see https://docs.aws.amazon.com/mediaconvert/latest/apireference/idempotency.html.',
        }),
    )
    .exactOptional(),
  HopDestinations: z
    .intersection(
      ListOfHopDestinationSchema,
      z
        .any()
        .meta({
          description:
            'Optional. Use queue hopping to avoid overly long waits in the backlog of the queue that you submit your job to. Specify an alternate queue and the maximum time that your job will wait in the initial queue before hopping. For more information about this feature, see the AWS Elemental MediaConvert User Guide.',
        }),
    )
    .exactOptional(),
  JobTemplate: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Optional. When you create a job, you can either specify a job template or specify the transcoding settings individually.',
        }),
    )
    .exactOptional(),
  Priority: z
    .intersection(
      IntegerMinNegative50Max50Schema,
      z
        .any()
        .meta({
          description:
            "Optional. Specify the relative priority for this job. In any given queue, the service begins processing the job with the highest value first. When more than one job has the same priority, the service begins processing the job that you submitted first. If you don't specify a priority, the service uses the default value 0.",
        }),
    )
    .exactOptional(),
  Queue: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "Optional. When you create a job, you can specify a queue to send it to. If you don't specify, the job will go to the default queue. For more about queues, see the User Guide topic at https://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html.",
        }),
    )
    .exactOptional(),
  Role: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'Required. The IAM role you use for creating this job. For details about permissions, see the User Guide topic at the User Guide at https://docs.aws.amazon.com/mediaconvert/latest/ug/iam-role.html.',
      }),
  ),
  Settings: z.intersection(
    JobSettingsSchema,
    z.any().meta({ description: 'JobSettings contains all the transcode settings for a job.' }),
  ),
  SimulateReservedQueue: z
    .intersection(
      SimulateReservedQueueSchema,
      z
        .any()
        .meta({
          description:
            'Optional. Enable this setting when you run a test job to estimate how many reserved transcoding slots (RTS) you need. When this is enabled, MediaConvert runs your job from an on-demand queue with similar performance to what you will see with one RTS in a reserved queue. This setting is disabled by default.',
        }),
    )
    .exactOptional(),
  StatusUpdateInterval: z
    .intersection(
      StatusUpdateIntervalSchema,
      z
        .any()
        .meta({
          description:
            'Optional. Specify how often MediaConvert sends STATUS_UPDATE events to Amazon CloudWatch Events. Set the interval, in seconds, between status updates. MediaConvert sends an update at this interval from the time the service begins processing your job to the time it completes the transcode or encounters an error.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      MapOfStringSchema,
      z
        .any()
        .meta({
          description:
            'Optional. The tags that you want to add to the resource. You can tag resources with a key-value pair or with only a key.  Use standard AWS tags on your job for automatic integration with AWS services and for custom integrations and workflows.',
        }),
    )
    .exactOptional(),
  UserMetadata: z
    .intersection(
      MapOfStringSchema,
      z
        .any()
        .meta({
          description:
            'Optional. User-defined metadata that you want to associate with an MediaConvert job. You specify metadata in key/value pairs.  Use only for existing integrations or workflows that rely on job metadata tags. Otherwise, we recommend that you use standard AWS tags.',
        }),
    )
    .exactOptional(),
})

export type CreateJobRequestSchema = z.infer<typeof CreateJobRequestSchema>

export const CreateJobTemplateRequestSchema = z.object({
  AccelerationSettings: z
    .intersection(
      AccelerationSettingsSchema,
      z
        .any()
        .meta({
          description:
            'Accelerated transcoding can significantly speed up jobs with long, visually complex content. Outputs that use this feature incur pro-tier pricing. For information about feature limitations, see the AWS Elemental MediaConvert User Guide.',
        }),
    )
    .exactOptional(),
  Category: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Optional. A category for the job template you are creating' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'Optional. A description of the job template you are creating.' }),
    )
    .exactOptional(),
  HopDestinations: z
    .intersection(
      ListOfHopDestinationSchema,
      z
        .any()
        .meta({
          description:
            'Optional. Use queue hopping to avoid overly long waits in the backlog of the queue that you submit your job to. Specify an alternate queue and the maximum time that your job will wait in the initial queue before hopping. For more information about this feature, see the AWS Elemental MediaConvert User Guide.',
        }),
    )
    .exactOptional(),
  Name: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The name of the job template you are creating.' }),
  ),
  Priority: z
    .intersection(
      IntegerMinNegative50Max50Schema,
      z
        .any()
        .meta({
          description:
            "Specify the relative priority for this job. In any given queue, the service begins processing the job with the highest value first. When more than one job has the same priority, the service begins processing the job that you submitted first. If you don't specify a priority, the service uses the default value 0.",
        }),
    )
    .exactOptional(),
  Queue: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "Optional. The queue that jobs created from this template are assigned to. If you don't specify this, jobs will go to the default queue.",
        }),
    )
    .exactOptional(),
  Settings: z.intersection(
    JobTemplateSettingsSchema,
    z
      .any()
      .meta({
        description:
          'JobTemplateSettings contains all the transcode settings saved in the template that will be applied to jobs created from it.',
      }),
  ),
  StatusUpdateInterval: z
    .intersection(
      StatusUpdateIntervalSchema,
      z
        .any()
        .meta({
          description:
            'Specify how often MediaConvert sends STATUS_UPDATE events to Amazon CloudWatch Events. Set the interval, in seconds, between status updates. MediaConvert sends an update at this interval from the time the service begins processing your job to the time it completes the transcode or encounters an error.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      MapOfStringSchema,
      z
        .any()
        .meta({
          description:
            'The tags that you want to add to the resource. You can tag resources with a key-value pair or with only a key.',
        }),
    )
    .exactOptional(),
})

export type CreateJobTemplateRequestSchema = z.infer<typeof CreateJobTemplateRequestSchema>

export const CreatePresetRequestSchema = z.object({
  Category: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Optional. A category for the preset you are creating.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Optional. A description of the preset you are creating.' }),
    )
    .exactOptional(),
  Name: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The name of the preset you are creating.' }),
  ),
  Settings: z.intersection(
    PresetSettingsSchema,
    z.any().meta({ description: 'Settings for preset' }),
  ),
  Tags: z
    .intersection(
      MapOfStringSchema,
      z
        .any()
        .meta({
          description:
            'The tags that you want to add to the resource. You can tag resources with a key-value pair or with only a key.',
        }),
    )
    .exactOptional(),
})

export type CreatePresetRequestSchema = z.infer<typeof CreatePresetRequestSchema>

export const ReservationPlanSettingsSchema = z
  .object({
    Commitment: z.intersection(
      CommitmentSchema,
      z
        .any()
        .meta({
          description: 'The length of the term of your reserved queue pricing plan commitment.',
        }),
    ),
    RenewalType: z.intersection(
      RenewalTypeSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether the term of your reserved queue pricing plan is automatically extended (AUTO_RENEW) or expires (EXPIRE) at the end of the term. When your term is auto renewed, you extend your commitment by 12 months from the auto renew date. You can cancel this commitment.',
        }),
    ),
    ReservedSlots: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            "Specifies the number of reserved transcode slots (RTS) for this queue. The number of RTS determines how many jobs the queue can process in parallel; each RTS can process one job at a time. You can't decrease the number of RTS in your reserved queue. You can increase the number of RTS by extending your existing commitment with a new 12-month commitment for the larger number. The new commitment begins when you purchase the additional capacity. You can't cancel your commitment or revert to your original commitment after you increase the capacity.",
        }),
    ),
  })
  .meta({
    description:
      'Details about the pricing plan for your reserved queue. Required for reserved queues and not applicable to on-demand queues.',
  })

export type ReservationPlanSettingsSchema = z.infer<typeof ReservationPlanSettingsSchema>

export const CreateQueueRequestSchema = z.object({
  Description: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'Optional. A description of the queue that you are creating.' }),
    )
    .exactOptional(),
  Name: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The name of the queue that you are creating.' }),
  ),
  PricingPlan: z
    .intersection(
      PricingPlanSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether the pricing plan for the queue is on-demand or reserved. For on-demand, you pay per minute, billed in increments of .01 minute. For reserved, you pay for the transcoding capacity of the entire queue, regardless of how much or how little you use it. Reserved pricing requires a 12-month commitment. When you use the API to create a queue, the default is on-demand.',
        }),
    )
    .exactOptional(),
  ReservationPlanSettings: z
    .intersection(
      ReservationPlanSettingsSchema,
      z
        .any()
        .meta({
          description:
            'Details about the pricing plan for your reserved queue. Required for reserved queues and not applicable to on-demand queues.',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      QueueStatusSchema,
      z
        .any()
        .meta({
          description:
            "Initial state of the queue. If you create a paused queue, then jobs in that queue won't begin.",
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      MapOfStringSchema,
      z
        .any()
        .meta({
          description:
            'The tags that you want to add to the resource. You can tag resources with a key-value pair or with only a key.',
        }),
    )
    .exactOptional(),
})

export type CreateQueueRequestSchema = z.infer<typeof CreateQueueRequestSchema>

export const DeleteJobTemplateRequestSchema = z.object({})

export type DeleteJobTemplateRequestSchema = z.infer<typeof DeleteJobTemplateRequestSchema>

export const DeletePolicyRequestSchema = z.object({})

export type DeletePolicyRequestSchema = z.infer<typeof DeletePolicyRequestSchema>

export const DeletePresetRequestSchema = z.object({})

export type DeletePresetRequestSchema = z.infer<typeof DeletePresetRequestSchema>

export const DeleteQueueRequestSchema = z.object({})

export type DeleteQueueRequestSchema = z.infer<typeof DeleteQueueRequestSchema>

export const DescribeEndpointsModeSchema = z
  .enum(['DEFAULT', 'GET_ONLY'])
  .meta({
    description:
      "Optional field, defaults to DEFAULT. Specify DEFAULT for this operation to return your endpoints if any exist, or to create an endpoint for you and return it if one doesn't already exist. Specify GET_ONLY to return your endpoints if any exist, or an empty list if none exist.",
  })

export type DescribeEndpointsModeSchema = z.infer<typeof DescribeEndpointsModeSchema>

export const DescribeEndpointsRequestSchema = z
  .object({
    MaxResults: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Optional. Max number of endpoints, up to twenty, that will be returned at one time.',
          }),
      )
      .exactOptional(),
    Mode: z
      .intersection(
        DescribeEndpointsModeSchema,
        z
          .any()
          .meta({
            description:
              "Optional field, defaults to DEFAULT. Specify DEFAULT for this operation to return your endpoints if any exist, or to create an endpoint for you and return it if one doesn't already exist. Specify GET_ONLY to return your endpoints if any exist, or an empty list if none exist.",
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Use this string, provided with the response to a previous request, to request the next batch of endpoints.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'DescribeEndpointsRequest' })

export type DescribeEndpointsRequestSchema = z.infer<typeof DescribeEndpointsRequestSchema>

export const DisassociateCertificateRequestSchema = z.object({})

export type DisassociateCertificateRequestSchema = z.infer<
  typeof DisassociateCertificateRequestSchema
>

export const GetJobRequestSchema = z.object({})

export type GetJobRequestSchema = z.infer<typeof GetJobRequestSchema>

export const GetJobTemplateRequestSchema = z.object({})

export type GetJobTemplateRequestSchema = z.infer<typeof GetJobTemplateRequestSchema>

export const GetPolicyRequestSchema = z.object({})

export type GetPolicyRequestSchema = z.infer<typeof GetPolicyRequestSchema>

export const GetPresetRequestSchema = z.object({})

export type GetPresetRequestSchema = z.infer<typeof GetPresetRequestSchema>

export const GetQueueRequestSchema = z.object({})

export type GetQueueRequestSchema = z.infer<typeof GetQueueRequestSchema>

export const JobTemplateListBySchema = z
  .enum(['NAME', 'CREATION_DATE', 'SYSTEM'])
  .meta({
    description:
      "Optional. When you request a list of job templates, you can choose to list them alphabetically by NAME or chronologically by CREATION_DATE. If you don't specify, the service will list them by name.",
  })

export type JobTemplateListBySchema = z.infer<typeof JobTemplateListBySchema>

export const IntegerMin1Max20Schema = z.int().min(1).max(20)

export type IntegerMin1Max20Schema = z.infer<typeof IntegerMin1Max20Schema>

export const OrderSchema = z
  .enum(['ASCENDING', 'DESCENDING'])
  .meta({
    description:
      'Optional. When you request lists of resources, you can specify whether they are sorted in ASCENDING or DESCENDING order. Default varies by resource.',
  })

export type OrderSchema = z.infer<typeof OrderSchema>

export const ListJobTemplatesRequestSchema = z.object({})

export type ListJobTemplatesRequestSchema = z.infer<typeof ListJobTemplatesRequestSchema>

export const ListJobsRequestSchema = z.object({})

export type ListJobsRequestSchema = z.infer<typeof ListJobsRequestSchema>

export const PresetListBySchema = z
  .enum(['NAME', 'CREATION_DATE', 'SYSTEM'])
  .meta({
    description:
      "Optional. When you request a list of presets, you can choose to list them alphabetically by NAME or chronologically by CREATION_DATE. If you don't specify, the service will list them by name.",
  })

export type PresetListBySchema = z.infer<typeof PresetListBySchema>

export const ListPresetsRequestSchema = z.object({})

export type ListPresetsRequestSchema = z.infer<typeof ListPresetsRequestSchema>

export const QueueListBySchema = z
  .enum(['NAME', 'CREATION_DATE'])
  .meta({
    description:
      "Optional. When you request a list of queues, you can choose to list them alphabetically by NAME or chronologically by CREATION_DATE. If you don't specify, the service will list them by creation date.",
  })

export type QueueListBySchema = z.infer<typeof QueueListBySchema>

export const ListQueuesRequestSchema = z.object({})

export type ListQueuesRequestSchema = z.infer<typeof ListQueuesRequestSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequestSchema = z.infer<typeof ListTagsForResourceRequestSchema>

export const PutPolicyRequestSchema = z.object({
  Policy: z.intersection(
    PolicySchema,
    z
      .any()
      .meta({
        description:
          'A policy configures behavior that you allow or disallow for your account. For information about MediaConvert policies, see the user guide at http://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html',
      }),
  ),
})

export type PutPolicyRequestSchema = z.infer<typeof PutPolicyRequestSchema>

export const TagResourceRequestSchema = z.object({
  Arn: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the resource that you want to tag. To get the ARN, send a GET request with the resource name.',
      }),
  ),
  Tags: z.intersection(
    MapOfStringSchema,
    z
      .any()
      .meta({
        description:
          'The tags that you want to add to the resource. You can tag resources with a key-value pair or with only a key.',
      }),
  ),
})

export type TagResourceRequestSchema = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({
  TagKeys: z
    .intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({ description: 'The keys of the tags that you want to remove from the resource.' }),
    )
    .exactOptional(),
})

export type UntagResourceRequestSchema = z.infer<typeof UntagResourceRequestSchema>

export const UpdateJobTemplateRequestSchema = z.object({
  AccelerationSettings: z
    .intersection(
      AccelerationSettingsSchema,
      z
        .any()
        .meta({
          description:
            'Accelerated transcoding can significantly speed up jobs with long, visually complex content. Outputs that use this feature incur pro-tier pricing. For information about feature limitations, see the AWS Elemental MediaConvert User Guide.',
        }),
    )
    .exactOptional(),
  Category: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The new category for the job template, if you are changing it.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The new description for the job template, if you are changing it.' }),
    )
    .exactOptional(),
  HopDestinations: z
    .intersection(
      ListOfHopDestinationSchema,
      z.any().meta({ description: 'Optional list of hop destinations.' }),
    )
    .exactOptional(),
  Priority: z
    .intersection(
      IntegerMinNegative50Max50Schema,
      z
        .any()
        .meta({
          description:
            "Specify the relative priority for this job. In any given queue, the service begins processing the job with the highest value first. When more than one job has the same priority, the service begins processing the job that you submitted first. If you don't specify a priority, the service uses the default value 0.",
        }),
    )
    .exactOptional(),
  Queue: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The new queue for the job template, if you are changing it.' }),
    )
    .exactOptional(),
  Settings: z
    .intersection(
      JobTemplateSettingsSchema,
      z
        .any()
        .meta({
          description:
            'JobTemplateSettings contains all the transcode settings saved in the template that will be applied to jobs created from it.',
        }),
    )
    .exactOptional(),
  StatusUpdateInterval: z
    .intersection(
      StatusUpdateIntervalSchema,
      z
        .any()
        .meta({
          description:
            'Specify how often MediaConvert sends STATUS_UPDATE events to Amazon CloudWatch Events. Set the interval, in seconds, between status updates. MediaConvert sends an update at this interval from the time the service begins processing your job to the time it completes the transcode or encounters an error.',
        }),
    )
    .exactOptional(),
})

export type UpdateJobTemplateRequestSchema = z.infer<typeof UpdateJobTemplateRequestSchema>

export const UpdatePresetRequestSchema = z.object({
  Category: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The new category for the preset, if you are changing it.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The new description for the preset, if you are changing it.' }),
    )
    .exactOptional(),
  Settings: z
    .intersection(PresetSettingsSchema, z.any().meta({ description: 'Settings for preset' }))
    .exactOptional(),
})

export type UpdatePresetRequestSchema = z.infer<typeof UpdatePresetRequestSchema>

export const UpdateQueueRequestSchema = z.object({
  Description: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The new description for the queue, if you are changing it.' }),
    )
    .exactOptional(),
  ReservationPlanSettings: z
    .intersection(
      ReservationPlanSettingsSchema,
      z
        .any()
        .meta({
          description:
            "The new details of your pricing plan for your reserved queue. When you set up a new pricing plan to replace an expired one, you enter into another 12-month commitment. When you add capacity to your queue by increasing the number of RTS, you extend the term of your commitment to 12 months from when you add capacity. After you make these commitments, you can't cancel them.",
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      QueueStatusSchema,
      z
        .any()
        .meta({
          description:
            "Pause or activate a queue by changing its status between ACTIVE and PAUSED. If you pause a queue, jobs in that queue won't begin. Jobs that are running when you pause the queue continue to run until they finish or result in an error.",
        }),
    )
    .exactOptional(),
})

export type UpdateQueueRequestSchema = z.infer<typeof UpdateQueueRequestSchema>
