import * as v from 'valibot'

export const ExperimentTemplateIdSchema = v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(64))

export type ExperimentTemplateIdSchema = v.InferOutput<typeof ExperimentTemplateIdSchema>

export const ExperimentTemplateDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]+/),
  v.maxCodePoints(512),
)

export type ExperimentTemplateDescriptionSchema = v.InferOutput<
  typeof ExperimentTemplateDescriptionSchema
>

export const TargetResourceTypeIdSchema = v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(128))

export type TargetResourceTypeIdSchema = v.InferOutput<typeof TargetResourceTypeIdSchema>

export const ResourceArnSchema = v.pipe(
  v.string(),
  v.regex(/[\S]+/),
  v.minCodePoints(20),
  v.maxCodePoints(2048),
)

export type ResourceArnSchema = v.InferOutput<typeof ResourceArnSchema>

export const ResourceArnListSchema = v.pipe(v.array(ResourceArnSchema), v.maxLength(5))

export type ResourceArnListSchema = v.InferOutput<typeof ResourceArnListSchema>

export const TagValueSchema = v.pipe(v.string(), v.regex(/[\s\S]*/), v.maxCodePoints(256))

export type TagValueSchema = v.InferOutput<typeof TagValueSchema>

export const TagMapSchema = v.record(v.string(), TagValueSchema)

export type TagMapSchema = v.InferOutput<typeof TagMapSchema>

export const ExperimentTemplateTargetFilterPathSchema = v.pipe(
  v.string(),
  v.regex(/[\S]+/),
  v.maxCodePoints(256),
)

export type ExperimentTemplateTargetFilterPathSchema = v.InferOutput<
  typeof ExperimentTemplateTargetFilterPathSchema
>

export const ExperimentTemplateTargetFilterValueSchema = v.pipe(
  v.string(),
  v.regex(/[\S]+/),
  v.maxCodePoints(128),
)

export type ExperimentTemplateTargetFilterValueSchema = v.InferOutput<
  typeof ExperimentTemplateTargetFilterValueSchema
>

export const ExperimentTemplateTargetFilterValuesSchema = v.array(
  ExperimentTemplateTargetFilterValueSchema,
)

export type ExperimentTemplateTargetFilterValuesSchema = v.InferOutput<
  typeof ExperimentTemplateTargetFilterValuesSchema
>

export const ExperimentTemplateTargetFilterSchema = v.pipe(
  v.partial(
    v.object({
      path: v.intersect([
        ExperimentTemplateTargetFilterPathSchema,
        v.pipe(v.any(), v.description('The attribute path for the filter.')),
      ]),
      values: v.intersect([
        ExperimentTemplateTargetFilterValuesSchema,
        v.pipe(v.any(), v.description('The attribute values for the filter.')),
      ]),
    }),
  ),
  v.description('Describes a filter used for the target resources in an experiment template.'),
)

export type ExperimentTemplateTargetFilterSchema = v.InferOutput<
  typeof ExperimentTemplateTargetFilterSchema
>

export const ExperimentTemplateTargetFilterListSchema = v.array(
  ExperimentTemplateTargetFilterSchema,
)

export type ExperimentTemplateTargetFilterListSchema = v.InferOutput<
  typeof ExperimentTemplateTargetFilterListSchema
>

export const ExperimentTemplateTargetSelectionModeSchema = v.pipe(
  v.string(),
  v.regex(/[\S]+/),
  v.maxCodePoints(64),
)

export type ExperimentTemplateTargetSelectionModeSchema = v.InferOutput<
  typeof ExperimentTemplateTargetSelectionModeSchema
>

export const ExperimentTemplateTargetParameterValueSchema = v.pipe(
  v.string(),
  v.regex(/^[\p{L}\p{Z}\p{N}_.:\/=+\-@]+$/u),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type ExperimentTemplateTargetParameterValueSchema = v.InferOutput<
  typeof ExperimentTemplateTargetParameterValueSchema
>

export const ExperimentTemplateTargetParameterMapSchema = v.record(
  v.string(),
  ExperimentTemplateTargetParameterValueSchema,
)

export type ExperimentTemplateTargetParameterMapSchema = v.InferOutput<
  typeof ExperimentTemplateTargetParameterMapSchema
>

export const ExperimentTemplateTargetSchema = v.pipe(
  v.partial(
    v.object({
      resourceType: v.intersect([
        TargetResourceTypeIdSchema,
        v.pipe(v.any(), v.description('The resource type.')),
      ]),
      resourceArns: v.intersect([
        ResourceArnListSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Names (ARNs) of the targets.')),
      ]),
      resourceTags: v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The tags for the target resources.')),
      ]),
      filters: v.intersect([
        ExperimentTemplateTargetFilterListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The filters to apply to identify target resources using specific attributes.',
          ),
        ),
      ]),
      selectionMode: v.intersect([
        ExperimentTemplateTargetSelectionModeSchema,
        v.pipe(
          v.any(),
          v.description('Scopes the identified resources to a specific count or percentage.'),
        ),
      ]),
      parameters: v.intersect([
        ExperimentTemplateTargetParameterMapSchema,
        v.pipe(v.any(), v.description('The resource type parameters.')),
      ]),
    }),
  ),
  v.description('Describes a target for an experiment template.'),
)

export type ExperimentTemplateTargetSchema = v.InferOutput<typeof ExperimentTemplateTargetSchema>

export const ExperimentTemplateTargetMapSchema = v.record(
  v.string(),
  ExperimentTemplateTargetSchema,
)

export type ExperimentTemplateTargetMapSchema = v.InferOutput<
  typeof ExperimentTemplateTargetMapSchema
>

export const ActionIdSchema = v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(128))

export type ActionIdSchema = v.InferOutput<typeof ActionIdSchema>

export const ExperimentTemplateActionDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]+/),
  v.maxCodePoints(512),
)

export type ExperimentTemplateActionDescriptionSchema = v.InferOutput<
  typeof ExperimentTemplateActionDescriptionSchema
>

export const ExperimentTemplateActionParameterSchema = v.pipe(
  v.string(),
  v.regex(/[\S]+/),
  v.maxCodePoints(1024),
)

export type ExperimentTemplateActionParameterSchema = v.InferOutput<
  typeof ExperimentTemplateActionParameterSchema
>

export const ExperimentTemplateActionParameterMapSchema = v.record(
  v.string(),
  ExperimentTemplateActionParameterSchema,
)

export type ExperimentTemplateActionParameterMapSchema = v.InferOutput<
  typeof ExperimentTemplateActionParameterMapSchema
>

export const ExperimentTemplateTargetNameSchema = v.pipe(
  v.string(),
  v.regex(/[\S]+/),
  v.maxCodePoints(64),
)

export type ExperimentTemplateTargetNameSchema = v.InferOutput<
  typeof ExperimentTemplateTargetNameSchema
>

export const ExperimentTemplateActionTargetMapSchema = v.record(
  v.string(),
  ExperimentTemplateTargetNameSchema,
)

export type ExperimentTemplateActionTargetMapSchema = v.InferOutput<
  typeof ExperimentTemplateActionTargetMapSchema
>

export const ExperimentTemplateActionStartAfterSchema = v.pipe(
  v.string(),
  v.regex(/[\S]+/),
  v.maxCodePoints(64),
)

export type ExperimentTemplateActionStartAfterSchema = v.InferOutput<
  typeof ExperimentTemplateActionStartAfterSchema
>

export const ExperimentTemplateActionStartAfterListSchema = v.array(
  ExperimentTemplateActionStartAfterSchema,
)

export type ExperimentTemplateActionStartAfterListSchema = v.InferOutput<
  typeof ExperimentTemplateActionStartAfterListSchema
>

