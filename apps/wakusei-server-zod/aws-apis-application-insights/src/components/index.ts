import * as z from 'zod'

export const ResourceGroupNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9\.\-_]*/)
  .min(1)
  .max(256)

export type ResourceGroupNameSchema = z.infer<typeof ResourceGroupNameSchema>

export const LifeCycleSchema = z.string()

export type LifeCycleSchema = z.infer<typeof LifeCycleSchema>

export const OpsItemSNSTopicArnSchema = z
  .string()
  .regex(/^arn:aws(-\w+)*:[\w\d-]+:([\w\d-]*)?:[\w\d_-]*([:\/].+)*$/)
  .min(20)
  .max(300)

export type OpsItemSNSTopicArnSchema = z.infer<typeof OpsItemSNSTopicArnSchema>

export const OpsCenterEnabledSchema = z.boolean()

export type OpsCenterEnabledSchema = z.infer<typeof OpsCenterEnabledSchema>

export const CWEMonitorEnabledSchema = z.boolean()

export type CWEMonitorEnabledSchema = z.infer<typeof CWEMonitorEnabledSchema>

export const RemarksSchema = z.string()

export type RemarksSchema = z.infer<typeof RemarksSchema>

export const AutoConfigEnabledSchema = z.boolean()

export type AutoConfigEnabledSchema = z.infer<typeof AutoConfigEnabledSchema>

export const DiscoveryTypeSchema = z.enum(['RESOURCE_GROUP_BASED', 'ACCOUNT_BASED'])

export type DiscoveryTypeSchema = z.infer<typeof DiscoveryTypeSchema>

export const ApplicationInfoSchema = z
  .object({
    ResourceGroupName: z
      .intersection(
        ResourceGroupNameSchema,
        z.any().meta({ description: 'The name of the resource group used for the application.' }),
      )
      .exactOptional(),
    LifeCycle: z
      .intersection(
        LifeCycleSchema,
        z.any().meta({ description: 'The lifecycle of the application. ' }),
      )
      .exactOptional(),
    OpsItemSNSTopicArn: z
      .intersection(
        OpsItemSNSTopicArnSchema,
        z
          .any()
          .meta({
            description:
              ' The SNS topic provided to Application Insights that is associated to the created opsItems to receive SNS notifications for opsItem updates. ',
          }),
      )
      .exactOptional(),
    OpsCenterEnabled: z
      .intersection(
        OpsCenterEnabledSchema,
        z
          .any()
          .meta({
            description:
              ' Indicates whether Application Insights will create opsItems for any problem detected by Application Insights for an application. ',
          }),
      )
      .exactOptional(),
    CWEMonitorEnabled: z
      .intersection(
        CWEMonitorEnabledSchema,
        z
          .any()
          .meta({
            description:
              ' Indicates whether Application Insights can listen to CloudWatch events for the application resources, such as <code>instance terminated</code>, <code>failed deployment</code>, and others. ',
          }),
      )
      .exactOptional(),
    Remarks: z
      .intersection(
        RemarksSchema,
        z
          .any()
          .meta({
            description:
              '<p>The issues on the user side that block Application Insights from successfully monitoring an application. Example remarks include:</p> <ul> <li> <p>“Configuring application, detected 1 Errors, 3 Warnings”</p> </li> <li> <p>“Configuring application, detected 1 Unconfigured Components”</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    AutoConfigEnabled: z
      .intersection(
        AutoConfigEnabledSchema,
        z
          .any()
          .meta({
            description:
              ' Indicates whether auto-configuration is turned on for this application. ',
          }),
      )
      .exactOptional(),
    DiscoveryType: z
      .intersection(
        DiscoveryTypeSchema,
        z
          .any()
          .meta({
            description: ' The method used by Application Insights to onboard your resources. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the status of the application.' })

export type ApplicationInfoSchema = z.infer<typeof ApplicationInfoSchema>

export const CreateApplicationResponseSchema = z.object({
  ApplicationInfo: z
    .intersection(
      ApplicationInfoSchema,
      z.any().meta({ description: 'Information about the application.' }),
    )
    .exactOptional(),
})

export type CreateApplicationResponseSchema = z.infer<typeof CreateApplicationResponseSchema>

export const TagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)

export type TagKeySchema = z.infer<typeof TagKeySchema>

export const TagValueSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(0)
  .max(256)

export type TagValueSchema = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(
      TagKeySchema,
      z
        .any()
        .meta({
          description:
            'One part of a key-value pair that defines a tag. The maximum length of a tag key is 128 characters. The minimum length is 1 character.',
        }),
    ),
    Value: z.intersection(
      TagValueSchema,
      z
        .any()
        .meta({
          description:
            "The optional part of a key-value pair that defines a tag. The maximum length of a tag value is 256 characters. The minimum length is 0 characters. If you don't want an application to have a specific tag value, don't specify a value for this parameter.",
        }),
    ),
  })
  .meta({
    description:
      "<p>An object that defines the tags associated with an application. A <i>tag</i> is a label that you optionally define and associate with an application. Tags can help you categorize and manage resources in different ways, such as by purpose, owner, environment, or other criteria.</p> <p>Each tag consists of a required <i>tag key</i> and an associated <i>tag value</i>, both of which you define. A tag key is a general label that acts as a category for a more specific tag value. A tag value acts as a descriptor within a tag key. A tag key can contain as many as 128 characters. A tag value can contain as many as 256 characters. The characters can be Unicode letters, digits, white space, or one of the following symbols: _ . : / = + -. The following additional restrictions apply to tags:</p> <ul> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>For each associated resource, each tag key must be unique and it can have only one value.</p> </li> <li> <p>The <code>aws:</code> prefix is reserved for use by AWS; you can’t use it in any tag keys or values that you define. In addition, you can't edit or remove tag keys or values that use this prefix. </p> </li> </ul>",
  })

export type TagSchema = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema).min(0).max(200)

export type TagListSchema = z.infer<typeof TagListSchema>

export const AutoCreateSchema = z.boolean()

export type AutoCreateSchema = z.infer<typeof AutoCreateSchema>

export const GroupingTypeSchema = z.literal('ACCOUNT_BASED')

export type GroupingTypeSchema = z.infer<typeof GroupingTypeSchema>

export const CreateApplicationRequestSchema = z.object({
  ResourceGroupName: z
    .intersection(
      ResourceGroupNameSchema,
      z.any().meta({ description: 'The name of the resource group.' }),
    )
    .exactOptional(),
  OpsCenterEnabled: z
    .intersection(
      OpsCenterEnabledSchema,
      z
        .any()
        .meta({
          description:
            ' When set to <code>true</code>, creates opsItems for any problems detected on an application. ',
        }),
    )
    .exactOptional(),
  CWEMonitorEnabled: z
    .intersection(
      CWEMonitorEnabledSchema,
      z
        .any()
        .meta({
          description:
            ' Indicates whether Application Insights can listen to CloudWatch events for the application resources, such as <code>instance terminated</code>, <code>failed deployment</code>, and others. ',
        }),
    )
    .exactOptional(),
  OpsItemSNSTopicArn: z
    .intersection(
      OpsItemSNSTopicArnSchema,
      z
        .any()
        .meta({
          description:
            ' The SNS topic provided to Application Insights that is associated to the created opsItem. Allows you to receive notifications for updates to the opsItem. ',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'List of tags to add to the application. tag key (<code>Key</code>) and an associated tag value (<code>Value</code>). The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.',
        }),
    )
    .exactOptional(),
  AutoConfigEnabled: z
    .intersection(
      AutoConfigEnabledSchema,
      z
        .any()
        .meta({
          description:
            ' Indicates whether Application Insights automatically configures unmonitored resources in the resource group. ',
        }),
    )
    .exactOptional(),
  AutoCreate: z
    .intersection(
      AutoCreateSchema,
      z
        .any()
        .meta({
          description:
            ' Configures all of the resources in the resource group by applying the recommended configurations. ',
        }),
    )
    .exactOptional(),
  GroupingType: z
    .intersection(
      GroupingTypeSchema,
      z
        .any()
        .meta({
          description:
            'Application Insights can create applications based on a resource group or on an account. To create an account-based application using all of the resources in the account, set this parameter to <code>ACCOUNT_BASED</code>. ',
        }),
    )
    .exactOptional(),
})

export type CreateApplicationRequestSchema = z.infer<typeof CreateApplicationRequestSchema>

export const ResourceInUseExceptionSchema = z.any()

export type ResourceInUseExceptionSchema = z.infer<typeof ResourceInUseExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundExceptionSchema = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationExceptionSchema = z.infer<typeof ValidationExceptionSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerExceptionSchema = z.infer<typeof InternalServerExceptionSchema>

export const TagsAlreadyExistExceptionSchema = z.any()

export type TagsAlreadyExistExceptionSchema = z.infer<typeof TagsAlreadyExistExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedExceptionSchema = z.infer<typeof AccessDeniedExceptionSchema>

export const CreateComponentResponseSchema = z.object({})

export type CreateComponentResponseSchema = z.infer<typeof CreateComponentResponseSchema>

export const CustomComponentNameSchema = z
  .string()
  .regex(/^[\d\w\-_\.+]*$/)
  .min(1)
  .max(128)

export type CustomComponentNameSchema = z.infer<typeof CustomComponentNameSchema>

export const ResourceARNSchema = z
  .string()
  .regex(/^arn:aws(-\w+)*:[\w\d-]+:([\w\d-]*)?:[\w\d_-]*([:\/].+)*$/)
  .min(1)
  .max(1011)

export type ResourceARNSchema = z.infer<typeof ResourceARNSchema>

export const ResourceListSchema = z.array(ResourceARNSchema)

export type ResourceListSchema = z.infer<typeof ResourceListSchema>

export const CreateComponentRequestSchema = z.object({
  ResourceGroupName: z.intersection(
    ResourceGroupNameSchema,
    z.any().meta({ description: 'The name of the resource group.' }),
  ),
  ComponentName: z.intersection(
    CustomComponentNameSchema,
    z.any().meta({ description: 'The name of the component.' }),
  ),
  ResourceList: z.intersection(
    ResourceListSchema,
    z.any().meta({ description: 'The list of resource ARNs that belong to the component.' }),
  ),
})

export type CreateComponentRequestSchema = z.infer<typeof CreateComponentRequestSchema>

export const LogPatternSetNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9\.\-_]*/)
  .min(1)
  .max(30)

