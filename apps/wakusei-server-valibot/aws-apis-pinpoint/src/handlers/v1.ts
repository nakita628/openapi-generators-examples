import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  APNSPushNotificationTemplateSchema,
  AndroidPushNotificationTemplateSchema,
  BooleanSchema,
  CampaignHookSchema,
  CampaignLimitsSchema,
  ChannelTypeSchema,
  ClosedDaysSchema,
  CreateAppResponseSchema,
  CreateCampaignResponseSchema,
  CreateEmailTemplateResponseSchema,
  CreateExportJobResponseSchema,
  CreateImportJobResponseSchema,
  CreateInAppTemplateResponseSchema,
  CreateJourneyResponseSchema,
  CreatePushTemplateResponseSchema,
  CreateRecommenderConfigurationResponseSchema,
  CreateSegmentResponseSchema,
  CreateSmsTemplateResponseSchema,
  CreateVoiceTemplateResponseSchema,
  CustomDeliveryConfigurationSchema,
  DefaultPushNotificationTemplateSchema,
  DeleteAdmChannelResponseSchema,
  DeleteApnsChannelResponseSchema,
  DeleteApnsSandboxChannelResponseSchema,
  DeleteApnsVoipChannelResponseSchema,
  DeleteApnsVoipSandboxChannelResponseSchema,
  DeleteAppResponseSchema,
  DeleteBaiduChannelResponseSchema,
  DeleteCampaignResponseSchema,
  DeleteEmailChannelResponseSchema,
  DeleteEmailTemplateResponseSchema,
  DeleteEndpointResponseSchema,
  DeleteEventStreamResponseSchema,
  DeleteGcmChannelResponseSchema,
  DeleteInAppTemplateResponseSchema,
  DeleteJourneyResponseSchema,
  DeletePushTemplateResponseSchema,
  DeleteRecommenderConfigurationResponseSchema,
  DeleteSegmentResponseSchema,
  DeleteSmsChannelResponseSchema,
  DeleteSmsTemplateResponseSchema,
  DeleteUserEndpointsResponseSchema,
  DeleteVoiceChannelResponseSchema,
  DeleteVoiceTemplateResponseSchema,
  DirectMessageConfigurationSchema,
  EndpointDemographicSchema,
  EndpointLocationSchema,
  EndpointUserSchema,
  FormatSchema,
  GetAdmChannelResponseSchema,
  GetApnsChannelResponseSchema,
  GetApnsSandboxChannelResponseSchema,
  GetApnsVoipChannelResponseSchema,
  GetApnsVoipSandboxChannelResponseSchema,
  GetAppResponseSchema,
  GetApplicationDateRangeKpiResponseSchema,
  GetApplicationSettingsResponseSchema,
  GetAppsResponseSchema,
  GetBaiduChannelResponseSchema,
  GetCampaignActivitiesResponseSchema,
  GetCampaignDateRangeKpiResponseSchema,
  GetCampaignResponseSchema,
  GetCampaignVersionResponseSchema,
  GetCampaignVersionsResponseSchema,
  GetCampaignsResponseSchema,
  GetChannelsResponseSchema,
  GetEmailChannelResponseSchema,
  GetEmailTemplateResponseSchema,
  GetEndpointResponseSchema,
  GetEventStreamResponseSchema,
  GetExportJobResponseSchema,
  GetExportJobsResponseSchema,
  GetGcmChannelResponseSchema,
  GetImportJobResponseSchema,
  GetImportJobsResponseSchema,
  GetInAppMessagesResponseSchema,
  GetInAppTemplateResponseSchema,
  GetJourneyDateRangeKpiResponseSchema,
  GetJourneyExecutionActivityMetricsResponseSchema,
  GetJourneyExecutionMetricsResponseSchema,
  GetJourneyResponseSchema,
  GetPushTemplateResponseSchema,
  GetRecommenderConfigurationResponseSchema,
  GetRecommenderConfigurationsResponseSchema,
  GetSegmentExportJobsResponseSchema,
  GetSegmentImportJobsResponseSchema,
  GetSegmentResponseSchema,
  GetSegmentVersionResponseSchema,
  GetSegmentVersionsResponseSchema,
  GetSegmentsResponseSchema,
  GetSmsChannelResponseSchema,
  GetSmsTemplateResponseSchema,
  GetUserEndpointsResponseSchema,
  GetVoiceChannelResponseSchema,
  GetVoiceTemplateResponseSchema,
  IntegerSchema,
  JourneyChannelSettingsSchema,
  JourneyLimitsSchema,
  JourneyScheduleSchema,
  LayoutSchema,
  ListJourneysResponseSchema,
  ListOfEndpointBatchItemSchema,
  ListOfInAppMessageContentSchema,
  ListOfStringSchema,
  ListOfWriteTreatmentResourceSchema,
  ListTagsForResourceResponseSchema,
  ListTemplateVersionsResponseSchema,
  ListTemplatesResponseSchema,
  MapOfActivitySchema,
  MapOfAddressConfigurationSchema,
  MapOfDoubleSchema,
  MapOfEndpointSendConfigurationSchema,
  MapOfEventsBatchSchema,
  MapOfListOfStringSchema,
  MapOfStringSchema,
  MessageConfigurationSchema,
  OpenHoursSchema,
  PhoneNumberValidateResponseSchema,
  PutEventStreamResponseSchema,
  PutEventsResponseSchema,
  QuietTimeSchema,
  RemoveAttributesResponseSchema,
  ScheduleSchema,
  SegmentDimensionsSchema,
  SegmentGroupListSchema,
  SendMessagesResponseSchema,
  SendOTPMessageResponseSchema,
  SendUsersMessagesResponseSchema,
  StartConditionSchema,
  StateSchema,
  StringSchema,
  TemplateConfigurationSchema,
  UpdateAdmChannelResponseSchema,
  UpdateApnsChannelResponseSchema,
  UpdateApnsSandboxChannelResponseSchema,
  UpdateApnsVoipChannelResponseSchema,
  UpdateApnsVoipSandboxChannelResponseSchema,
  UpdateApplicationSettingsResponseSchema,
  UpdateBaiduChannelResponseSchema,
  UpdateCampaignResponseSchema,
  UpdateEmailChannelResponseSchema,
  UpdateEmailTemplateResponseSchema,
  UpdateEndpointResponseSchema,
  UpdateEndpointsBatchResponseSchema,
  UpdateGcmChannelResponseSchema,
  UpdateInAppTemplateResponseSchema,
  UpdateJourneyResponseSchema,
  UpdateJourneyStateResponseSchema,
  UpdatePushTemplateResponseSchema,
  UpdateRecommenderConfigurationResponseSchema,
  UpdateSegmentResponseSchema,
  UpdateSmsChannelResponseSchema,
  UpdateSmsTemplateResponseSchema,
  UpdateTemplateActiveVersionResponseSchema,
  UpdateVoiceChannelResponseSchema,
  UpdateVoiceTemplateResponseSchema,
  VerifyOTPMessageResponseSchema,
} from '../components'