export const ExperimentTemplateActionSchema = v.pipe(
  v.partial(
    v.object({
      actionId: v.intersect([
        ActionIdSchema,
        v.pipe(v.any(), v.description('The ID of the action.')),
      ]),
      description: v.intersect([
        ExperimentTemplateActionDescriptionSchema,
        v.pipe(v.any(), v.description('A description for the action.')),
      ]),
      parameters: v.intersect([
        ExperimentTemplateActionParameterMapSchema,
        v.pipe(v.any(), v.description('The parameters for the action.')),
      ]),
      targets: v.intersect([
        ExperimentTemplateActionTargetMapSchema,
        v.pipe(v.any(), v.description('The targets for the action.')),
      ]),
      startAfter: v.intersect([
        ExperimentTemplateActionStartAfterListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the action that must be completed before the current action starts.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes an action for an experiment template.'),
)

export type ExperimentTemplateActionSchema = v.InferOutput<typeof ExperimentTemplateActionSchema>

export const ExperimentTemplateActionMapSchema = v.record(
  v.string(),
  ExperimentTemplateActionSchema,
)

export type ExperimentTemplateActionMapSchema = v.InferOutput<
  typeof ExperimentTemplateActionMapSchema
>

export const StopConditionSourceSchema = v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(64))

export type StopConditionSourceSchema = v.InferOutput<typeof StopConditionSourceSchema>

export const StopConditionValueSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]+/),
  v.minCodePoints(20),
  v.maxCodePoints(2048),
)

export type StopConditionValueSchema = v.InferOutput<typeof StopConditionValueSchema>

export const ExperimentTemplateStopConditionSchema = v.pipe(
  v.partial(
    v.object({
      source: v.intersect([
        StopConditionSourceSchema,
        v.pipe(v.any(), v.description('The source for the stop condition.')),
      ]),
      value: v.intersect([
        StopConditionValueSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the CloudWatch alarm, if applicable.'),
        ),
      ]),
    }),
  ),
  v.description('Describes a stop condition for an experiment template.'),
)

export type ExperimentTemplateStopConditionSchema = v.InferOutput<
  typeof ExperimentTemplateStopConditionSchema
>

export const ExperimentTemplateStopConditionListSchema = v.array(
  ExperimentTemplateStopConditionSchema,
)

export type ExperimentTemplateStopConditionListSchema = v.InferOutput<
  typeof ExperimentTemplateStopConditionListSchema
>

export const CreationTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type CreationTimeSchema = v.InferOutput<typeof CreationTimeSchema>

export const LastUpdateTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type LastUpdateTimeSchema = v.InferOutput<typeof LastUpdateTimeSchema>

export const RoleArnSchema = v.pipe(
  v.string(),
  v.regex(/[\S]+/),
  v.minCodePoints(20),
  v.maxCodePoints(2048),
)

export type RoleArnSchema = v.InferOutput<typeof RoleArnSchema>

export const CloudWatchLogGroupArnSchema = v.pipe(
  v.string(),
  v.regex(/[\S]+/),
  v.minCodePoints(20),
  v.maxCodePoints(2048),
)

export type CloudWatchLogGroupArnSchema = v.InferOutput<typeof CloudWatchLogGroupArnSchema>

export const ExperimentTemplateCloudWatchLogsLogConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      logGroupArn: v.intersect([
        CloudWatchLogGroupArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the destination Amazon CloudWatch Logs log group.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes the configuration for experiment logging to Amazon CloudWatch Logs.'),
)

export type ExperimentTemplateCloudWatchLogsLogConfigurationSchema = v.InferOutput<
  typeof ExperimentTemplateCloudWatchLogsLogConfigurationSchema
>

export const S3BucketNameSchema = v.pipe(
  v.string(),
  v.regex(/[\S]+/),
  v.minCodePoints(3),
  v.maxCodePoints(63),
)

export type S3BucketNameSchema = v.InferOutput<typeof S3BucketNameSchema>

export const S3ObjectKeySchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]+/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type S3ObjectKeySchema = v.InferOutput<typeof S3ObjectKeySchema>

export const ExperimentTemplateS3LogConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      bucketName: v.intersect([
        S3BucketNameSchema,
        v.pipe(v.any(), v.description('The name of the destination bucket.')),
      ]),
      prefix: v.intersect([
        S3ObjectKeySchema,
        v.pipe(v.any(), v.description('The bucket prefix.')),
      ]),
    }),
  ),
  v.description('Describes the configuration for experiment logging to Amazon S3.'),
)

export type ExperimentTemplateS3LogConfigurationSchema = v.InferOutput<
  typeof ExperimentTemplateS3LogConfigurationSchema
>

export const LogSchemaVersionSchema = v.pipe(v.number(), v.integer())

export type LogSchemaVersionSchema = v.InferOutput<typeof LogSchemaVersionSchema>

export const ExperimentTemplateLogConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      cloudWatchLogsConfiguration: v.intersect([
        ExperimentTemplateCloudWatchLogsLogConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The configuration for experiment logging to Amazon CloudWatch Logs.'),
        ),
      ]),
      s3Configuration: v.intersect([
        ExperimentTemplateS3LogConfigurationSchema,
        v.pipe(v.any(), v.description('The configuration for experiment logging to Amazon S3.')),
      ]),
      logSchemaVersion: v.intersect([
        LogSchemaVersionSchema,
        v.pipe(v.any(), v.description('The schema version.')),
      ]),
    }),
  ),
  v.description('Describes the configuration for experiment logging.'),
)

export type ExperimentTemplateLogConfigurationSchema = v.InferOutput<
  typeof ExperimentTemplateLogConfigurationSchema
>

export const ExperimentTemplateSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        ExperimentTemplateIdSchema,
        v.pipe(v.any(), v.description('The ID of the experiment template.')),
      ]),
      description: v.intersect([
        ExperimentTemplateDescriptionSchema,
        v.pipe(v.any(), v.description('The description for the experiment template.')),
      ]),
      targets: v.intersect([
        ExperimentTemplateTargetMapSchema,
        v.pipe(v.any(), v.description('The targets for the experiment.')),
      ]),
      actions: v.intersect([
        ExperimentTemplateActionMapSchema,
        v.pipe(v.any(), v.description('The actions for the experiment.')),
      ]),
      stopConditions: v.intersect([
        ExperimentTemplateStopConditionListSchema,
        v.pipe(v.any(), v.description('The stop conditions for the experiment.')),
      ]),
      creationTime: v.intersect([
        CreationTimeSchema,
        v.pipe(v.any(), v.description('The time the experiment template was created.')),
      ]),
      lastUpdateTime: v.intersect([
        LastUpdateTimeSchema,
        v.pipe(v.any(), v.description('The time the experiment template was last updated.')),
      ]),
      roleArn: v.intersect([
        RoleArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of an IAM role.')),
      ]),
      tags: v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The tags for the experiment template.')),
      ]),
      logConfiguration: v.intersect([
        ExperimentTemplateLogConfigurationSchema,
        v.pipe(v.any(), v.description('The configuration for experiment logging.')),
      ]),
    }),
  ),
  v.description('Describes an experiment template.'),
)

export type ExperimentTemplateSchema = v.InferOutput<typeof ExperimentTemplateSchema>

export const CreateExperimentTemplateResponseSchema = v.partial(
  v.object({
    experimentTemplate: v.intersect([
      ExperimentTemplateSchema,
      v.pipe(v.any(), v.description('Information about the experiment template.')),
    ]),
  }),
)

export type CreateExperimentTemplateResponseSchema = v.InferOutput<
  typeof CreateExperimentTemplateResponseSchema
>