export type LogPatternSetNameSchema = z.infer<typeof LogPatternSetNameSchema>

export const LogPatternNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9\.\-_]*/)
  .min(1)
  .max(50)

export type LogPatternNameSchema = z.infer<typeof LogPatternNameSchema>

export const LogPatternRegexSchema = z
  .string()
  .regex(/[\S\s]+/)
  .min(1)
  .max(50)

export type LogPatternRegexSchema = z.infer<typeof LogPatternRegexSchema>

export const LogPatternRankSchema = z.int()

export type LogPatternRankSchema = z.infer<typeof LogPatternRankSchema>

export const LogPatternSchema = z
  .object({
    PatternSetName: z
      .intersection(
        LogPatternSetNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the log pattern. A log pattern name can contain as many as 30 characters, and it cannot be empty. The characters can be Unicode letters, digits, or one of the following symbols: period, dash, underscore.',
          }),
      )
      .exactOptional(),
    PatternName: z
      .intersection(
        LogPatternNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the log pattern. A log pattern name can contain as many as 50 characters, and it cannot be empty. The characters can be Unicode letters, digits, or one of the following symbols: period, dash, underscore.',
          }),
      )
      .exactOptional(),
    Pattern: z
      .intersection(
        LogPatternRegexSchema,
        z
          .any()
          .meta({
            description:
              'A regular expression that defines the log pattern. A log pattern can contain as many as 50 characters, and it cannot be empty. The pattern must be DFA compatible. Patterns that utilize forward lookahead or backreference constructions are not supported.',
          }),
      )
      .exactOptional(),
    Rank: z
      .intersection(
        LogPatternRankSchema,
        z
          .any()
          .meta({
            description:
              'Rank of the log pattern. Must be a value between <code>1</code> and <code>1,000,000</code>. The patterns are sorted by rank, so we recommend that you set your highest priority patterns with the lowest rank. A pattern of rank <code>1</code> will be the first to get matched to a log line. A pattern of rank <code>1,000,000</code> will be last to get matched. When you configure custom log patterns from the console, a <code>Low</code> severity pattern translates to a <code>750,000</code> rank. A <code>Medium</code> severity pattern translates to a <code>500,000</code> rank. And a <code>High</code> severity pattern translates to a <code>250,000</code> rank. Rank values less than <code>1</code> or greater than <code>1,000,000</code> are reserved for AWS-provided patterns. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that defines the log patterns that belongs to a <code>LogPatternSet</code>.',
  })

export type LogPatternSchema = z.infer<typeof LogPatternSchema>

export const CreateLogPatternResponseSchema = z.object({
  LogPattern: z
    .intersection(
      LogPatternSchema,
      z.any().meta({ description: 'The successfully created log pattern.' }),
    )
    .exactOptional(),
  ResourceGroupName: z
    .intersection(
      ResourceGroupNameSchema,
      z.any().meta({ description: 'The name of the resource group.' }),
    )
    .exactOptional(),
})

export type CreateLogPatternResponseSchema = z.infer<typeof CreateLogPatternResponseSchema>

export const CreateLogPatternRequestSchema = z.object({
  ResourceGroupName: z.intersection(
    ResourceGroupNameSchema,
    z.any().meta({ description: 'The name of the resource group.' }),
  ),
  PatternSetName: z.intersection(
    LogPatternSetNameSchema,
    z.any().meta({ description: 'The name of the log pattern set.' }),
  ),
  PatternName: z.intersection(
    LogPatternNameSchema,
    z.any().meta({ description: 'The name of the log pattern.' }),
  ),
  Pattern: z.intersection(
    LogPatternRegexSchema,
    z
      .any()
      .meta({
        description:
          'The log pattern. The pattern must be DFA compatible. Patterns that utilize forward lookahead or backreference constructions are not supported.',
      }),
  ),
  Rank: z.intersection(
    LogPatternRankSchema,
    z
      .any()
      .meta({
        description:
          'Rank of the log pattern. Must be a value between <code>1</code> and <code>1,000,000</code>. The patterns are sorted by rank, so we recommend that you set your highest priority patterns with the lowest rank. A pattern of rank <code>1</code> will be the first to get matched to a log line. A pattern of rank <code>1,000,000</code> will be last to get matched. When you configure custom log patterns from the console, a <code>Low</code> severity pattern translates to a <code>750,000</code> rank. A <code>Medium</code> severity pattern translates to a <code>500,000</code> rank. And a <code>High</code> severity pattern translates to a <code>250,000</code> rank. Rank values less than <code>1</code> or greater than <code>1,000,000</code> are reserved for AWS-provided patterns. ',
      }),
  ),
})

export type CreateLogPatternRequestSchema = z.infer<typeof CreateLogPatternRequestSchema>

export const DeleteApplicationResponseSchema = z.object({})

export type DeleteApplicationResponseSchema = z.infer<typeof DeleteApplicationResponseSchema>

export const DeleteApplicationRequestSchema = z.object({
  ResourceGroupName: z.intersection(
    ResourceGroupNameSchema,
    z.any().meta({ description: 'The name of the resource group.' }),
  ),
})

export type DeleteApplicationRequestSchema = z.infer<typeof DeleteApplicationRequestSchema>

export const BadRequestExceptionSchema = z.any()

export type BadRequestExceptionSchema = z.infer<typeof BadRequestExceptionSchema>

export const DeleteComponentResponseSchema = z.object({})

export type DeleteComponentResponseSchema = z.infer<typeof DeleteComponentResponseSchema>

export const DeleteComponentRequestSchema = z.object({
  ResourceGroupName: z.intersection(
    ResourceGroupNameSchema,
    z.any().meta({ description: 'The name of the resource group.' }),
  ),
  ComponentName: z.intersection(
    CustomComponentNameSchema,
    z.any().meta({ description: 'The name of the component.' }),
  ),
})

export type DeleteComponentRequestSchema = z.infer<typeof DeleteComponentRequestSchema>

export const DeleteLogPatternResponseSchema = z.object({})

export type DeleteLogPatternResponseSchema = z.infer<typeof DeleteLogPatternResponseSchema>

export const DeleteLogPatternRequestSchema = z.object({
  ResourceGroupName: z.intersection(
    ResourceGroupNameSchema,
    z.any().meta({ description: 'The name of the resource group.' }),
  ),
  PatternSetName: z.intersection(
    LogPatternSetNameSchema,
    z.any().meta({ description: 'The name of the log pattern set.' }),
  ),
  PatternName: z.intersection(
    LogPatternNameSchema,
    z.any().meta({ description: 'The name of the log pattern.' }),
  ),
})

export type DeleteLogPatternRequestSchema = z.infer<typeof DeleteLogPatternRequestSchema>

export const DescribeApplicationResponseSchema = z.object({
  ApplicationInfo: z
    .intersection(
      ApplicationInfoSchema,
      z.any().meta({ description: 'Information about the application.' }),
    )
    .exactOptional(),
})

export type DescribeApplicationResponseSchema = z.infer<typeof DescribeApplicationResponseSchema>

export const DescribeApplicationRequestSchema = z.object({
  ResourceGroupName: z.intersection(
    ResourceGroupNameSchema,
    z.any().meta({ description: 'The name of the resource group.' }),
  ),
})

export type DescribeApplicationRequestSchema = z.infer<typeof DescribeApplicationRequestSchema>

export const ComponentNameSchema = z
  .string()
  .regex(/(?:^[\d\w\-_\.+]*$)|(?:^arn:aws(-\w+)*:[\w\d-]+:([\w\d-]*)?:[\w\d_-]*([:\/].+)*$)/)
  .min(1)
  .max(1011)

export type ComponentNameSchema = z.infer<typeof ComponentNameSchema>

export const ResourceTypeSchema = z
  .string()
  .regex(/[0-9a-zA-Z:_]*/)
  .min(1)
  .max(50)

export type ResourceTypeSchema = z.infer<typeof ResourceTypeSchema>

export const OsTypeSchema = z.enum(['WINDOWS', 'LINUX'])

export type OsTypeSchema = z.infer<typeof OsTypeSchema>

export const TierSchema = z.enum([
  'CUSTOM',
  'DEFAULT',
  'DOT_NET_CORE',
  'DOT_NET_WORKER',
  'DOT_NET_WEB_TIER',
  'DOT_NET_WEB',
  'SQL_SERVER',
  'SQL_SERVER_ALWAYSON_AVAILABILITY_GROUP',
  'MYSQL',
  'POSTGRESQL',
  'JAVA_JMX',
  'ORACLE',
  'SAP_HANA_MULTI_NODE',
  'SAP_HANA_SINGLE_NODE',
  'SAP_HANA_HIGH_AVAILABILITY',
  'SQL_SERVER_FAILOVER_CLUSTER_INSTANCE',
  'SHAREPOINT',
  'ACTIVE_DIRECTORY',
])

export type TierSchema = z.infer<typeof TierSchema>

export const MonitorSchema = z.boolean()

export type MonitorSchema = z.infer<typeof MonitorSchema>

export const MetaDataValueSchema = z.string()

export type MetaDataValueSchema = z.infer<typeof MetaDataValueSchema>

export const WorkloadMetaDataSchema = z.record(z.string(), MetaDataValueSchema)

export type WorkloadMetaDataSchema = z.infer<typeof WorkloadMetaDataSchema>

export const DetectedWorkloadSchema = z.record(z.string(), WorkloadMetaDataSchema)

export type DetectedWorkloadSchema = z.infer<typeof DetectedWorkloadSchema>

export const ApplicationComponentSchema = z
  .object({
    ComponentName: z
      .intersection(
        ComponentNameSchema,
        z.any().meta({ description: 'The name of the component.' }),
      )
      .exactOptional(),
    ComponentRemarks: z
      .intersection(
        RemarksSchema,
        z
          .any()
          .meta({
            description:
              ' If logging is supported for the resource type, indicates whether the component has configured logs to be monitored. ',
          }),
      )
      .exactOptional(),
    ResourceType: z
      .intersection(
        ResourceTypeSchema,
        z
          .any()
          .meta({
            description:
              'The resource type. Supported resource types include EC2 instances, Auto Scaling group, Classic ELB, Application ELB, and SQS Queue.',
          }),
      )
      .exactOptional(),
    OsType: z
      .intersection(
        OsTypeSchema,
        z.any().meta({ description: ' The operating system of the component. ' }),
      )
      .exactOptional(),
    Tier: z
      .intersection(
        TierSchema,
        z.any().meta({ description: 'The stack tier of the application component.' }),
      )
      .exactOptional(),
    Monitor: z
      .intersection(
        MonitorSchema,
        z.any().meta({ description: 'Indicates whether the application component is monitored. ' }),
      )
      .exactOptional(),
    DetectedWorkload: z
      .intersection(
        DetectedWorkloadSchema,
        z.any().meta({ description: ' Workloads detected in the application component. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a standalone resource or similarly grouped resources that the application is made up of.',
  })

export type ApplicationComponentSchema = z.infer<typeof ApplicationComponentSchema>

export const DescribeComponentResponseSchema = z.object({
  ApplicationComponent: ApplicationComponentSchema.exactOptional(),
  ResourceList: z
    .intersection(
      ResourceListSchema,
      z.any().meta({ description: 'The list of resource ARNs that belong to the component.' }),
    )
    .exactOptional(),
})

export type DescribeComponentResponseSchema = z.infer<typeof DescribeComponentResponseSchema>

export const DescribeComponentRequestSchema = z.object({
  ResourceGroupName: z.intersection(
    ResourceGroupNameSchema,
    z.any().meta({ description: 'The name of the resource group.' }),
  ),
  ComponentName: z.intersection(
    ComponentNameSchema,
    z.any().meta({ description: 'The name of the component.' }),
  ),
})

export type DescribeComponentRequestSchema = z.infer<typeof DescribeComponentRequestSchema>

export const ComponentConfigurationSchema = z
  .string()
  .regex(/[\S\s]+/)
  .min(1)
  .max(10000)

export type ComponentConfigurationSchema = z.infer<typeof ComponentConfigurationSchema>

export const DescribeComponentConfigurationResponseSchema = z.object({
  Monitor: z
    .intersection(
      MonitorSchema,
      z.any().meta({ description: 'Indicates whether the application component is monitored.' }),
    )
    .exactOptional(),
  Tier: z
    .intersection(
      TierSchema,
      z
        .any()
        .meta({
          description:
            'The tier of the application component. Supported tiers include <code>DOT_NET_CORE</code>, <code>DOT_NET_WORKER</code>, <code>DOT_NET_WEB</code>, <code>SQL_SERVER</code>, and <code>DEFAULT</code> ',
        }),
    )
    .exactOptional(),
  ComponentConfiguration: z
    .intersection(
      ComponentConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The configuration settings of the component. The value is the escaped JSON of the configuration.',
        }),
    )
    .exactOptional(),
})

export type DescribeComponentConfigurationResponseSchema = z.infer<
  typeof DescribeComponentConfigurationResponseSchema
>

export const DescribeComponentConfigurationRequestSchema = z.object({
  ResourceGroupName: z.intersection(
    ResourceGroupNameSchema,
    z.any().meta({ description: 'The name of the resource group.' }),
  ),
  ComponentName: z.intersection(
    ComponentNameSchema,
    z.any().meta({ description: 'The name of the component.' }),
  ),
})

export type DescribeComponentConfigurationRequestSchema = z.infer<
  typeof DescribeComponentConfigurationRequestSchema
>

export const DescribeComponentConfigurationRecommendationResponseSchema = z.object({
  ComponentConfiguration: z
    .intersection(
      ComponentConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The recommended configuration settings of the component. The value is the escaped JSON of the configuration.',
        }),
    )
    .exactOptional(),
})