export const getV1Apps = os
  .route({
    method: 'GET',
    path: '/v1/apps',
    description:
      'Retrieves information about all the applications that are associated with your Amazon Pinpoint account.',
    successDescription: 'Success',
  })
  .input(v.object({ 'page-size': v.optional(v.string()), token: v.optional(v.string()) }))
  .output(GetAppsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Apps = os
  .route({
    method: 'POST',
    path: '/v1/apps',
    description: ' <p>Creates an application.</p>',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    v.object({
      CreateApplicationRequest: v.pipe(
        v.partial(
          v.object({
            Name: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The display name of the application. This name is displayed as the <b>Project name</b> on the Amazon Pinpoint console.',
                ),
              ),
            ]),
            tags: v.intersect([
              MapOfStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A string-to-string map of key-value pairs that defines the tags to associate with the application. Each tag consists of a required tag key and an associated tag value.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies the display name of an application and the tags to associate with the application.',
        ),
      ),
    }),
  )
  .output(CreateAppResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsApplicationIdCampaigns = os
  .route({
    method: 'GET',
    path: '/v1/apps/{application-id}/campaigns',
    description:
      'Retrieves information about the status, configuration, and other settings for all the campaigns that are associated with an application.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      'application-id': v.string(),
      'page-size': v.optional(v.string()),
      token: v.optional(v.string()),
    }),
  )
  .output(GetCampaignsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AppsApplicationIdCampaigns = os
  .route({
    method: 'POST',
    path: '/v1/apps/{application-id}/campaigns',
    description:
      'Creates a new campaign for an application or updates the settings of an existing campaign for an application.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'application-id': v.string(),
      WriteCampaignRequest: v.pipe(
        v.partial(
          v.object({
            AdditionalTreatments: v.intersect([
              ListOfWriteTreatmentResourceSchema,
              v.pipe(
                v.any(),
                v.description(
                  'An array of requests that defines additional treatments for the campaign, in addition to the default treatment for the campaign.',
                ),
              ),
            ]),
            CustomDeliveryConfiguration: v.intersect([
              CustomDeliveryConfigurationSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The delivery configuration settings for sending the campaign through a custom channel. This object is required if the MessageConfiguration object for the campaign specifies a CustomMessage object.',
                ),
              ),
            ]),
            Description: v.intersect([
              StringSchema,
              v.pipe(v.any(), v.description('A custom description of the campaign.')),
            ]),
            HoldoutPercent: v.intersect([
              IntegerSchema,
              v.pipe(
                v.any(),
                v.description(
                  "The allocated percentage of users (segment members) who shouldn't receive messages from the campaign.",
                ),
              ),
            ]),
            Hook: v.intersect([
              CampaignHookSchema,
              v.pipe(
                v.any(),
                v.description(
                  "The settings for the AWS Lambda function to invoke as a code hook for the campaign. You can use this hook to customize the segment that's used by the campaign.",
                ),
              ),
            ]),
            IsPaused: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  "Specifies whether to pause the campaign. A paused campaign doesn't run unless you resume it by changing this value to false.",
                ),
              ),
            ]),
            Limits: v.intersect([
              CampaignLimitsSchema,
              v.pipe(v.any(), v.description('The messaging limits for the campaign.')),
            ]),
            MessageConfiguration: v.intersect([
              MessageConfigurationSchema,
              v.pipe(
                v.any(),
                v.description('The message configuration settings for the campaign.'),
              ),
            ]),
            Name: v.intersect([
              StringSchema,
              v.pipe(v.any(), v.description('A custom name for the campaign.')),
            ]),
            Schedule: v.intersect([
              ScheduleSchema,
              v.pipe(v.any(), v.description('The schedule settings for the campaign.')),
            ]),
            SegmentId: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The unique identifier for the segment to associate with the campaign.',
                ),
              ),
            ]),
            SegmentVersion: v.intersect([
              IntegerSchema,
              v.pipe(
                v.any(),
                v.description('The version of the segment to associate with the campaign.'),
              ),
            ]),
            tags: v.intersect([
              MapOfStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A string-to-string map of key-value pairs that defines the tags to associate with the campaign. Each tag consists of a required tag key and an associated tag value.',
                ),
              ),
            ]),
            TemplateConfiguration: v.intersect([
              TemplateConfigurationSchema,
              v.pipe(v.any(), v.description('The message template to use for the campaign.')),
            ]),
            TreatmentDescription: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description('A custom description of the default treatment for the campaign.'),
              ),
            ]),
            TreatmentName: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "A custom name of the default treatment for the campaign, if the campaign has multiple treatments. A <i>treatment</i> is a variation of a campaign that's used for A/B testing.",
                ),
              ),
            ]),
            Priority: v.intersect([
              IntegerSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Defines the priority of the campaign, used to decide the order of messages displayed to user if there are multiple messages scheduled to be displayed at the same moment.',
                ),
              ),
            ]),
          }),
        ),
        v.description('Specifies the configuration and other settings for a campaign.'),
      ),
    }),
  )
  .output(CreateCampaignResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TemplatesTemplateNameEmail = os
  .route({
    method: 'GET',
    path: '/v1/templates/{template-name}/email',
    description:
      'Retrieves the content and settings of a message template for messages that are sent through the email channel.',
    successDescription: 'Success',
  })
  .input(v.object({ 'template-name': v.string(), version: v.optional(v.string()) }))
  .output(GetEmailTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TemplatesTemplateNameEmail = os
  .route({
    method: 'POST',
    path: '/v1/templates/{template-name}/email',
    description: 'Creates a message template for messages that are sent through the email channel.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'template-name': v.string(),
      EmailTemplateRequest: v.pipe(
        v.partial(
          v.object({
            DefaultSubstitutions: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
                ),
              ),
            ]),
            HtmlPart: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The message body, in HTML format, to use in email messages that are based on the message template. We recommend using HTML format for email clients that render HTML content. You can include links, formatted text, and more in an HTML message.',
                ),
              ),
            ]),
            RecommenderId: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The unique identifier for the recommender model to use for the message template. Amazon Pinpoint uses this value to determine how to retrieve and process data from a recommender model when it sends messages that use the template, if the template contains message variables for recommendation data.',
                ),
              ),
            ]),
            Subject: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The subject line, or title, to use in email messages that are based on the message template.',
                ),
              ),
            ]),
            tags: v.intersect([
              MapOfStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
                ),
              ),
            ]),
            TemplateDescription: v.intersect([
              StringSchema,
              v.pipe(v.any(), v.description('A custom description of the message template.')),
            ]),
            TextPart: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "The message body, in plain text format, to use in email messages that are based on the message template. We recommend using plain text format for email clients that don't render HTML content and clients that are connected to high-latency networks, such as mobile devices.",
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies the content and settings for a message template that can be used in messages that are sent through the email channel.',
        ),
      ),
    }),
  )
  .output(CreateEmailTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1TemplatesTemplateNameEmail = os
  .route({
    method: 'PUT',
    path: '/v1/templates/{template-name}/email',
    description:
      'Updates an existing message template for messages that are sent through the email channel.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'template-name': v.string(),
      'create-new-version': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      version: v.optional(v.string()),
      EmailTemplateRequest: v.pipe(
        v.partial(
          v.object({
            DefaultSubstitutions: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
                ),
              ),
            ]),
            HtmlPart: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The message body, in HTML format, to use in email messages that are based on the message template. We recommend using HTML format for email clients that render HTML content. You can include links, formatted text, and more in an HTML message.',
                ),
              ),
            ]),
            RecommenderId: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The unique identifier for the recommender model to use for the message template. Amazon Pinpoint uses this value to determine how to retrieve and process data from a recommender model when it sends messages that use the template, if the template contains message variables for recommendation data.',
                ),
              ),
            ]),
            Subject: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The subject line, or title, to use in email messages that are based on the message template.',
                ),
              ),
            ]),
            tags: v.intersect([
              MapOfStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
                ),
              ),
            ]),
            TemplateDescription: v.intersect([
              StringSchema,
              v.pipe(v.any(), v.description('A custom description of the message template.')),
            ]),
            TextPart: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "The message body, in plain text format, to use in email messages that are based on the message template. We recommend using plain text format for email clients that don't render HTML content and clients that are connected to high-latency networks, such as mobile devices.",
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies the content and settings for a message template that can be used in messages that are sent through the email channel.',
        ),
      ),
    }),
  )
  .output(UpdateEmailTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1TemplatesTemplateNameEmail = os
  .route({
    method: 'DELETE',
    path: '/v1/templates/{template-name}/email',
    description:
      'Deletes a message template for messages that were sent through the email channel.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(v.object({ 'template-name': v.string(), version: v.optional(v.string()) }))
  .output(DeleteEmailTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsApplicationIdJobsExport = os
  .route({
    method: 'GET',
    path: '/v1/apps/{application-id}/jobs/export',
    description:
      'Retrieves information about the status and settings of all the export jobs for an application.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      'application-id': v.string(),
      'page-size': v.optional(v.string()),
      token: v.optional(v.string()),
    }),
  )
  .output(GetExportJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AppsApplicationIdJobsExport = os
  .route({
    method: 'POST',
    path: '/v1/apps/{application-id}/jobs/export',
    description: 'Creates an export job for an application.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'application-id': v.string(),
      ExportJobRequest: v.pipe(
        v.partial(
          v.object({
            RoleArn: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to access the Amazon S3 location where you want to export endpoint definitions to.',
                ),
              ),
            ]),
            S3UrlPrefix: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The URL of the location in an Amazon Simple Storage Service (Amazon S3) bucket where you want to export endpoint definitions to. This location is typically a folder that contains multiple files. The URL should be in the following format: s3://<replaceable>bucket-name</replaceable>/<replaceable>folder-name</replaceable>/.',
                ),
              ),
            ]),
            SegmentId: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "The identifier for the segment to export endpoint definitions from. If you don't specify this value, Amazon Pinpoint exports definitions for all the endpoints that are associated with the application.",
                ),
              ),
            ]),
            SegmentVersion: v.intersect([
              IntegerSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The version of the segment to export endpoint definitions from, if specified.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies the settings for a job that exports endpoint definitions to an Amazon Simple Storage Service (Amazon S3) bucket.',
        ),
      ),
    }),
  )
  .output(CreateExportJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsApplicationIdJobsImport = os
  .route({
    method: 'GET',
    path: '/v1/apps/{application-id}/jobs/import',
    description:
      'Retrieves information about the status and settings of all the import jobs for an application.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      'application-id': v.string(),
      'page-size': v.optional(v.string()),
      token: v.optional(v.string()),
    }),
  )
  .output(GetImportJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AppsApplicationIdJobsImport = os
  .route({
    method: 'POST',
    path: '/v1/apps/{application-id}/jobs/import',
    description: 'Creates an import job for an application.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'application-id': v.string(),
      ImportJobRequest: v.pipe(
        v.partial(
          v.object({
            DefineSegment: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Specifies whether to create a segment that contains the endpoints, when the endpoint definitions are imported.',
                ),
              ),
            ]),
            ExternalId: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "(Deprecated) Your AWS account ID, which you assigned to an external ID key in an IAM trust policy. Amazon Pinpoint previously used this value to assume an IAM role when importing endpoint definitions, but we removed this requirement. We don't recommend use of external IDs for IAM roles that are assumed by Amazon Pinpoint.",
                ),
              ),
            ]),
            Format: v.intersect([
              FormatSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The format of the files that contain the endpoint definitions to import. Valid values are: CSV, for comma-separated values format; and, JSON, for newline-delimited JSON format. If the Amazon S3 location stores multiple files that use different formats, Amazon Pinpoint imports data only from the files that use the specified format.',
                ),
              ),
            ]),
            RegisterEndpoints: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Specifies whether to register the endpoints with Amazon Pinpoint, when the endpoint definitions are imported.',
                ),
              ),
            ]),
            RoleArn: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to access the Amazon S3 location to import endpoint definitions from.',
                ),
              ),
            ]),
            S3Url: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The URL of the Amazon Simple Storage Service (Amazon S3) bucket that contains the endpoint definitions to import. This location can be a folder or a single file. If the location is a folder, Amazon Pinpoint imports endpoint definitions from the files in this location, including any subfolders that the folder contains.</p> <p>The URL should be in the following format: s3://<replaceable>bucket-name</replaceable>/<replaceable>folder-name</replaceable>/<replaceable>file-name</replaceable>. The location can end with the key for an individual object or a prefix that qualifies multiple objects.</p>',
                ),
              ),
            ]),
            SegmentId: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The identifier for the segment to update or add the imported endpoint definitions to, if the import job is meant to update an existing segment.',
                ),
              ),
            ]),
            SegmentName: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "A custom name for the segment that's created by the import job, if the value of the DefineSegment property is true.",
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies the settings for a job that imports endpoint definitions from an Amazon Simple Storage Service (Amazon S3) bucket.',
        ),
      ),
    }),
  )
  .output(CreateImportJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TemplatesTemplateNameInapp = os
  .route({
    method: 'GET',
    path: '/v1/templates/{template-name}/inapp',
    description:
      'Retrieves the content and settings of a message template for messages sent through the in-app channel.',
    successDescription: 'Success',
  })
  .input(v.object({ 'template-name': v.string(), version: v.optional(v.string()) }))
  .output(GetInAppTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TemplatesTemplateNameInapp = os
  .route({
    method: 'POST',
    path: '/v1/templates/{template-name}/inapp',
    description: 'Creates a new message template for messages using the in-app message channel.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'template-name': v.string(),
      InAppTemplateRequest: v.pipe(
        v.partial(
          v.object({
            Content: v.intersect([
              ListOfInAppMessageContentSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The content of the message, can include up to 5 modals. Each modal must contain a message, a header, and background color. ImageUrl and buttons are optional.',
                ),
              ),
            ]),
            CustomConfig: v.intersect([
              MapOfStringSchema,
              v.pipe(v.any(), v.description('Custom config to be sent to client.')),
            ]),
            Layout: v.intersect([
              LayoutSchema,
              v.pipe(v.any(), v.description('The layout of the message.')),
            ]),
            tags: v.intersect([
              MapOfStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
                ),
              ),
            ]),
            TemplateDescription: v.intersect([
              StringSchema,
              v.pipe(v.any(), v.description('The description of the template.')),
            ]),
          }),
        ),
        v.description('InApp Template Request.'),
      ),
    }),
  )
  .output(CreateInAppTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1TemplatesTemplateNameInapp = os
  .route({
    method: 'PUT',
    path: '/v1/templates/{template-name}/inapp',
    description:
      'Updates an existing message template for messages sent through the in-app message channel.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'template-name': v.string(),
      'create-new-version': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      version: v.optional(v.string()),
      InAppTemplateRequest: v.pipe(
        v.partial(
          v.object({
            Content: v.intersect([
              ListOfInAppMessageContentSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The content of the message, can include up to 5 modals. Each modal must contain a message, a header, and background color. ImageUrl and buttons are optional.',
                ),
              ),
            ]),
            CustomConfig: v.intersect([
              MapOfStringSchema,
              v.pipe(v.any(), v.description('Custom config to be sent to client.')),
            ]),
            Layout: v.intersect([
              LayoutSchema,
              v.pipe(v.any(), v.description('The layout of the message.')),
            ]),
            tags: v.intersect([
              MapOfStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
                ),
              ),
            ]),
            TemplateDescription: v.intersect([
              StringSchema,
              v.pipe(v.any(), v.description('The description of the template.')),
            ]),
          }),
        ),
        v.description('InApp Template Request.'),
      ),
    }),
  )
  .output(UpdateInAppTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1TemplatesTemplateNameInapp = os
  .route({
    method: 'DELETE',
    path: '/v1/templates/{template-name}/inapp',
    description: 'Deletes a message template for messages sent using the in-app message channel.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(v.object({ 'template-name': v.string(), version: v.optional(v.string()) }))
  .output(DeleteInAppTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsApplicationIdJourneys = os
  .route({
    method: 'GET',
    path: '/v1/apps/{application-id}/journeys',
    description:
      'Retrieves information about the status, configuration, and other settings for all the journeys that are associated with an application.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      'application-id': v.string(),
      'page-size': v.optional(v.string()),
      token: v.optional(v.string()),
    }),
  )
  .output(ListJourneysResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AppsApplicationIdJourneys = os
  .route({
    method: 'POST',
    path: '/v1/apps/{application-id}/journeys',
    description: 'Creates a journey for an application.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'application-id': v.string(),
      WriteJourneyRequest: v.pipe(
        v.partial(
          v.object({
            Activities: v.intersect([
              MapOfActivitySchema,
              v.pipe(
                v.any(),
                v.description(
                  'A map that contains a set of Activity objects, one object for each activity in the journey. For each Activity object, the key is the unique identifier (string) for an activity and the value is the settings for the activity. An activity identifier can contain a maximum of 100 characters. The characters must be alphanumeric characters.',
                ),
              ),
            ]),
            CreationDate: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description('The date, in ISO 8601 format, when the journey was created.'),
              ),
            ]),
            LastModifiedDate: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description('The date, in ISO 8601 format, when the journey was last modified.'),
              ),
            ]),
            Limits: v.intersect([
              JourneyLimitsSchema,
              v.pipe(v.any(), v.description('The messaging and entry limits for the journey.')),
            ]),
            LocalTime: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  "Specifies whether the journey's scheduled start and end times use each participant's local time. To base the schedule on each participant's local time, set this value to true.",
                ),
              ),
            ]),
            Name: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "The name of the journey. A journey name can contain a maximum of 150 characters. The characters can be alphanumeric characters or symbols, such as underscores (_) or hyphens (-). A journey name can't contain any spaces.",
                ),
              ),
            ]),
            QuietTime: v.intersect([
              QuietTimeSchema,
              v.pipe(
                v.any(),
                v.description(
                  "<p>The quiet time settings for the journey. Quiet time is a specific time range when a journey doesn't send messages to participants, if all the following conditions are met:</p> <ul><li><p>The EndpointDemographic.Timezone property of the endpoint for the participant is set to a valid value.</p></li> <li><p>The current time in the participant's time zone is later than or equal to the time specified by the QuietTime.Start property for the journey.</p></li> <li><p>The current time in the participant's time zone is earlier than or equal to the time specified by the QuietTime.End property for the journey.</p></li></ul> <p>If any of the preceding conditions isn't met, the participant will receive messages from the journey, even if quiet time is enabled.</p>",
                ),
              ),
            ]),
            RefreshFrequency: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The frequency with which Amazon Pinpoint evaluates segment and event data for the journey, as a duration in ISO 8601 format.',
                ),
              ),
            ]),
            Schedule: v.intersect([
              JourneyScheduleSchema,
              v.pipe(v.any(), v.description('The schedule settings for the journey.')),
            ]),
            StartActivity: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The unique identifier for the first activity in the journey. The identifier for this activity can contain a maximum of 128 characters. The characters must be alphanumeric characters.',
                ),
              ),
            ]),
            StartCondition: v.intersect([
              StartConditionSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The segment that defines which users are participants in the journey.',
                ),
              ),
            ]),
            State: v.intersect([
              StateSchema,
              v.pipe(
                v.any(),
                v.description(
                  "<p>The status of the journey. Valid values are:</p> <ul><li><p>DRAFT - Saves the journey and doesn't publish it.</p></li> <li><p>ACTIVE - Saves and publishes the journey. Depending on the journey's schedule, the journey starts running immediately or at the scheduled start time. If a journey's status is ACTIVE, you can't add, change, or remove activities from it.</p></li></ul> <p>PAUSED, CANCELLED, COMPLETED, and CLOSED states are not supported in requests to create or update a journey. To cancel, pause, or resume a journey, use the <link  linkend=\"apps-application-id-journeys-journey-id-state\">Journey State</link> resource.</p>",
                ),
              ),
            ]),
            WaitForQuietTime: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Specifies whether endpoints in quiet hours should enter a wait till the end of their quiet hours.',
                ),
              ),
            ]),
            RefreshOnSegmentUpdate: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description('Specifies whether a journey should be refreshed on segment update.'),
              ),
            ]),
            JourneyChannelSettings: v.intersect([
              JourneyChannelSettingsSchema,
              v.pipe(
                v.any(),
                v.description('The channel-specific configurations for the journey.'),
              ),
            ]),
            SendingSchedule: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Indicates if journey have Advance Quiet Time (OpenHours and ClosedDays). This flag should be set to true in order to allow (OpenHours and ClosedDays)',
                ),
              ),
            ]),
            OpenHours: v.intersect([
              OpenHoursSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The time when journey allow to send messages. QuietTime should be configured first and SendingSchedule should be set to true.',
                ),
              ),
            ]),
            ClosedDays: v.intersect([
              ClosedDaysSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The time when journey will stop sending messages. QuietTime should be configured first and SendingSchedule should be set to true.',
                ),
              ),
            ]),
          }),
        ),
        v.description('Specifies the configuration and other settings for a journey.'),
      ),
    }),
  )
  .output(CreateJourneyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TemplatesTemplateNamePush = os
  .route({
    method: 'GET',
    path: '/v1/templates/{template-name}/push',
    description:
      'Retrieves the content and settings of a message template for messages that are sent through a push notification channel.',
    successDescription: 'Success',
  })
  .input(v.object({ 'template-name': v.string(), version: v.optional(v.string()) }))
  .output(GetPushTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TemplatesTemplateNamePush = os
  .route({
    method: 'POST',
    path: '/v1/templates/{template-name}/push',
    description:
      'Creates a message template for messages that are sent through a push notification channel.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'template-name': v.string(),
      PushNotificationTemplateRequest: v.pipe(
        v.partial(
          v.object({
            ADM: v.intersect([
              AndroidPushNotificationTemplateSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The message template to use for the ADM (Amazon Device Messaging) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
                ),
              ),
            ]),
            APNS: v.intersect([
              APNSPushNotificationTemplateSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The message template to use for the APNs (Apple Push Notification service) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
                ),
              ),
            ]),
            Baidu: v.intersect([
              AndroidPushNotificationTemplateSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The message template to use for the Baidu (Baidu Cloud Push) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
                ),
              ),
            ]),
            Default: v.intersect([
              DefaultPushNotificationTemplateSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The default message template to use for push notification channels.',
                ),
              ),
            ]),
            DefaultSubstitutions: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
                ),
              ),
            ]),
            GCM: v.intersect([
              AndroidPushNotificationTemplateSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The message template to use for the GCM channel, which is used to send notifications through the Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), service. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
                ),
              ),
            ]),
            RecommenderId: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The unique identifier for the recommender model to use for the message template. Amazon Pinpoint uses this value to determine how to retrieve and process data from a recommender model when it sends messages that use the template, if the template contains message variables for recommendation data.',
                ),
              ),
            ]),
            tags: v.intersect([
              MapOfStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
                ),
              ),
            ]),
            TemplateDescription: v.intersect([
              StringSchema,
              v.pipe(v.any(), v.description('A custom description of the message template.')),
            ]),
          }),
        ),
        v.description(
          'Specifies the content and settings for a message template that can be used in messages that are sent through a push notification channel.',
        ),
      ),
    }),
  )
  .output(CreatePushTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1TemplatesTemplateNamePush = os
  .route({
    method: 'PUT',
    path: '/v1/templates/{template-name}/push',
    description:
      'Updates an existing message template for messages that are sent through a push notification channel.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'template-name': v.string(),
      'create-new-version': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      version: v.optional(v.string()),
      PushNotificationTemplateRequest: v.pipe(
        v.partial(
          v.object({
            ADM: v.intersect([
              AndroidPushNotificationTemplateSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The message template to use for the ADM (Amazon Device Messaging) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
                ),
              ),
            ]),
            APNS: v.intersect([
              APNSPushNotificationTemplateSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The message template to use for the APNs (Apple Push Notification service) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
                ),
              ),
            ]),
            Baidu: v.intersect([
              AndroidPushNotificationTemplateSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The message template to use for the Baidu (Baidu Cloud Push) channel. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
                ),
              ),
            ]),
            Default: v.intersect([
              DefaultPushNotificationTemplateSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The default message template to use for push notification channels.',
                ),
              ),
            ]),
            DefaultSubstitutions: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
                ),
              ),
            ]),
            GCM: v.intersect([
              AndroidPushNotificationTemplateSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The message template to use for the GCM channel, which is used to send notifications through the Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), service. This message template overrides the default template for push notification channels (DefaultPushNotificationTemplate).',
                ),
              ),
            ]),
            RecommenderId: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The unique identifier for the recommender model to use for the message template. Amazon Pinpoint uses this value to determine how to retrieve and process data from a recommender model when it sends messages that use the template, if the template contains message variables for recommendation data.',
                ),
              ),
            ]),
            tags: v.intersect([
              MapOfStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
                ),
              ),
            ]),
            TemplateDescription: v.intersect([
              StringSchema,
              v.pipe(v.any(), v.description('A custom description of the message template.')),
            ]),
          }),
        ),
        v.description(
          'Specifies the content and settings for a message template that can be used in messages that are sent through a push notification channel.',
        ),
      ),
    }),
  )
  .output(UpdatePushTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1TemplatesTemplateNamePush = os
  .route({
    method: 'DELETE',
    path: '/v1/templates/{template-name}/push',
    description:
      'Deletes a message template for messages that were sent through a push notification channel.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(v.object({ 'template-name': v.string(), version: v.optional(v.string()) }))
  .output(DeletePushTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Recommenders = os
  .route({
    method: 'GET',
    path: '/v1/recommenders',
    description:
      'Retrieves information about all the recommender model configurations that are associated with your Amazon Pinpoint account.',
    successDescription: 'Success',
  })
  .input(v.object({ 'page-size': v.optional(v.string()), token: v.optional(v.string()) }))
  .output(GetRecommenderConfigurationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Recommenders = os
  .route({
    method: 'POST',
    path: '/v1/recommenders',
    description: 'Creates an Amazon Pinpoint configuration for a recommender model.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    v.object({
      CreateRecommenderConfiguration: v.pipe(
        v.partial(
          v.object({
            Attributes: v.intersect([
              MapOfStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "<p>A map of key-value pairs that defines 1-10 custom endpoint or user attributes, depending on the value for the RecommendationProviderIdType property. Each of these attributes temporarily stores a recommended item that's retrieved from the recommender model and sent to an AWS Lambda function for additional processing. Each attribute can be used as a message variable in a message template.</p> <p>In the map, the key is the name of a custom attribute and the value is a custom display name for that attribute. The display name appears in the <b>Attribute finder</b> of the template editor on the Amazon Pinpoint console. The following restrictions apply to these names:</p> <ul><li><p>An attribute name must start with a letter or number and it can contain up to 50 characters. The characters can be letters, numbers, underscores (_), or hyphens (-). Attribute names are case sensitive and must be unique.</p></li> <li><p>An attribute display name must start with a letter or number and it can contain up to 25 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-).</p></li></ul> <p>This object is required if the configuration invokes an AWS Lambda function (RecommendationTransformerUri) to process recommendation data. Otherwise, don't include this object in your request.</p>",
                ),
              ),
            ]),
            Description: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A custom description of the configuration for the recommender model. The description can contain up to 128 characters. The characters can be letters, numbers, spaces, or the following symbols: _ ; () , ‐.',
                ),
              ),
            ]),
            Name: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A custom name of the configuration for the recommender model. The name must start with a letter or number and it can contain up to 128 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-).',
                ),
              ),
            ]),
            RecommendationProviderIdType: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "<p>The type of Amazon Pinpoint ID to associate with unique user IDs in the recommender model. This value enables the model to use attribute and event data that’s specific to a particular endpoint or user in an Amazon Pinpoint application. Valid values are:</p> <ul><li><p>PINPOINT_ENDPOINT_ID - Associate each user in the model with a particular endpoint in Amazon Pinpoint. The data is correlated based on endpoint IDs in Amazon Pinpoint. This is the default value.</p></li> <li><p>PINPOINT_USER_ID - Associate each user in the model with a particular user and endpoint in Amazon Pinpoint. The data is correlated based on user IDs in Amazon Pinpoint. If you specify this value, an endpoint definition in Amazon Pinpoint has to specify both a user ID (UserId) and an endpoint ID. Otherwise, messages won’t be sent to the user's endpoint.</p></li></ul>",
                ),
              ),
            ]),
            RecommendationProviderRoleArn: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to retrieve recommendation data from the recommender model.',
                ),
              ),
            ]),
            RecommendationProviderUri: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The Amazon Resource Name (ARN) of the recommender model to retrieve recommendation data from. This value must match the ARN of an Amazon Personalize campaign.',
                ),
              ),
            ]),
            RecommendationTransformerUri: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "The name or Amazon Resource Name (ARN) of the AWS Lambda function to invoke for additional processing of recommendation data that's retrieved from the recommender model.",
                ),
              ),
            ]),
            RecommendationsDisplayName: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "<p>A custom display name for the standard endpoint or user attribute (RecommendationItems) that temporarily stores recommended items for each endpoint or user, depending on the value for the RecommendationProviderIdType property. This value is required if the configuration doesn't invoke an AWS Lambda function (RecommendationTransformerUri) to perform additional processing of recommendation data.</p> <p>This name appears in the <b>Attribute finder</b> of the template editor on the Amazon Pinpoint console. The name can contain up to 25 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-). These restrictions don't apply to attribute values.</p>",
                ),
              ),
            ]),
            RecommendationsPerMessage: v.intersect([
              IntegerSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The number of recommended items to retrieve from the model for each endpoint or user, depending on the value for the RecommendationProviderIdType property. This number determines how many recommended items are available for use in message variables. The minimum value is 1. The maximum value is 5. The default value is 5.</p> <p>To use multiple recommended items and custom attributes with message variables, you have to use an AWS Lambda function (RecommendationTransformerUri) to perform additional processing of recommendation data.</p>',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies Amazon Pinpoint configuration settings for retrieving and processing recommendation data from a recommender model.',
        ),
      ),
    }),
  )
  .output(CreateRecommenderConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsApplicationIdSegments = os
  .route({
    method: 'GET',
    path: '/v1/apps/{application-id}/segments',
    description:
      'Retrieves information about the configuration, dimension, and other settings for all the segments that are associated with an application.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      'application-id': v.string(),
      'page-size': v.optional(v.string()),
      token: v.optional(v.string()),
    }),
  )
  .output(GetSegmentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AppsApplicationIdSegments = os
  .route({
    method: 'POST',
    path: '/v1/apps/{application-id}/segments',
    description:
      "Creates a new segment for an application or updates the configuration, dimension, and other settings for an existing segment that's associated with an application.",
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'application-id': v.string(),
      WriteSegmentRequest: v.pipe(
        v.partial(
          v.object({
            Dimensions: v.intersect([
              SegmentDimensionsSchema,
              v.pipe(
                v.any(),
                v.description('The criteria that define the dimensions for the segment.'),
              ),
            ]),
            Name: v.intersect([
              StringSchema,
              v.pipe(v.any(), v.description('The name of the segment.')),
            ]),
            SegmentGroups: v.intersect([
              SegmentGroupListSchema,
              v.pipe(
                v.any(),
                v.description(
                  "The segment group to use and the dimensions to apply to the group's base segments in order to build the segment. A segment group can consist of zero or more base segments. Your request can include only one segment group.",
                ),
              ),
            ]),
            tags: v.intersect([
              MapOfStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A string-to-string map of key-value pairs that defines the tags to associate with the segment. Each tag consists of a required tag key and an associated tag value.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies the configuration, dimension, and other settings for a segment. A WriteSegmentRequest object can include a Dimensions object or a SegmentGroups object, but not both.',
        ),
      ),
    }),
  )
  .output(CreateSegmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TemplatesTemplateNameSms = os
  .route({
    method: 'GET',
    path: '/v1/templates/{template-name}/sms',
    description:
      'Retrieves the content and settings of a message template for messages that are sent through the SMS channel.',
    successDescription: 'Success',
  })
  .input(v.object({ 'template-name': v.string(), version: v.optional(v.string()) }))
  .output(GetSmsTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TemplatesTemplateNameSms = os
  .route({
    method: 'POST',
    path: '/v1/templates/{template-name}/sms',
    description: 'Creates a message template for messages that are sent through the SMS channel.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'template-name': v.string(),
      SMSTemplateRequest: v.pipe(
        v.partial(
          v.object({
            Body: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The message body to use in text messages that are based on the message template.',
                ),
              ),
            ]),
            DefaultSubstitutions: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
                ),
              ),
            ]),
            RecommenderId: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The unique identifier for the recommender model to use for the message template. Amazon Pinpoint uses this value to determine how to retrieve and process data from a recommender model when it sends messages that use the template, if the template contains message variables for recommendation data.',
                ),
              ),
            ]),
            tags: v.intersect([
              MapOfStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
                ),
              ),
            ]),
            TemplateDescription: v.intersect([
              StringSchema,
              v.pipe(v.any(), v.description('A custom description of the message template.')),
            ]),
          }),
        ),
        v.description(
          'Specifies the content and settings for a message template that can be used in text messages that are sent through the SMS channel.',
        ),
      ),
    }),
  )
  .output(CreateSmsTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1TemplatesTemplateNameSms = os
  .route({
    method: 'PUT',
    path: '/v1/templates/{template-name}/sms',
    description:
      'Updates an existing message template for messages that are sent through the SMS channel.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'template-name': v.string(),
      'create-new-version': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      version: v.optional(v.string()),
      SMSTemplateRequest: v.pipe(
        v.partial(
          v.object({
            Body: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The message body to use in text messages that are based on the message template.',
                ),
              ),
            ]),
            DefaultSubstitutions: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
                ),
              ),
            ]),
            RecommenderId: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The unique identifier for the recommender model to use for the message template. Amazon Pinpoint uses this value to determine how to retrieve and process data from a recommender model when it sends messages that use the template, if the template contains message variables for recommendation data.',
                ),
              ),
            ]),
            tags: v.intersect([
              MapOfStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
                ),
              ),
            ]),
            TemplateDescription: v.intersect([
              StringSchema,
              v.pipe(v.any(), v.description('A custom description of the message template.')),
            ]),
          }),
        ),
        v.description(
          'Specifies the content and settings for a message template that can be used in text messages that are sent through the SMS channel.',
        ),
      ),
    }),
  )
  .output(UpdateSmsTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1TemplatesTemplateNameSms = os
  .route({
    method: 'DELETE',
    path: '/v1/templates/{template-name}/sms',
    description: 'Deletes a message template for messages that were sent through the SMS channel.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(v.object({ 'template-name': v.string(), version: v.optional(v.string()) }))
  .output(DeleteSmsTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TemplatesTemplateNameVoice = os
  .route({
    method: 'GET',
    path: '/v1/templates/{template-name}/voice',
    description:
      'Retrieves the content and settings of a message template for messages that are sent through the voice channel.',
    successDescription: 'Success',
  })
  .input(v.object({ 'template-name': v.string(), version: v.optional(v.string()) }))
  .output(GetVoiceTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TemplatesTemplateNameVoice = os
  .route({
    method: 'POST',
    path: '/v1/templates/{template-name}/voice',
    description: 'Creates a message template for messages that are sent through the voice channel.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'template-name': v.string(),
      VoiceTemplateRequest: v.pipe(
        v.partial(
          v.object({
            Body: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The text of the script to use in messages that are based on the message template, in plain text format.',
                ),
              ),
            ]),
            DefaultSubstitutions: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
                ),
              ),
            ]),
            LanguageCode: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The code for the language to use when synthesizing the text of the script in messages that are based on the message template. For a list of supported languages and the code for each one, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/what-is.html">Amazon Polly Developer Guide</a>.',
                ),
              ),
            ]),
            tags: v.intersect([
              MapOfStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
                ),
              ),
            ]),
            TemplateDescription: v.intersect([
              StringSchema,
              v.pipe(v.any(), v.description('A custom description of the message template.')),
            ]),
            VoiceId: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The name of the voice to use when delivering messages that are based on the message template. For a list of supported voices, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/what-is.html">Amazon Polly Developer Guide</a>.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies the content and settings for a message template that can be used in messages that are sent through the voice channel.',
        ),
      ),
    }),
  )
  .output(CreateVoiceTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1TemplatesTemplateNameVoice = os
  .route({
    method: 'PUT',
    path: '/v1/templates/{template-name}/voice',
    description:
      'Updates an existing message template for messages that are sent through the voice channel.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'template-name': v.string(),
      'create-new-version': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      version: v.optional(v.string()),
      VoiceTemplateRequest: v.pipe(
        v.partial(
          v.object({
            Body: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The text of the script to use in messages that are based on the message template, in plain text format.',
                ),
              ),
            ]),
            DefaultSubstitutions: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "A JSON object that specifies the default values to use for message variables in the message template. This object is a set of key-value pairs. Each key defines a message variable in the template. The corresponding value defines the default value for that variable. When you create a message that's based on the template, you can override these defaults with message-specific and address-specific variables and values.",
                ),
              ),
            ]),
            LanguageCode: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The code for the language to use when synthesizing the text of the script in messages that are based on the message template. For a list of supported languages and the code for each one, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/what-is.html">Amazon Polly Developer Guide</a>.',
                ),
              ),
            ]),
            tags: v.intersect([
              MapOfStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A string-to-string map of key-value pairs that defines the tags to associate with the message template. Each tag consists of a required tag key and an associated tag value.',
                ),
              ),
            ]),
            TemplateDescription: v.intersect([
              StringSchema,
              v.pipe(v.any(), v.description('A custom description of the message template.')),
            ]),
            VoiceId: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The name of the voice to use when delivering messages that are based on the message template. For a list of supported voices, see the <a href="https://docs.aws.amazon.com/polly/latest/dg/what-is.html">Amazon Polly Developer Guide</a>.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies the content and settings for a message template that can be used in messages that are sent through the voice channel.',
        ),
      ),
    }),
  )
  .output(UpdateVoiceTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1TemplatesTemplateNameVoice = os
  .route({
    method: 'DELETE',
    path: '/v1/templates/{template-name}/voice',
    description:
      'Deletes a message template for messages that were sent through the voice channel.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(v.object({ 'template-name': v.string(), version: v.optional(v.string()) }))
  .output(DeleteVoiceTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsApplicationIdChannelsAdm = os
  .route({
    method: 'GET',
    path: '/v1/apps/{application-id}/channels/adm',
    description:
      'Retrieves information about the status and settings of the ADM channel for an application.',
    successDescription: 'Success',
  })
  .input(v.object({ 'application-id': v.string() }))
  .output(GetAdmChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1AppsApplicationIdChannelsAdm = os
  .route({
    method: 'PUT',
    path: '/v1/apps/{application-id}/channels/adm',
    description:
      'Enables the ADM channel for an application or updates the status and settings of the ADM channel for an application.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      'application-id': v.string(),
      ADMChannelRequest: v.pipe(
        v.partial(
          v.object({
            ClientId: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The Client ID that you received from Amazon to send messages by using ADM.',
                ),
              ),
            ]),
            ClientSecret: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The Client Secret that you received from Amazon to send messages by using ADM.',
                ),
              ),
            ]),
            Enabled: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description('Specifies whether to enable the ADM channel for the application.'),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies the status and settings of the ADM (Amazon Device Messaging) channel for an application.',
        ),
      ),
    }),
  )
  .output(UpdateAdmChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AppsApplicationIdChannelsAdm = os
  .route({
    method: 'DELETE',
    path: '/v1/apps/{application-id}/channels/adm',
    description:
      'Disables the ADM channel for an application and deletes any existing settings for the channel.',
    successDescription: 'Success',
  })
  .input(v.object({ 'application-id': v.string() }))
  .output(DeleteAdmChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsApplicationIdChannelsApns = os
  .route({
    method: 'GET',
    path: '/v1/apps/{application-id}/channels/apns',
    description:
      'Retrieves information about the status and settings of the APNs channel for an application.',
    successDescription: 'Success',
  })
  .input(v.object({ 'application-id': v.string() }))
  .output(GetApnsChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1AppsApplicationIdChannelsApns = os
  .route({
    method: 'PUT',
    path: '/v1/apps/{application-id}/channels/apns',
    description:
      'Enables the APNs channel for an application or updates the status and settings of the APNs channel for an application.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      'application-id': v.string(),
      APNSChannelRequest: v.pipe(
        v.partial(
          v.object({
            BundleId: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "The bundle identifier that's assigned to your iOS app. This identifier is used for APNs tokens.",
                ),
              ),
            ]),
            Certificate: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The APNs client certificate that you received from Apple, if you want Amazon Pinpoint to communicate with APNs by using an APNs certificate.',
                ),
              ),
            ]),
            DefaultAuthenticationMethod: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The default authentication method that you want Amazon Pinpoint to use when authenticating with APNs, key or certificate.',
                ),
              ),
            ]),
            Enabled: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description('Specifies whether to enable the APNs channel for the application.'),
              ),
            ]),
            PrivateKey: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The private key for the APNs client certificate that you want Amazon Pinpoint to use to communicate with APNs.',
                ),
              ),
            ]),
            TeamId: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "The identifier that's assigned to your Apple developer account team. This identifier is used for APNs tokens.",
                ),
              ),
            ]),
            TokenKey: v.intersect([
              StringSchema,
              v.pipe(v.any(), v.description('The authentication key to use for APNs tokens.')),
            ]),
            TokenKeyId: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "The key identifier that's assigned to your APNs signing key, if you want Amazon Pinpoint to communicate with APNs by using APNs tokens.",
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies the status and settings of the APNs (Apple Push Notification service) channel for an application.',
        ),
      ),
    }),
  )
  .output(UpdateApnsChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AppsApplicationIdChannelsApns = os
  .route({
    method: 'DELETE',
    path: '/v1/apps/{application-id}/channels/apns',
    description:
      'Disables the APNs channel for an application and deletes any existing settings for the channel.',
    successDescription: 'Success',
  })
  .input(v.object({ 'application-id': v.string() }))
  .output(DeleteApnsChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsApplicationIdChannelsApnsSandbox = os
  .route({
    method: 'GET',
    path: '/v1/apps/{application-id}/channels/apns_sandbox',
    description:
      'Retrieves information about the status and settings of the APNs sandbox channel for an application.',
    successDescription: 'Success',
  })
  .input(v.object({ 'application-id': v.string() }))
  .output(GetApnsSandboxChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1AppsApplicationIdChannelsApnsSandbox = os
  .route({
    method: 'PUT',
    path: '/v1/apps/{application-id}/channels/apns_sandbox',
    description:
      'Enables the APNs sandbox channel for an application or updates the status and settings of the APNs sandbox channel for an application.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      'application-id': v.string(),
      APNSSandboxChannelRequest: v.pipe(
        v.partial(
          v.object({
            BundleId: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "The bundle identifier that's assigned to your iOS app. This identifier is used for APNs tokens.",
                ),
              ),
            ]),
            Certificate: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The APNs client certificate that you received from Apple, if you want Amazon Pinpoint to communicate with the APNs sandbox environment by using an APNs certificate.',
                ),
              ),
            ]),
            DefaultAuthenticationMethod: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The default authentication method that you want Amazon Pinpoint to use when authenticating with the APNs sandbox environment, key or certificate.',
                ),
              ),
            ]),
            Enabled: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Specifies whether to enable the APNs sandbox channel for the application.',
                ),
              ),
            ]),
            PrivateKey: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The private key for the APNs client certificate that you want Amazon Pinpoint to use to communicate with the APNs sandbox environment.',
                ),
              ),
            ]),
            TeamId: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "The identifier that's assigned to your Apple developer account team. This identifier is used for APNs tokens.",
                ),
              ),
            ]),
            TokenKey: v.intersect([
              StringSchema,
              v.pipe(v.any(), v.description('The authentication key to use for APNs tokens.')),
            ]),
            TokenKeyId: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "The key identifier that's assigned to your APNs signing key, if you want Amazon Pinpoint to communicate with the APNs sandbox environment by using APNs tokens.",
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies the status and settings of the APNs (Apple Push Notification service) sandbox channel for an application.',
        ),
      ),
    }),
  )
  .output(UpdateApnsSandboxChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AppsApplicationIdChannelsApnsSandbox = os
  .route({
    method: 'DELETE',
    path: '/v1/apps/{application-id}/channels/apns_sandbox',
    description:
      'Disables the APNs sandbox channel for an application and deletes any existing settings for the channel.',
    successDescription: 'Success',
  })
  .input(v.object({ 'application-id': v.string() }))
  .output(DeleteApnsSandboxChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsApplicationIdChannelsApnsVoip = os
  .route({
    method: 'GET',
    path: '/v1/apps/{application-id}/channels/apns_voip',
    description:
      'Retrieves information about the status and settings of the APNs VoIP channel for an application.',
    successDescription: 'Success',
  })
  .input(v.object({ 'application-id': v.string() }))
  .output(GetApnsVoipChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1AppsApplicationIdChannelsApnsVoip = os
  .route({
    method: 'PUT',
    path: '/v1/apps/{application-id}/channels/apns_voip',
    description:
      'Enables the APNs VoIP channel for an application or updates the status and settings of the APNs VoIP channel for an application.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      'application-id': v.string(),
      APNSVoipChannelRequest: v.pipe(
        v.partial(
          v.object({
            BundleId: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "The bundle identifier that's assigned to your iOS app. This identifier is used for APNs tokens.",
                ),
              ),
            ]),
            Certificate: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The APNs client certificate that you received from Apple, if you want Amazon Pinpoint to communicate with APNs by using an APNs certificate.',
                ),
              ),
            ]),
            DefaultAuthenticationMethod: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The default authentication method that you want Amazon Pinpoint to use when authenticating with APNs, key or certificate.',
                ),
              ),
            ]),
            Enabled: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Specifies whether to enable the APNs VoIP channel for the application.',
                ),
              ),
            ]),
            PrivateKey: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The private key for the APNs client certificate that you want Amazon Pinpoint to use to communicate with APNs.',
                ),
              ),
            ]),
            TeamId: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "The identifier that's assigned to your Apple developer account team. This identifier is used for APNs tokens.",
                ),
              ),
            ]),
            TokenKey: v.intersect([
              StringSchema,
              v.pipe(v.any(), v.description('The authentication key to use for APNs tokens.')),
            ]),
            TokenKeyId: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "The key identifier that's assigned to your APNs signing key, if you want Amazon Pinpoint to communicate with APNs by using APNs tokens.",
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies the status and settings of the APNs (Apple Push Notification service) VoIP channel for an application.',
        ),
      ),
    }),
  )
  .output(UpdateApnsVoipChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AppsApplicationIdChannelsApnsVoip = os
  .route({
    method: 'DELETE',
    path: '/v1/apps/{application-id}/channels/apns_voip',
    description:
      'Disables the APNs VoIP channel for an application and deletes any existing settings for the channel.',
    successDescription: 'Success',
  })
  .input(v.object({ 'application-id': v.string() }))
  .output(DeleteApnsVoipChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsApplicationIdChannelsApnsVoipSandbox = os
  .route({
    method: 'GET',
    path: '/v1/apps/{application-id}/channels/apns_voip_sandbox',
    description:
      'Retrieves information about the status and settings of the APNs VoIP sandbox channel for an application.',
    successDescription: 'Success',
  })
  .input(v.object({ 'application-id': v.string() }))
  .output(GetApnsVoipSandboxChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1AppsApplicationIdChannelsApnsVoipSandbox = os
  .route({
    method: 'PUT',
    path: '/v1/apps/{application-id}/channels/apns_voip_sandbox',
    description:
      'Enables the APNs VoIP sandbox channel for an application or updates the status and settings of the APNs VoIP sandbox channel for an application.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      'application-id': v.string(),
      APNSVoipSandboxChannelRequest: v.pipe(
        v.partial(
          v.object({
            BundleId: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "The bundle identifier that's assigned to your iOS app. This identifier is used for APNs tokens.",
                ),
              ),
            ]),
            Certificate: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The APNs client certificate that you received from Apple, if you want Amazon Pinpoint to communicate with the APNs sandbox environment by using an APNs certificate.',
                ),
              ),
            ]),
            DefaultAuthenticationMethod: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The default authentication method that you want Amazon Pinpoint to use when authenticating with the APNs sandbox environment for this channel, key or certificate.',
                ),
              ),
            ]),
            Enabled: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Specifies whether the APNs VoIP sandbox channel is enabled for the application.',
                ),
              ),
            ]),
            PrivateKey: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The private key for the APNs client certificate that you want Amazon Pinpoint to use to communicate with the APNs sandbox environment.',
                ),
              ),
            ]),
            TeamId: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "The identifier that's assigned to your Apple developer account team. This identifier is used for APNs tokens.",
                ),
              ),
            ]),
            TokenKey: v.intersect([
              StringSchema,
              v.pipe(v.any(), v.description('The authentication key to use for APNs tokens.')),
            ]),
            TokenKeyId: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "The key identifier that's assigned to your APNs signing key, if you want Amazon Pinpoint to communicate with the APNs sandbox environment by using APNs tokens.",
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies the status and settings of the APNs (Apple Push Notification service) VoIP sandbox channel for an application.',
        ),
      ),
    }),
  )
  .output(UpdateApnsVoipSandboxChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AppsApplicationIdChannelsApnsVoipSandbox = os
  .route({
    method: 'DELETE',
    path: '/v1/apps/{application-id}/channels/apns_voip_sandbox',
    description:
      'Disables the APNs VoIP sandbox channel for an application and deletes any existing settings for the channel.',
    successDescription: 'Success',
  })
  .input(v.object({ 'application-id': v.string() }))
  .output(DeleteApnsVoipSandboxChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsApplicationId = os
  .route({
    method: 'GET',
    path: '/v1/apps/{application-id}',
    description: 'Retrieves information about an application.',
    successDescription: 'Success',
  })
  .input(v.object({ 'application-id': v.string() }))
  .output(GetAppResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AppsApplicationId = os
  .route({
    method: 'DELETE',
    path: '/v1/apps/{application-id}',
    description: 'Deletes an application.',
    successDescription: 'Success',
  })
  .input(v.object({ 'application-id': v.string() }))
  .output(DeleteAppResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsApplicationIdChannelsBaidu = os
  .route({
    method: 'GET',
    path: '/v1/apps/{application-id}/channels/baidu',
    description:
      'Retrieves information about the status and settings of the Baidu channel for an application.',
    successDescription: 'Success',
  })
  .input(v.object({ 'application-id': v.string() }))
  .output(GetBaiduChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1AppsApplicationIdChannelsBaidu = os
  .route({
    method: 'PUT',
    path: '/v1/apps/{application-id}/channels/baidu',
    description:
      'Enables the Baidu channel for an application or updates the status and settings of the Baidu channel for an application.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      'application-id': v.string(),
      BaiduChannelRequest: v.pipe(
        v.partial(
          v.object({
            ApiKey: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The API key that you received from the Baidu Cloud Push service to communicate with the service.',
                ),
              ),
            ]),
            Enabled: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description('Specifies whether to enable the Baidu channel for the application.'),
              ),
            ]),
            SecretKey: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The secret key that you received from the Baidu Cloud Push service to communicate with the service.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies the status and settings of the Baidu (Baidu Cloud Push) channel for an application.',
        ),
      ),
    }),
  )
  .output(UpdateBaiduChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AppsApplicationIdChannelsBaidu = os
  .route({
    method: 'DELETE',
    path: '/v1/apps/{application-id}/channels/baidu',
    description:
      'Disables the Baidu channel for an application and deletes any existing settings for the channel.',
    successDescription: 'Success',
  })
  .input(v.object({ 'application-id': v.string() }))
  .output(DeleteBaiduChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsApplicationIdCampaignsCampaignId = os
  .route({
    method: 'GET',
    path: '/v1/apps/{application-id}/campaigns/{campaign-id}',
    description:
      'Retrieves information about the status, configuration, and other settings for a campaign.',
    successDescription: 'Success',
  })
  .input(v.object({ 'application-id': v.string(), 'campaign-id': v.string() }))
  .output(GetCampaignResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1AppsApplicationIdCampaignsCampaignId = os
  .route({
    method: 'PUT',
    path: '/v1/apps/{application-id}/campaigns/{campaign-id}',
    description: 'Updates the configuration and other settings for a campaign.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      'application-id': v.string(),
      'campaign-id': v.string(),
      WriteCampaignRequest: v.pipe(
        v.partial(
          v.object({
            AdditionalTreatments: v.intersect([
              ListOfWriteTreatmentResourceSchema,
              v.pipe(
                v.any(),
                v.description(
                  'An array of requests that defines additional treatments for the campaign, in addition to the default treatment for the campaign.',
                ),
              ),
            ]),
            CustomDeliveryConfiguration: v.intersect([
              CustomDeliveryConfigurationSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The delivery configuration settings for sending the campaign through a custom channel. This object is required if the MessageConfiguration object for the campaign specifies a CustomMessage object.',
                ),
              ),
            ]),
            Description: v.intersect([
              StringSchema,
              v.pipe(v.any(), v.description('A custom description of the campaign.')),
            ]),
            HoldoutPercent: v.intersect([
              IntegerSchema,
              v.pipe(
                v.any(),
                v.description(
                  "The allocated percentage of users (segment members) who shouldn't receive messages from the campaign.",
                ),
              ),
            ]),
            Hook: v.intersect([
              CampaignHookSchema,
              v.pipe(
                v.any(),
                v.description(
                  "The settings for the AWS Lambda function to invoke as a code hook for the campaign. You can use this hook to customize the segment that's used by the campaign.",
                ),
              ),
            ]),
            IsPaused: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  "Specifies whether to pause the campaign. A paused campaign doesn't run unless you resume it by changing this value to false.",
                ),
              ),
            ]),
            Limits: v.intersect([
              CampaignLimitsSchema,
              v.pipe(v.any(), v.description('The messaging limits for the campaign.')),
            ]),
            MessageConfiguration: v.intersect([
              MessageConfigurationSchema,
              v.pipe(
                v.any(),
                v.description('The message configuration settings for the campaign.'),
              ),
            ]),
            Name: v.intersect([
              StringSchema,
              v.pipe(v.any(), v.description('A custom name for the campaign.')),
            ]),
            Schedule: v.intersect([
              ScheduleSchema,
              v.pipe(v.any(), v.description('The schedule settings for the campaign.')),
            ]),
            SegmentId: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The unique identifier for the segment to associate with the campaign.',
                ),
              ),
            ]),
            SegmentVersion: v.intersect([
              IntegerSchema,
              v.pipe(
                v.any(),
                v.description('The version of the segment to associate with the campaign.'),
              ),
            ]),
            tags: v.intersect([
              MapOfStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A string-to-string map of key-value pairs that defines the tags to associate with the campaign. Each tag consists of a required tag key and an associated tag value.',
                ),
              ),
            ]),
            TemplateConfiguration: v.intersect([
              TemplateConfigurationSchema,
              v.pipe(v.any(), v.description('The message template to use for the campaign.')),
            ]),
            TreatmentDescription: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description('A custom description of the default treatment for the campaign.'),
              ),
            ]),
            TreatmentName: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "A custom name of the default treatment for the campaign, if the campaign has multiple treatments. A <i>treatment</i> is a variation of a campaign that's used for A/B testing.",
                ),
              ),
            ]),
            Priority: v.intersect([
              IntegerSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Defines the priority of the campaign, used to decide the order of messages displayed to user if there are multiple messages scheduled to be displayed at the same moment.',
                ),
              ),
            ]),
          }),
        ),
        v.description('Specifies the configuration and other settings for a campaign.'),
      ),
    }),
  )
  .output(UpdateCampaignResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AppsApplicationIdCampaignsCampaignId = os
  .route({
    method: 'DELETE',
    path: '/v1/apps/{application-id}/campaigns/{campaign-id}',
    description: 'Deletes a campaign from an application.',
    successDescription: 'Success',
  })
  .input(v.object({ 'application-id': v.string(), 'campaign-id': v.string() }))
  .output(DeleteCampaignResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsApplicationIdChannelsEmail = os
  .route({
    method: 'GET',
    path: '/v1/apps/{application-id}/channels/email',
    description:
      'Retrieves information about the status and settings of the email channel for an application.',
    successDescription: 'Success',
  })
  .input(v.object({ 'application-id': v.string() }))
  .output(GetEmailChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1AppsApplicationIdChannelsEmail = os
  .route({
    method: 'PUT',
    path: '/v1/apps/{application-id}/channels/email',
    description:
      'Enables the email channel for an application or updates the status and settings of the email channel for an application.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      'application-id': v.string(),
      EmailChannelRequest: v.pipe(
        v.partial(
          v.object({
            ConfigurationSet: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The <a href="https://docs.aws.amazon.com/ses/latest/APIReference/API_ConfigurationSet.html">Amazon SES configuration set</a> that you want to apply to messages that you send through the channel.',
                ),
              ),
            ]),
            Enabled: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description('Specifies whether to enable the email channel for the application.'),
              ),
            ]),
            FromAddress: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  ' <p>The verified email address that you want to send email from when you send email through the channel.</p>',
                ),
              ),
            ]),
            Identity: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  ' <p>The Amazon Resource Name (ARN) of the identity, verified with Amazon Simple Email Service (Amazon SES), that you want to use when you send email through the channel.</p>',
                ),
              ),
            ]),
            RoleArn: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  ' <p>The ARN of the AWS Identity and Access Management (IAM) role that you want Amazon Pinpoint to use when it submits email-related event data for the channel.</p>',
                ),
              ),
            ]),
          }),
        ),
        v.description('Specifies the status and settings of the email channel for an application.'),
      ),
    }),
  )
  .output(UpdateEmailChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AppsApplicationIdChannelsEmail = os
  .route({
    method: 'DELETE',
    path: '/v1/apps/{application-id}/channels/email',
    description:
      'Disables the email channel for an application and deletes any existing settings for the channel.',
    successDescription: 'Success',
  })
  .input(v.object({ 'application-id': v.string() }))
  .output(DeleteEmailChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsApplicationIdEndpointsEndpointId = os
  .route({
    method: 'GET',
    path: '/v1/apps/{application-id}/endpoints/{endpoint-id}',
    description:
      'Retrieves information about the settings and attributes of a specific endpoint for an application.',
    successDescription: 'Success',
  })
  .input(v.object({ 'application-id': v.string(), 'endpoint-id': v.string() }))
  .output(GetEndpointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1AppsApplicationIdEndpointsEndpointId = os
  .route({
    method: 'PUT',
    path: '/v1/apps/{application-id}/endpoints/{endpoint-id}',
    description:
      'Creates a new endpoint for an application or updates the settings and attributes of an existing endpoint for an application. You can also use this operation to define custom attributes for an endpoint. If an update includes one or more values for a custom attribute, Amazon Pinpoint replaces (overwrites) any existing values with the new values.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'application-id': v.string(),
      'endpoint-id': v.string(),
      EndpointRequest: v.pipe(
        v.partial(
          v.object({
            Address: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The destination address for messages or push notifications that you send to the endpoint. The address varies by channel. For a push-notification channel, use the token provided by the push notification service, such as an Apple Push Notification service (APNs) device token or a Firebase Cloud Messaging (FCM) registration token. For the SMS channel, use a phone number in E.164 format, such as +12065550100. For the email channel, use an email address.',
                ),
              ),
            ]),
            Attributes: v.intersect([
              MapOfListOfStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>One or more custom attributes that describe the endpoint by associating a name with an array of values. For example, the value of a custom attribute named Interests might be: ["Science", "Music", "Travel"]. You can use these attributes as filter criteria when you create segments. Attribute names are case sensitive.</p> <p>An attribute name can contain up to 50 characters. An attribute value can contain up to 100 characters. When you define the name of a custom attribute, avoid using the following characters: number sign (#), colon (:), question mark (?), backslash (\\), and slash (/). The Amazon Pinpoint console can\'t display attribute names that contain these characters. This restriction doesn\'t apply to attribute values.</p>',
                ),
              ),
            ]),
            ChannelType: v.intersect([
              ChannelTypeSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The channel to use when sending messages or push notifications to the endpoint.',
                ),
              ),
            ]),
            Demographic: v.intersect([
              EndpointDemographicSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The demographic information for the endpoint, such as the time zone and platform.',
                ),
              ),
            ]),
            EffectiveDate: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The date and time, in ISO 8601 format, when the endpoint is updated.',
                ),
              ),
            ]),
            EndpointStatus: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>Specifies whether to send messages or push notifications to the endpoint. Valid values are: ACTIVE, messages are sent to the endpoint; and, INACTIVE, messages aren’t sent to the endpoint.</p> <p>Amazon Pinpoint automatically sets this value to ACTIVE when you create an endpoint or update an existing endpoint. Amazon Pinpoint automatically sets this value to INACTIVE if you update another endpoint that has the same address specified by the Address property.</p>',
                ),
              ),
            ]),
            Location: v.intersect([
              EndpointLocationSchema,
              v.pipe(v.any(), v.description('The geographic information for the endpoint.')),
            ]),
            Metrics: v.intersect([
              MapOfDoubleSchema,
              v.pipe(
                v.any(),
                v.description(
                  'One or more custom metrics that your app reports to Amazon Pinpoint for the endpoint.',
                ),
              ),
            ]),
            OptOut: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "Specifies whether the user who's associated with the endpoint has opted out of receiving messages and push notifications from you. Possible values are: ALL, the user has opted out and doesn't want to receive any messages or push notifications; and, NONE, the user hasn't opted out and wants to receive all messages and push notifications.",
                ),
              ),
            ]),
            RequestId: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The unique identifier for the most recent request to update the endpoint.',
                ),
              ),
            ]),
            User: v.intersect([
              EndpointUserSchema,
              v.pipe(
                v.any(),
                v.description(
                  "One or more custom attributes that describe the user who's associated with the endpoint.",
                ),
              ),
            ]),
          }),
        ),
        v.description('Specifies the channel type and other settings for an endpoint.'),
      ),
    }),
  )
  .output(UpdateEndpointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AppsApplicationIdEndpointsEndpointId = os
  .route({
    method: 'DELETE',
    path: '/v1/apps/{application-id}/endpoints/{endpoint-id}',
    description: 'Deletes an endpoint from an application.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(v.object({ 'application-id': v.string(), 'endpoint-id': v.string() }))
  .output(DeleteEndpointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsApplicationIdEventstream = os
  .route({
    method: 'GET',
    path: '/v1/apps/{application-id}/eventstream',
    description: 'Retrieves information about the event stream settings for an application.',
    successDescription: 'Success',
  })
  .input(v.object({ 'application-id': v.string() }))
  .output(GetEventStreamResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AppsApplicationIdEventstream = os
  .route({
    method: 'POST',
    path: '/v1/apps/{application-id}/eventstream',
    description:
      'Creates a new event stream for an application or updates the settings of an existing event stream for an application.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      'application-id': v.string(),
      WriteEventStream: v.pipe(
        v.partial(
          v.object({
            DestinationStreamArn: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The Amazon Resource Name (ARN) of the Amazon Kinesis data stream or Amazon Kinesis Data Firehose delivery stream that you want to publish event data to.</p> <p>For a Kinesis data stream, the ARN format is: arn:aws:kinesis:<replaceable>region</replaceable>:<replaceable>account-id</replaceable>:stream/<replaceable>stream_name</replaceable>\n               </p> <p>For a Kinesis Data Firehose delivery stream, the ARN format is: arn:aws:firehose:<replaceable>region</replaceable>:<replaceable>account-id</replaceable>:deliverystream/<replaceable>stream_name</replaceable>\n               </p>',
                ),
              ),
            ]),
            RoleArn: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to publish event data to the stream in your AWS account.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies the Amazon Resource Name (ARN) of an event stream to publish events to and the AWS Identity and Access Management (IAM) role to use when publishing those events.',
        ),
      ),
    }),
  )
  .output(PutEventStreamResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AppsApplicationIdEventstream = os
  .route({
    method: 'DELETE',
    path: '/v1/apps/{application-id}/eventstream',
    description: 'Deletes the event stream for an application.',
    successDescription: 'Success',
  })
  .input(v.object({ 'application-id': v.string() }))
  .output(DeleteEventStreamResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsApplicationIdChannelsGcm = os
  .route({
    method: 'GET',
    path: '/v1/apps/{application-id}/channels/gcm',
    description:
      'Retrieves information about the status and settings of the GCM channel for an application.',
    successDescription: 'Success',
  })
  .input(v.object({ 'application-id': v.string() }))
  .output(GetGcmChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1AppsApplicationIdChannelsGcm = os
  .route({
    method: 'PUT',
    path: '/v1/apps/{application-id}/channels/gcm',
    description:
      'Enables the GCM channel for an application or updates the status and settings of the GCM channel for an application.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      'application-id': v.string(),
      GCMChannelRequest: v.pipe(
        v.partial(
          v.object({
            ApiKey: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The Web API Key, also referred to as an <i>API_KEY</i> or <i>server key</i>, that you received from Google to communicate with Google services.',
                ),
              ),
            ]),
            Enabled: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description('Specifies whether to enable the GCM channel for the application.'),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies the status and settings of the GCM channel for an application. This channel enables Amazon Pinpoint to send push notifications through the Firebase Cloud Messaging (FCM), formerly Google Cloud Messaging (GCM), service.',
        ),
      ),
    }),
  )
  .output(UpdateGcmChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AppsApplicationIdChannelsGcm = os
  .route({
    method: 'DELETE',
    path: '/v1/apps/{application-id}/channels/gcm',
    description:
      'Disables the GCM channel for an application and deletes any existing settings for the channel.',
    successDescription: 'Success',
  })
  .input(v.object({ 'application-id': v.string() }))
  .output(DeleteGcmChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsApplicationIdJourneysJourneyId = os
  .route({
    method: 'GET',
    path: '/v1/apps/{application-id}/journeys/{journey-id}',
    description:
      'Retrieves information about the status, configuration, and other settings for a journey.',
    successDescription: 'Success',
  })
  .input(v.object({ 'application-id': v.string(), 'journey-id': v.string() }))
  .output(GetJourneyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1AppsApplicationIdJourneysJourneyId = os
  .route({
    method: 'PUT',
    path: '/v1/apps/{application-id}/journeys/{journey-id}',
    description: 'Updates the configuration and other settings for a journey.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      'application-id': v.string(),
      'journey-id': v.string(),
      WriteJourneyRequest: v.pipe(
        v.partial(
          v.object({
            Activities: v.intersect([
              MapOfActivitySchema,
              v.pipe(
                v.any(),
                v.description(
                  'A map that contains a set of Activity objects, one object for each activity in the journey. For each Activity object, the key is the unique identifier (string) for an activity and the value is the settings for the activity. An activity identifier can contain a maximum of 100 characters. The characters must be alphanumeric characters.',
                ),
              ),
            ]),
            CreationDate: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description('The date, in ISO 8601 format, when the journey was created.'),
              ),
            ]),
            LastModifiedDate: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description('The date, in ISO 8601 format, when the journey was last modified.'),
              ),
            ]),
            Limits: v.intersect([
              JourneyLimitsSchema,
              v.pipe(v.any(), v.description('The messaging and entry limits for the journey.')),
            ]),
            LocalTime: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  "Specifies whether the journey's scheduled start and end times use each participant's local time. To base the schedule on each participant's local time, set this value to true.",
                ),
              ),
            ]),
            Name: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "The name of the journey. A journey name can contain a maximum of 150 characters. The characters can be alphanumeric characters or symbols, such as underscores (_) or hyphens (-). A journey name can't contain any spaces.",
                ),
              ),
            ]),
            QuietTime: v.intersect([
              QuietTimeSchema,
              v.pipe(
                v.any(),
                v.description(
                  "<p>The quiet time settings for the journey. Quiet time is a specific time range when a journey doesn't send messages to participants, if all the following conditions are met:</p> <ul><li><p>The EndpointDemographic.Timezone property of the endpoint for the participant is set to a valid value.</p></li> <li><p>The current time in the participant's time zone is later than or equal to the time specified by the QuietTime.Start property for the journey.</p></li> <li><p>The current time in the participant's time zone is earlier than or equal to the time specified by the QuietTime.End property for the journey.</p></li></ul> <p>If any of the preceding conditions isn't met, the participant will receive messages from the journey, even if quiet time is enabled.</p>",
                ),
              ),
            ]),
            RefreshFrequency: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The frequency with which Amazon Pinpoint evaluates segment and event data for the journey, as a duration in ISO 8601 format.',
                ),
              ),
            ]),
            Schedule: v.intersect([
              JourneyScheduleSchema,
              v.pipe(v.any(), v.description('The schedule settings for the journey.')),
            ]),
            StartActivity: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The unique identifier for the first activity in the journey. The identifier for this activity can contain a maximum of 128 characters. The characters must be alphanumeric characters.',
                ),
              ),
            ]),
            StartCondition: v.intersect([
              StartConditionSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The segment that defines which users are participants in the journey.',
                ),
              ),
            ]),
            State: v.intersect([
              StateSchema,
              v.pipe(
                v.any(),
                v.description(
                  "<p>The status of the journey. Valid values are:</p> <ul><li><p>DRAFT - Saves the journey and doesn't publish it.</p></li> <li><p>ACTIVE - Saves and publishes the journey. Depending on the journey's schedule, the journey starts running immediately or at the scheduled start time. If a journey's status is ACTIVE, you can't add, change, or remove activities from it.</p></li></ul> <p>PAUSED, CANCELLED, COMPLETED, and CLOSED states are not supported in requests to create or update a journey. To cancel, pause, or resume a journey, use the <link  linkend=\"apps-application-id-journeys-journey-id-state\">Journey State</link> resource.</p>",
                ),
              ),
            ]),
            WaitForQuietTime: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Specifies whether endpoints in quiet hours should enter a wait till the end of their quiet hours.',
                ),
              ),
            ]),
            RefreshOnSegmentUpdate: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description('Specifies whether a journey should be refreshed on segment update.'),
              ),
            ]),
            JourneyChannelSettings: v.intersect([
              JourneyChannelSettingsSchema,
              v.pipe(
                v.any(),
                v.description('The channel-specific configurations for the journey.'),
              ),
            ]),
            SendingSchedule: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Indicates if journey have Advance Quiet Time (OpenHours and ClosedDays). This flag should be set to true in order to allow (OpenHours and ClosedDays)',
                ),
              ),
            ]),
            OpenHours: v.intersect([
              OpenHoursSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The time when journey allow to send messages. QuietTime should be configured first and SendingSchedule should be set to true.',
                ),
              ),
            ]),
            ClosedDays: v.intersect([
              ClosedDaysSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The time when journey will stop sending messages. QuietTime should be configured first and SendingSchedule should be set to true.',
                ),
              ),
            ]),
          }),
        ),
        v.description('Specifies the configuration and other settings for a journey.'),
      ),
    }),
  )
  .output(UpdateJourneyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AppsApplicationIdJourneysJourneyId = os
  .route({
    method: 'DELETE',
    path: '/v1/apps/{application-id}/journeys/{journey-id}',
    description: 'Deletes a journey from an application.',
    successDescription: 'Success',
  })
  .input(v.object({ 'application-id': v.string(), 'journey-id': v.string() }))
  .output(DeleteJourneyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1RecommendersRecommenderId = os
  .route({
    method: 'GET',
    path: '/v1/recommenders/{recommender-id}',
    description:
      'Retrieves information about an Amazon Pinpoint configuration for a recommender model.',
    successDescription: 'Success',
  })
  .input(v.object({ 'recommender-id': v.string() }))
  .output(GetRecommenderConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1RecommendersRecommenderId = os
  .route({
    method: 'PUT',
    path: '/v1/recommenders/{recommender-id}',
    description: 'Updates an Amazon Pinpoint configuration for a recommender model.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      'recommender-id': v.string(),
      UpdateRecommenderConfiguration: v.pipe(
        v.partial(
          v.object({
            Attributes: v.intersect([
              MapOfStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "<p>A map of key-value pairs that defines 1-10 custom endpoint or user attributes, depending on the value for the RecommendationProviderIdType property. Each of these attributes temporarily stores a recommended item that's retrieved from the recommender model and sent to an AWS Lambda function for additional processing. Each attribute can be used as a message variable in a message template.</p> <p>In the map, the key is the name of a custom attribute and the value is a custom display name for that attribute. The display name appears in the <b>Attribute finder</b> of the template editor on the Amazon Pinpoint console. The following restrictions apply to these names:</p> <ul><li><p>An attribute name must start with a letter or number and it can contain up to 50 characters. The characters can be letters, numbers, underscores (_), or hyphens (-). Attribute names are case sensitive and must be unique.</p></li> <li><p>An attribute display name must start with a letter or number and it can contain up to 25 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-).</p></li></ul> <p>This object is required if the configuration invokes an AWS Lambda function (RecommendationTransformerUri) to process recommendation data. Otherwise, don't include this object in your request.</p>",
                ),
              ),
            ]),
            Description: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A custom description of the configuration for the recommender model. The description can contain up to 128 characters. The characters can be letters, numbers, spaces, or the following symbols: _ ; () , ‐.',
                ),
              ),
            ]),
            Name: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A custom name of the configuration for the recommender model. The name must start with a letter or number and it can contain up to 128 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-).',
                ),
              ),
            ]),
            RecommendationProviderIdType: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "<p>The type of Amazon Pinpoint ID to associate with unique user IDs in the recommender model. This value enables the model to use attribute and event data that’s specific to a particular endpoint or user in an Amazon Pinpoint application. Valid values are:</p> <ul><li><p>PINPOINT_ENDPOINT_ID - Associate each user in the model with a particular endpoint in Amazon Pinpoint. The data is correlated based on endpoint IDs in Amazon Pinpoint. This is the default value.</p></li> <li><p>PINPOINT_USER_ID - Associate each user in the model with a particular user and endpoint in Amazon Pinpoint. The data is correlated based on user IDs in Amazon Pinpoint. If you specify this value, an endpoint definition in Amazon Pinpoint has to specify both a user ID (UserId) and an endpoint ID. Otherwise, messages won’t be sent to the user's endpoint.</p></li></ul>",
                ),
              ),
            ]),
            RecommendationProviderRoleArn: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The Amazon Resource Name (ARN) of the AWS Identity and Access Management (IAM) role that authorizes Amazon Pinpoint to retrieve recommendation data from the recommender model.',
                ),
              ),
            ]),
            RecommendationProviderUri: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The Amazon Resource Name (ARN) of the recommender model to retrieve recommendation data from. This value must match the ARN of an Amazon Personalize campaign.',
                ),
              ),
            ]),
            RecommendationTransformerUri: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "The name or Amazon Resource Name (ARN) of the AWS Lambda function to invoke for additional processing of recommendation data that's retrieved from the recommender model.",
                ),
              ),
            ]),
            RecommendationsDisplayName: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "<p>A custom display name for the standard endpoint or user attribute (RecommendationItems) that temporarily stores recommended items for each endpoint or user, depending on the value for the RecommendationProviderIdType property. This value is required if the configuration doesn't invoke an AWS Lambda function (RecommendationTransformerUri) to perform additional processing of recommendation data.</p> <p>This name appears in the <b>Attribute finder</b> of the template editor on the Amazon Pinpoint console. The name can contain up to 25 characters. The characters can be letters, numbers, spaces, underscores (_), or hyphens (-). These restrictions don't apply to attribute values.</p>",
                ),
              ),
            ]),
            RecommendationsPerMessage: v.intersect([
              IntegerSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The number of recommended items to retrieve from the model for each endpoint or user, depending on the value for the RecommendationProviderIdType property. This number determines how many recommended items are available for use in message variables. The minimum value is 1. The maximum value is 5. The default value is 5.</p> <p>To use multiple recommended items and custom attributes with message variables, you have to use an AWS Lambda function (RecommendationTransformerUri) to perform additional processing of recommendation data.</p>',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies Amazon Pinpoint configuration settings for retrieving and processing recommendation data from a recommender model.',
        ),
      ),
    }),
  )
  .output(UpdateRecommenderConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1RecommendersRecommenderId = os
  .route({
    method: 'DELETE',
    path: '/v1/recommenders/{recommender-id}',
    description: 'Deletes an Amazon Pinpoint configuration for a recommender model.',
    successDescription: 'Success',
  })
  .input(v.object({ 'recommender-id': v.string() }))
  .output(DeleteRecommenderConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsApplicationIdSegmentsSegmentId = os
  .route({
    method: 'GET',
    path: '/v1/apps/{application-id}/segments/{segment-id}',
    description:
      "Retrieves information about the configuration, dimension, and other settings for a specific segment that's associated with an application.",
    successDescription: 'Success',
  })
  .input(v.object({ 'application-id': v.string(), 'segment-id': v.string() }))
  .output(GetSegmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1AppsApplicationIdSegmentsSegmentId = os
  .route({
    method: 'PUT',
    path: '/v1/apps/{application-id}/segments/{segment-id}',
    description:
      "Creates a new segment for an application or updates the configuration, dimension, and other settings for an existing segment that's associated with an application.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      'application-id': v.string(),
      'segment-id': v.string(),
      WriteSegmentRequest: v.pipe(
        v.partial(
          v.object({
            Dimensions: v.intersect([
              SegmentDimensionsSchema,
              v.pipe(
                v.any(),
                v.description('The criteria that define the dimensions for the segment.'),
              ),
            ]),
            Name: v.intersect([
              StringSchema,
              v.pipe(v.any(), v.description('The name of the segment.')),
            ]),
            SegmentGroups: v.intersect([
              SegmentGroupListSchema,
              v.pipe(
                v.any(),
                v.description(
                  "The segment group to use and the dimensions to apply to the group's base segments in order to build the segment. A segment group can consist of zero or more base segments. Your request can include only one segment group.",
                ),
              ),
            ]),
            tags: v.intersect([
              MapOfStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A string-to-string map of key-value pairs that defines the tags to associate with the segment. Each tag consists of a required tag key and an associated tag value.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies the configuration, dimension, and other settings for a segment. A WriteSegmentRequest object can include a Dimensions object or a SegmentGroups object, but not both.',
        ),
      ),
    }),
  )
  .output(UpdateSegmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AppsApplicationIdSegmentsSegmentId = os
  .route({
    method: 'DELETE',
    path: '/v1/apps/{application-id}/segments/{segment-id}',
    description: 'Deletes a segment from an application.',
    successDescription: 'Success',
  })
  .input(v.object({ 'application-id': v.string(), 'segment-id': v.string() }))
  .output(DeleteSegmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsApplicationIdChannelsSms = os
  .route({
    method: 'GET',
    path: '/v1/apps/{application-id}/channels/sms',
    description:
      'Retrieves information about the status and settings of the SMS channel for an application.',
    successDescription: 'Success',
  })
  .input(v.object({ 'application-id': v.string() }))
  .output(GetSmsChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1AppsApplicationIdChannelsSms = os
  .route({
    method: 'PUT',
    path: '/v1/apps/{application-id}/channels/sms',
    description:
      'Enables the SMS channel for an application or updates the status and settings of the SMS channel for an application.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      'application-id': v.string(),
      SMSChannelRequest: v.pipe(
        v.partial(
          v.object({
            Enabled: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description('Specifies whether to enable the SMS channel for the application.'),
              ),
            ]),
            SenderId: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "The identity that you want to display on recipients' devices when they receive messages from the SMS channel.",
                ),
              ),
            ]),
            ShortCode: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The registered short code that you want to use when you send messages through the SMS channel.',
                ),
              ),
            ]),
          }),
        ),
        v.description('Specifies the status and settings of the SMS channel for an application.'),
      ),
    }),
  )
  .output(UpdateSmsChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AppsApplicationIdChannelsSms = os
  .route({
    method: 'DELETE',
    path: '/v1/apps/{application-id}/channels/sms',
    description:
      'Disables the SMS channel for an application and deletes any existing settings for the channel.',
    successDescription: 'Success',
  })
  .input(v.object({ 'application-id': v.string() }))
  .output(DeleteSmsChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsApplicationIdUsersUserId = os
  .route({
    method: 'GET',
    path: '/v1/apps/{application-id}/users/{user-id}',
    description:
      'Retrieves information about all the endpoints that are associated with a specific user ID.',
    successDescription: 'Success',
  })
  .input(v.object({ 'application-id': v.string(), 'user-id': v.string() }))
  .output(GetUserEndpointsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AppsApplicationIdUsersUserId = os
  .route({
    method: 'DELETE',
    path: '/v1/apps/{application-id}/users/{user-id}',
    description: 'Deletes all the endpoints that are associated with a specific user ID.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(v.object({ 'application-id': v.string(), 'user-id': v.string() }))
  .output(DeleteUserEndpointsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsApplicationIdChannelsVoice = os
  .route({
    method: 'GET',
    path: '/v1/apps/{application-id}/channels/voice',
    description:
      'Retrieves information about the status and settings of the voice channel for an application.',
    successDescription: 'Success',
  })
  .input(v.object({ 'application-id': v.string() }))
  .output(GetVoiceChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1AppsApplicationIdChannelsVoice = os
  .route({
    method: 'PUT',
    path: '/v1/apps/{application-id}/channels/voice',
    description:
      'Enables the voice channel for an application or updates the status and settings of the voice channel for an application.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      'application-id': v.string(),
      VoiceChannelRequest: v.pipe(
        v.partial(
          v.object({
            Enabled: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description('Specifies whether to enable the voice channel for the application.'),
              ),
            ]),
          }),
        ),
        v.description('Specifies the status and settings of the voice channel for an application.'),
      ),
    }),
  )
  .output(UpdateVoiceChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AppsApplicationIdChannelsVoice = os
  .route({
    method: 'DELETE',
    path: '/v1/apps/{application-id}/channels/voice',
    description:
      'Disables the voice channel for an application and deletes any existing settings for the channel.',
    successDescription: 'Success',
  })
  .input(v.object({ 'application-id': v.string() }))
  .output(DeleteVoiceChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsApplicationIdKpisDaterangeKpiName = os
  .route({
    method: 'GET',
    path: '/v1/apps/{application-id}/kpis/daterange/{kpi-name}',
    description:
      'Retrieves (queries) pre-aggregated data for a standard metric that applies to an application.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      'application-id': v.string(),
      'kpi-name': v.string(),
      'end-time': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      'next-token': v.optional(v.string()),
      'page-size': v.optional(v.string()),
      'start-time': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  )
  .output(GetApplicationDateRangeKpiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsApplicationIdSettings = os
  .route({
    method: 'GET',
    path: '/v1/apps/{application-id}/settings',
    description: 'Retrieves information about the settings for an application.',
    successDescription: 'Success',
  })
  .input(v.object({ 'application-id': v.string() }))
  .output(GetApplicationSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1AppsApplicationIdSettings = os
  .route({
    method: 'PUT',
    path: '/v1/apps/{application-id}/settings',
    description: 'Updates the settings for an application.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      'application-id': v.string(),
      WriteApplicationSettingsRequest: v.pipe(
        v.partial(
          v.object({
            CampaignHook: v.intersect([
              CampaignHookSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The settings for the AWS Lambda function to invoke by default as a code hook for campaigns in the application. You can use this hook to customize segments that are used by campaigns in the application.</p> <p>To override these settings and define custom settings for a specific campaign, use the CampaignHook object of the <link  linkend="apps-application-id-campaigns-campaign-id">Campaign</link> resource.</p>',
                ),
              ),
            ]),
            CloudWatchMetricsEnabled: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Specifies whether to enable application-related alarms in Amazon CloudWatch.',
                ),
              ),
            ]),
            EventTaggingEnabled: BooleanSchema,
            Limits: v.intersect([
              CampaignLimitsSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The default sending limits for campaigns in the application. To override these limits and define custom limits for a specific campaign or journey, use the <link  linkend="apps-application-id-campaigns-campaign-id">Campaign</link> resource or the <link  linkend="apps-application-id-journeys-journey-id">Journey</link> resource, respectively.',
                ),
              ),
            ]),
            QuietTime: v.intersect([
              QuietTimeSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The default quiet time for campaigns in the application. Quiet time is a specific time range when messages aren\'t sent to endpoints, if all the following conditions are met:</p> <ul><li><p>The EndpointDemographic.Timezone property of the endpoint is set to a valid value.</p></li> <li><p>The current time in the endpoint\'s time zone is later than or equal to the time specified by the QuietTime.Start property for the application (or a campaign or journey that has custom quiet time settings).</p></li> <li><p>The current time in the endpoint\'s time zone is earlier than or equal to the time specified by the QuietTime.End property for the application (or a campaign or journey that has custom quiet time settings).</p></li></ul> <p>If any of the preceding conditions isn\'t met, the endpoint will receive messages from a campaign or journey, even if quiet time is enabled.</p> <p>To override the default quiet time settings for a specific campaign or journey, use the <link  linkend="apps-application-id-campaigns-campaign-id">Campaign</link> resource or the <link  linkend="apps-application-id-journeys-journey-id">Journey</link> resource to define a custom quiet time for the campaign or journey.</p>',
                ),
              ),
            ]),
          }),
        ),
        v.description('Specifies the default settings for an application.'),
      ),
    }),
  )
  .output(UpdateApplicationSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsApplicationIdCampaignsCampaignIdActivities = os
  .route({
    method: 'GET',
    path: '/v1/apps/{application-id}/campaigns/{campaign-id}/activities',
    description: 'Retrieves information about all the activities for a campaign.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      'application-id': v.string(),
      'campaign-id': v.string(),
      'page-size': v.optional(v.string()),
      token: v.optional(v.string()),
    }),
  )
  .output(GetCampaignActivitiesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsApplicationIdCampaignsCampaignIdKpisDaterangeKpiName = os
  .route({
    method: 'GET',
    path: '/v1/apps/{application-id}/campaigns/{campaign-id}/kpis/daterange/{kpi-name}',
    description:
      'Retrieves (queries) pre-aggregated data for a standard metric that applies to a campaign.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      'application-id': v.string(),
      'campaign-id': v.string(),
      'kpi-name': v.string(),
      'end-time': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      'next-token': v.optional(v.string()),
      'page-size': v.optional(v.string()),
      'start-time': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  )
  .output(GetCampaignDateRangeKpiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsApplicationIdCampaignsCampaignIdVersionsVersion = os
  .route({
    method: 'GET',
    path: '/v1/apps/{application-id}/campaigns/{campaign-id}/versions/{version}',
    description:
      'Retrieves information about the status, configuration, and other settings for a specific version of a campaign.',
    successDescription: 'Success',
  })
  .input(v.object({ 'application-id': v.string(), 'campaign-id': v.string(), version: v.string() }))
  .output(GetCampaignVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsApplicationIdCampaignsCampaignIdVersions = os
  .route({
    method: 'GET',
    path: '/v1/apps/{application-id}/campaigns/{campaign-id}/versions',
    description:
      'Retrieves information about the status, configuration, and other settings for all versions of a campaign.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      'application-id': v.string(),
      'campaign-id': v.string(),
      'page-size': v.optional(v.string()),
      token: v.optional(v.string()),
    }),
  )
  .output(GetCampaignVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsApplicationIdChannels = os
  .route({
    method: 'GET',
    path: '/v1/apps/{application-id}/channels',
    description:
      'Retrieves information about the history and status of each channel for an application.',
    successDescription: 'Success',
  })
  .input(v.object({ 'application-id': v.string() }))
  .output(GetChannelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsApplicationIdJobsExportJobId = os
  .route({
    method: 'GET',
    path: '/v1/apps/{application-id}/jobs/export/{job-id}',
    description:
      'Retrieves information about the status and settings of a specific export job for an application.',
    successDescription: 'Success',
  })
  .input(v.object({ 'application-id': v.string(), 'job-id': v.string() }))
  .output(GetExportJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsApplicationIdJobsImportJobId = os
  .route({
    method: 'GET',
    path: '/v1/apps/{application-id}/jobs/import/{job-id}',
    description:
      'Retrieves information about the status and settings of a specific import job for an application.',
    successDescription: 'Success',
  })
  .input(v.object({ 'application-id': v.string(), 'job-id': v.string() }))
  .output(GetImportJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsApplicationIdEndpointsEndpointIdInappmessages = os
  .route({
    method: 'GET',
    path: '/v1/apps/{application-id}/endpoints/{endpoint-id}/inappmessages',
    description: 'Retrieves the in-app messages targeted for the provided endpoint ID.',
    successDescription: 'Success',
  })
  .input(v.object({ 'application-id': v.string(), 'endpoint-id': v.string() }))
  .output(GetInAppMessagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsApplicationIdJourneysJourneyIdKpisDaterangeKpiName = os
  .route({
    method: 'GET',
    path: '/v1/apps/{application-id}/journeys/{journey-id}/kpis/daterange/{kpi-name}',
    description:
      'Retrieves (queries) pre-aggregated data for a standard engagement metric that applies to a journey.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      'application-id': v.string(),
      'journey-id': v.string(),
      'kpi-name': v.string(),
      'end-time': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      'next-token': v.optional(v.string()),
      'page-size': v.optional(v.string()),
      'start-time': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  )
  .output(GetJourneyDateRangeKpiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsApplicationIdJourneysJourneyIdActivitiesJourneyActivityIdExecutionMetrics = os
  .route({
    method: 'GET',
    path: '/v1/apps/{application-id}/journeys/{journey-id}/activities/{journey-activity-id}/execution-metrics',
    description:
      'Retrieves (queries) pre-aggregated data for a standard execution metric that applies to a journey activity.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      'application-id': v.string(),
      'journey-activity-id': v.string(),
      'journey-id': v.string(),
      'next-token': v.optional(v.string()),
      'page-size': v.optional(v.string()),
    }),
  )
  .output(GetJourneyExecutionActivityMetricsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsApplicationIdJourneysJourneyIdExecutionMetrics = os
  .route({
    method: 'GET',
    path: '/v1/apps/{application-id}/journeys/{journey-id}/execution-metrics',
    description:
      'Retrieves (queries) pre-aggregated data for a standard execution metric that applies to a journey.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      'application-id': v.string(),
      'journey-id': v.string(),
      'next-token': v.optional(v.string()),
      'page-size': v.optional(v.string()),
    }),
  )
  .output(GetJourneyExecutionMetricsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsApplicationIdSegmentsSegmentIdJobsExport = os
  .route({
    method: 'GET',
    path: '/v1/apps/{application-id}/segments/{segment-id}/jobs/export',
    description:
      'Retrieves information about the status and settings of the export jobs for a segment.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      'application-id': v.string(),
      'segment-id': v.string(),
      'page-size': v.optional(v.string()),
      token: v.optional(v.string()),
    }),
  )
  .output(GetSegmentExportJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsApplicationIdSegmentsSegmentIdJobsImport = os
  .route({
    method: 'GET',
    path: '/v1/apps/{application-id}/segments/{segment-id}/jobs/import',
    description:
      'Retrieves information about the status and settings of the import jobs for a segment.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      'application-id': v.string(),
      'segment-id': v.string(),
      'page-size': v.optional(v.string()),
      token: v.optional(v.string()),
    }),
  )
  .output(GetSegmentImportJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsApplicationIdSegmentsSegmentIdVersionsVersion = os
  .route({
    method: 'GET',
    path: '/v1/apps/{application-id}/segments/{segment-id}/versions/{version}',
    description:
      "Retrieves information about the configuration, dimension, and other settings for a specific version of a segment that's associated with an application.",
    successDescription: 'Success',
  })
  .input(v.object({ 'application-id': v.string(), 'segment-id': v.string(), version: v.string() }))
  .output(GetSegmentVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsApplicationIdSegmentsSegmentIdVersions = os
  .route({
    method: 'GET',
    path: '/v1/apps/{application-id}/segments/{segment-id}/versions',
    description:
      "Retrieves information about the configuration, dimension, and other settings for all the versions of a specific segment that's associated with an application.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      'application-id': v.string(),
      'segment-id': v.string(),
      'page-size': v.optional(v.string()),
      token: v.optional(v.string()),
    }),
  )
  .output(GetSegmentVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TagsResourceArn = os
  .route({
    method: 'GET',
    path: '/v1/tags/{resource-arn}',
    description:
      'Retrieves all the tags (keys and values) that are associated with an application, campaign, message template, or segment.',
    successDescription: 'Success',
  })
  .input(v.object({ 'resource-arn': v.string() }))
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TagsResourceArn = os
  .route({
    method: 'POST',
    path: '/v1/tags/{resource-arn}',
    description:
      'Adds one or more tags (keys and values) to an application, campaign, message template, or segment.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'resource-arn': v.string(),
      TagsModel: v.pipe(
        v.partial(
          v.object({
            tags: v.intersect([
              MapOfStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>A string-to-string map of key-value pairs that defines the tags for an application, campaign, message template, or segment. Each of these resources can have a maximum of 50 tags.</p> <p>Each tag consists of a required tag key and an associated tag value. The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.</p>',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies the tags (keys and values) for an application, campaign, message template, or segment.',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TemplatesTemplateNameTemplateTypeVersions = os
  .route({
    method: 'GET',
    path: '/v1/templates/{template-name}/{template-type}/versions',
    description: 'Retrieves information about all the versions of a specific message template.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      'template-name': v.string(),
      'template-type': v.string(),
      'next-token': v.optional(v.string()),
      'page-size': v.optional(v.string()),
    }),
  )
  .output(ListTemplateVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Templates = os
  .route({
    method: 'GET',
    path: '/v1/templates',
    description:
      'Retrieves information about all the message templates that are associated with your Amazon Pinpoint account.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      'next-token': v.optional(v.string()),
      'page-size': v.optional(v.string()),
      prefix: v.optional(v.string()),
      'template-type': v.optional(v.string()),
    }),
  )
  .output(ListTemplatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1PhoneNumberValidate = os
  .route({
    method: 'POST',
    path: '/v1/phone/number/validate',
    description: 'Retrieves information about a phone number.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      NumberValidateRequest: v.pipe(
        v.partial(
          v.object({
            IsoCountryCode: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The two-character code, in ISO 3166-1 alpha-2 format, for the country or region where the phone number was originally registered.',
                ),
              ),
            ]),
            PhoneNumber: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The phone number to retrieve information about. The phone number that you provide should include a valid numeric country code. Otherwise, the operation might result in an error.',
                ),
              ),
            ]),
          }),
        ),
        v.description('Specifies a phone number to validate and retrieve information about.'),
      ),
    }),
  )
  .output(PhoneNumberValidateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AppsApplicationIdEvents = os
  .route({
    method: 'POST',
    path: '/v1/apps/{application-id}/events',
    description:
      'Creates a new event to record for endpoints, or creates or updates endpoint data that existing events are associated with.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'application-id': v.string(),
      EventsRequest: v.pipe(
        v.partial(
          v.object({
            BatchItem: v.intersect([
              MapOfEventsBatchSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The batch of events to process. For each item in a batch, the endpoint ID acts as a key that has an EventsBatch object as its value.',
                ),
              ),
            ]),
          }),
        ),
        v.description('Specifies a batch of events to process.'),
      ),
    }),
  )
  .output(PutEventsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1AppsApplicationIdAttributesAttributeType = os
  .route({
    method: 'PUT',
    path: '/v1/apps/{application-id}/attributes/{attribute-type}',
    description:
      'Removes one or more attributes, of the same attribute type, from all the endpoints that are associated with an application.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      'application-id': v.string(),
      'attribute-type': v.string(),
      UpdateAttributesRequest: v.pipe(
        v.partial(
          v.object({
            Blacklist: v.intersect([
              ListOfStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'An array of the attributes to remove from all the endpoints that are associated with the application. The array can specify the complete, exact name of each attribute to remove or it can specify a glob pattern that an attribute name must match in order for the attribute to be removed.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies one or more attributes to remove from all the endpoints that are associated with an application.',
        ),
      ),
    }),
  )
  .output(RemoveAttributesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AppsApplicationIdMessages = os
  .route({
    method: 'POST',
    path: '/v1/apps/{application-id}/messages',
    description: 'Creates and sends a direct message.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      'application-id': v.string(),
      MessageRequest: v.pipe(
        v.partial(
          v.object({
            Addresses: v.intersect([
              MapOfAddressConfigurationSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A map of key-value pairs, where each key is an address and each value is an <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-addressconfiguration">AddressConfiguration</a> object. An address can be a push notification token, a phone number, or an email address. You can use an <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-addressconfiguration">AddressConfiguration</a> object to tailor the message for an address by specifying settings such as content overrides and message variables.',
                ),
              ),
            ]),
            Context: v.intersect([
              MapOfStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A map of custom attributes to attach to the message. For a push notification, this payload is added to the data.pinpoint object. For an email or text message, this payload is added to email/SMS delivery receipt event attributes.',
                ),
              ),
            ]),
            Endpoints: v.intersect([
              MapOfEndpointSendConfigurationSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A map of key-value pairs, where each key is an endpoint ID and each value is an <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-endpointsendconfiguration">EndpointSendConfiguration</a> object. You can use an <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-endpointsendconfiguration">EndpointSendConfiguration</a> object to tailor the message for an endpoint by specifying settings such as content overrides and message variables.',
                ),
              ),
            ]),
            MessageConfiguration: v.intersect([
              DirectMessageConfigurationSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The settings and content for the default message and any default messages that you defined for specific channels.',
                ),
              ),
            ]),
            TemplateConfiguration: v.intersect([
              TemplateConfigurationSchema,
              v.pipe(v.any(), v.description('The message template to use for the message.')),
            ]),
            TraceId: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The unique identifier for tracing the message. This identifier is visible to message recipients.',
                ),
              ),
            ]),
          }),
        ),
        v.description('Specifies the configuration and other settings for a message.'),
      ),
    }),
  )
  .output(SendMessagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AppsApplicationIdOtp = os
  .route({
    method: 'POST',
    path: '/v1/apps/{application-id}/otp',
    description: 'Send an OTP message',
    successDescription: 'Success',
  })
  .input(
    v.object({
      'application-id': v.string(),
      SendOTPMessageRequestParameters: v.pipe(
        v.partial(
          v.object({
            AllowedAttempts: v.intersect([
              IntegerSchema,
              v.pipe(v.any(), v.description('The attempts allowed to validate an OTP.')),
            ]),
            BrandName: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The brand name that will be substituted into the OTP message body. Should be owned by calling AWS account.',
                ),
              ),
            ]),
            Channel: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description('Channel type for the OTP message. Supported values: [SMS].'),
              ),
            ]),
            CodeLength: v.intersect([
              IntegerSchema,
              v.pipe(v.any(), v.description('The number of characters in the generated OTP.')),
            ]),
            DestinationIdentity: v.intersect([
              StringSchema,
              v.pipe(v.any(), v.description('The destination identity to send OTP to.')),
            ]),
            EntityId: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A unique Entity ID received from DLT after entity registration is approved.',
                ),
              ),
            ]),
            Language: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The language to be used for the outgoing message body containing the OTP.',
                ),
              ),
            ]),
            OriginationIdentity: v.intersect([
              StringSchema,
              v.pipe(v.any(), v.description('The origination identity used to send OTP from.')),
            ]),
            ReferenceId: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Developer-specified reference identifier. Required to match during OTP verification.',
                ),
              ),
            ]),
            TemplateId: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A unique Template ID received from DLT after entity registration is approved.',
                ),
              ),
            ]),
            ValidityPeriod: v.intersect([
              IntegerSchema,
              v.pipe(
                v.any(),
                v.description('The time in minutes before the OTP is no longer valid.'),
              ),
            ]),
          }),
        ),
        v.description('Send OTP message request parameters.'),
      ),
    }),
  )
  .output(SendOTPMessageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AppsApplicationIdUsersMessages = os
  .route({
    method: 'POST',
    path: '/v1/apps/{application-id}/users-messages',
    description: 'Creates and sends a message to a list of users.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      'application-id': v.string(),
      SendUsersMessageRequest: v.pipe(
        v.partial(
          v.object({
            Context: v.intersect([
              MapOfStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A map of custom attribute-value pairs. For a push notification, Amazon Pinpoint adds these attributes to the data.pinpoint object in the body of the notification payload. Amazon Pinpoint also provides these attributes in the events that it generates for users-messages deliveries.',
                ),
              ),
            ]),
            MessageConfiguration: v.intersect([
              DirectMessageConfigurationSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The settings and content for the default message and any default messages that you defined for specific channels.',
                ),
              ),
            ]),
            TemplateConfiguration: v.intersect([
              TemplateConfigurationSchema,
              v.pipe(v.any(), v.description('The message template to use for the message.')),
            ]),
            TraceId: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The unique identifier for tracing the message. This identifier is visible to message recipients.',
                ),
              ),
            ]),
            Users: v.intersect([
              MapOfEndpointSendConfigurationSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A map that associates user IDs with <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-endpointsendconfiguration">EndpointSendConfiguration</a> objects. You can use an <a href="https://docs.aws.amazon.com/pinpoint/latest/apireference/apps-application-id-messages.html#apps-application-id-messages-model-endpointsendconfiguration">EndpointSendConfiguration</a> object to tailor the message for a user by specifying settings such as content overrides and message variables.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies the configuration and other settings for a message to send to all the endpoints that are associated with a list of users.',
        ),
      ),
    }),
  )
  .output(SendUsersMessagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1TagsResourceArnTagKeys = os
  .route({
    method: 'DELETE',
    path: '/v1/tags/{resource-arn}#tagKeys',
    description:
      'Removes one or more tags (keys and values) from an application, campaign, message template, or segment.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'resource-arn': v.string(),
      tagKeys: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(StringSchema),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1AppsApplicationIdEndpoints = os
  .route({
    method: 'PUT',
    path: '/v1/apps/{application-id}/endpoints',
    description:
      'Creates a new batch of endpoints for an application or updates the settings and attributes of a batch of existing endpoints for an application. You can also use this operation to define custom attributes for a batch of endpoints. If an update includes one or more values for a custom attribute, Amazon Pinpoint replaces (overwrites) any existing values with the new values.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'application-id': v.string(),
      EndpointBatchRequest: v.pipe(
        v.partial(
          v.object({
            Item: v.intersect([
              ListOfEndpointBatchItemSchema,
              v.pipe(
                v.any(),
                v.description(
                  'An array that defines the endpoints to create or update and, for each endpoint, the property values to set or change. An array can contain a maximum of 100 items.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies a batch of endpoints to create or update and the settings and attributes to set or change for each endpoint.',
        ),
      ),
    }),
  )
  .output(UpdateEndpointsBatchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1AppsApplicationIdJourneysJourneyIdState = os
  .route({
    method: 'PUT',
    path: '/v1/apps/{application-id}/journeys/{journey-id}/state',
    description: 'Cancels (stops) an active journey.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      'application-id': v.string(),
      'journey-id': v.string(),
      JourneyStateRequest: v.pipe(
        v.partial(
          v.object({
            State: v.intersect([
              StateSchema,
              v.pipe(
                v.any(),
                v.description(
                  "<p>The status of the journey. Currently, Supported values are ACTIVE, PAUSED, and CANCELLED</p> <p>If you cancel a journey, Amazon Pinpoint continues to perform activities that are currently in progress, until those activities are complete. Amazon Pinpoint also continues to collect and aggregate analytics data for those activities, until they are complete, and any activities that were complete when you cancelled the journey.</p> <p>After you cancel a journey, you can't add, change, or remove any activities from the journey. In addition, Amazon Pinpoint stops evaluating the journey and doesn't perform any activities that haven't started.</p> <p>When the journey is paused, Amazon Pinpoint continues to perform activities that are currently in progress, until those activities are complete. Endpoints will stop entering journeys when the journey is paused and will resume entering the journey after the journey is resumed. For wait activities, wait time is paused when the journey is paused. Currently, PAUSED only supports journeys with a segment refresh interval.</p>",
                ),
              ),
            ]),
          }),
        ),
        v.description('Changes the status of a journey.'),
      ),
    }),
  )
  .output(UpdateJourneyStateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1TemplatesTemplateNameTemplateTypeActiveVersion = os
  .route({
    method: 'PUT',
    path: '/v1/templates/{template-name}/{template-type}/active-version',
    description: 'Changes the status of a specific version of a message template to <i>active</i>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      'template-name': v.string(),
      'template-type': v.string(),
      TemplateActiveVersionRequest: v.pipe(
        v.partial(
          v.object({
            Version: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The version of the message template to use as the active version of the template. Valid values are: latest, for the most recent version of the template; or, the unique identifier for any existing version of the template. If you specify an identifier, the value must match the identifier for an existing template version. To retrieve a list of versions and version identifiers for a template, use the <link  linkend="templates-template-name-template-type-versions">Template Versions</link> resource.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies which version of a message template to use as the active version of the template.',
        ),
      ),
    }),
  )
  .output(UpdateTemplateActiveVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AppsApplicationIdVerifyOtp = os
  .route({
    method: 'POST',
    path: '/v1/apps/{application-id}/verify-otp',
    description: 'Verify an OTP',
    successDescription: 'Success',
  })
  .input(
    v.object({
      'application-id': v.string(),
      VerifyOTPMessageRequestParameters: v.pipe(
        v.partial(
          v.object({
            DestinationIdentity: v.intersect([
              StringSchema,
              v.pipe(v.any(), v.description('The destination identity to send OTP to.')),
            ]),
            Otp: v.intersect([
              StringSchema,
              v.pipe(v.any(), v.description('The OTP the end user provided for verification.')),
            ]),
            ReferenceId: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The reference identifier provided when the OTP was previously sent.',
                ),
              ),
            ]),
          }),
        ),
        v.description('Verify OTP message request.'),
      ),
    }),
  )
  .output(VerifyOTPMessageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