export const CreateExperimentTemplateStopConditionInputSchema = v.pipe(
  v.object({
    source: v.intersect([
      StopConditionSourceSchema,
      v.pipe(
        v.any(),
        v.description(
          'The source for the stop condition. Specify <code>aws:cloudwatch:alarm</code> if the stop condition is defined by a CloudWatch alarm. Specify <code>none</code> if there is no stop condition.',
        ),
      ),
    ]),
    value: v.optional(
      v.intersect([
        StopConditionValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the CloudWatch alarm. This is required if the source is a CloudWatch alarm.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Specifies a stop condition for an experiment template.'),
)

export type CreateExperimentTemplateStopConditionInputSchema = v.InferOutput<
  typeof CreateExperimentTemplateStopConditionInputSchema
>

export const ExperimentTemplateTargetInputFilterSchema = v.pipe(
  v.object({
    path: v.intersect([
      ExperimentTemplateTargetFilterPathSchema,
      v.pipe(v.any(), v.description('The attribute path for the filter.')),
    ]),
    values: v.intersect([
      ExperimentTemplateTargetFilterValuesSchema,
      v.pipe(v.any(), v.description('The attribute values for the filter.')),
    ]),
  }),
  v.description(
    '<p>Specifies a filter used for the target resource input in an experiment template.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/fis/latest/userguide/targets.html#target-filters">Resource filters</a> in the <i>Fault Injection Simulator User Guide</i>.</p>',
  ),
)

export type ExperimentTemplateTargetInputFilterSchema = v.InferOutput<
  typeof ExperimentTemplateTargetInputFilterSchema
>

export const ExperimentTemplateTargetFilterInputListSchema = v.array(
  ExperimentTemplateTargetInputFilterSchema,
)

export type ExperimentTemplateTargetFilterInputListSchema = v.InferOutput<
  typeof ExperimentTemplateTargetFilterInputListSchema
>

export const CreateExperimentTemplateTargetInputSchema = v.pipe(
  v.object({
    resourceType: v.intersect([
      TargetResourceTypeIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The resource type. The resource type must be supported for the specified action.',
        ),
      ),
    ]),
    resourceArns: v.optional(
      v.intersect([
        ResourceArnListSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Names (ARNs) of the resources.')),
      ]),
    ),
    resourceTags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The tags for the target resources.')),
      ]),
    ),
    filters: v.optional(
      v.intersect([
        ExperimentTemplateTargetFilterInputListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The filters to apply to identify target resources using specific attributes.',
          ),
        ),
      ]),
    ),
    selectionMode: v.intersect([
      ExperimentTemplateTargetSelectionModeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Scopes the identified resources to a specific count of the resources at random, or a percentage of the resources. All identified resources are included in the target.</p> <ul> <li> <p>ALL - Run the action on all identified targets. This is the default.</p> </li> <li> <p>COUNT(n) - Run the action on the specified number of targets, chosen from the identified targets at random. For example, COUNT(1) selects one of the targets.</p> </li> <li> <p>PERCENT(n) - Run the action on the specified percentage of targets, chosen from the identified targets at random. For example, PERCENT(25) selects 25% of the targets.</p> </li> </ul>',
        ),
      ),
    ]),
    parameters: v.optional(
      v.intersect([
        ExperimentTemplateTargetParameterMapSchema,
        v.pipe(v.any(), v.description('The resource type parameters.')),
      ]),
    ),
  }),
  v.description(
    '<p>Specifies a target for an experiment. You must specify at least one Amazon Resource Name (ARN) or at least one resource tag. You cannot specify both ARNs and tags.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/fis/latest/userguide/targets.html">Targets</a> in the <i>Fault Injection Simulator User Guide</i>.</p>',
  ),
)

export type CreateExperimentTemplateTargetInputSchema = v.InferOutput<
  typeof CreateExperimentTemplateTargetInputSchema
>

export const CreateExperimentTemplateActionInputSchema = v.pipe(
  v.object({
    actionId: v.intersect([
      ActionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the action. The format of the action ID is: aws:<i>service-name</i>:<i>action-type</i>.',
        ),
      ),
    ]),
    description: v.optional(
      v.intersect([
        ExperimentTemplateActionDescriptionSchema,
        v.pipe(v.any(), v.description('A description for the action.')),
      ]),
    ),
    parameters: v.optional(
      v.intersect([
        ExperimentTemplateActionParameterMapSchema,
        v.pipe(v.any(), v.description('The parameters for the action, if applicable.')),
      ]),
    ),
    targets: v.optional(
      v.intersect([
        ExperimentTemplateActionTargetMapSchema,
        v.pipe(v.any(), v.description('The targets for the action.')),
      ]),
    ),
    startAfter: v.optional(
      v.intersect([
        ExperimentTemplateActionStartAfterListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the action that must be completed before the current action starts. Omit this parameter to run the action at the start of the experiment.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>Specifies an action for an experiment template.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/fis/latest/userguide/actions.html">Actions</a> in the <i>Fault Injection Simulator User Guide</i>.</p>',
  ),
)

export type CreateExperimentTemplateActionInputSchema = v.InferOutput<
  typeof CreateExperimentTemplateActionInputSchema
>

export const ExperimentTemplateCloudWatchLogsLogConfigurationInputSchema = v.pipe(
  v.object({
    logGroupArn: v.intersect([
      CloudWatchLogGroupArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the destination Amazon CloudWatch Logs log group.',
        ),
      ),
    ]),
  }),
  v.description('Specifies the configuration for experiment logging to Amazon CloudWatch Logs.'),
)

export type ExperimentTemplateCloudWatchLogsLogConfigurationInputSchema = v.InferOutput<
  typeof ExperimentTemplateCloudWatchLogsLogConfigurationInputSchema
>

export const ExperimentTemplateS3LogConfigurationInputSchema = v.pipe(
  v.object({
    bucketName: v.intersect([
      S3BucketNameSchema,
      v.pipe(v.any(), v.description('The name of the destination bucket.')),
    ]),
    prefix: v.optional(
      v.intersect([S3ObjectKeySchema, v.pipe(v.any(), v.description('The bucket prefix.'))]),
    ),
  }),
  v.description('Specifies the configuration for experiment logging to Amazon S3.'),
)

export type ExperimentTemplateS3LogConfigurationInputSchema = v.InferOutput<
  typeof ExperimentTemplateS3LogConfigurationInputSchema
>

export const ValidationExceptionSchema = v.any()

export type ValidationExceptionSchema = v.InferOutput<typeof ValidationExceptionSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictExceptionSchema = v.InferOutput<typeof ConflictExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundExceptionSchema = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = v.any()

export type ServiceQuotaExceededExceptionSchema = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const DeleteExperimentTemplateResponseSchema = v.partial(
  v.object({
    experimentTemplate: v.intersect([
      ExperimentTemplateSchema,
      v.pipe(v.any(), v.description('Information about the experiment template.')),
    ]),
  }),
)

export type DeleteExperimentTemplateResponseSchema = v.InferOutput<
  typeof DeleteExperimentTemplateResponseSchema
>

export const ActionDescriptionSchema = v.pipe(v.string(), v.regex(/[\s\S]+/), v.maxCodePoints(512))

export type ActionDescriptionSchema = v.InferOutput<typeof ActionDescriptionSchema>

export const ActionParameterDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]+/),
  v.maxCodePoints(512),
)

export type ActionParameterDescriptionSchema = v.InferOutput<
  typeof ActionParameterDescriptionSchema
>

export const ActionParameterRequiredSchema = v.boolean()

export type ActionParameterRequiredSchema = v.InferOutput<typeof ActionParameterRequiredSchema>

export const ActionParameterSchema = v.pipe(
  v.partial(
    v.object({
      description: v.intersect([
        ActionParameterDescriptionSchema,
        v.pipe(v.any(), v.description('The parameter description.')),
      ]),
      required: v.intersect([
        ActionParameterRequiredSchema,
        v.pipe(v.any(), v.description('Indicates whether the parameter is required.')),
      ]),
    }),
  ),
  v.description('Describes a parameter for an action.'),
)

export type ActionParameterSchema = v.InferOutput<typeof ActionParameterSchema>

export const ActionParameterMapSchema = v.record(v.string(), ActionParameterSchema)

export type ActionParameterMapSchema = v.InferOutput<typeof ActionParameterMapSchema>

export const ActionTargetSchema = v.pipe(
  v.partial(
    v.object({
      resourceType: v.intersect([
        TargetResourceTypeIdSchema,
        v.pipe(v.any(), v.description('The resource type of the target.')),
      ]),
    }),
  ),
  v.description('Describes a target for an action.'),
)

export type ActionTargetSchema = v.InferOutput<typeof ActionTargetSchema>

export const ActionTargetMapSchema = v.record(v.string(), ActionTargetSchema)

export type ActionTargetMapSchema = v.InferOutput<typeof ActionTargetMapSchema>

export const ActionSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([ActionIdSchema, v.pipe(v.any(), v.description('The ID of the action.'))]),
      description: v.intersect([
        ActionDescriptionSchema,
        v.pipe(v.any(), v.description('The description for the action.')),
      ]),
      parameters: v.intersect([
        ActionParameterMapSchema,
        v.pipe(v.any(), v.description('The action parameters, if applicable.')),
      ]),
      targets: v.intersect([
        ActionTargetMapSchema,
        v.pipe(v.any(), v.description('The supported targets for the action.')),
      ]),
      tags: v.intersect([TagMapSchema, v.pipe(v.any(), v.description('The tags for the action.'))]),
    }),
  ),
  v.description(
    'Describes an action. For more information, see <a href="https://docs.aws.amazon.com/fis/latest/userguide/fis-actions-reference.html">FIS actions</a> in the <i>Fault Injection Simulator User Guide</i>.',
  ),
)