export type DescribeComponentConfigurationRecommendationResponseSchema = z.infer<
  typeof DescribeComponentConfigurationRecommendationResponseSchema
>

export const DescribeComponentConfigurationRecommendationRequestSchema = z.object({
  ResourceGroupName: z.intersection(
    ResourceGroupNameSchema,
    z.any().meta({ description: 'The name of the resource group.' }),
  ),
  ComponentName: z.intersection(
    ComponentNameSchema,
    z.any().meta({ description: 'The name of the component.' }),
  ),
  Tier: z.intersection(
    TierSchema,
    z.any().meta({ description: 'The tier of the application component.' }),
  ),
})

export type DescribeComponentConfigurationRecommendationRequestSchema = z.infer<
  typeof DescribeComponentConfigurationRecommendationRequestSchema
>

export const DescribeLogPatternResponseSchema = z.object({
  ResourceGroupName: z
    .intersection(
      ResourceGroupNameSchema,
      z.any().meta({ description: 'The name of the resource group.' }),
    )
    .exactOptional(),
  LogPattern: z
    .intersection(
      LogPatternSchema,
      z.any().meta({ description: 'The successfully created log pattern.' }),
    )
    .exactOptional(),
})

export type DescribeLogPatternResponseSchema = z.infer<typeof DescribeLogPatternResponseSchema>

export const DescribeLogPatternRequestSchema = z.object({
  ResourceGroupName: z.intersection(
    ResourceGroupNameSchema,
    z.any().meta({ description: 'The name of the resource group.' }),
  ),
  PatternSetName: z.intersection(
    LogPatternSetNameSchema,
    z.any().meta({ description: 'The name of the log pattern set.' }),
  ),
  PatternName: z.intersection(
    LogPatternNameSchema,
    z.any().meta({ description: 'The name of the log pattern.' }),
  ),
})