export type ActionSchema = v.InferOutput<typeof ActionSchema>

export const GetActionResponseSchema = v.partial(
  v.object({
    action: v.intersect([
      ActionSchema,
      v.pipe(v.any(), v.description('Information about the action.')),
    ]),
  }),
)

export type GetActionResponseSchema = v.InferOutput<typeof GetActionResponseSchema>

export const ExperimentIdSchema = v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(64))

export type ExperimentIdSchema = v.InferOutput<typeof ExperimentIdSchema>

export const ExperimentStatusSchema = v.picklist([
  'pending',
  'initiating',
  'running',
  'completed',
  'stopping',
  'stopped',
  'failed',
])

export type ExperimentStatusSchema = v.InferOutput<typeof ExperimentStatusSchema>

export const ExperimentStatusReasonSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]+/),
  v.maxCodePoints(512),
)

export type ExperimentStatusReasonSchema = v.InferOutput<typeof ExperimentStatusReasonSchema>

export const ExperimentStateSchema = v.pipe(
  v.partial(
    v.object({
      status: v.intersect([
        ExperimentStatusSchema,
        v.pipe(v.any(), v.description('The state of the experiment.')),
      ]),
      reason: v.intersect([
        ExperimentStatusReasonSchema,
        v.pipe(v.any(), v.description('The reason for the state.')),
      ]),
    }),
  ),
  v.description('Describes the state of an experiment.'),
)

export type ExperimentStateSchema = v.InferOutput<typeof ExperimentStateSchema>

export const ExperimentTargetFilterPathSchema = v.pipe(
  v.string(),
  v.regex(/[\S]+/),
  v.maxCodePoints(256),
)

export type ExperimentTargetFilterPathSchema = v.InferOutput<
  typeof ExperimentTargetFilterPathSchema
>

export const ExperimentTargetFilterValueSchema = v.pipe(
  v.string(),
  v.regex(/[\S]+/),
  v.maxCodePoints(128),
)

export type ExperimentTargetFilterValueSchema = v.InferOutput<
  typeof ExperimentTargetFilterValueSchema
>

export const ExperimentTargetFilterValuesSchema = v.array(ExperimentTargetFilterValueSchema)

export type ExperimentTargetFilterValuesSchema = v.InferOutput<
  typeof ExperimentTargetFilterValuesSchema
>

export const ExperimentTargetFilterSchema = v.pipe(
  v.partial(
    v.object({
      path: v.intersect([
        ExperimentTargetFilterPathSchema,
        v.pipe(v.any(), v.description('The attribute path for the filter.')),
      ]),
      values: v.intersect([
        ExperimentTargetFilterValuesSchema,
        v.pipe(v.any(), v.description('The attribute values for the filter.')),
      ]),
    }),
  ),
  v.description('Describes a filter used for the target resources in an experiment.'),
)

export type ExperimentTargetFilterSchema = v.InferOutput<typeof ExperimentTargetFilterSchema>

export const ExperimentTargetFilterListSchema = v.array(ExperimentTargetFilterSchema)

export type ExperimentTargetFilterListSchema = v.InferOutput<
  typeof ExperimentTargetFilterListSchema
>

export const ExperimentTargetSelectionModeSchema = v.pipe(
  v.string(),
  v.regex(/[\S]+/),
  v.maxCodePoints(64),
)

export type ExperimentTargetSelectionModeSchema = v.InferOutput<
  typeof ExperimentTargetSelectionModeSchema
>

export const ExperimentTargetParameterValueSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type ExperimentTargetParameterValueSchema = v.InferOutput<
  typeof ExperimentTargetParameterValueSchema
>

export const ExperimentTargetParameterMapSchema = v.record(
  v.string(),
  ExperimentTargetParameterValueSchema,
)

export type ExperimentTargetParameterMapSchema = v.InferOutput<
  typeof ExperimentTargetParameterMapSchema
>

export const ExperimentTargetSchema = v.pipe(
  v.partial(
    v.object({
      resourceType: v.intersect([
        TargetResourceTypeIdSchema,
        v.pipe(v.any(), v.description('The resource type.')),
      ]),
      resourceArns: v.intersect([
        ResourceArnListSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Names (ARNs) of the resources.')),
      ]),
      resourceTags: v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The tags for the target resources.')),
      ]),
      filters: v.intersect([
        ExperimentTargetFilterListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The filters to apply to identify target resources using specific attributes.',
          ),
        ),
      ]),
      selectionMode: v.intersect([
        ExperimentTargetSelectionModeSchema,
        v.pipe(
          v.any(),
          v.description('Scopes the identified resources to a specific count or percentage.'),
        ),
      ]),
      parameters: v.intersect([
        ExperimentTargetParameterMapSchema,
        v.pipe(v.any(), v.description('The resource type parameters.')),
      ]),
    }),
  ),
  v.description('Describes a target for an experiment.'),
)

export type ExperimentTargetSchema = v.InferOutput<typeof ExperimentTargetSchema>

export const ExperimentTargetMapSchema = v.record(v.string(), ExperimentTargetSchema)

export type ExperimentTargetMapSchema = v.InferOutput<typeof ExperimentTargetMapSchema>

export const ExperimentActionDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]+/),
  v.maxCodePoints(512),
)

export type ExperimentActionDescriptionSchema = v.InferOutput<
  typeof ExperimentActionDescriptionSchema
>

export const ExperimentActionParameterSchema = v.pipe(
  v.string(),
  v.regex(/[\S]+/),
  v.maxCodePoints(1024),
)

export type ExperimentActionParameterSchema = v.InferOutput<typeof ExperimentActionParameterSchema>

export const ExperimentActionParameterMapSchema = v.record(
  v.string(),
  ExperimentActionParameterSchema,
)

export type ExperimentActionParameterMapSchema = v.InferOutput<
  typeof ExperimentActionParameterMapSchema
>

export const ExperimentTargetNameSchema = v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(64))

export type ExperimentTargetNameSchema = v.InferOutput<typeof ExperimentTargetNameSchema>

export const ExperimentActionTargetMapSchema = v.record(v.string(), ExperimentTargetNameSchema)

export type ExperimentActionTargetMapSchema = v.InferOutput<typeof ExperimentActionTargetMapSchema>

export const ExperimentActionStartAfterSchema = v.pipe(
  v.string(),
  v.regex(/[\S]+/),
  v.maxCodePoints(64),
)

export type ExperimentActionStartAfterSchema = v.InferOutput<
  typeof ExperimentActionStartAfterSchema
>

export const ExperimentActionStartAfterListSchema = v.array(ExperimentActionStartAfterSchema)

export type ExperimentActionStartAfterListSchema = v.InferOutput<
  typeof ExperimentActionStartAfterListSchema
>

export const ExperimentActionStatusSchema = v.picklist([
  'pending',
  'initiating',
  'running',
  'completed',
  'cancelled',
  'stopping',
  'stopped',
  'failed',
])

export type ExperimentActionStatusSchema = v.InferOutput<typeof ExperimentActionStatusSchema>

export const ExperimentActionStatusReasonSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]+/),
  v.maxCodePoints(512),
)

export type ExperimentActionStatusReasonSchema = v.InferOutput<
  typeof ExperimentActionStatusReasonSchema
>

export const ExperimentActionStateSchema = v.pipe(
  v.partial(
    v.object({
      status: v.intersect([
        ExperimentActionStatusSchema,
        v.pipe(v.any(), v.description('The state of the action.')),
      ]),
      reason: v.intersect([
        ExperimentActionStatusReasonSchema,
        v.pipe(v.any(), v.description('The reason for the state.')),
      ]),
    }),
  ),
  v.description('Describes the state of an action.'),
)

export type ExperimentActionStateSchema = v.InferOutput<typeof ExperimentActionStateSchema>

export const ExperimentActionStartTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type ExperimentActionStartTimeSchema = v.InferOutput<typeof ExperimentActionStartTimeSchema>