export type DescribeLogPatternRequestSchema = z.infer<typeof DescribeLogPatternRequestSchema>

export const ObservationIdSchema = z
  .string()
  .regex(/o-[0-9a-fA-F]{8}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{12}/)
  .length(38)

export type ObservationIdSchema = z.infer<typeof ObservationIdSchema>

export const StartTimeSchema = z.iso.datetime({ offset: true })

export type StartTimeSchema = z.infer<typeof StartTimeSchema>

export const EndTimeSchema = z.iso.datetime({ offset: true })

export type EndTimeSchema = z.infer<typeof EndTimeSchema>

export const SourceTypeSchema = z.string()

export type SourceTypeSchema = z.infer<typeof SourceTypeSchema>

export const SourceARNSchema = z.string()

export type SourceARNSchema = z.infer<typeof SourceARNSchema>

export const LogGroupSchema = z.string()

export type LogGroupSchema = z.infer<typeof LogGroupSchema>

export const LineTimeSchema = z.iso.datetime({ offset: true })

export type LineTimeSchema = z.infer<typeof LineTimeSchema>

export const LogTextSchema = z.string()

export type LogTextSchema = z.infer<typeof LogTextSchema>

export const LogFilterSchema = z.enum(['ERROR', 'WARN', 'INFO'])

export type LogFilterSchema = z.infer<typeof LogFilterSchema>

export const MetricNamespaceSchema = z.string()

export type MetricNamespaceSchema = z.infer<typeof MetricNamespaceSchema>

export const MetricNameSchema = z.string()

export type MetricNameSchema = z.infer<typeof MetricNameSchema>

export const UnitSchema = z.string()

export type UnitSchema = z.infer<typeof UnitSchema>

export const ValueSchema = z.number()

export type ValueSchema = z.infer<typeof ValueSchema>

export const CloudWatchEventIdSchema = z.string()

export type CloudWatchEventIdSchema = z.infer<typeof CloudWatchEventIdSchema>

export const CloudWatchEventSourceSchema = z.enum(['EC2', 'CODE_DEPLOY', 'HEALTH', 'RDS'])

export type CloudWatchEventSourceSchema = z.infer<typeof CloudWatchEventSourceSchema>

export const CloudWatchEventDetailTypeSchema = z.string()

export type CloudWatchEventDetailTypeSchema = z.infer<typeof CloudWatchEventDetailTypeSchema>

export const HealthEventArnSchema = z.string()

export type HealthEventArnSchema = z.infer<typeof HealthEventArnSchema>

export const HealthServiceSchema = z.string()

export type HealthServiceSchema = z.infer<typeof HealthServiceSchema>

export const HealthEventTypeCodeSchema = z.string()

export type HealthEventTypeCodeSchema = z.infer<typeof HealthEventTypeCodeSchema>

export const HealthEventTypeCategorySchema = z.string()

export type HealthEventTypeCategorySchema = z.infer<typeof HealthEventTypeCategorySchema>

export const HealthEventDescriptionSchema = z.string()

export type HealthEventDescriptionSchema = z.infer<typeof HealthEventDescriptionSchema>

export const CodeDeployDeploymentIdSchema = z.string()

export type CodeDeployDeploymentIdSchema = z.infer<typeof CodeDeployDeploymentIdSchema>

export const CodeDeployDeploymentGroupSchema = z.string()

export type CodeDeployDeploymentGroupSchema = z.infer<typeof CodeDeployDeploymentGroupSchema>

export const CodeDeployStateSchema = z.string()

export type CodeDeployStateSchema = z.infer<typeof CodeDeployStateSchema>

export const CodeDeployApplicationSchema = z.string()

export type CodeDeployApplicationSchema = z.infer<typeof CodeDeployApplicationSchema>

export const CodeDeployInstanceGroupIdSchema = z.string()

export type CodeDeployInstanceGroupIdSchema = z.infer<typeof CodeDeployInstanceGroupIdSchema>

export const Ec2StateSchema = z.string()

export type Ec2StateSchema = z.infer<typeof Ec2StateSchema>

export const RdsEventCategoriesSchema = z.string()

export type RdsEventCategoriesSchema = z.infer<typeof RdsEventCategoriesSchema>

export const RdsEventMessageSchema = z.string()

export type RdsEventMessageSchema = z.infer<typeof RdsEventMessageSchema>

export const S3EventNameSchema = z.string()

export type S3EventNameSchema = z.infer<typeof S3EventNameSchema>

export const StatesExecutionArnSchema = z.string()

export type StatesExecutionArnSchema = z.infer<typeof StatesExecutionArnSchema>

export const StatesArnSchema = z.string()

export type StatesArnSchema = z.infer<typeof StatesArnSchema>

export const StatesStatusSchema = z.string()

export type StatesStatusSchema = z.infer<typeof StatesStatusSchema>

export const StatesInputSchema = z.string()

export type StatesInputSchema = z.infer<typeof StatesInputSchema>

export const EbsEventSchema = z.string()

export type EbsEventSchema = z.infer<typeof EbsEventSchema>

export const EbsResultSchema = z.string()

export type EbsResultSchema = z.infer<typeof EbsResultSchema>

export const EbsCauseSchema = z.string()

export type EbsCauseSchema = z.infer<typeof EbsCauseSchema>

export const EbsRequestIdSchema = z.string()

export type EbsRequestIdSchema = z.infer<typeof EbsRequestIdSchema>

export const XRayFaultPercentSchema = z.int()

export type XRayFaultPercentSchema = z.infer<typeof XRayFaultPercentSchema>

export const XRayThrottlePercentSchema = z.int()

export type XRayThrottlePercentSchema = z.infer<typeof XRayThrottlePercentSchema>

export const XRayErrorPercentSchema = z.int()

export type XRayErrorPercentSchema = z.infer<typeof XRayErrorPercentSchema>

export const XRayRequestCountSchema = z.int()

export type XRayRequestCountSchema = z.infer<typeof XRayRequestCountSchema>

export const XRayRequestAverageLatencySchema = z.int()

export type XRayRequestAverageLatencySchema = z.infer<typeof XRayRequestAverageLatencySchema>

export const XRayNodeNameSchema = z.string()

export type XRayNodeNameSchema = z.infer<typeof XRayNodeNameSchema>

export const XRayNodeTypeSchema = z.string()

export type XRayNodeTypeSchema = z.infer<typeof XRayNodeTypeSchema>

export const ObservationSchema = z
  .object({
    Id: z
      .intersection(
        ObservationIdSchema,
        z.any().meta({ description: 'The ID of the observation type.' }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        StartTimeSchema,
        z
          .any()
          .meta({
            description: 'The time when the observation was first detected, in epoch seconds.',
          }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        EndTimeSchema,
        z.any().meta({ description: 'The time when the observation ended, in epoch seconds.' }),
      )
      .exactOptional(),
    SourceType: z
      .intersection(
        SourceTypeSchema,
        z.any().meta({ description: 'The source type of the observation.' }),
      )
      .exactOptional(),
    SourceARN: z
      .intersection(
        SourceARNSchema,
        z.any().meta({ description: 'The source resource ARN of the observation.' }),
      )
      .exactOptional(),
    LogGroup: z
      .intersection(LogGroupSchema, z.any().meta({ description: 'The log group name.' }))
      .exactOptional(),
    LineTime: z
      .intersection(
        LineTimeSchema,
        z
          .any()
          .meta({
            description:
              'The timestamp in the CloudWatch Logs that specifies when the matched line occurred.',
          }),
      )
      .exactOptional(),
    LogText: z
      .intersection(
        LogTextSchema,
        z.any().meta({ description: 'The log text of the observation.' }),
      )
      .exactOptional(),
    LogFilter: z
      .intersection(
        LogFilterSchema,
        z.any().meta({ description: 'The log filter of the observation.' }),
      )
      .exactOptional(),
    MetricNamespace: z
      .intersection(
        MetricNamespaceSchema,
        z.any().meta({ description: 'The namespace of the observation metric.' }),
      )
      .exactOptional(),
    MetricName: z
      .intersection(
        MetricNameSchema,
        z.any().meta({ description: 'The name of the observation metric.' }),
      )
      .exactOptional(),
    Unit: z
      .intersection(
        UnitSchema,
        z.any().meta({ description: 'The unit of the source observation metric.' }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        ValueSchema,
        z.any().meta({ description: 'The value of the source observation metric.' }),
      )
      .exactOptional(),
    CloudWatchEventId: z
      .intersection(
        CloudWatchEventIdSchema,
        z
          .any()
          .meta({
            description:
              ' The ID of the CloudWatch Event-based observation related to the detected problem. ',
          }),
      )
      .exactOptional(),
    CloudWatchEventSource: z
      .intersection(
        CloudWatchEventSourceSchema,
        z.any().meta({ description: ' The source of the CloudWatch Event. ' }),
      )
      .exactOptional(),
    CloudWatchEventDetailType: z
      .intersection(
        CloudWatchEventDetailTypeSchema,
        z
          .any()
          .meta({
            description:
              ' The detail type of the CloudWatch Event-based observation, for example, <code>EC2 Instance State-change Notification</code>. ',
          }),
      )
      .exactOptional(),
    HealthEventArn: z
      .intersection(
        HealthEventArnSchema,
        z
          .any()
          .meta({
            description:
              ' The Amazon Resource Name (ARN) of the AWS Health Event-based observation.',
          }),
      )
      .exactOptional(),
    HealthService: z
      .intersection(
        HealthServiceSchema,
        z
          .any()
          .meta({
            description: ' The service to which the AWS Health Event belongs, such as EC2. ',
          }),
      )
      .exactOptional(),
    HealthEventTypeCode: z
      .intersection(
        HealthEventTypeCodeSchema,
        z
          .any()
          .meta({
            description:
              ' The type of the AWS Health event, for example, <code>AWS_EC2_POWER_CONNECTIVITY_ISSUE</code>. ',
          }),
      )
      .exactOptional(),
    HealthEventTypeCategory: z
      .intersection(
        HealthEventTypeCategorySchema,
        z
          .any()
          .meta({
            description: ' The category of the AWS Health event, such as <code>issue</code>. ',
          }),
      )
      .exactOptional(),
    HealthEventDescription: z
      .intersection(
        HealthEventDescriptionSchema,
        z
          .any()
          .meta({
            description:
              ' The description of the AWS Health event provided by the service, such as Amazon EC2. ',
          }),
      )
      .exactOptional(),
    CodeDeployDeploymentId: z
      .intersection(
        CodeDeployDeploymentIdSchema,
        z
          .any()
          .meta({
            description:
              ' The deployment ID of the CodeDeploy-based observation related to the detected problem. ',
          }),
      )
      .exactOptional(),
    CodeDeployDeploymentGroup: z
      .intersection(
        CodeDeployDeploymentGroupSchema,
        z
          .any()
          .meta({
            description: ' The deployment group to which the CodeDeploy deployment belongs. ',
          }),
      )
      .exactOptional(),
    CodeDeployState: z
      .intersection(
        CodeDeployStateSchema,
        z
          .any()
          .meta({
            description:
              ' The status of the CodeDeploy deployment, for example <code>SUCCESS</code> or <code> FAILURE</code>. ',
          }),
      )
      .exactOptional(),
    CodeDeployApplication: z
      .intersection(
        CodeDeployApplicationSchema,
        z
          .any()
          .meta({ description: ' The CodeDeploy application to which the deployment belongs. ' }),
      )
      .exactOptional(),
    CodeDeployInstanceGroupId: z
      .intersection(
        CodeDeployInstanceGroupIdSchema,
        z
          .any()
          .meta({ description: ' The instance group to which the CodeDeploy instance belongs. ' }),
      )
      .exactOptional(),
    Ec2State: z
      .intersection(
        Ec2StateSchema,
        z
          .any()
          .meta({
            description:
              ' The state of the instance, such as <code>STOPPING</code> or <code>TERMINATING</code>. ',
          }),
      )
      .exactOptional(),
    RdsEventCategories: z
      .intersection(
        RdsEventCategoriesSchema,
        z.any().meta({ description: ' The category of an RDS event. ' }),
      )
      .exactOptional(),
    RdsEventMessage: z
      .intersection(
        RdsEventMessageSchema,
        z.any().meta({ description: ' The message of an RDS event. ' }),
      )
      .exactOptional(),
    S3EventName: z
      .intersection(
        S3EventNameSchema,
        z.any().meta({ description: ' The name of the S3 CloudWatch Event-based observation. ' }),
      )
      .exactOptional(),
    StatesExecutionArn: z
      .intersection(
        StatesExecutionArnSchema,
        z
          .any()
          .meta({
            description:
              ' The Amazon Resource Name (ARN) of the step function execution-based observation. ',
          }),
      )
      .exactOptional(),
    StatesArn: z
      .intersection(
        StatesArnSchema,
        z
          .any()
          .meta({
            description: ' The Amazon Resource Name (ARN) of the step function-based observation. ',
          }),
      )
      .exactOptional(),
    StatesStatus: z
      .intersection(
        StatesStatusSchema,
        z.any().meta({ description: ' The status of the step function-related observation. ' }),
      )
      .exactOptional(),
    StatesInput: z
      .intersection(
        StatesInputSchema,
        z.any().meta({ description: ' The input to the step function-based observation. ' }),
      )
      .exactOptional(),
    EbsEvent: z
      .intersection(
        EbsEventSchema,
        z
          .any()
          .meta({
            description:
              ' The type of EBS CloudWatch event, such as <code>createVolume</code>, <code>deleteVolume</code> or <code>attachVolume</code>. ',
          }),
      )
      .exactOptional(),
    EbsResult: z
      .intersection(
        EbsResultSchema,
        z
          .any()
          .meta({
            description:
              ' The result of an EBS CloudWatch event, such as <code>failed</code> or <code>succeeded</code>. ',
          }),
      )
      .exactOptional(),
    EbsCause: z
      .intersection(
        EbsCauseSchema,
        z.any().meta({ description: ' The cause of an EBS CloudWatch event. ' }),
      )
      .exactOptional(),
    EbsRequestId: z
      .intersection(
        EbsRequestIdSchema,
        z.any().meta({ description: ' The request ID of an EBS CloudWatch event. ' }),
      )
      .exactOptional(),
    XRayFaultPercent: z
      .intersection(
        XRayFaultPercentSchema,
        z.any().meta({ description: ' The X-Ray request fault percentage for this node. ' }),
      )
      .exactOptional(),
    XRayThrottlePercent: z
      .intersection(
        XRayThrottlePercentSchema,
        z.any().meta({ description: ' The X-Ray request throttle percentage for this node. ' }),
      )
      .exactOptional(),
    XRayErrorPercent: z
      .intersection(
        XRayErrorPercentSchema,
        z.any().meta({ description: ' The X-Ray request error percentage for this node. ' }),
      )
      .exactOptional(),
    XRayRequestCount: z
      .intersection(
        XRayRequestCountSchema,
        z.any().meta({ description: ' The X-Ray request count for this node. ' }),
      )
      .exactOptional(),
    XRayRequestAverageLatency: z
      .intersection(
        XRayRequestAverageLatencySchema,
        z.any().meta({ description: ' The X-Ray node request average latency for this node. ' }),
      )
      .exactOptional(),
    XRayNodeName: z
      .intersection(
        XRayNodeNameSchema,
        z.any().meta({ description: ' The name of the X-Ray node. ' }),
      )
      .exactOptional(),
    XRayNodeType: z
      .intersection(
        XRayNodeTypeSchema,
        z.any().meta({ description: ' The type of the X-Ray node. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an anomaly or error with the application.' })

export type ObservationSchema = z.infer<typeof ObservationSchema>

export const DescribeObservationResponseSchema = z.object({
  Observation: z
    .intersection(
      ObservationSchema,
      z.any().meta({ description: 'Information about the observation.' }),
    )
    .exactOptional(),
})

export type DescribeObservationResponseSchema = z.infer<typeof DescribeObservationResponseSchema>

export const DescribeObservationRequestSchema = z.object({
  ObservationId: z.intersection(
    ObservationIdSchema,
    z.any().meta({ description: 'The ID of the observation.' }),
  ),
})

export type DescribeObservationRequestSchema = z.infer<typeof DescribeObservationRequestSchema>

export const ProblemIdSchema = z
  .string()
  .regex(/p-[0-9a-fA-F]{8}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{12}/)
  .length(38)

export type ProblemIdSchema = z.infer<typeof ProblemIdSchema>

export const TitleSchema = z.string()

export type TitleSchema = z.infer<typeof TitleSchema>

export const InsightsSchema = z.string()

export type InsightsSchema = z.infer<typeof InsightsSchema>

export const StatusSchema = z.enum(['IGNORE', 'RESOLVED', 'PENDING', 'RECURRING'])

export type StatusSchema = z.infer<typeof StatusSchema>

export const AffectedResourceSchema = z.string()

export type AffectedResourceSchema = z.infer<typeof AffectedResourceSchema>

export const SeverityLevelSchema = z.enum(['Informative', 'Low', 'Medium', 'High'])

export type SeverityLevelSchema = z.infer<typeof SeverityLevelSchema>

export const FeedbackValueSchema = z.enum(['NOT_SPECIFIED', 'USEFUL', 'NOT_USEFUL'])

export type FeedbackValueSchema = z.infer<typeof FeedbackValueSchema>

export const FeedbackSchema = z.record(z.string(), FeedbackValueSchema)

export type FeedbackSchema = z.infer<typeof FeedbackSchema>

export const RecurringCountSchema = z.int()

export type RecurringCountSchema = z.infer<typeof RecurringCountSchema>

export const LastRecurrenceTimeSchema = z.iso.datetime({ offset: true })

export type LastRecurrenceTimeSchema = z.infer<typeof LastRecurrenceTimeSchema>

export const ProblemSchema = z
  .object({
    Id: z
      .intersection(ProblemIdSchema, z.any().meta({ description: 'The ID of the problem.' }))
      .exactOptional(),
    Title: z
      .intersection(TitleSchema, z.any().meta({ description: 'The name of the problem.' }))
      .exactOptional(),
    Insights: z
      .intersection(
        InsightsSchema,
        z.any().meta({ description: 'A detailed analysis of the problem using machine learning.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(StatusSchema, z.any().meta({ description: 'The status of the problem.' }))
      .exactOptional(),
    AffectedResource: z
      .intersection(
        AffectedResourceSchema,
        z.any().meta({ description: 'The resource affected by the problem.' }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        StartTimeSchema,
        z.any().meta({ description: 'The time when the problem started, in epoch seconds.' }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        EndTimeSchema,
        z.any().meta({ description: 'The time when the problem ended, in epoch seconds.' }),
      )
      .exactOptional(),
    SeverityLevel: z
      .intersection(
        SeverityLevelSchema,
        z.any().meta({ description: 'A measure of the level of impact of the problem.' }),
      )
      .exactOptional(),
    ResourceGroupName: z
      .intersection(
        ResourceGroupNameSchema,
        z.any().meta({ description: 'The name of the resource group affected by the problem.' }),
      )
      .exactOptional(),
    Feedback: z
      .intersection(
        FeedbackSchema,
        z.any().meta({ description: 'Feedback provided by the user about the problem.' }),
      )
      .exactOptional(),
    RecurringCount: z
      .intersection(
        RecurringCountSchema,
        z
          .any()
          .meta({
            description:
              ' The number of times that the same problem reoccurred after the first time it was resolved. ',
          }),
      )
      .exactOptional(),
    LastRecurrenceTime: z
      .intersection(
        LastRecurrenceTimeSchema,
        z
          .any()
          .meta({
            description: ' The last time that the problem reoccurred after its last resolution. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a problem that is detected by correlating observations.' })

export type ProblemSchema = z.infer<typeof ProblemSchema>

export const DescribeProblemResponseSchema = z.object({
  Problem: z
    .intersection(ProblemSchema, z.any().meta({ description: 'Information about the problem. ' }))
    .exactOptional(),
})

export type DescribeProblemResponseSchema = z.infer<typeof DescribeProblemResponseSchema>

export const DescribeProblemRequestSchema = z.object({
  ProblemId: z.intersection(
    ProblemIdSchema,
    z.any().meta({ description: 'The ID of the problem.' }),
  ),
})

export type DescribeProblemRequestSchema = z.infer<typeof DescribeProblemRequestSchema>

export const ObservationListSchema = z.array(ObservationSchema)

export type ObservationListSchema = z.infer<typeof ObservationListSchema>

export const RelatedObservationsSchema = z
  .object({
    ObservationList: z
      .intersection(
        ObservationListSchema,
        z.any().meta({ description: 'The list of observations related to the problem.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes observations related to the problem.' })

export type RelatedObservationsSchema = z.infer<typeof RelatedObservationsSchema>

export const DescribeProblemObservationsResponseSchema = z.object({
  RelatedObservations: z
    .intersection(
      RelatedObservationsSchema,
      z.any().meta({ description: 'Observations related to the problem.' }),
    )
    .exactOptional(),
})

export type DescribeProblemObservationsResponseSchema = z.infer<
  typeof DescribeProblemObservationsResponseSchema
>

export const DescribeProblemObservationsRequestSchema = z.object({
  ProblemId: z.intersection(
    ProblemIdSchema,
    z.any().meta({ description: 'The ID of the problem.' }),
  ),
})

export type DescribeProblemObservationsRequestSchema = z.infer<
  typeof DescribeProblemObservationsRequestSchema
>

export const ApplicationInfoListSchema = z.array(ApplicationInfoSchema)

export type ApplicationInfoListSchema = z.infer<typeof ApplicationInfoListSchema>

export const PaginationTokenSchema = z.string().regex(/.+/).min(1).max(1024)

export type PaginationTokenSchema = z.infer<typeof PaginationTokenSchema>

export const ListApplicationsResponseSchema = z.object({
  ApplicationInfoList: z
    .intersection(
      ApplicationInfoListSchema,
      z.any().meta({ description: 'The list of applications.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return. ',
        }),
    )
    .exactOptional(),
})

export type ListApplicationsResponseSchema = z.infer<typeof ListApplicationsResponseSchema>

export const MaxEntitiesSchema = z.int().min(1).max(40)

export type MaxEntitiesSchema = z.infer<typeof MaxEntitiesSchema>

export const ListApplicationsRequestSchema = z.object({
  MaxResults: z
    .intersection(
      MaxEntitiesSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned <code>NextToken</code> value.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z.any().meta({ description: 'The token to request the next page of results.' }),
    )
    .exactOptional(),
})

export type ListApplicationsRequestSchema = z.infer<typeof ListApplicationsRequestSchema>

export const ApplicationComponentListSchema = z.array(ApplicationComponentSchema)

export type ApplicationComponentListSchema = z.infer<typeof ApplicationComponentListSchema>

export const ListComponentsResponseSchema = z.object({
  ApplicationComponentList: z
    .intersection(
      ApplicationComponentListSchema,
      z.any().meta({ description: 'The list of application components.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z.any().meta({ description: 'The token to request the next page of results.' }),
    )
    .exactOptional(),
})

export type ListComponentsResponseSchema = z.infer<typeof ListComponentsResponseSchema>

export const ListComponentsRequestSchema = z.object({
  ResourceGroupName: z.intersection(
    ResourceGroupNameSchema,
    z.any().meta({ description: 'The name of the resource group.' }),
  ),
  MaxResults: z
    .intersection(
      MaxEntitiesSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned <code>NextToken</code> value.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z.any().meta({ description: 'The token to request the next page of results.' }),
    )
    .exactOptional(),
})

export type ListComponentsRequestSchema = z.infer<typeof ListComponentsRequestSchema>

export const ConfigurationEventMonitoredResourceARNSchema = z.string()

export type ConfigurationEventMonitoredResourceARNSchema = z.infer<
  typeof ConfigurationEventMonitoredResourceARNSchema
>

export const ConfigurationEventStatusSchema = z.enum(['INFO', 'WARN', 'ERROR'])

export type ConfigurationEventStatusSchema = z.infer<typeof ConfigurationEventStatusSchema>

export const ConfigurationEventResourceTypeSchema = z.enum([
  'CLOUDWATCH_ALARM',
  'CLOUDWATCH_LOG',
  'CLOUDFORMATION',
  'SSM_ASSOCIATION',
])

export type ConfigurationEventResourceTypeSchema = z.infer<
  typeof ConfigurationEventResourceTypeSchema
>

export const ConfigurationEventTimeSchema = z.iso.datetime({ offset: true })

export type ConfigurationEventTimeSchema = z.infer<typeof ConfigurationEventTimeSchema>

export const ConfigurationEventDetailSchema = z.string()

export type ConfigurationEventDetailSchema = z.infer<typeof ConfigurationEventDetailSchema>

export const ConfigurationEventResourceNameSchema = z.string()

export type ConfigurationEventResourceNameSchema = z.infer<
  typeof ConfigurationEventResourceNameSchema
>

export const ConfigurationEventSchema = z
  .object({
    MonitoredResourceARN: z
      .intersection(
        ConfigurationEventMonitoredResourceARNSchema,
        z.any().meta({ description: ' The resource monitored by Application Insights. ' }),
      )
      .exactOptional(),
    EventStatus: z
      .intersection(
        ConfigurationEventStatusSchema,
        z
          .any()
          .meta({
            description:
              ' The status of the configuration update event. Possible values include INFO, WARN, and ERROR. ',
          }),
      )
      .exactOptional(),
    EventResourceType: z
      .intersection(
        ConfigurationEventResourceTypeSchema,
        z
          .any()
          .meta({
            description:
              ' The resource type that Application Insights attempted to configure, for example, CLOUDWATCH_ALARM. ',
          }),
      )
      .exactOptional(),
    EventTime: z
      .intersection(
        ConfigurationEventTimeSchema,
        z.any().meta({ description: ' The timestamp of the event. ' }),
      )
      .exactOptional(),
    EventDetail: z
      .intersection(
        ConfigurationEventDetailSchema,
        z.any().meta({ description: ' The details of the event in plain text. ' }),
      )
      .exactOptional(),
    EventResourceName: z
      .intersection(
        ConfigurationEventResourceNameSchema,
        z
          .any()
          .meta({
            description: ' The name of the resource Application Insights attempted to configure. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The event information. ' })

export type ConfigurationEventSchema = z.infer<typeof ConfigurationEventSchema>

export const ConfigurationEventListSchema = z.array(ConfigurationEventSchema)

export type ConfigurationEventListSchema = z.infer<typeof ConfigurationEventListSchema>

export const ListConfigurationHistoryResponseSchema = z.object({
  EventList: z
    .intersection(
      ConfigurationEventListSchema,
      z
        .any()
        .meta({
          description: ' The list of configuration events and their corresponding details. ',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>NextToken</code> value to include in a future <code>ListConfigurationHistory</code> request. When the results of a <code>ListConfigurationHistory</code> request exceed <code>MaxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
    )
    .exactOptional(),
})

export type ListConfigurationHistoryResponseSchema = z.infer<
  typeof ListConfigurationHistoryResponseSchema
>

export const ListConfigurationHistoryRequestSchema = z.object({
  ResourceGroupName: z
    .intersection(
      ResourceGroupNameSchema,
      z.any().meta({ description: 'Resource group to which the application belongs. ' }),
    )
    .exactOptional(),
  StartTime: z
    .intersection(StartTimeSchema, z.any().meta({ description: 'The start time of the event. ' }))
    .exactOptional(),
  EndTime: z
    .intersection(EndTimeSchema, z.any().meta({ description: 'The end time of the event.' }))
    .exactOptional(),
  EventStatus: z
    .intersection(
      ConfigurationEventStatusSchema,
      z
        .any()
        .meta({
          description:
            'The status of the configuration update event. Possible values include INFO, WARN, and ERROR.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxEntitiesSchema,
      z
        .any()
        .meta({
          description:
            ' The maximum number of results returned by <code>ListConfigurationHistory</code> in paginated output. When this parameter is used, <code>ListConfigurationHistory</code> returns only <code>MaxResults</code> in a single page along with a <code>NextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListConfigurationHistory</code> request with the returned <code>NextToken</code> value. If this parameter is not used, then <code>ListConfigurationHistory</code> returns all results. ',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>NextToken</code> value returned from a previous paginated <code>ListConfigurationHistory</code> request where <code>MaxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>NextToken</code> value. This value is <code>null</code> when there are no more results to return.',
        }),
    )
    .exactOptional(),
})

export type ListConfigurationHistoryRequestSchema = z.infer<
  typeof ListConfigurationHistoryRequestSchema
>

export const LogPatternSetListSchema = z.array(LogPatternSetNameSchema)

export type LogPatternSetListSchema = z.infer<typeof LogPatternSetListSchema>

export const ListLogPatternSetsResponseSchema = z.object({
  ResourceGroupName: z
    .intersection(
      ResourceGroupNameSchema,
      z.any().meta({ description: 'The name of the resource group.' }),
    )
    .exactOptional(),
  LogPatternSets: z
    .intersection(
      LogPatternSetListSchema,
      z.any().meta({ description: 'The list of log pattern sets.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return. ',
        }),
    )
    .exactOptional(),
})

export type ListLogPatternSetsResponseSchema = z.infer<typeof ListLogPatternSetsResponseSchema>

export const ListLogPatternSetsRequestSchema = z.object({
  ResourceGroupName: z.intersection(
    ResourceGroupNameSchema,
    z.any().meta({ description: 'The name of the resource group.' }),
  ),
  MaxResults: z
    .intersection(
      MaxEntitiesSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned <code>NextToken</code> value.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z.any().meta({ description: 'The token to request the next page of results.' }),
    )
    .exactOptional(),
})

export type ListLogPatternSetsRequestSchema = z.infer<typeof ListLogPatternSetsRequestSchema>

export const LogPatternListSchema = z.array(LogPatternSchema)

export type LogPatternListSchema = z.infer<typeof LogPatternListSchema>

export const ListLogPatternsResponseSchema = z.object({
  ResourceGroupName: z
    .intersection(
      ResourceGroupNameSchema,
      z.any().meta({ description: 'The name of the resource group.' }),
    )
    .exactOptional(),
  LogPatterns: z
    .intersection(LogPatternListSchema, z.any().meta({ description: 'The list of log patterns.' }))
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return. ',
        }),
    )
    .exactOptional(),
})

export type ListLogPatternsResponseSchema = z.infer<typeof ListLogPatternsResponseSchema>

export const ListLogPatternsRequestSchema = z.object({
  ResourceGroupName: z.intersection(
    ResourceGroupNameSchema,
    z.any().meta({ description: 'The name of the resource group.' }),
  ),
  PatternSetName: z
    .intersection(
      LogPatternSetNameSchema,
      z.any().meta({ description: 'The name of the log pattern set.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxEntitiesSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned <code>NextToken</code> value.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z.any().meta({ description: 'The token to request the next page of results.' }),
    )
    .exactOptional(),
})

export type ListLogPatternsRequestSchema = z.infer<typeof ListLogPatternsRequestSchema>

export const ProblemListSchema = z.array(ProblemSchema)

export type ProblemListSchema = z.infer<typeof ProblemListSchema>

export const ListProblemsResponseSchema = z.object({
  ProblemList: z
    .intersection(ProblemListSchema, z.any().meta({ description: 'The list of problems. ' }))
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return. ',
        }),
    )
    .exactOptional(),
  ResourceGroupName: z
    .intersection(
      ResourceGroupNameSchema,
      z.any().meta({ description: ' The name of the resource group. ' }),
    )
    .exactOptional(),
})

export type ListProblemsResponseSchema = z.infer<typeof ListProblemsResponseSchema>

export const ListProblemsRequestSchema = z.object({
  ResourceGroupName: z
    .intersection(
      ResourceGroupNameSchema,
      z.any().meta({ description: 'The name of the resource group.' }),
    )
    .exactOptional(),
  StartTime: z
    .intersection(
      StartTimeSchema,
      z
        .any()
        .meta({
          description:
            "The time when the problem was detected, in epoch seconds. If you don't specify a time frame for the request, problems within the past seven days are returned.",
        }),
    )
    .exactOptional(),
  EndTime: z
    .intersection(
      EndTimeSchema,
      z
        .any()
        .meta({
          description:
            'The time when the problem ended, in epoch seconds. If not specified, problems within the past seven days are returned.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxEntitiesSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned <code>NextToken</code> value.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z.any().meta({ description: 'The token to request the next page of results.' }),
    )
    .exactOptional(),
  ComponentName: z
    .intersection(
      ComponentNameSchema,
      z.any().meta({ description: ' The name of the component. ' }),
    )
    .exactOptional(),
})

export type ListProblemsRequestSchema = z.infer<typeof ListProblemsRequestSchema>

export const ListTagsForResourceResponseSchema = z.object({
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'An array that lists all the tags that are associated with the application. Each tag consists of a required tag key (<code>Key</code>) and an associated tag value (<code>Value</code>).',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponseSchema = z.infer<typeof ListTagsForResourceResponseSchema>

export const AmazonResourceNameSchema = z
  .string()
  .regex(/^arn:aws(-\w+)*:[\w\d-]+:([\w\d-]*)?:[\w\d_-]*([:\/].+)*$/)
  .min(1)
  .max(1011)

export type AmazonResourceNameSchema = z.infer<typeof AmazonResourceNameSchema>

export const ListTagsForResourceRequestSchema = z.object({
  ResourceARN: z.intersection(
    AmazonResourceNameSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the application that you want to retrieve tag information for.',
      }),
  ),
})

export type ListTagsForResourceRequestSchema = z.infer<typeof ListTagsForResourceRequestSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponseSchema = z.infer<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = z.object({
  ResourceARN: z.intersection(
    AmazonResourceNameSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the application that you want to add one or more tags to.',
      }),
  ),
  Tags: z.intersection(
    TagListSchema,
    z
      .any()
      .meta({
        description:
          'A list of tags that to add to the application. A tag consists of a required tag key (<code>Key</code>) and an associated tag value (<code>Value</code>). The maximum length of a tag key is 128 characters. The maximum length of a tag value is 256 characters.',
      }),
  ),
})

export type TagResourceRequestSchema = z.infer<typeof TagResourceRequestSchema>

export const TooManyTagsExceptionSchema = z.any()

export type TooManyTagsExceptionSchema = z.infer<typeof TooManyTagsExceptionSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponseSchema = z.infer<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(0).max(200)

export type TagKeyListSchema = z.infer<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = z.object({
  ResourceARN: z.intersection(
    AmazonResourceNameSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the application that you want to remove one or more tags from.',
      }),
  ),
  TagKeys: z.intersection(
    TagKeyListSchema,
    z
      .any()
      .meta({
        description:
          '<p>The tags (tag keys) that you want to remove from the resource. When you specify a tag key, the action removes both that key and its associated tag value.</p> <p>To remove more than one tag from the application, append the <code>TagKeys</code> parameter and argument for each additional tag to remove, separated by an ampersand. </p>',
      }),
  ),
})

export type UntagResourceRequestSchema = z.infer<typeof UntagResourceRequestSchema>

export const UpdateApplicationResponseSchema = z.object({
  ApplicationInfo: z
    .intersection(
      ApplicationInfoSchema,
      z.any().meta({ description: 'Information about the application. ' }),
    )
    .exactOptional(),
})

export type UpdateApplicationResponseSchema = z.infer<typeof UpdateApplicationResponseSchema>

export const RemoveSNSTopicSchema = z.boolean()

export type RemoveSNSTopicSchema = z.infer<typeof RemoveSNSTopicSchema>

export const UpdateApplicationRequestSchema = z.object({
  ResourceGroupName: z.intersection(
    ResourceGroupNameSchema,
    z.any().meta({ description: 'The name of the resource group.' }),
  ),
  OpsCenterEnabled: z
    .intersection(
      OpsCenterEnabledSchema,
      z
        .any()
        .meta({
          description:
            ' When set to <code>true</code>, creates opsItems for any problems detected on an application. ',
        }),
    )
    .exactOptional(),
  CWEMonitorEnabled: z
    .intersection(
      CWEMonitorEnabledSchema,
      z
        .any()
        .meta({
          description:
            ' Indicates whether Application Insights can listen to CloudWatch events for the application resources, such as <code>instance terminated</code>, <code>failed deployment</code>, and others. ',
        }),
    )
    .exactOptional(),
  OpsItemSNSTopicArn: z
    .intersection(
      OpsItemSNSTopicArnSchema,
      z
        .any()
        .meta({
          description:
            ' The SNS topic provided to Application Insights that is associated to the created opsItem. Allows you to receive notifications for updates to the opsItem.',
        }),
    )
    .exactOptional(),
  RemoveSNSTopic: z
    .intersection(
      RemoveSNSTopicSchema,
      z
        .any()
        .meta({
          description:
            ' Disassociates the SNS topic from the opsItem created for detected problems.',
        }),
    )
    .exactOptional(),
  AutoConfigEnabled: z
    .intersection(
      AutoConfigEnabledSchema,
      z.any().meta({ description: ' Turns auto-configuration on or off. ' }),
    )
    .exactOptional(),
})

export type UpdateApplicationRequestSchema = z.infer<typeof UpdateApplicationRequestSchema>

export const UpdateComponentResponseSchema = z.object({})

export type UpdateComponentResponseSchema = z.infer<typeof UpdateComponentResponseSchema>

export const UpdateComponentRequestSchema = z.object({
  ResourceGroupName: z.intersection(
    ResourceGroupNameSchema,
    z.any().meta({ description: 'The name of the resource group.' }),
  ),
  ComponentName: z.intersection(
    CustomComponentNameSchema,
    z.any().meta({ description: 'The name of the component.' }),
  ),
  NewComponentName: z
    .intersection(
      CustomComponentNameSchema,
      z.any().meta({ description: 'The new name of the component.' }),
    )
    .exactOptional(),
  ResourceList: z
    .intersection(
      ResourceListSchema,
      z.any().meta({ description: 'The list of resource ARNs that belong to the component.' }),
    )
    .exactOptional(),
})

export type UpdateComponentRequestSchema = z.infer<typeof UpdateComponentRequestSchema>

export const UpdateComponentConfigurationResponseSchema = z.object({})

export type UpdateComponentConfigurationResponseSchema = z.infer<
  typeof UpdateComponentConfigurationResponseSchema
>

export const UpdateComponentConfigurationRequestSchema = z.object({
  ResourceGroupName: z.intersection(
    ResourceGroupNameSchema,
    z.any().meta({ description: 'The name of the resource group.' }),
  ),
  ComponentName: z.intersection(
    ComponentNameSchema,
    z.any().meta({ description: 'The name of the component.' }),
  ),
  Monitor: z
    .intersection(
      MonitorSchema,
      z.any().meta({ description: 'Indicates whether the application component is monitored.' }),
    )
    .exactOptional(),
  Tier: z
    .intersection(
      TierSchema,
      z.any().meta({ description: 'The tier of the application component.' }),
    )
    .exactOptional(),
  ComponentConfiguration: z
    .intersection(
      ComponentConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The configuration settings of the component. The value is the escaped JSON of the configuration. For more information about the JSON format, see <a href="https://docs.aws.amazon.com/sdk-for-javascript/v2/developer-guide/working-with-json.html">Working with JSON</a>. You can send a request to <code>DescribeComponentConfigurationRecommendation</code> to see the recommended configuration for a component. For the complete format of the component configuration file, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/component-config.html">Component Configuration</a>.',
        }),
    )
    .exactOptional(),
  AutoConfigEnabled: z
    .intersection(
      AutoConfigEnabledSchema,
      z
        .any()
        .meta({
          description:
            ' Automatically configures the component by applying the recommended configurations. ',
        }),
    )
    .exactOptional(),
})

export type UpdateComponentConfigurationRequestSchema = z.infer<
  typeof UpdateComponentConfigurationRequestSchema
>

export const UpdateLogPatternResponseSchema = z.object({
  ResourceGroupName: z
    .intersection(
      ResourceGroupNameSchema,
      z.any().meta({ description: 'The name of the resource group.' }),
    )
    .exactOptional(),
  LogPattern: z
    .intersection(
      LogPatternSchema,
      z.any().meta({ description: 'The successfully created log pattern.' }),
    )
    .exactOptional(),
})

export type UpdateLogPatternResponseSchema = z.infer<typeof UpdateLogPatternResponseSchema>

export const UpdateLogPatternRequestSchema = z.object({
  ResourceGroupName: z.intersection(
    ResourceGroupNameSchema,
    z.any().meta({ description: 'The name of the resource group.' }),
  ),
  PatternSetName: z.intersection(
    LogPatternSetNameSchema,
    z.any().meta({ description: 'The name of the log pattern set.' }),
  ),
  PatternName: z.intersection(
    LogPatternNameSchema,
    z.any().meta({ description: 'The name of the log pattern.' }),
  ),
  Pattern: z
    .intersection(
      LogPatternRegexSchema,
      z
        .any()
        .meta({
          description:
            'The log pattern. The pattern must be DFA compatible. Patterns that utilize forward lookahead or backreference constructions are not supported.',
        }),
    )
    .exactOptional(),
  Rank: z
    .intersection(
      LogPatternRankSchema,
      z
        .any()
        .meta({
          description:
            'Rank of the log pattern. Must be a value between <code>1</code> and <code>1,000,000</code>. The patterns are sorted by rank, so we recommend that you set your highest priority patterns with the lowest rank. A pattern of rank <code>1</code> will be the first to get matched to a log line. A pattern of rank <code>1,000,000</code> will be last to get matched. When you configure custom log patterns from the console, a <code>Low</code> severity pattern translates to a <code>750,000</code> rank. A <code>Medium</code> severity pattern translates to a <code>500,000</code> rank. And a <code>High</code> severity pattern translates to a <code>250,000</code> rank. Rank values less than <code>1</code> or greater than <code>1,000,000</code> are reserved for AWS-provided patterns. ',
        }),
    )
    .exactOptional(),
})

export type UpdateLogPatternRequestSchema = z.infer<typeof UpdateLogPatternRequestSchema>

export const FeedbackKeySchema = z.literal('INSIGHTS_FEEDBACK')

export type FeedbackKeySchema = z.infer<typeof FeedbackKeySchema>

export const MetaDataKeySchema = z.string()

export type MetaDataKeySchema = z.infer<typeof MetaDataKeySchema>