export const ExperimentActionEndTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type ExperimentActionEndTimeSchema = v.InferOutput<typeof ExperimentActionEndTimeSchema>

export const ExperimentActionSchema = v.pipe(
  v.partial(
    v.object({
      actionId: v.intersect([
        ActionIdSchema,
        v.pipe(v.any(), v.description('The ID of the action.')),
      ]),
      description: v.intersect([
        ExperimentActionDescriptionSchema,
        v.pipe(v.any(), v.description('The description for the action.')),
      ]),
      parameters: v.intersect([
        ExperimentActionParameterMapSchema,
        v.pipe(v.any(), v.description('The parameters for the action.')),
      ]),
      targets: v.intersect([
        ExperimentActionTargetMapSchema,
        v.pipe(v.any(), v.description('The targets for the action.')),
      ]),
      startAfter: v.intersect([
        ExperimentActionStartAfterListSchema,
        v.pipe(
          v.any(),
          v.description('The name of the action that must be completed before this action starts.'),
        ),
      ]),
      state: v.intersect([
        ExperimentActionStateSchema,
        v.pipe(v.any(), v.description('The state of the action.')),
      ]),
      startTime: v.intersect([
        ExperimentActionStartTimeSchema,
        v.pipe(v.any(), v.description('The time that the action started.')),
      ]),
      endTime: v.intersect([
        ExperimentActionEndTimeSchema,
        v.pipe(v.any(), v.description('The time that the action ended.')),
      ]),
    }),
  ),
  v.description('Describes the action for an experiment.'),
)

export type ExperimentActionSchema = v.InferOutput<typeof ExperimentActionSchema>

export const ExperimentActionMapSchema = v.record(v.string(), ExperimentActionSchema)

export type ExperimentActionMapSchema = v.InferOutput<typeof ExperimentActionMapSchema>

export const ExperimentStopConditionSchema = v.pipe(
  v.partial(
    v.object({
      source: v.intersect([
        StopConditionSourceSchema,
        v.pipe(v.any(), v.description('The source for the stop condition.')),
      ]),
      value: v.intersect([
        StopConditionValueSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the CloudWatch alarm, if applicable.'),
        ),
      ]),
    }),
  ),
  v.description('Describes the stop condition for an experiment.'),
)

export type ExperimentStopConditionSchema = v.InferOutput<typeof ExperimentStopConditionSchema>

export const ExperimentStopConditionListSchema = v.array(ExperimentStopConditionSchema)

export type ExperimentStopConditionListSchema = v.InferOutput<
  typeof ExperimentStopConditionListSchema
>

export const ExperimentStartTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type ExperimentStartTimeSchema = v.InferOutput<typeof ExperimentStartTimeSchema>

export const ExperimentEndTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type ExperimentEndTimeSchema = v.InferOutput<typeof ExperimentEndTimeSchema>

export const ExperimentCloudWatchLogsLogConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      logGroupArn: v.intersect([
        CloudWatchLogGroupArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the destination Amazon CloudWatch Logs log group.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes the configuration for experiment logging to Amazon CloudWatch Logs.'),
)

export type ExperimentCloudWatchLogsLogConfigurationSchema = v.InferOutput<
  typeof ExperimentCloudWatchLogsLogConfigurationSchema
>

export const ExperimentS3LogConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      bucketName: v.intersect([
        S3BucketNameSchema,
        v.pipe(v.any(), v.description('The name of the destination bucket.')),
      ]),
      prefix: v.intersect([
        S3ObjectKeySchema,
        v.pipe(v.any(), v.description('The bucket prefix.')),
      ]),
    }),
  ),
  v.description('Describes the configuration for experiment logging to Amazon S3.'),
)

export type ExperimentS3LogConfigurationSchema = v.InferOutput<
  typeof ExperimentS3LogConfigurationSchema
>

export const ExperimentLogConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      cloudWatchLogsConfiguration: v.intersect([
        ExperimentCloudWatchLogsLogConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The configuration for experiment logging to Amazon CloudWatch Logs.'),
        ),
      ]),
      s3Configuration: v.intersect([
        ExperimentS3LogConfigurationSchema,
        v.pipe(v.any(), v.description('The configuration for experiment logging to Amazon S3.')),
      ]),
      logSchemaVersion: v.intersect([
        LogSchemaVersionSchema,
        v.pipe(v.any(), v.description('The schema version.')),
      ]),
    }),
  ),
  v.description('Describes the configuration for experiment logging.'),
)

export type ExperimentLogConfigurationSchema = v.InferOutput<
  typeof ExperimentLogConfigurationSchema
>

export const ExperimentSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        ExperimentIdSchema,
        v.pipe(v.any(), v.description('The ID of the experiment.')),
      ]),
      experimentTemplateId: v.intersect([
        ExperimentTemplateIdSchema,
        v.pipe(v.any(), v.description('The ID of the experiment template.')),
      ]),
      roleArn: v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of an IAM role that grants the FIS service permission to perform service actions on your behalf.',
          ),
        ),
      ]),
      state: v.intersect([
        ExperimentStateSchema,
        v.pipe(v.any(), v.description('The state of the experiment.')),
      ]),
      targets: v.intersect([
        ExperimentTargetMapSchema,
        v.pipe(v.any(), v.description('The targets for the experiment.')),
      ]),
      actions: v.intersect([
        ExperimentActionMapSchema,
        v.pipe(v.any(), v.description('The actions for the experiment.')),
      ]),
      stopConditions: v.intersect([
        ExperimentStopConditionListSchema,
        v.pipe(v.any(), v.description('The stop conditions for the experiment.')),
      ]),
      creationTime: v.intersect([
        CreationTimeSchema,
        v.pipe(v.any(), v.description('The time that the experiment was created.')),
      ]),
      startTime: v.intersect([
        ExperimentStartTimeSchema,
        v.pipe(v.any(), v.description('The time that the experiment started.')),
      ]),
      endTime: v.intersect([
        ExperimentEndTimeSchema,
        v.pipe(v.any(), v.description('The time that the experiment ended.')),
      ]),
      tags: v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The tags for the experiment.')),
      ]),
      logConfiguration: v.intersect([
        ExperimentLogConfigurationSchema,
        v.pipe(v.any(), v.description('The configuration for experiment logging.')),
      ]),
    }),
  ),
  v.description('Describes an experiment.'),
)

export type ExperimentSchema = v.InferOutput<typeof ExperimentSchema>

export const GetExperimentResponseSchema = v.partial(
  v.object({
    experiment: v.intersect([
      ExperimentSchema,
      v.pipe(v.any(), v.description('Information about the experiment.')),
    ]),
  }),
)

export type GetExperimentResponseSchema = v.InferOutput<typeof GetExperimentResponseSchema>

export const GetExperimentTemplateResponseSchema = v.partial(
  v.object({
    experimentTemplate: v.intersect([
      ExperimentTemplateSchema,
      v.pipe(v.any(), v.description('Information about the experiment template.')),
    ]),
  }),
)

export type GetExperimentTemplateResponseSchema = v.InferOutput<
  typeof GetExperimentTemplateResponseSchema
>

export const TargetResourceTypeDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]+/),
  v.maxCodePoints(512),
)

export type TargetResourceTypeDescriptionSchema = v.InferOutput<
  typeof TargetResourceTypeDescriptionSchema
>

export const TargetResourceTypeParameterDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]+/),
  v.maxCodePoints(512),
)

export type TargetResourceTypeParameterDescriptionSchema = v.InferOutput<
  typeof TargetResourceTypeParameterDescriptionSchema
>

export const TargetResourceTypeParameterRequiredSchema = v.boolean()

export type TargetResourceTypeParameterRequiredSchema = v.InferOutput<
  typeof TargetResourceTypeParameterRequiredSchema
>

export const TargetResourceTypeParameterSchema = v.pipe(
  v.partial(
    v.object({
      description: v.intersect([
        TargetResourceTypeParameterDescriptionSchema,
        v.pipe(v.any(), v.description('A description of the parameter.')),
      ]),
      required: v.intersect([
        TargetResourceTypeParameterRequiredSchema,
        v.pipe(v.any(), v.description('Indicates whether the parameter is required.')),
      ]),
    }),
  ),
  v.description(
    'Describes the parameters for a resource type. Use parameters to determine which tasks are identified during target resolution.',
  ),
)

export type TargetResourceTypeParameterSchema = v.InferOutput<
  typeof TargetResourceTypeParameterSchema
>

export const TargetResourceTypeParameterMapSchema = v.record(
  v.string(),
  TargetResourceTypeParameterSchema,
)

export type TargetResourceTypeParameterMapSchema = v.InferOutput<
  typeof TargetResourceTypeParameterMapSchema
>

export const TargetResourceTypeSchema = v.pipe(
  v.partial(
    v.object({
      resourceType: v.intersect([
        TargetResourceTypeIdSchema,
        v.pipe(v.any(), v.description('The resource type.')),
      ]),
      description: v.intersect([
        TargetResourceTypeDescriptionSchema,
        v.pipe(v.any(), v.description('A description of the resource type.')),
      ]),
      parameters: v.intersect([
        TargetResourceTypeParameterMapSchema,
        v.pipe(v.any(), v.description('The parameters for the resource type.')),
      ]),
    }),
  ),
  v.description('Describes a resource type.'),
)

export type TargetResourceTypeSchema = v.InferOutput<typeof TargetResourceTypeSchema>

export const GetTargetResourceTypeResponseSchema = v.partial(
  v.object({
    targetResourceType: v.intersect([
      TargetResourceTypeSchema,
      v.pipe(v.any(), v.description('Information about the resource type.')),
    ]),
  }),
)

export type GetTargetResourceTypeResponseSchema = v.InferOutput<
  typeof GetTargetResourceTypeResponseSchema
>

export const ActionSummarySchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([ActionIdSchema, v.pipe(v.any(), v.description('The ID of the action.'))]),
      description: v.intersect([
        ActionDescriptionSchema,
        v.pipe(v.any(), v.description('The description for the action.')),
      ]),
      targets: v.intersect([
        ActionTargetMapSchema,
        v.pipe(v.any(), v.description('The targets for the action.')),
      ]),
      tags: v.intersect([TagMapSchema, v.pipe(v.any(), v.description('The tags for the action.'))]),
    }),
  ),
  v.description('Provides a summary of an action.'),
)

export type ActionSummarySchema = v.InferOutput<typeof ActionSummarySchema>

export const ActionSummaryListSchema = v.array(ActionSummarySchema)

export type ActionSummaryListSchema = v.InferOutput<typeof ActionSummaryListSchema>

export const NextTokenSchema = v.pipe(
  v.string(),
  v.regex(/[\S]+/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type NextTokenSchema = v.InferOutput<typeof NextTokenSchema>

export const ListActionsResponseSchema = v.partial(
  v.object({
    actions: v.intersect([ActionSummaryListSchema, v.pipe(v.any(), v.description('The actions.'))]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        ),
      ),
    ]),
  }),
)

export type ListActionsResponseSchema = v.InferOutput<typeof ListActionsResponseSchema>

export const ExperimentTemplateSummarySchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        ExperimentTemplateIdSchema,
        v.pipe(v.any(), v.description('The ID of the experiment template.')),
      ]),
      description: v.intersect([
        ExperimentTemplateDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the experiment template.')),
      ]),
      creationTime: v.intersect([
        CreationTimeSchema,
        v.pipe(v.any(), v.description('The time that the experiment template was created.')),
      ]),
      lastUpdateTime: v.intersect([
        LastUpdateTimeSchema,
        v.pipe(v.any(), v.description('The time that the experiment template was last updated.')),
      ]),
      tags: v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The tags for the experiment template.')),
      ]),
    }),
  ),
  v.description('Provides a summary of an experiment template.'),
)

export type ExperimentTemplateSummarySchema = v.InferOutput<typeof ExperimentTemplateSummarySchema>

export const ExperimentTemplateSummaryListSchema = v.array(ExperimentTemplateSummarySchema)

export type ExperimentTemplateSummaryListSchema = v.InferOutput<
  typeof ExperimentTemplateSummaryListSchema
>

export const ListExperimentTemplatesResponseSchema = v.partial(
  v.object({
    experimentTemplates: v.intersect([
      ExperimentTemplateSummaryListSchema,
      v.pipe(v.any(), v.description('The experiment templates.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        ),
      ),
    ]),
  }),
)

export type ListExperimentTemplatesResponseSchema = v.InferOutput<
  typeof ListExperimentTemplatesResponseSchema
>

export const ExperimentSummarySchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        ExperimentIdSchema,
        v.pipe(v.any(), v.description('The ID of the experiment.')),
      ]),
      experimentTemplateId: v.intersect([
        ExperimentTemplateIdSchema,
        v.pipe(v.any(), v.description('The ID of the experiment template.')),
      ]),
      state: v.intersect([
        ExperimentStateSchema,
        v.pipe(v.any(), v.description('The state of the experiment.')),
      ]),
      creationTime: v.intersect([
        CreationTimeSchema,
        v.pipe(v.any(), v.description('The time that the experiment was created.')),
      ]),
      tags: v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The tags for the experiment.')),
      ]),
    }),
  ),
  v.description('Provides a summary of an experiment.'),
)

export type ExperimentSummarySchema = v.InferOutput<typeof ExperimentSummarySchema>

export const ExperimentSummaryListSchema = v.array(ExperimentSummarySchema)

export type ExperimentSummaryListSchema = v.InferOutput<typeof ExperimentSummaryListSchema>

export const ListExperimentsResponseSchema = v.partial(
  v.object({
    experiments: v.intersect([
      ExperimentSummaryListSchema,
      v.pipe(v.any(), v.description('The experiments.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        ),
      ),
    ]),
  }),
)

export type ListExperimentsResponseSchema = v.InferOutput<typeof ListExperimentsResponseSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    tags: v.intersect([TagMapSchema, v.pipe(v.any(), v.description('The tags for the resource.'))]),
  }),
)

export type ListTagsForResourceResponseSchema = v.InferOutput<
  typeof ListTagsForResourceResponseSchema
>

export const TargetResourceTypeSummarySchema = v.pipe(
  v.partial(
    v.object({
      resourceType: v.intersect([
        TargetResourceTypeIdSchema,
        v.pipe(v.any(), v.description('The resource type.')),
      ]),
      description: v.intersect([
        TargetResourceTypeDescriptionSchema,
        v.pipe(v.any(), v.description('A description of the resource type.')),
      ]),
    }),
  ),
  v.description('Describes a resource type.'),
)

export type TargetResourceTypeSummarySchema = v.InferOutput<typeof TargetResourceTypeSummarySchema>

export const TargetResourceTypeSummaryListSchema = v.array(TargetResourceTypeSummarySchema)

export type TargetResourceTypeSummaryListSchema = v.InferOutput<
  typeof TargetResourceTypeSummaryListSchema
>

export const ListTargetResourceTypesResponseSchema = v.partial(
  v.object({
    targetResourceTypes: v.intersect([
      TargetResourceTypeSummaryListSchema,
      v.pipe(v.any(), v.description('The target resource types.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        ),
      ),
    ]),
  }),
)

export type ListTargetResourceTypesResponseSchema = v.InferOutput<
  typeof ListTargetResourceTypesResponseSchema
>

export const StartExperimentResponseSchema = v.partial(
  v.object({
    experiment: v.intersect([
      ExperimentSchema,
      v.pipe(v.any(), v.description('Information about the experiment.')),
    ]),
  }),
)

export type StartExperimentResponseSchema = v.InferOutput<typeof StartExperimentResponseSchema>

export const StopExperimentResponseSchema = v.partial(
  v.object({
    experiment: v.intersect([
      ExperimentSchema,
      v.pipe(v.any(), v.description('Information about the experiment.')),
    ]),
  }),
)

export type StopExperimentResponseSchema = v.InferOutput<typeof StopExperimentResponseSchema>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponseSchema = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponseSchema = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeySchema = v.pipe(v.string(), v.regex(/[\s\S]+/), v.maxCodePoints(128))

export type TagKeySchema = v.InferOutput<typeof TagKeySchema>

export const UpdateExperimentTemplateResponseSchema = v.partial(
  v.object({
    experimentTemplate: v.intersect([
      ExperimentTemplateSchema,
      v.pipe(v.any(), v.description('Information about the experiment template.')),
    ]),
  }),
)

export type UpdateExperimentTemplateResponseSchema = v.InferOutput<
  typeof UpdateExperimentTemplateResponseSchema
>

export const UpdateExperimentTemplateStopConditionInputSchema = v.pipe(
  v.object({
    source: v.intersect([
      StopConditionSourceSchema,
      v.pipe(
        v.any(),
        v.description(
          'The source for the stop condition. Specify <code>aws:cloudwatch:alarm</code> if the stop condition is defined by a CloudWatch alarm. Specify <code>none</code> if there is no stop condition.',
        ),
      ),
    ]),
    value: v.optional(
      v.intersect([
        StopConditionValueSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the CloudWatch alarm.')),
      ]),
    ),
  }),
  v.description(
    'Specifies a stop condition for an experiment. You can define a stop condition as a CloudWatch alarm.',
  ),
)

export type UpdateExperimentTemplateStopConditionInputSchema = v.InferOutput<
  typeof UpdateExperimentTemplateStopConditionInputSchema
>

export const UpdateExperimentTemplateTargetInputSchema = v.pipe(
  v.object({
    resourceType: v.intersect([
      TargetResourceTypeIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The resource type. The resource type must be supported for the specified action.',
        ),
      ),
    ]),
    resourceArns: v.optional(
      v.intersect([
        ResourceArnListSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Names (ARNs) of the targets.')),
      ]),
    ),
    resourceTags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The tags for the target resources.')),
      ]),
    ),
    filters: v.optional(
      v.intersect([
        ExperimentTemplateTargetFilterInputListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The filters to apply to identify target resources using specific attributes.',
          ),
        ),
      ]),
    ),
    selectionMode: v.intersect([
      ExperimentTemplateTargetSelectionModeSchema,
      v.pipe(
        v.any(),
        v.description('Scopes the identified resources to a specific count or percentage.'),
      ),
    ]),
    parameters: v.optional(
      v.intersect([
        ExperimentTemplateTargetParameterMapSchema,
        v.pipe(v.any(), v.description('The resource type parameters.')),
      ]),
    ),
  }),
  v.description(
    'Specifies a target for an experiment. You must specify at least one Amazon Resource Name (ARN) or at least one resource tag. You cannot specify both.',
  ),
)

export type UpdateExperimentTemplateTargetInputSchema = v.InferOutput<
  typeof UpdateExperimentTemplateTargetInputSchema
>

export const UpdateExperimentTemplateActionInputItemSchema = v.pipe(
  v.partial(
    v.object({
      actionId: v.intersect([
        ActionIdSchema,
        v.pipe(v.any(), v.description('The ID of the action.')),
      ]),
      description: v.intersect([
        ExperimentTemplateActionDescriptionSchema,
        v.pipe(v.any(), v.description('A description for the action.')),
      ]),
      parameters: v.intersect([
        ExperimentTemplateActionParameterMapSchema,
        v.pipe(v.any(), v.description('The parameters for the action, if applicable.')),
      ]),
      targets: v.intersect([
        ExperimentTemplateActionTargetMapSchema,
        v.pipe(v.any(), v.description('The targets for the action.')),
      ]),
      startAfter: v.intersect([
        ExperimentTemplateActionStartAfterListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the action that must be completed before the current action starts. Omit this parameter to run the action at the start of the experiment.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Specifies an action for an experiment template.'),
)

export type UpdateExperimentTemplateActionInputItemSchema = v.InferOutput<
  typeof UpdateExperimentTemplateActionInputItemSchema
>

export const ActionParameterNameSchema = v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(64))

export type ActionParameterNameSchema = v.InferOutput<typeof ActionParameterNameSchema>

export const ActionTargetNameSchema = v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(64))

export type ActionTargetNameSchema = v.InferOutput<typeof ActionTargetNameSchema>

export const ClientTokenSchema = v.pipe(
  v.string(),
  v.regex(/[\S]+/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type ClientTokenSchema = v.InferOutput<typeof ClientTokenSchema>

export const CreateExperimentTemplateActionInputMapSchema = v.record(
  v.string(),
  CreateExperimentTemplateActionInputSchema,
)

export type CreateExperimentTemplateActionInputMapSchema = v.InferOutput<
  typeof CreateExperimentTemplateActionInputMapSchema
>

export const CreateExperimentTemplateLogConfigurationInputSchema = v.pipe(
  v.object({
    cloudWatchLogsConfiguration: v.optional(
      v.intersect([
        ExperimentTemplateCloudWatchLogsLogConfigurationInputSchema,
        v.pipe(
          v.any(),
          v.description('The configuration for experiment logging to Amazon CloudWatch Logs.'),
        ),
      ]),
    ),
    s3Configuration: v.optional(
      v.intersect([
        ExperimentTemplateS3LogConfigurationInputSchema,
        v.pipe(v.any(), v.description('The configuration for experiment logging to Amazon S3.')),
      ]),
    ),
    logSchemaVersion: v.intersect([
      LogSchemaVersionSchema,
      v.pipe(v.any(), v.description('The schema version.')),
    ]),
  }),
  v.description('Specifies the configuration for experiment logging.'),
)

export type CreateExperimentTemplateLogConfigurationInputSchema = v.InferOutput<
  typeof CreateExperimentTemplateLogConfigurationInputSchema
>

export const CreateExperimentTemplateStopConditionInputListSchema = v.array(
  CreateExperimentTemplateStopConditionInputSchema,
)

export type CreateExperimentTemplateStopConditionInputListSchema = v.InferOutput<
  typeof CreateExperimentTemplateStopConditionInputListSchema
>

export const CreateExperimentTemplateTargetInputMapSchema = v.record(
  v.string(),
  CreateExperimentTemplateTargetInputSchema,
)

export type CreateExperimentTemplateTargetInputMapSchema = v.InferOutput<
  typeof CreateExperimentTemplateTargetInputMapSchema
>

export const CreateExperimentTemplateRequestSchema = v.object({
  clientToken: v.intersect([
    ClientTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      ),
    ),
  ]),
  description: v.intersect([
    ExperimentTemplateDescriptionSchema,
    v.pipe(v.any(), v.description('A description for the experiment template.')),
  ]),
  stopConditions: v.intersect([
    CreateExperimentTemplateStopConditionInputListSchema,
    v.pipe(v.any(), v.description('The stop conditions.')),
  ]),
  targets: v.optional(
    v.intersect([
      CreateExperimentTemplateTargetInputMapSchema,
      v.pipe(v.any(), v.description('The targets for the experiment.')),
    ]),
  ),
  actions: v.intersect([
    CreateExperimentTemplateActionInputMapSchema,
    v.pipe(v.any(), v.description('The actions for the experiment.')),
  ]),
  roleArn: v.intersect([
    RoleArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of an IAM role that grants the FIS service permission to perform service actions on your behalf.',
      ),
    ),
  ]),
  tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('The tags to apply to the experiment template.')),
    ]),
  ),
  logConfiguration: v.optional(
    v.intersect([
      CreateExperimentTemplateLogConfigurationInputSchema,
      v.pipe(v.any(), v.description('The configuration for experiment logging.')),
    ]),
  ),
})

export type CreateExperimentTemplateRequestSchema = v.InferOutput<
  typeof CreateExperimentTemplateRequestSchema
>

export const DeleteExperimentTemplateRequestSchema = v.partial(v.object({}))

export type DeleteExperimentTemplateRequestSchema = v.InferOutput<
  typeof DeleteExperimentTemplateRequestSchema
>

export const ExperimentActionNameSchema = v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(64))

export type ExperimentActionNameSchema = v.InferOutput<typeof ExperimentActionNameSchema>

export const ExperimentActionParameterNameSchema = v.pipe(
  v.string(),
  v.regex(/[\S]+/),
  v.maxCodePoints(64),
)

export type ExperimentActionParameterNameSchema = v.InferOutput<
  typeof ExperimentActionParameterNameSchema
>

export const ExperimentActionTargetNameSchema = v.pipe(
  v.string(),
  v.regex(/[\S]+/),
  v.maxCodePoints(64),
)

export type ExperimentActionTargetNameSchema = v.InferOutput<
  typeof ExperimentActionTargetNameSchema
>

export const ExperimentTargetParameterNameSchema = v.pipe(
  v.string(),
  v.regex(/[\S]+/),
  v.maxCodePoints(64),
)

export type ExperimentTargetParameterNameSchema = v.InferOutput<
  typeof ExperimentTargetParameterNameSchema
>

export const ExperimentTemplateActionNameSchema = v.pipe(
  v.string(),
  v.regex(/[\S]+/),
  v.maxCodePoints(64),
)

export type ExperimentTemplateActionNameSchema = v.InferOutput<
  typeof ExperimentTemplateActionNameSchema
>

export const ExperimentTemplateActionParameterNameSchema = v.pipe(
  v.string(),
  v.regex(/[\S]+/),
  v.maxCodePoints(64),
)

export type ExperimentTemplateActionParameterNameSchema = v.InferOutput<
  typeof ExperimentTemplateActionParameterNameSchema
>

export const ExperimentTemplateActionTargetNameSchema = v.pipe(
  v.string(),
  v.regex(/[\S]+/),
  v.maxCodePoints(64),
)

export type ExperimentTemplateActionTargetNameSchema = v.InferOutput<
  typeof ExperimentTemplateActionTargetNameSchema
>

export const ExperimentTemplateTargetParameterNameSchema = v.pipe(
  v.string(),
  v.regex(/[\S]+/),
  v.maxCodePoints(64),
)

export type ExperimentTemplateTargetParameterNameSchema = v.InferOutput<
  typeof ExperimentTemplateTargetParameterNameSchema
>

export const GetActionRequestSchema = v.partial(v.object({}))

export type GetActionRequestSchema = v.InferOutput<typeof GetActionRequestSchema>

export const GetExperimentRequestSchema = v.partial(v.object({}))

export type GetExperimentRequestSchema = v.InferOutput<typeof GetExperimentRequestSchema>

export const GetExperimentTemplateRequestSchema = v.partial(v.object({}))

export type GetExperimentTemplateRequestSchema = v.InferOutput<
  typeof GetExperimentTemplateRequestSchema
>

export const GetTargetResourceTypeRequestSchema = v.partial(v.object({}))

export type GetTargetResourceTypeRequestSchema = v.InferOutput<
  typeof GetTargetResourceTypeRequestSchema
>

export const ListActionsMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type ListActionsMaxResultsSchema = v.InferOutput<typeof ListActionsMaxResultsSchema>

export const ListActionsRequestSchema = v.partial(v.object({}))

export type ListActionsRequestSchema = v.InferOutput<typeof ListActionsRequestSchema>

export const ListExperimentTemplatesMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type ListExperimentTemplatesMaxResultsSchema = v.InferOutput<
  typeof ListExperimentTemplatesMaxResultsSchema
>

export const ListExperimentTemplatesRequestSchema = v.partial(v.object({}))

export type ListExperimentTemplatesRequestSchema = v.InferOutput<
  typeof ListExperimentTemplatesRequestSchema
>

export const ListExperimentsMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type ListExperimentsMaxResultsSchema = v.InferOutput<typeof ListExperimentsMaxResultsSchema>

export const ListExperimentsRequestSchema = v.partial(v.object({}))

export type ListExperimentsRequestSchema = v.InferOutput<typeof ListExperimentsRequestSchema>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequestSchema = v.InferOutput<
  typeof ListTagsForResourceRequestSchema
>

export const ListTargetResourceTypesMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type ListTargetResourceTypesMaxResultsSchema = v.InferOutput<
  typeof ListTargetResourceTypesMaxResultsSchema
>

export const ListTargetResourceTypesRequestSchema = v.partial(v.object({}))

export type ListTargetResourceTypesRequestSchema = v.InferOutput<
  typeof ListTargetResourceTypesRequestSchema
>

export const StartExperimentRequestSchema = v.object({
  clientToken: v.intersect([
    ClientTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      ),
    ),
  ]),
  experimentTemplateId: v.intersect([
    ExperimentTemplateIdSchema,
    v.pipe(v.any(), v.description('The ID of the experiment template.')),
  ]),
  tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('The tags to apply to the experiment.')),
    ]),
  ),
})

export type StartExperimentRequestSchema = v.InferOutput<typeof StartExperimentRequestSchema>

export const StopExperimentRequestSchema = v.partial(v.object({}))

export type StopExperimentRequestSchema = v.InferOutput<typeof StopExperimentRequestSchema>

export const TagKeyListSchema = v.array(TagKeySchema)

export type TagKeyListSchema = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.object({
  tags: v.intersect([TagMapSchema, v.pipe(v.any(), v.description('The tags for the resource.'))]),
})

export type TagResourceRequestSchema = v.InferOutput<typeof TagResourceRequestSchema>

export const TargetResourceTypeParameterNameSchema = v.pipe(
  v.string(),
  v.regex(/[\S]+/),
  v.maxCodePoints(64),
)

export type TargetResourceTypeParameterNameSchema = v.InferOutput<
  typeof TargetResourceTypeParameterNameSchema
>

export const UntagResourceRequestSchema = v.partial(v.object({}))

export type UntagResourceRequestSchema = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateExperimentTemplateActionInputMapSchema = v.record(
  v.string(),
  UpdateExperimentTemplateActionInputItemSchema,
)

export type UpdateExperimentTemplateActionInputMapSchema = v.InferOutput<
  typeof UpdateExperimentTemplateActionInputMapSchema
>

export const UpdateExperimentTemplateLogConfigurationInputSchema = v.pipe(
  v.partial(
    v.object({
      cloudWatchLogsConfiguration: v.intersect([
        ExperimentTemplateCloudWatchLogsLogConfigurationInputSchema,
        v.pipe(
          v.any(),
          v.description('The configuration for experiment logging to Amazon CloudWatch Logs.'),
        ),
      ]),
      s3Configuration: v.intersect([
        ExperimentTemplateS3LogConfigurationInputSchema,
        v.pipe(v.any(), v.description('The configuration for experiment logging to Amazon S3.')),
      ]),
      logSchemaVersion: v.intersect([
        LogSchemaVersionSchema,
        v.pipe(v.any(), v.description('The schema version.')),
      ]),
    }),
  ),
  v.description('Specifies the configuration for experiment logging.'),
)

export type UpdateExperimentTemplateLogConfigurationInputSchema = v.InferOutput<
  typeof UpdateExperimentTemplateLogConfigurationInputSchema
>

export const UpdateExperimentTemplateStopConditionInputListSchema = v.array(
  UpdateExperimentTemplateStopConditionInputSchema,
)

export type UpdateExperimentTemplateStopConditionInputListSchema = v.InferOutput<
  typeof UpdateExperimentTemplateStopConditionInputListSchema
>

export const UpdateExperimentTemplateTargetInputMapSchema = v.record(
  v.string(),
  UpdateExperimentTemplateTargetInputSchema,
)

export type UpdateExperimentTemplateTargetInputMapSchema = v.InferOutput<
  typeof UpdateExperimentTemplateTargetInputMapSchema
>

export const UpdateExperimentTemplateRequestSchema = v.partial(
  v.object({
    description: v.intersect([
      ExperimentTemplateDescriptionSchema,
      v.pipe(v.any(), v.description('A description for the template.')),
    ]),
    stopConditions: v.intersect([
      UpdateExperimentTemplateStopConditionInputListSchema,
      v.pipe(v.any(), v.description('The stop conditions for the experiment.')),
    ]),
    targets: v.intersect([
      UpdateExperimentTemplateTargetInputMapSchema,
      v.pipe(v.any(), v.description('The targets for the experiment.')),
    ]),
    actions: v.intersect([
      UpdateExperimentTemplateActionInputMapSchema,
      v.pipe(v.any(), v.description('The actions for the experiment.')),
    ]),
    roleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of an IAM role that grants the FIS service permission to perform service actions on your behalf.',
        ),
      ),
    ]),
    logConfiguration: v.intersect([
      UpdateExperimentTemplateLogConfigurationInputSchema,
      v.pipe(v.any(), v.description('The configuration for experiment logging.')),
    ]),
  }),
)

export type UpdateExperimentTemplateRequestSchema = v.InferOutput<
  typeof UpdateExperimentTemplateRequestSchema
>
